$ErrorActionPreference = "Stop"

$repoPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repoPath

$remoteUrl = "https://github.com/Felobater-Dawoud/perfume-ecommerce-storefront.git"
$branchName = "main"
$commitMessage = "feat: complete perfume ecommerce storefront"

if (-not (Test-Path .git)) {
    git init | Out-Null
}

$existingRemote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or $existingRemote -ne $remoteUrl) {
    git remote remove origin 2>$null
    git remote add origin $remoteUrl
}

$currentBranch = git branch --show-current
if (-not $currentBranch) {
    git checkout -b $branchName | Out-Null
} elseif ($currentBranch -ne $branchName) {
    git checkout -M $branchName
}

git add -A

$hasChanges = git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git commit -m $commitMessage -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>" | Out-Null
}

git push -u origin $branchName
