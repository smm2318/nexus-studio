<?php
declare(strict_types=1);

$registryPath = $argv[1] ?? dirname(__DIR__, 2) . '/languages/registry.json';
if (!is_file($registryPath)) {
    fwrite(STDERR, "Registry file not found: {$registryPath}\n");
    exit(2);
}

$data = json_decode((string) file_get_contents($registryPath), true, 512, JSON_THROW_ON_ERROR);
$languages = $data['languages'] ?? [];
$summary = [
    'product' => 'NEXUS Studio',
    'languageCount' => count($languages),
    'languageIds' => array_values(array_map(
        static fn (array $language): string => (string) $language['id'],
        $languages
    )),
];
echo json_encode($summary, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . PHP_EOL;
