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

    public function testRejectsUnknownKey(): void
    {
        $handler = new StudioLicenseHandler(fn (): bool => false);
        $res = $handler->handle(
            ['licenseKey' => 'INVALID-KEY-000'],
            ['studio_license_keys' => ['HOOP-FOUNDER-2026'], 'polar_org_id' => 'org_123']
        );
        $this->assertSame(403, $res['status']);
        $this->assertFalse($res['body']['valid']);
    }
}
