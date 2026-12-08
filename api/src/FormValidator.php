<?php

declare(strict_types=1);

namespace Hsd\Api;

final class FormValidator
{
    /** @var array<string, int> */
    public const LIMITS = [
        'name' => 120,
        'email' => 254,
        'message' => 4000,
        'tier' => 120,
        'website' => 0,
    ];

    /**
     * @param array<string, mixed> $input
     * @return array{ok: true, data: array<string, string|null>}|array{ok: false, code: string}
     */
    public function validate(array $input): array
    {
        if ($this->honeypotTriggered($input)) {
            return ['ok' => false, 'code' => 'spam'];
        }

        $required = [
            'name',
            'email',
            'message',
        ];

        foreach ($required as $field) {
            if (!isset($input[$field]) || !is_string($input[$field]) || trim($input[$field]) === '') {
                return ['ok' => false, 'code' => 'validation'];
            }
        }

        $email = trim((string) $input['email']);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > self::LIMITS['email']) {
            return ['ok' => false, 'code' => 'validation'];
        }

        $data = [
            'name' => $this->sanitizeField($input, 'name'),
            'email' => $email,
            'message' => $this->sanitizeField($input, 'message'),
            'tier' => $this->optionalField($input, 'tier'),
        ];

        foreach ($data as $field => $value) {
            if ($value === null) {
                continue;
            }

            $limit = self::LIMITS[$field] ?? null;
            if ($limit !== null && mb_strlen($value) > $limit) {
                return ['ok' => false, 'code' => 'validation'];
            }
        }

        return ['ok' => true, 'data' => $data];
    }

    /** @param array<string, mixed> $input */
    public function honeypotTriggered(array $input): bool
    {
        return isset($input['website']) && is_string($input['website']) && trim($input['website']) !== '';
    }

    /** @param array<string, mixed> $input */
    private function sanitizeField(array $input, string $field): string
    {
        $value = trim((string) ($input[$field] ?? ''));
        $value = str_replace(["\0", "\r"], '', $value);

        return $value;
    }

    /** @param array<string, mixed> $input */
    private function optionalField(array $input, string $field): ?string
    {
        if (!isset($input[$field]) || !is_string($input[$field])) {
            return null;
        }

        $value = trim($input[$field]);
        return $value === '' ? null : $this->sanitizeField($input, $field);
    }
}
