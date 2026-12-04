# Claude SEO Launcher for Windows PowerShell
# Resolves a supported Python interpreter (3.11 to 3.14) and dispatches to runtime.py.

$ErrorActionPreference = "Stop"
$MinMinor = 11
$MaxMinor = 14
$LauncherDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RuntimePy = Join-Path $LauncherDir "runtime.py"

if (-not (Test-Path -LiteralPath $RuntimePy)) {
    [Console]::Error.WriteLine("Claude SEO runtime is missing. Reinstall Claude SEO.")
    exit 2
}

function Test-LauncherPython {
    param(
        [Parameter(Mandatory = $true)][string]$Exe,
        [string[]]$PrefixArgs = @()
    )
    $cmd = Get-Command -Name $Exe -ErrorAction SilentlyContinue
    if ($null -eq $cmd) {
        return $null
    }
    if ($cmd.Source -match 'WindowsApps') {
        return $null
    }
    $probe = "import sys; raise SystemExit(0 if (3, $MinMinor) <= sys.version_info[:2] <= (3, $MaxMinor) else 1)"
    try {
        $prevEap = $ErrorActionPreference
        $ErrorActionPreference = "Continue"
        $out = & $cmd.Source @PrefixArgs -c $probe 2>&1
        $code = $LASTEXITCODE
    } catch {
        return $null
    } finally {
        $ErrorActionPreference = $prevEap
    }
    $text = ($out | ForEach-Object { $_.ToString() }) -join "`n"
    if ($text -match 'Microsoft Store|WindowsApps|App execution alias|was not found') {
        return $null
    }
    if ($code -eq 0) {
        return @{ Exe = $cmd.Source; Args = $PrefixArgs }
    }
    return $null
}

$resolved = $null
if ($env:CLAUDE_SEO_PYTHON) {
    $resolved = Test-LauncherPython -Exe $env:CLAUDE_SEO_PYTHON
    if ($null -eq $resolved) {
        [Console]::Error.WriteLine("CLAUDE_SEO_PYTHON must be Python 3.$MinMinor to 3.$MaxMinor at $($env:CLAUDE_SEO_PYTHON).")
        exit 2
    }
} else {
    $candidates = @(
        @{ Exe = 'py'; Args = @('-3') },
        @{ Exe = 'python3'; Args = @() },
        @{ Exe = 'python'; Args = @() }
    )
    for ($minor = $MaxMinor; $minor -ge $MinMinor; $minor--) {
        $candidates += @{ Exe = 'py'; Args = @("-3.$minor") }
        $candidates += @{ Exe = "python3.$minor"; Args = @() }
        $localPy = Join-Path $env:LOCALAPPDATA "Programs\Python\Python3$minor\python.exe"
        if (Test-Path -LiteralPath $localPy) {
            $candidates += @{ Exe = $localPy; Args = @() }
        }
        $progPy = "C:\Program Files\Python3$minor\python.exe"
        if (Test-Path -LiteralPath $progPy) {
            $candidates += @{ Exe = $progPy; Args = @() }
        }
    }
    foreach ($c in $candidates) {
        $resolved = Test-LauncherPython -Exe $c.Exe -PrefixArgs $c.Args
        if ($null -ne $resolved) {
            break
        }
    }
}

if ($null -eq $resolved) {
    [Console]::Error.WriteLine("Claude SEO needs Python 3.$MinMinor to 3.$MaxMinor. Install Python from python.org or set CLAUDE_SEO_PYTHON.")
    exit 2
}

$env:PYTHONUTF8 = "1"
$env:PYTHONIOENCODING = "utf-8"
$ErrorActionPreference = "Continue"
& $resolved.Exe @($resolved.Args) $RuntimePy @args
exit $LASTEXITCODE
