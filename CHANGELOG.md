# Changes

Each version reads every format listed for it and every earlier one. A new journal format gets a new number in
FORMAT.txt, and the tool keeps reading the older ones.

| Version | Date | Reads | Changes |
| --- | --- | --- | --- |
| 1.1.0 | with Release C1b | Journal format 1 with the kinds person, portrait and reflection, and typed moments; everything 1.0.x reads | Shows people (every version no record replaces; both versions when two devices edited at once; a removal racing an edit keeps the edited version, marked), their current portrait (both when two devices chose at once), reflections within their day, and the type of a moment. Reports any record of a kind it doesn't know instead of hiding it. The text file says it is a readable copy, not a backup, and lists portraits; a portrait can be kept as a picture by pressing and holding it. Tested on every earlier test backup and on the new 1.1 test backup. |
| 1.0.1 | 10 Dec 2026 | Same as 1.0.0 | The offline status is a line of its own, in green. It explains that the Home Screen app keeps its own copy, saved the first time it is opened from the Home Screen while online (iPhone and iPad keep its storage apart from Safari's). Found in his iPad check. |
| 1.0.0 | 10 Dec 2026 | Journal format 1 (encrypted: `data/jkeys`, `data/jrec`, encrypted `data/drafts`); readable entries from before encryption (`data/journal`, `data/stories`, plain drafts) | First version. Opens a planner backup ZIP (stored or deflated) with the passphrase or the recovery code; shows every day (notes, other versions, moments), story drafts and unsaved drafts; marks damaged records; saves everything as a text file. Security rule: only its own script, no connections. Can be kept on iPhone and iPad for use without internet. |
