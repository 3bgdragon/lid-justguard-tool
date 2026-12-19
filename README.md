# LET IT DIE Just Guard Tool

[Just Guard 1.9.8 Standalone Windows ZIP](https://github.com/3bgdragon/lid-justguard-tool/releases/download/v1.9.8/lid-justguard-tool-v1.9.8-windows.zip)

**Steam build 27277371 · Standalone 1.9.8**

Extract the Windows ZIP and run `run-en.bat` for English or `run.bat` for Korean. Use one installation mode for all four mods. [Validation and update instructions](BUILD-27277371-VALIDATION.md)

> [Previous build 27024553](BUILD-27024553-VALIDATION.md)

> Candidate 1.9.6-rc.1: LET IT DIE 5.0.6.0 / Steam build 26639365 support. New Deathroid disassembly behavior is preserved. [Validation and limitations](BUILD-26639365-VALIDATION.md). Live gameplay is not yet verified. Standalone and TFC editions remain separate.

## Steam build 25923506 compatibility update (2026-10-23)

Uses separately reviewed native locations and/or build-specific UPK object/name references. Unknown instruction conflicts are still blocked; old-build support is retained. [Validation and limits](BUILD-25923506-VALIDATION.md).

If Steam replaced the game files but left old mod state, **do not delete state/backups or restore an old-build snapshot**. Read [safe update recovery](RECOVER-STEAM-UPDATE.md). This recovery requires all six files to match the reviewed new stock build and preserves the entire old state folder. It is never automatic.

TFC is a separate distribution. Generate a fresh TFC preparation folder for the new build; do not reuse an old prepared patch. File/engine tests are distinct from live gameplay verification.

> Steam build 25767944 RC: [validation and limitations](BUILD-25767944-VALIDATION.md). File/engine tests completed; new-build live gameplay pending. / 새 빌드 파일·처리 엔진 검증 완료, 실게임 검증 전.


## 2026-10-17 compatibility fix: vending/91836

Preserves eligible independent UI edits in the reviewed uninstalled vending
function instead of rejecting another mod's installation. Actual owned-byte,
partial/installed-preset and unsafe length-changing merge conflicts still stop.
TFC users must create a NEW preparation folder with this version, not reuse an
old prepared package. [Exact scope and tests](FOREIGN-UI-VALIDATION.md).
No gameplay settings or DB recipes were changed by this fix.

TFC edition: [separate download](https://github.com/3bgdragon/lid-justguard-tool/releases). The repository's `tfc/` is isolated; it is NOT included in the standalone ZIP. Do not mix installation modes.

Compatibility candidate **1.9.4-rc.1**: [rules and test evidence](COMPATIBILITY-VALIDATION.md).

Compatibility candidate, 2026-10-04; reviewed Steam build 25386710. Actual Nico DB Mod Manager 0.10.1 and TFC Installer 2.5.6.0 engines were tested separately from S3er0i9ng Mod Manager 1.3.20. File-copy tests passed; this update has NOT been retested through the GUI or in live gameplay. Unknown/conflicting layouts remain blocked. External managers can still overwrite files from cached originals; detected preset loss requires selected-feature reinstallation, not an old whole-file restore.

## Experimental UPK editor-compatible layout

After applying your chosen mods, run `upk-compat.bat` (Node.js 22.13+).
For English: `upk-compat.bat --lang=en`. You can also pass the installation
folder or `BrgGame-Steam.exe` path in quotes. Confirm only with the game closed.

This optional conversion packs existing LZO chunks contiguously and updates
only their EXE digest links. It does not change compressed payloads, game logic,
save data or database contents. Before conversion it creates a full shared backup
under `GAME/LID-Mod-State`; keep this folder. Use versions of **all four tools**
containing this feature. Subsequent managed edits preserve the contiguous layout.

For exact pre-conversion restoration use `upk-compat.bat --restore`.
Restoration refuses later changes. Unknown edits made by an external UPK editor
are deliberately blocked, not silently discarded. Reading/exporting a package
does not imply support for arbitrary external writes or Nico's vanilla replacement.
Actual Nico/TFC engine read/apply and recovery tests passed on disposable copies.
GUI and gameplay retesting remain pending; this is a compatibility prerelease.
Nico file-check OFF is preserved. Recorded guard/M2G preset loss can be repaired
with `upk-compat.bat "<game folder>" --reapply=guard` or `--reapply=m2g`.
Unknown edits still stop. Do not use old whole-UPK backups to repair one feature.



## EXE validation and manual installation paths

The tool does not require an unchanged whole-file EXE hash for guard/M2G
package relinking: the old package hash entries must match the current UPK,
and only the owned links are rewritten. Package validation and full-backup
restore safeguards remain enabled.

The bundled vending native builder also supports a reviewed build-25386710
fallback using PE layout and native dependency bytes instead of a whole-file
EXE hash. Unrelated edits in that layout survive; hook/dependency conflicts,
changed sections, overlays and unknown structures are still rejected.

If discovery fails, interactive mode accepts the installation folder or
BrgGame-Steam.exe path, retries invalid paths, and lets Enter cancel.
Non-interactive CLI use requires a valid --game path. This is not a blanket
no-validation mode or a guarantee of compatibility with every EXE mod.

Use Node.js 22.13 or newer with shared vending management (SQLite migration needs it).

## Shared composition preview — 1.9.1-dev

Update JG, warp, M2G and vending together. A bundled Node.js kernel validates
and separates vending in temporary copies, changes guard settings, then recomposes
vending while preserving warp/M2G. Keep `LID-Mod-State` in the game folder.
Register old vending installs with option 8 in the new vending tool first.
Use stock guard settings for selective removal; full shared restore refuses later
changes. Unknown changes remain blocked. Composition targets build 25386710 and
needs gameplay verification; legacy build support remains unchanged.

[English](README.md) | [한국어](README.ko.md)

Configures Just Guard timing, groggy reactions, melee guard restrictions and elemental follow-up protection.

## Requirements

- Steam offline edition of LET IT DIE on Windows.
- Node.js 22.13 or newer. No npm install is needed for normal use.
- Support is determined by file/schema checks, not just the displayed game version. Never bypass an unsupported-file error.

## Installation

1. Use **Code → Download ZIP**, then extract the archive.
2. Back up your save separately and close the game completely.
3. Run `run-en.bat` for English, or use `run.bat --lang ko` for Korean. If Windows denies Steam-folder write access, run the launcher as administrator.
4. Read confirmations carefully and keep every backup created by the tool.

English: `node --no-warnings lid-justguard.js --lang en`.
Korean: `node --no-warnings lid-justguard.js --lang ko`.
Run these commands in an administrator terminal if Steam-folder access is denied. Without an explicit language, the tool reads the parent folder's `let-it-die-tool-settings.json` preference, then defaults to Korean.

## Important behavior

Changes game packages and executable hash links. Only recognized builds and patch combinations are supported. Read the build-specific timing and compatibility notes in the Korean guide.

## Backups and compatibility

Do not delete an older tool folder until its backups have been preserved. Backups are local files, not stored on GitHub. Restoring game files does not undo purchased items, spent currency or subsequent save changes. Compatibility with every other mod or installation order is not guaranteed.

## Translation status

CLI menus, status displays, confirmations and tool-generated runtime errors support English and Korean. File paths, hashes and stored settings are not translated. System errors follow Windows/Node.js language. This tool does not translate the game itself. Historical release notes remain in the [Korean guide](README.ko.md). Translation does not add support for new game builds.

## 1.8.1-dev compatibility fix

Steam build 25386710 now includes all eight M2G knife-only combinations and four warp-preserving guard profiles. Changing guard settings retains the current M2G firing mode and the Tengoku selector, including its English labels. The bundled M2G rebuild code uses the correct function layout for this build. Use warp tool 1.4.1-dev or newer for the corresponding recognition fix.

Read-only source copies passed all 16 standalone guard settings and all six Warp / Just Guard / M2G installation orders. Combined files were identical across orders; reverse selective removal restored the originals and later cross-mod changes blocked old full-backup restoration. This validates file compatibility, not new in-game combat testing.

For support, include tool version, game build, exact error and relevant logs. Avoid publishing your entire save or unnecessary account identifiers.
