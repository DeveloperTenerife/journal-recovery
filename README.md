# Read my journal: recovery tool

A single web page that opens an encrypted private journal from a **Europe Adventure planner backup** (a ZIP file),
with the passphrase or the recovery code. It exists so the journal stays readable for the long term without Claude,
without the planner and without any particular company's service.

**Use it:** https://developertenerife.github.io/journal-recovery/

## Safeguards

- **No data here.** This repository holds only the tool, its documentation and a synthetic test backup. No journal
  entries, personal data, keys, passphrases or recovery codes.
- **Everything happens in your browser.** The ZIP is read and decrypted on your device. Nothing is uploaded or sent:
  not the backup, not the passphrase or code, not a single decrypted word.
- **Enforced by the page itself.** Its security rule (Content-Security-Policy, in the page's first lines) allows only
  the page's own script, identified by its SHA-256, and forbids every connection to any server, every form submission
  and every external file. There are no external scripts, fonts, analytics or tracking.
- **Version-controlled.** Every change is a commit here and a line in [CHANGELOG.md](CHANGELOG.md), with the formats
  each version reads. Older formats keep working: each version is tested against the test backups in `test-vectors/`.
- **Also inside every backup.** Each planner backup ZIP carries the same page as `RECOVERY/Read-my-journal.html`, so a
  journal can also be read on any computer with no internet, no GitHub and no Claude.

## How to use it

**iPhone or iPad:** open the link above in Safari. Tap Share, then **Add to Home Screen**. Open it once from the Home
Screen **while online** and wait for the green line "Saved on this device": the Home Screen app keeps its own copy (iPhone
and iPad keep its storage apart from Safari's), and from then on it opens without internet. Open it,
tap **Choose the backup ZIP** and pick the backup in Files, type the passphrase or the recovery code, tap **Open my
journal**. **Save all as a text file** keeps a readable copy on the device.

**Any computer:** unzip the backup and open `RECOVERY/Read-my-journal.html` in any web browser; or use the link above.

The Files app on iPhone and iPad only *previews* web pages and can't run them; the page says so when that happens.

## Check that the page is the genuine one

`CHECKSUMS.txt` lists the SHA-256 of `index.html`. It is the same file as `RECOVERY/Read-my-journal.html` in backups
made with the same version, and the backup's `MANIFEST.json` records its checksum under `recovery`.

## What it reads

See [FORMAT.txt](FORMAT.txt): how the journal is encrypted (ECDH P-256, HKDF-SHA-256, AES-256-GCM; the key wrapped with
PBKDF2-SHA-256 and with a recovery code), written so any programmer can read a backup with standard tools.

## Test backups

`test-vectors/` holds synthetic backups with their synthetic passphrase, recovery code and the text they must show.
They contain no real data.
