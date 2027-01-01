<?php

declare(strict_types=1);

namespace Hsd\Api;

final class StudioLicenseHandler
{
    private const DEFAULT_PAYMENT_LINK_ID = 'plink_1Ut7XgCdKOHUFOgm9uCmVb7S';

    /** @var callable|null */
    private $polarValidator;

    /** @var callable|null */
    private $stripeSessionValidator;

    /** @var callable|null */
    private $stripeEmailValidator;

    public function __construct(
        ?callable $polarValidator = null,
        ?callable $stripeSessionValidator = null,
        ?callable $stripeEmailValidator = null
    ) {
        $this->polarValidator = $polarValidator;
        $this->stripeSessionValidator = $stripeSessionValidator;
        $this->stripeEmailValidator = $stripeEmailValidator;
    }

    /**
     * @param array<string, mixed> $input
     * @param array<string, mixed> $config
     * @return array{status: int, body: array<string, mixed>}
     */
    public function handle(array $input, array $config): array
    {
        $sessionId = isset($input['sessionId']) && is_string($input['sessionId'])
            ? trim($input['sessionId'])
            : '';
        $rawKey = isset($input['licenseKey']) && is_string($input['licenseKey'])
            ? trim($input['licenseKey'])
            : '';
        $rawEmail = isset($input['email']) && is_string($input['email'])
            ? trim($input['email'])
            : '';

        $stripeSecret = isset($config['stripe_secret_key']) && is_string($config['stripe_secret_key'])
            ? trim($config['stripe_secret_key'])
            : '';
        $expectedLinkId = isset($config['stripe_founder_payment_link_id']) && is_string($config['stripe_founder_payment_link_id'])
            ? trim($config['stripe_founder_payment_link_id'])
            : self::DEFAULT_PAYMENT_LINK_ID;

        // 1. Automatic Stripe Checkout Session verification (?session_id=cs_live_...)
        if ($sessionId !== '') {
            if (!preg_match('/^cs_(live|test)_[A-Za-z0-9_]{8,128}$/', $sessionId)) {
                return [
                    'status' => 400,
                    'body' => [
                        'ok' => false,
                        'valid' => false,
                        'message' => 'Invalid Stripe checkout session ID.',
                    ],
                ];
            }
            if ($stripeSecret === '' && $this->stripeSessionValidator === null) {
                return [
                    'status' => 503,
                    'body' => [
                        'ok' => false,
                        'valid' => false,
                        'message' => 'Stripe verification is not yet configured on the server.',
                    ],
                ];
            }
            $validator = $this->stripeSessionValidator ?? [$this, 'validateStripeSession'];
            $result = $validator($stripeSecret, $sessionId, $expectedLinkId);
            if (is_array($result) && ($result['paid'] ?? false) === true) {
                $email = is_string($result['email'] ?? null) ? $result['email'] : '';
                $issuedKey = $email !== '' ? $email : $sessionId;
                return [
                    'status' => 200,
                    'body' => [
                        'ok' => true,
                        'valid' => true,
                        'plan' => 'Founder Pass',
                        'licenseKey' => $issuedKey,
                        'email' => $email,
                    ],
                ];
            }
            return [
                'status' => 403,
                'body' => [
                    'ok' => false,
                    'valid' => false,
                    'message' => 'Stripe payment has not completed yet. If you just paid, wait a moment and retry or enter your receipt email.',
                ],
            ];
        }

        // Allow entering a Stripe receipt email directly into either `email` or `licenseKey`
        $candidateEmail = $rawEmail !== '' ? $rawEmail : (str_contains($rawKey, '@') ? $rawKey : '');
        if ($candidateEmail !== '' && filter_var($candidateEmail, FILTER_VALIDATE_EMAIL) !== false) {
            if ($stripeSecret !== '' || $this->stripeEmailValidator !== null) {
                $emailValidator = $this->stripeEmailValidator ?? [$this, 'validateStripeByEmail'];
                if ($emailValidator($stripeSecret, strtolower($candidateEmail), $expectedLinkId) === true) {
                    return [
                        'status' => 200,
                        'body' => [
                            'ok' => true,
                            'valid' => true,
                            'plan' => 'Founder Pass',
                            'licenseKey' => strtolower($candidateEmail),
                            'email' => strtolower($candidateEmail),
                        ],
                    ];
                }
            }
        }

        if (strlen($rawKey) < 6 || strlen($rawKey) > 128) {
            return [
                'status' => 400,
                'body' => [
                    'ok' => false,
                    'valid' => false,
                    'message' => 'Enter a valid license key or your Stripe receipt email.',
                ],
            ];
        }

        // 2. Check configured local / Founder Pass keys (supports manual/comp keys)
        $configuredKeys = $config['studio_license_keys'] ?? [];
        if (is_array($configuredKeys)) {
            foreach ($configuredKeys as $entry) {
                if (is_string($entry) && hash_equals($entry, $rawKey)) {
                    return [
                        'status' => 200,
                        'body' => [
                            'ok' => true,
                            'valid' => true,
                            'plan' => 'Founder Pass',
                            'licenseKey' => $rawKey,
                        ],
                    ];
                }
            }
        }

        // 3. Optional Polar.sh Merchant of Record validation when polar_org_id is configured
        $polarOrgId = isset($config['polar_org_id']) && is_string($config['polar_org_id'])
            ? trim($config['polar_org_id'])
            : '';
        if ($polarOrgId !== '') {
            $validator = $this->polarValidator ?? [$this, 'validateWithPolar'];
            $result = $validator($polarOrgId, $rawKey);
            if ($result === true) {
                return [
                    'status' => 200,
                    'body' => [
                        'ok' => true,
                        'valid' => true,
                        'plan' => 'Founder Pass',
                        'licenseKey' => $rawKey,
                    ],
                ];
            }
        }

        return [
            'status' => 403,
            'body' => [
                'ok' => false,
                'valid' => false,
                'message' => 'License key or receipt email not recognized. Check your Stripe receipt email and try again.',
            ],
        ];
    }

