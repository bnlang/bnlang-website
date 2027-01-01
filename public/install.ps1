# Installs Bnlang on Windows:
#
#   irm https://bnlang.dev/install.ps1 | iex
#
# or in Command Prompt (cmd):
#
#   powershell -ExecutionPolicy Bypass -c "irm https://bnlang.dev/install.ps1 | iex"
#
# A version of your choice:
#
#   $env:BNL_VERSION = "4.0.0"; irm https://bnlang.dev/install.ps1 | iex
#
# It downloads the release for this computer, checks it against the release's
# SHA256SUMS.txt, and puts its files in %LOCALAPPDATA%\Programs\Bnlang (bnl.exe, the backend
# library and the linker stay together there), then adds that folder to your PATH. No
# administrator rights are needed.
#
#   BNL_VERSION       the version (default: the newest release)
#   BNL_INSTALL_DIR   the folder (default: %LOCALAPPDATA%\Programs\Bnlang)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue" # the progress bar makes downloads much slower

$Repo = "bnlang/bnl"
$Version = "$env:BNL_VERSION"
$Dir = if ($env:BNL_INSTALL_DIR) { $env:BNL_INSTALL_DIR } else { Join-Path $env:LOCALAPPDATA "Programs\Bnlang" }

function Fail($message) {
    Write-Host "error: $message" -ForegroundColor Red
    throw "Bnlang was not installed"
}

# The processor of Windows itself (also when this PowerShell is 32-bit). Windows on ARM
# runs the x64 release.
$cpu = if ($env:PROCESSOR_ARCHITEW6432) { $env:PROCESSOR_ARCHITEW6432 } else { $env:PROCESSOR_ARCHITECTURE }
$arch = switch ($cpu.ToUpper()) {
    "AMD64" { "x64" }
    "ARM64" { "x64" }
    "X86" { "x86" }
    default { Fail "no Bnlang release for this processor ($cpu)" }
}

# Older Windows PowerShell does not use TLS 1.2 by itself.
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

if (-not $Version) {
    try {
        $request = [Net.WebRequest]::Create("https://github.com/$Repo/releases/latest")
        $request.AllowAutoRedirect = $true
        $response = $request.GetResponse()
        $Version = ($response.ResponseUri.AbsoluteUri -split "/")[-1]
        $response.Close()
    } catch {
        Fail "cannot reach GitHub to find the newest version"
    }
}
$Version = $Version.TrimStart("v")
if ($Version -notmatch '^\d+\.\d+\.\d+$') {
    Fail "cannot find the newest version (got '$Version'): give one, e.g. `$env:BNL_VERSION = `"4.0.0`""
}

$name = "bnl-$Version-windows-$arch"
$base = "https://github.com/$Repo/releases/download/v$Version"
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("bnlang-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $tmp | Out-Null

try {
    Write-Host "Installing Bnlang $Version (windows-$arch) in $Dir"
    $zip = Join-Path $tmp "$name.zip"
    $sums = Join-Path $tmp "SHA256SUMS.txt"
    try { Invoke-WebRequest "$base/$name.zip" -OutFile $zip -UseBasicParsing } catch { Fail "cannot download $base/$name.zip" }
    try { Invoke-WebRequest "$base/SHA256SUMS.txt" -OutFile $sums -UseBasicParsing } catch { Fail "cannot download $base/SHA256SUMS.txt" }

    $expected = Get-Content $sums | ForEach-Object {
        $parts = $_.Trim() -split '\s+\*?'
        if ($parts.Count -eq 2 -and $parts[1] -eq "$name.zip") { $parts[0] }
    } | Select-Object -First 1
    if (-not $expected) { Fail "SHA256SUMS.txt does not list $name.zip" }
    $actual = (Get-FileHash $zip -Algorithm SHA256).Hash.ToLower()
    if ($actual -ne $expected.ToLower()) { Fail "the download is damaged: its SHA-256 is $actual, not $expected" }

    Expand-Archive $zip -DestinationPath $tmp -Force
    $files = Join-Path $tmp $name
    if (-not (Test-Path (Join-Path $files "bnl.exe"))) { Fail "the archive has no $name\bnl.exe" }
    New-Item -ItemType Directory -Force -Path $Dir | Out-Null
    # The files of an earlier version are replaced; nothing else in the folder is touched.
    Get-ChildItem $files | ForEach-Object { Copy-Item $_.FullName (Join-Path $Dir $_.Name) -Force }
    Write-Host "Installed: $(Join-Path $Dir 'bnl.exe')"

    $userPath = [Environment]::GetEnvironmentVariable("Path", "User")
    $entries = @(if ($userPath) { $userPath -split ";" | Where-Object { $_ } })
    if (-not ($entries | Where-Object { $_.TrimEnd("\") -ieq $Dir.TrimEnd("\") })) {
        [Environment]::SetEnvironmentVariable("Path", (($entries + $Dir) -join ";"), "User")
        Write-Host "Added $Dir to your PATH: open a new terminal to use bnl."
    }
    if (-not (($env:Path -split ";") | Where-Object { $_.TrimEnd("\") -ieq $Dir.TrimEnd("\") })) {
        $env:Path = "$env:Path;$Dir"
    }
    Write-Host ""
    Write-Host "Check it with:  bnl --version"
} finally {
    Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
}
