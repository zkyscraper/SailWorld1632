$ErrorActionPreference = 'Stop'

# 大航海1632 2026-12-01更新包：R47基线 + R48.1候选工程 + V3.3/HIST-R052/REWRITE-R004资料卷。
# 将本脚本与三个ZIP分卷放在同一Windows文件夹，安装Git for Windows和Git LFS并登录GitHub后运行。

$RepoUrl = 'https://github.com/zkyscraper/SailWorld1632.git'
$RepoDir = Join-Path $PSScriptRoot 'SailWorld1632'
$TargetDir = Join-Path $RepoDir 'archives/2026-12-01/R004-R052-R48.1/binary'
$Archives = @(
    @{ Name = '大航海1632_R47_两淮引市_DEMO.zip'; SHA256 = '6ee9d18cc9f45b5d3336a007e20409f7e544590f667878f8d8e672cff2753eb2' },
    @{ Name = '大航海1632_R48.1_存档修复与果阿港口原画_DEMO.zip'; SHA256 = 'f8d90927d82f4ec87167dbc0b392251e9b7cd4c0fb9362f653d4610b31854d75' },
    @{ Name = '大航海1632_完整项目资料包_20261201_分卷03_R39-R48.1_HIST-R052_REWRITE-R004.zip'; SHA256 = '076ae7cf4c6bcbbb1df35fd05a316d6eb81a8e0cb26f9bfaa32adf074db495a9' }
)

Write-Host '== 1/6 检查 Git 与 Git LFS ==' -ForegroundColor Cyan
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw '未找到 git。请先安装 Git for Windows。' }
$LfsVersion = & git lfs version 2>&1
if ($LASTEXITCODE -ne 0) { throw '未找到 Git LFS。请先安装 Git LFS：https://git-lfs.com/ ，重新打开 PowerShell 后再运行。' }
Write-Host $LfsVersion

Write-Host '== 2/6 校验三个分卷SHA256 ==' -ForegroundColor Cyan
foreach ($Archive in $Archives) {
    $Source = Join-Path $PSScriptRoot $Archive.Name
    if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) { throw "缺少文件：$Source`n请先把三个ZIP下载到本脚本所在目录。" }
    $Actual = (Get-FileHash -LiteralPath $Source -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($Actual -ne $Archive.SHA256) { throw "SHA256不匹配：$($Archive.Name)`n期望：$($Archive.SHA256)`n实际：$Actual" }
    Write-Host "LOCAL OK  $($Archive.Name)  $Actual" -ForegroundColor Green
}

Write-Host '== 3/6 获取仓库 main ==' -ForegroundColor Cyan
if (-not (Test-Path (Join-Path $RepoDir '.git'))) {
    & git clone $RepoUrl $RepoDir
    if ($LASTEXITCODE -ne 0) { throw 'git clone失败，请检查网络、GitHub登录和仓库写权限。' }
} else {
    $Remote = (& git -C $RepoDir remote get-url origin).Trim()
    if ($Remote -ne $RepoUrl) { throw "目录已存在但origin不匹配：$Remote" }
    & git -C $RepoDir fetch origin; if ($LASTEXITCODE -ne 0) { throw 'git fetch失败。' }
    & git -C $RepoDir checkout main; if ($LASTEXITCODE -ne 0) { throw '切换main失败。' }
    & git -C $RepoDir pull --ff-only origin main; if ($LASTEXITCODE -ne 0) { throw '更新main失败；请先处理本地冲突。' }
}

Write-Host '== 4/6 配置LFS并复制三个档案 ==' -ForegroundColor Cyan
& git -C $RepoDir lfs install --local; if ($LASTEXITCODE -ne 0) { throw 'git lfs install失败。' }
New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
Push-Location $RepoDir
try {
    & git lfs track 'archives/2026-12-01/R004-R052-R48.1/binary/*.zip'
    if ($LASTEXITCODE -ne 0) { throw 'git lfs track失败。' }
    foreach ($Archive in $Archives) { Copy-Item -LiteralPath (Join-Path $PSScriptRoot $Archive.Name) -Destination (Join-Path $TargetDir $Archive.Name) -Force }
    & git add .gitattributes 'archives/2026-12-01/R004-R052-R48.1/binary'
    if ($LASTEXITCODE -ne 0) { throw 'git add失败。' }

    Write-Host '== 5/6 提交并推送LFS对象 ==' -ForegroundColor Cyan
    & git diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
        & git commit -m 'Archive SailWorld1632 R48.1 HIST-R052 REWRITE-R004 package (Git LFS)'
        if ($LASTEXITCODE -ne 0) { throw 'git commit失败。' }
    }
    & git push origin main; if ($LASTEXITCODE -ne 0) { throw 'git push失败。检查GitHub登录、仓库写权限及LFS配额。' }
    & git lfs push origin main; if ($LASTEXITCODE -ne 0) { throw 'Git LFS对象上传失败。检查LFS存储/带宽配额。' }

    Write-Host '== 6/6 独立克隆回读并比对SHA256 ==' -ForegroundColor Cyan
    & git lfs fsck --objects; if ($LASTEXITCODE -ne 0) { throw '本地Git LFS对象校验失败。' }
    $VerifyDir = Join-Path $env:TEMP ('SailWorld1632-LFS-Verify-' + [guid]::NewGuid().ToString('N'))
    try {
        & git clone --depth 1 $RepoUrl $VerifyDir; if ($LASTEXITCODE -ne 0) { throw '独立验证克隆失败。' }
        & git -C $VerifyDir lfs pull origin main; if ($LASTEXITCODE -ne 0) { throw '从GitHub回读LFS对象失败。' }
        foreach ($Archive in $Archives) {
            $RemoteCopy = Join-Path $VerifyDir ('archives/2026-12-01/R004-R052-R48.1/binary/' + $Archive.Name)
            if (-not (Test-Path -LiteralPath $RemoteCopy -PathType Leaf)) { throw "GitHub回读缺少文件：$($Archive.Name)" }
            $RemoteHash = (Get-FileHash -LiteralPath $RemoteCopy -Algorithm SHA256).Hash.ToLowerInvariant()
            if ($RemoteHash -ne $Archive.SHA256) { throw "GitHub回读SHA256不匹配：$($Archive.Name)" }
            Write-Host "REMOTE OK  $($Archive.Name)  $RemoteHash" -ForegroundColor Green
        }
    } finally { if (Test-Path $VerifyDir) { Remove-Item -LiteralPath $VerifyDir -Recurse -Force } }
    Write-Host '完成：三个分卷已推送GitHub LFS并从远端独立克隆回读核验。' -ForegroundColor Green
    Write-Host '远端目录：archives/2026-12-01/R004-R052-R48.1/binary/'
} finally { Pop-Location }