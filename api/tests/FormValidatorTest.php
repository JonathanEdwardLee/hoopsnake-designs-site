<?php

declare(strict_types=1);

namespace Hsd\Api\Tests;

use Hsd\Api\FormValidator;
use PHPUnit\Framework\TestCase;

final class FormValidatorTest extends TestCase
{
    private FormValidator $validator;

    protected function setUp(): void
    {
        $this->validator = new FormValidator();
    }

    public function testValidSubmissionPasses(): void
    {
        $result = $this->validator->validate($this->validPayload());

        self::assertTrue($result['ok']);
        self::assertSame('Ada Lovelace', $result['data']['name']);
        self::assertSame('ada@example.com', $result['data']['email']);
        self::assertSame('Need a 48-hour mobile layout fix for https://example.com', $result['data']['message']);
        self::assertNull($result['data']['tier']);
    }

    public function testValidSubmissionWithOptionalTierPasses(): void
    {
        $payload = $this->validPayload();
        $payload['tier'] = '$850 — 7-Day Local Business or Creator Launch Site';

        $result = $this->validator->validate($payload);

        self::assertTrue($result['ok']);
        self::assertSame('$850 — 7-Day Local Business or Creator Launch Site', $result['data']['tier']);
    }

    public function testHoneypotRejectsSubmission(): void
    {
        $payload = $this->validPayload();
        $payload['website'] = 'https://spam.example';

        $result = $this->validator->validate($payload);

        self::assertFalse($result['ok']);
        self::assertSame('spam', $result['code']);
    }

    public function testMissingRequiredFieldFails(): void
    {
        foreach (['name', 'email', 'message'] as $field) {
            $payload = $this->validPayload();
            unset($payload[$field]);

            $result = $this->validator->validate($payload);

            self::assertFalse($result['ok'], "Expected missing {$field} to fail");
            self::assertSame('validation', $result['code']);
        }
    }

    public function testInvalidEmailFails(): void
    {
        $payload = $this->validPayload();
        $payload['email'] = 'not-an-email';

        $result = $this->validator->validate($payload);

        self::assertFalse($result['ok']);
        self::assertSame('validation', $result['code']);
    }

    public function testLengthLimitFails(): void
    {
        $payload = $this->validPayload();
        $payload['name'] = str_repeat('a', 121);

        $result = $this->validator->validate($payload);

        self::assertFalse($result['ok']);
        self::assertSame('validation', $result['code']);

        $tierPayload = $this->validPayload();
        $tierPayload['tier'] = str_repeat('t', 121);
        $tierResult = $this->validator->validate($tierPayload);

        self::assertFalse($tierResult['ok']);
        self::assertSame('validation', $tierResult['code']);
    }

    /** @return array<string, string> */
    private function validPayload(): array
    {
        return [
            'name' => 'Ada Lovelace',
            'email' => 'ada@example.com',
            'message' => 'Need a 48-hour mobile layout fix for https://example.com',
        ];
    }
}