    /**
     * @return array{paid: bool, email: string}
     */
    private function validateStripeSession(string $secretKey, string $sessionId, string $expectedLinkId): array
    {
        $url = 'https://api.stripe.com/v1/checkout/sessions/' . rawurlencode($sessionId);
        $decoded = $this->stripeGetJson($secretKey, $url);
        if (!is_array($decoded)) {
            return ['paid' => false, 'email' => ''];
        }

        $paid = (($decoded['payment_status'] ?? '') === 'paid')
            && (($decoded['status'] ?? '') === 'complete');
        if (!$paid) {
            return ['paid' => false, 'email' => ''];
        }

        $linkId = is_string($decoded['payment_link'] ?? null) ? $decoded['payment_link'] : '';
        if ($expectedLinkId !== '' && $linkId !== '' && !hash_equals($expectedLinkId, $linkId)) {
            return ['paid' => false, 'email' => ''];
        }

        $details = is_array($decoded['customer_details'] ?? null) ? $decoded['customer_details'] : [];
        $email = is_string($details['email'] ?? null) ? strtolower(trim($details['email'])) : '';
        return ['paid' => true, 'email' => $email];
    }

    private function validateStripeByEmail(string $secretKey, string $email, string $expectedLinkId): bool
    {
        $query = http_build_query([
            'customer_details[email]' => $email,
            'limit' => 20,
        ]);
        $decoded = $this->stripeGetJson($secretKey, 'https://api.stripe.com/v1/checkout/sessions?' . $query);
        if (!is_array($decoded) || !is_array($decoded['data'] ?? null)) {
            return false;
        }

        foreach ($decoded['data'] as $session) {
            if (!is_array($session)) {
                continue;
            }
            if (($session['payment_status'] ?? '') !== 'paid' || ($session['status'] ?? '') !== 'complete') {
                continue;
            }
            $linkId = is_string($session['payment_link'] ?? null) ? $session['payment_link'] : '';
            if ($expectedLinkId !== '' && $linkId !== '' && !hash_equals($expectedLinkId, $linkId)) {
                continue;
            }
            return true;
        }

        return false;
    }

    /**
     * @return array<string, mixed>|null
     */
    private function stripeGetJson(string $secretKey, string $url): ?array
    {
        $context = stream_context_create([
            'http' => [
                'method' => 'GET',
                'header' => "Authorization: Bearer {$secretKey}\r\nAccept: application/json\r\n",
                'timeout' => 8,
                'ignore_errors' => true,
            ],
        ]);

        $response = @file_get_contents($url, false, $context);
        if (!is_string($response) || $response === '') {
            return null;
        }

        $decoded = json_decode($response, true);
        return is_array($decoded) ? $decoded : null;
    }

    private function validateWithPolar(string $organizationId, string $key): bool
    {
        $payload = json_encode([
            'key' => $key,
            'organization_id' => $organizationId,
        ]);
        if ($payload === false) {
            return false;
        }

        $context = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/json\r\nAccept: application/json\r\n",
                'content' => $payload,
                'timeout' => 6,
                'ignore_errors' => true,
            ],
        ]);

        $response = @file_get_contents(
            'https://api.polar.sh/v1/customer-portal/license-keys/validate',
            false,
            $context
        );
        if (!is_string($response) || $response === '') {
            return false;
        }

        $decoded = json_decode($response, true);
        return is_array($decoded) && (($decoded['status'] ?? '') === 'granted');
    }
}
