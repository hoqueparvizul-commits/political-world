# Lightweight app policy

Political World should stay lightweight. New study material must be stored in bounded, on-demand data files rather than embedded as large startup payloads. Keep the public app and user-selected offline content intact.

## Measured release baseline

Decimal MB; uncompressed bytes are the sum of unique files named in the service worker's required shell list. The gzip estimate uses gzip level 9 for HTML, JS, CSS and JSON and the actual byte length for images. It is a reproducible payload estimate, not a promise of a particular device's network transfer or total storage usage.

| Required initial shell | v114 | v115 |
| --- | ---: | ---: |
| Uncompressed | 4,203,421 | 3,829,446 |
| Estimated compressed | 1,003,075 | 886,463 |

The icon library uses 43 exact original Lucide icons instead of loading unused icons; the original library remains recoverable in prior Git commits and its license stays in the repository. Video posters are fetched only when needed. No study material, saved data, or media was deleted. New notes, dictionary and practice bank files load on demand.

The browser workflow enforces a 4,000,000-byte base shell and a 950,000-byte compressed estimate, verifies the icon inventory, and checks that the first Home screen does not fetch academic banks or movies. Re-measure the shell and total hosted data before future releases; reduce existing assets or defer content rather than enlarging the startup budget. Preserve explicit user offline saves when changing caches.

## v116 follow-up

All 176 thinker dossiers are split into an on-demand detail chunk. First launch, timeline and catalogue do not fetch dossier bodies; the existing cache keeps previously downloaded dossiers available offline. Older embedded cached dossiers are migrated without evaluating script text. GU semester 7 proofreading preserves compressed note data and its indexing, with no new initial downloads.

Required shell: **3,627,289 bytes raw**; **827,711 bytes estimated gzip** (previous v115: 3,829,446 raw; 886,463 estimated gzip). The existing 4 MB / 950 KB budgets remain in CI.
