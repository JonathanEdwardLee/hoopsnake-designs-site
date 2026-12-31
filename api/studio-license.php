<?php

declare(strict_types=1);

require_once __DIR__ . '/vendor/autoload.php';

use Hsd\Api\JsonResponse;
use Hsd\Api\RuntimeConfig;
use Hsd\Api\StudioLicenseHandler;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    JsonResponse::send(['ok' => false, 'valid' => false, 'code' => 'method_not_allowed'], 405);
}

$documentRoot = $_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__);
$loaded = RuntimeConfig::load($documentRoot);
$config = is_array($loaded['config'] ?? null) ? $loaded['config'] : [];

$raw = file_get_contents('php://input');
$input = json_decode($raw ?: '[]', true);
if (!is_array($input)) {
    JsonResponse::send(['ok' => false, 'valid' => false, 'message' => 'Invalid JSON payload.'], 400);
}

$handler = new StudioLicenseHandler();
$result = $handler->handle($input, $config);
JsonResponse::send($result['body'], $result['status']);
