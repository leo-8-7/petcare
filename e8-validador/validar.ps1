$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
$headers = @{ 'User-Agent' = 'PetCare-E8-Validation/1.0'; Accept = 'application/json' }
$results = @()
$files = @(Get-ChildItem -LiteralPath $projectRoot -Filter '*.html' -File) +
         @(Get-ChildItem -LiteralPath (Join-Path $projectRoot 'css') -Filter '*.css' -File) +
         @(Get-Item -LiteralPath (Join-Path $projectRoot 'vendor/bootstrap-5.3.9/bootstrap.min.css'))

foreach ($file in $files) {
    $isHtml = $file.Extension -eq '.html'
    $category = if ($isHtml) { 'html' } else { 'css' }
    $contentType = if ($isHtml) { 'text/html; charset=utf-8' } else { 'text/css; charset=utf-8' }
    $directory = Join-Path $PSScriptRoot $category
    New-Item -ItemType Directory -Path $directory -Force | Out-Null
    $body = [IO.File]::ReadAllBytes($file.FullName)
    $response = Invoke-WebRequest -Uri 'https://validator.w3.org/nu/?out=json' -Method Post `
        -ContentType $contentType -Body $body -Headers $headers -TimeoutSec 60
    $data = $response.Content | ConvertFrom-Json
    if ($null -eq $data.messages -or !$data.version) {
        throw ('Resposta de validação inesperada: ' + $file.Name)
    }
    $target = Join-Path $directory ($file.BaseName + '.json')
    $response.Content | Set-Content -LiteralPath $target -Encoding utf8
    $errors = @($data.messages | Where-Object type -EQ 'error')
    $warnings = @($data.messages | Where-Object { $_.type -ne 'error' })
    $relativePath = [IO.Path]::GetRelativePath($projectRoot, $file.FullName).Replace('\', '/')
    $results += [PSCustomObject]@{
        ficheiro = $relativePath
        tipo = $category
        ferramenta = 'Nu Html Checker W3C'
        versao = $data.version
        erros = $errors.Count
        avisos = $warnings.Count
        sha256 = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
        relatorio = $category + '/' + $file.BaseName + '.json'
    }
    Write-Output ($relativePath + ': ' + $errors.Count + ' erros; ' + $warnings.Count + ' avisos')
    if ($errors.Count -gt 0) { $errors | Select-Object lastLine,message | Format-Table -Wrap }
    Start-Sleep -Seconds 1
}

$results | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $PSScriptRoot 'validacao-resumo.json') -Encoding utf8
if (@($results | Where-Object erros -GT 0).Count -gt 0) { exit 1 }
