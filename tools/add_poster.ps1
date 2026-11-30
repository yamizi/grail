# Appends a new poster (enabled) to docs/data/posters.js
param([string]$File = (Join-Path $PSScriptRoot '..\docs\data\posters.js'))

$title   = Read-Host 'Title'
$authors = Read-Host 'Authors (comma-separated, first author first)'
$group   = Read-Host 'Group (e.g. SerVal, SEDAN, CVI2, SVV, SpaceR, IRISC)'
$venue   = Read-Host 'Venue (e.g. NeurIPS 2026)'
$award   = Read-Host 'Award (Highlight/Spotlight, optional)'
$link    = Read-Host 'Link (optional)'
$status  = Read-Host 'Status (confirmed/pending, default pending)'
$pres    = Read-Host 'Presenter (optional, default = first author)'

function Q([string]$s) { '"' + ($s -replace '\\','\\\\' -replace '"','\"') + '"' }

$id = ($title.ToLower() -replace '[^a-z0-9]+','-').Trim('-')
if ($id.Length -gt 40) { $id = $id.Substring(0,40).Trim('-') }
$auth = ($authors -split ',' | ForEach-Object { Q($_.Trim()) } | Where-Object { $_ -ne '""' }) -join ', '
$awardPart = if ($award) { ", award: $(Q $award)" } else { '' }

$entry = @"
  {
    id: $(Q $id), enabled: true, status: $(Q $(if ($status -eq 'confirmed') {'confirmed'} else {'pending'})), group: $(Q $group), venue: $(Q $venue)$awardPart,
    title: $(Q $title),
    authors: [$auth],
    presenter: $(Q $pres),
    link: $(Q $link)
  }
"@

$text = Get-Content $File -Raw -Encoding UTF8
$idx = $text.LastIndexOf('];')
if ($idx -lt 0) { throw 'Could not find closing "];" in posters.js' }
$head = $text.Substring(0, $idx).TrimEnd()
$new = $head + ",`n" + $entry + "`n];`n"
Set-Content $File $new -Encoding UTF8
Write-Host "Added '$title' to $File"

