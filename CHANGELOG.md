# Changes

Each version reads every format listed for it and every earlier one. A new journal format gets a new number in
FORMAT.txt, and the tool keeps reading the older ones.

| Version | Date | Reads | Changes |
| --- | --- | --- | --- |
| 1.0.0 | 10 Dec 2026 | Journal format 1 (encrypted: `data/jkeys`, `data/jrec`, encrypted `data/drafts`); readable entries from before encryption (`data/journal`, `data/stories`, plain drafts) | First version. Opens a planner backup ZIP (stored or deflated) with the passphrase or the recovery code; shows every day (notes, other versions, moments), story drafts and unsaved drafts; marks damaged records; saves everything as a text file. Security rule: only its own script, no connections. Can be kept on iPhone and iPad for use without internet. |
