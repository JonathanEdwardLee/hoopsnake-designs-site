<?php

declare(strict_types=1);

namespace Hsd\Api\Tests;

use Hsd\Api\StudioLicenseHandler;
use PHPUnit\Framework\TestCase;

final class StudioLicenseHandlerTest extends TestCase
{
    public function testRejectsShortKeys(): void
    {
        $handler = new StudioLicenseHandler();
        $res = $handler->handle(['licenseKey' => '123'], []);
        $this->assertSame(400, $res['status']);
        $this->assertFalse($res['body']['valid']);
    }

    public function testAcceptsConfiguredFounderKey(): void
    {
        $handler = new StudioLicenseHandler();
        $res = $handler->handle(
            ['licenseKey' => 'HOOP-FOUNDER-2026'],
            ['studio_license_keys' => ['HOOP-FOUNDER-2026']]
        );
        $this->assertSame(200, $res['status']);
        $this->assertTrue($res['body']['valid']);
        $this->assertSame('Founder Pass', $res['body']['plan']);
    }

    public function testAcceptsPolarValidatedKey(): void
    {
        $handler = new StudioLicenseHandler(fn (string $org, string $key): bool => $org === 'org_123' && $key === 'POLAR-KEY-999');
        $res = $handler->handle(
            ['licenseKey' => 'POLAR-KEY-999'],
            ['polar_org_id' => 'org_123']
        );
        $this->assertSame(200, $res['status']);
        $this->assertTrue($res['body']['valid']);
    }

    public function testAcceptsPaidStripeCheckoutSession(): void
    {
        $handler = new StudioLicenseHandler(
            null,
            fn (string $secret, string $sid, string $linkId): array => [
                'paid' => $sid === 'cs_live_test1234567890' && $linkId === 'plink_1Ut7XgCdKOHUFOgm9uCmVb7S',
                'email' => 'creator@example.com',
            ]
        );

        $res = $handler->handle(
            ['sessionId' => 'cs_live_test1234567890'],
            ['stripe_secret_key' => 'rk_live_dummy']
        );
        $this->assertSame(200, $res['status']);
        $this->assertTrue($res['body']['valid']);
        $this->assertSame('Founder Pass', $res['body']['plan']);
        $this->assertSame('creator@example.com', $res['body']['email']);
    }

    public function testRejectsInvalidStripeSessionFormat(): void
    {
        $handler = new StudioLicenseHandler();
        $res = $handler->handle(['sessionId' => 'not-a-session'], ['stripe_secret_key' => 'rk_live_dummy']);
        $this->assertSame(400, $res['status']);
        $this->assertFalse($res['body']['valid']);
    }

    public function testRecoversFounderPassByStripeReceiptEmail(): void
    {
        $handler = new StudioLicenseHandler(
            null,
            null,
            fn (string $secret, string $email, string $linkId): bool => $email === 'buyer@example.com'
        );

        $res = $handler->handle(
            ['licenseKey' => 'buyer@example.com'],
            ['stripe_secret_key' => 'rk_live_dummy']
        );
        $this->assertSame(200, $res['status']);
        $this->assertTrue($res['body']['valid']);
        $this->assertSame('Founder Pass', $res['body']['plan']);
        $this->assertSame('buyer@example.com', $res['body']['licenseKey']);
    }

    public function testRejectsUnknownKey(): void
    {
        $handler = new StudioLicenseHandler(fn (): bool => false, fn (): array => ['paid' => false, 'email' => ''], fn (): bool => false);
        $res = $handler->handle(
            ['licenseKey' => 'INVALID-KEY-000'],
            ['studio_license_keys' => ['HOOP-FOUNDER-2026'], 'polar_org_id' => 'org_123']
        );
        $this->assertSame(403, $res['status']);
        $this->assertFalse($res['body']['valid']);
    }
}
