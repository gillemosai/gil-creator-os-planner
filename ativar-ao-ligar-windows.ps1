# Ativa o Gil CreatorOS Planner automaticamente ao ligar o PC no Windows (pasta Inicializar do usuário).
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$TargetBat = Join-Path $ScriptDir "abrir-planner.bat"
$StartupDir = [Environment]::GetFolderPath("Startup")
$ShortcutPath = Join-Path $StartupDir "Gil CreatorOS Planner.lnk"

$WshShell = New-Object -ComObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = $TargetBat
$Shortcut.WorkingDirectory = $ScriptDir
$Shortcut.WindowStyle = 7
$Shortcut.Description = "Gil CreatorOS Planner — Conteúdo, Vendas e Portfólio"
$Shortcut.Save()

Write-Host "Pronto! O Gil CreatorOS Planner agora abre automaticamente ao ligar o Windows."
Write-Host "Atalho criado em: $ShortcutPath"
