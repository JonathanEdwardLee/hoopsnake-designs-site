<?php

declare(strict_types=1);

namespace Hsd\Api;

final class StudioLicenseHandler
{
    /** @var callable|null */
    private $polarValidator;

    public function __construct(?callable $polarValidator = null)
    {
        $this->polarValidator = $polarValidator;
    }

    /**
     * @param array<string, mixed> $input
     * @param array<string, mixed> $config
     * @return array{status: int, body: array<string, mixed>}
     */
    public function handle(array $input, array $config): array
    {
        $rawKey = isset($input['licenseKey']) && is_string($input['licenseKey'])
            ? trim($input['licenseKey'])
            : '';

        if (strlen($rawKey) < 6 || strlen($rawKey) > 128) {
            return [
                'status' => 400,
                'body' => [
                    'ok' => false,
                    'valid' => false,
                    'message' => 'Enter a valid license key.',
                ],
            ];
        }

        // 1. Check configured local / Founder Pass keys (supports Stripe Payment Link or manual keys)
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
                        ],
                    ];
                }
            }
        }

        // 2. Optional Polar.sh Merchant of Record validation when polar_org_id is configured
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
                    ],
                ];
            }
        }

        return [
            'status' => 403,
            'body' => [
                'ok' => false,
                'valid' => false,
                'message' => 'License key not recognized. Check your receipt email and try again.',
            ],
        ];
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
