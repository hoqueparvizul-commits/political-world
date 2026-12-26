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

## v117 follow-up

Notification controls and calendar refinements work at all viewport sizes; the native Library sidebar is desktop/tablet only. There are no added media files or dependency bundles. The Lucide icon subset includes one additional exact upstream icon (44 names total).

Required shell: **3,649,026 bytes raw** and **832,394 bytes estimated gzip**, compared to v116 (3,627,289 raw / 827,711 gzip). Growth is 21,737 raw bytes (0.60%) and 4,683 estimated compressed bytes (0.57%). DU DSC-13, notice annotations and tests add only bounded on-demand or source data.

## v118 follow-up

One compact notice toolbar replaces the separate search/category rows. While notices are open and the tab is visible/online, 1-second lightweight HEAD checks revalidate the same published feed; full JSON loads only when its validator changes or a bounded 30-second fallback is needed, with backoff on errors. No university portal is polled by the browser. No new media or dependencies.

Required shell: **3,648,083 bytes raw** and **832,639 bytes estimated gzip**; v117: 3,649,026 raw / 832,394 estimated gzip. Raw decreases 943 bytes; estimated gzip increases 245 bytes.

## v119 follow-up

Library now expands inside the original desktop/tablet sidebar and no longer uses a secondary workspace column. Mobile navigation remains unchanged. Adds one verified Delhi University clash examination notice. No new media or dependencies.

Required shell: **3,647,138 bytes raw** and **832,558 bytes estimated gzip**; v118: 3,648,083 raw / 832,639 estimated gzip.

## v120 follow-up

Library is now the last desktop navigation item, after Timeline and PSIR. Redundant visible workspace title banners are replaced with screen-reader headings on Learn, Practice, Timeline, and reference catalogues. PSIR starts with search; Quick Cards remain reachable in the existing reference collection. No new assets or dependencies.

Required shell: **3,646,935 bytes raw** and **832,524 bytes estimated gzip**; v119: 3,647,138 raw / 832,558 estimated gzip.

## v121 follow-up

Adds DU DSC-14 native Modern Indian Political Thought and 481 distinct dictionary definitions. Neither new data chunk is included in the startup shell; no additional media/dependencies.

Required shell: **3,645,696 bytes raw** and **832,587 bytes estimated gzip**; v120: 3,646,935 raw / 832,524 estimated gzip.

## v122 follow-up

Independent back and forward controls are now bare arrow icons, no background, border, circle, shadow or separate in-flow row. Only a 28px collision-free gap appears when actionable; reader chrome and automatic hide continue. Adds 12 DSC-15 indexed lessons in one lazy content chunk.

Required shell: **3,644,295 bytes raw** and **832,570 bytes estimated gzip**; v121: 3,645,696 raw / 832,587 estimated gzip.

## v123 follow-up

Adds DU DSC-16 Public Policy: four official units, eleven indexed lessons in one lazy-loaded chunk. No new media or libraries. The four reported workspaces now reuse the first content row for bare arrows; no vertical history strip. Only the corresponding row receives inline clearance, and arrows hide while its content scrolls. Notes starts with one compact semester selection and search row; the campus and official syllabus controls remain in existing Home/Settings.

Required shell: **3,646,139 bytes raw** and **833,260 bytes estimated gzip**; v122: 3,644,295 raw / 832,570 estimated gzip.

## v124 follow-up

Adds DU DSC-17 Comparative Political Systems in one lazy reader chunk. Scheduled official-notice checking publishes validated public records to the canonical repository feed; the app refreshes the raw data when visible, retains an offline saved copy, and falls back to the bundled feed. No media, account, Pages hosting or user-storage changes beyond bounded public notice cache.

Required shell: **3,647,879 bytes raw** and **833,738 bytes estimated gzip**; v123: 3,646,139 raw / 833,260 estimated gzip.

## v125 follow-up

Floating history arrows are layout-independent; equal Notes controls, full-width Practice tabs, equal PYQ filter controls and PSIR core cards. Disabled PSIR chapter arrows are hidden. Minute-keyed canonical notice feed refresh avoids stale CDN views. Adds 453 dictionary entries, 104 source-aligned MCQs, seven verified original DU paper links, deepens DSC-17 (6,130 words), adds DSC-18 (4,686 words) and DSC-19 (4,906 words) through lazy chunks. No new media or dependencies.

Required shell: **3,649,807 bytes raw** and **834,413 bytes estimated gzip**; v124: 3,647,879 raw / 833,738 estimated gzip.

## v126 follow-up

Adds three lazy reader chunks: DU DSC-20 (4,675 words), BHU POLMJ11 (4,493 words), and JNU PO414 (4,778 words with archive provenance). Adds 479 original dictionary terms and 156 original practice MCQs, two verified original DU paper covers, with no new initial dependencies or media.

Required shell: **3,649,339 bytes raw** and **834,452 bytes estimated gzip**; v125: 3,649,807 raw / 834,413 estimated gzip.

## v127 follow-up

Adds six lazy academic chunks across BHU, JNU and JMI: 30,768 original words, preserving earlier reading IDs and supplementary bridges; JNU archive provenance remains explicit. Adds 476 original dictionary terms, 156 original source-mapped MCQs and five authentic DU exam covers. Corrects the outdated DU campus catalogue summary to reflect the 20 indexed DSC papers without implying all fourth-year tracks are identical. No extra startup media or dependencies.

Required shell: **3,656,916 bytes raw** and **835,466 bytes estimated gzip**; v126: 3,649,339 raw / 834,452 estimated gzip.

## v128 GU semester 7 typography-only follow-up

Corrects 78 definite typos or lost spaces in existing note files only, preserving all 49 document IDs, 1,330 fragments and original reading ranges. No new note content or startup dependencies.

Required shell: **3,656,916 bytes raw**, **835,467 bytes estimated gzip**.

## v129 follow-up

Automatic version refresh on fresh app launch or safe Home resume; stale shell recovery retried with a bounded fresh navigation, no forced reload during engaged reading or quiz work. Optional Settings shortcut retained. Home shows the count of all papers when four shortcuts hide additional minor papers. Adds 17,562 original words across BHU POLMJ32, JNU PO410 and JMI C150, 482 dictionary definitions and 156 practice MCQs through on-demand chunks. No GU7 note edits or new dependencies/media.

Required shell: **3,662,979 bytes raw** and **836,942 bytes estimated gzip**; v128: 3,656,916 raw / 835,467 estimated gzip.

## v130 follow-up

Six new lazy-loaded academic papers across BHU, JNU and JMI add 36,373 words; PO419 independent methodology study support clearly marked, current detailed syllabus unverified. Adds 425 dictionary definitions, 184 original MCQs and ten verified historical Dibrugarh original papers with no fabricated excerpts. Existing GU and DU originals, Dibrugarh uploaded papers and GU7 notes preserved. No new startup dependencies/media.

Required shell: **3,670,840 bytes raw** and **838,673 bytes estimated gzip**; v129: 3,662,979 raw / 836,942 estimated gzip.

## v131 follow-up

Ten additional papers across BHU, JMI and JNU add 61,816 original words in lazy-loaded note chunks. 442 original dictionary terms added. Paper index syllabus links now identify the correct university, distinguish archived JNU syllabi from current course listings, and avoid a misleading GU label. GU7 notes unchanged. No new startup dependencies or media.

Required shell: **3,687,347 bytes raw** and **841,016 bytes estimated gzip**; v130: 3,670,840 raw / 838,673 estimated gzip.

## v132 follow-up

Twelve additional papers across BHU, JMI and UoH add 68,031 original words into on-demand note chunks; UoH current course identity and archived detailed syllabi are distinguished. Added 424 dictionary terms and 292 original practice questions (196 recovered, 96 freshly completed) in lazy chunks. No new startup dependencies/media. GU7 and all existing notes preserved. Native university notice schedule offset refreshed while preserving the 15-minute frequency.

Required shell: **3,714,100 bytes raw** and **844,344 bytes estimated gzip**; v131: 3,687,347 raw / 841,016 estimated gzip.

## v133 follow-up

Eight new paper note sets add 44,914 original words in 32 indexed reader documents. The two BHU papers with retained legacy study extensions now open their actual syllabus groups first and label earlier units separately, without changing saved routes. Batch 017 adds 321 distinct dictionary terms, batch009 adds 149 original MCQs, and Dibrugarh adds 13 authentic source-linked PYQ scans (23 total). All earlier reader documents and GU7 preserved; no extra startup dependency or video downloads.

Required shell: **3,476,555 bytes raw** and **766,959 bytes estimated gzip**; v132: 3,714,100 raw / 844,344 estimated gzip.

The initial bundle no longer includes the full text of 188 verified GU question excerpts, 88 separately labeled uploaded excerpts, or 68 supplementary readings. Their full data are retained byte-for-byte in two on-demand JSON resources; the prior installed worker migrates embedded content to reading cache without network requests. No data is removed. Fresh Home loads neither resource. This is a download estimate, not a device-specific speed promise.

## v134 preparation

Fifty-two further paper-level native study collections, 218 additional reader records, about 273,430 original body words per preparation ledgers. Added 781 dictionary entries and 641 original practice MCQs. Preserve existing note IDs and label unverified detailed syllabi as independent study support. No additional academic bodies in startup cache. Runtime shell remains within the original 4 MB raw / 950 KB gzip budgets; the final measured release figures are recalculated after any remaining UI changes.

Final candidate before browser CI: **3,645,714 bytes raw** and **795,450 bytes estimated gzip**; verified v133: 3,481,246 raw / 768,564 estimated gzip. Documentary library now uses existing app palette and 58 unchanged catalogue records with search, era filters, accurate video-type badges and a single accessible playback dialog. No additional media assets, and no autoplay. Browser CI and deployment pending.

PYQ search now distinguishes full paper codes and exact exam years from partial code or session-year matches; all original source records remain unchanged.

## v135 preparation

Adds eight paper collections (34 native reader records), 60 dictionary terms and 40 original practice questions, all lazy-loaded. Timeline jump navigation scrolls the full era section into view, preserving keyboard focus and preventing the era date range from being clipped. Startup shell: **3,666,309 bytes raw / 798,858 estimated gzip**; prior v134: 3,645,714 raw / 795,450 gzip. Browser CI and actual publication pending.


## v136 preparation

Four new paper collections, 17 reader descriptors, 120 distinct dictionary terms and 40 original practice questions; no upfront body downloads. Thinker dossiers now have a unique history route, so back, forward and refresh preserve the correct reader. Required initial shell: **3,679,215 bytes raw / 801,348 bytes estimated gzip**; verified v135: 3,666,309 raw / 798,858 gzip. Browser CI and Pages verification pending.


## v137 preparation

Four additional academic collections, 16 new on-demand reader records, 28,509 original words; 35 dictionary terms and 40 original MCQs. Required startup shell: **3,688,187 bytes raw / 803,260 bytes estimated gzip**; prior v136: 3,679,215 raw / 801,348 gzip. PYQ navigation restores selected campus, paper, year and filters through Back/Forward/reload using bounded history state; no academic or personal data changes. No new startup dependency. Browser CI and live deployment pending.

## v138 preparation

Adds AMU PLBOMJ7102 (four lazy native readers, 12 independent lessons, 7,699 original words), 40 distinct dictionary terms and 20 original practice questions. Corrects 20 AMU course-register links to explicitly say detailed syllabus unverified; no reader text, existing URLs or other official syllabus claims changed. Required startup shell: **3,692,909 bytes raw / 803,955 bytes estimated gzip**; prior v137: 3,688,187 raw / 803,260 gzip. No new startup dependency. Browser CI and Pages verification pending.

## v139 preparation

Adds two paper-level native study collections, nine reader records, 25 topics and 13,876 original words, 40 distinct dictionary terms and 40 original practice questions. Learn’s visible paper search and semester controls now remain independent of the header’s topic suggestions, preventing hidden filters from discarding cards. All previous notes and source attribution retained. Required startup shell: **3,700,715 bytes raw / 805,329 bytes estimated gzip**; prior v138: 3,692,909 raw / 803,955 gzip. No additional startup dependency or media. Browser CI and deployed Pages verification pending.

## v140 preparation

Adds two native paper collections, nine reader records, 23 topic pages and 15,435 original words, 120 distinct dictionary terms and 40 original practice questions. The AMU 8103 course identity is verified; the detailed official syllabus explicitly covers the 2025–26 cohort, not a verified 2026–27 outline. Existing reader records, theme, notices and Learn search behavior unchanged. Required startup shell: **3,708,442 bytes raw / 806,622 bytes estimated gzip**; prior v139: 3,700,715 raw / 805,329 gzip. No additional startup dependency or media. Browser CI and deployed Pages verification pending.

## v141 preparation

Adds two paper-level native collections, nine reader records, 27 topics and 16,843 original words, 40 dictionary terms and 20 original practice questions. A transient note failure now shows an accessible in-place retry without offering annotation/copy/save tools or changing resume until the note loads. No homepage, previous reader or feed content changes. Required startup shell: **3,711,945 bytes raw / 806,960 bytes estimated gzip**; prior v140: 3,708,442 raw / 806,622 gzip. No new startup dependency. Full browser CI and Pages verification pending.

## v142 preparation

Adds two original syllabus-aligned study collections, ten reader records, 22 topics and 16,182 original words, 40 dictionary terms and 20 original practice questions. Each of the 58 documentary cards now includes its own short, searchable academic study cue in existing collapsed details; media IDs, source links and playback unchanged. No new startup dependency or media. Required startup shell: **3,717,713 bytes raw / 807,782 bytes estimated gzip**; prior v141: 3,711,945 raw / 806,960 gzip. Full responsive CI and Pages verification pending.

## v143 preparation

Four current Dibrugarh paper collections, 20 native readers, 47 topics and 33,500 original authored words; 40 distinct dictionary terms and 20 original practice questions. Mobile Library reference buttons retain focus after activating a category and keep native button-group semantics. Existing design, desktop rail, Home and all prior study records unchanged. No new startup dependency or media. Required startup shell: **3,729,189 bytes raw / 809,487 bytes estimated gzip**; prior v142: 3,717,713 raw / 807,782 gzip. Full responsive CI and Pages verification pending.

## v144 preparation

4 distinct current Dibrugarh Minor paper identities and original collections, 19 dedicated native readers, 45 topic pages, 27,327 original words; 80 distinct dictionary terms and 40 original practice questions. PYQ local paper search no longer combines a hidden header suggestion query, so exact paper/year filters and clearing work as shown. Earlier content, theme, Home and official notice data preserved. Required startup shell: **3,751,842 bytes raw / 812,660 bytes estimated gzip**; prior v143: 3,729,189 raw / 809,487 gzip. No new startup dependency or media; full browser CI and Pages verification pending.

## v145 preparation

4 distinct new Dibrugarh Minor and Generic elective identities, 19 native readers, 45 topics and 25,823 original words; 40 distinct dictionary terms and 20 original practice questions. Full-screen note reader gains modal semantics, focus trapping and opener restoration. Existing theme, Home and preserved official notice data unchanged. Required startup shell: **3,774,883 bytes raw / 816,472 bytes estimated gzip**; prior v144: 3,751,842 raw / 812,660 gzip. No new dependency or media; full browser CI and Pages verification pending.

## v146 preparation

2 distinct Dibrugarh GEC and SEC course identities, 8 native readers, 27 topics and 13,870 original words; 40 distinct dictionary terms and 20 original practice questions. Notice updater retries only a bounded transient timeout once; existing official feed retained, no client-side dependency or media addition. Required startup shell: **3,784,916 bytes raw / 818,254 bytes estimated gzip**; prior v145: 3,774,883 raw / 816,472 gzip. Full browser and independent notice fixture CI plus Pages verification pending.

## v147 preparation

2 distinct Dibrugarh GEC and SEC course identities, 8 native readers, 22 topics and 13,694 original words; 40 distinct dictionary terms and 20 original practice questions. Calendar saves and deletes now preserve separate stale same-origin tab edits and pending session-only edits, with no schema change; existing official feed retained and no new dependency or media. Required startup shell: **3,796,142 bytes raw / 820,227 bytes estimated gzip**; prior v146: 3,784,916 raw / 818,254 gzip. Full responsive browser CI and Pages verification pending.

## v148 preparation

8 separate DIB26 and AMU course identities, 32 native readers, 96 topic pages and 55,189 original words; 40 distinct dictionary terms and 20 original practice questions. Notebook unit labels now reflect actual official and study-extension order without changing existing saved locations; a first-time offline resume opens the first ordered unit, existing reading is preserved. All new academic payloads remain lazy; no new media or dependency, prior official notices and existing academic files retained. Required startup shell: **3,840,368 bytes raw / 827,092 bytes estimated gzip**; prior v147: 3,796,142 raw / 820,227 gzip. Full responsive hosted browser CI and Pages verification pending.

## v149 preparation

Ten distinct course identities, 40 new native reader descriptors, 71 newly authored topic/supplement pages and 38,677 original words. Six verified shared canonical collections are aliased without duplicating their payloads; 24 research-only supplements now have the existing Extra reading slot, preserving their route indices. Notebook personal note/bookmark routes follow their original university and semester; unavailable records remain retained, and labels use real course order. Forty dictionary terms and twenty original practice questions are lazy; no added media or dependencies, prior academic files and notice data retained. Required startup shell: **3,903,413 bytes raw / 832,925 bytes estimated gzip**; prior v148: 3,840,368 raw / 827,092 gzip. Full hosted browser regression and Pages verification pending.

## v150 preparation

Lazy loading preserves all 761 original examBlueprint fields in ten verified immutable campus/cohort chunks. New course summaries remain inline. Fresh Home does not request blueprint chunks, verified explicit reader retry and offline saves include exact resources. Required startup shell: **3,838,992 bytes raw / 831,290 bytes estimated gzip**, compared with v149 3,903,413 / 832,925; no new media or dependencies. Eight new course collections, 40 dictionary terms and 20 original practice questions. Hosted browser and deployment verification pending.

## v151 preparation

Eight signed-current JNU course identities, 32 new native study readers, 96 independent topic pages and 46,454 original words. 80 dictionary terms and 40 original practice questions are lazy. Prior blueprint groups, old saved routes and university notes retained; no new media/dependencies. Required startup shell: **3,887,332 bytes raw / 837,818 bytes estimated gzip**, compared to v150 3,838,992 / 831,290. Hosted browser and deployment verification pending.

## v152 preparation

Eight BHU Research pathway official-syllabus course identities, 32 new native study readers, 96 topic pages and 42,126 original words. 201 new dictionary terms (exact 10,000 total) and 120 original practice questions (5,894 total) are lazy. Prior blueprint groups, old saved routes and university notes retained; no new media/dependencies. Required startup shell: **3,935,604 bytes raw / 844,497 bytes estimated gzip**, compared to v151 3,887,332 / 837,818. Hosted browser and deployment verification pending.

## v153 preparation

Eight BHU verified Minor/vocational identities and 32 original supplemental or native readers. Shared official equivalent units retain immutable canonical lazy revision summaries and both offline paths; no duplicate summary download or duplicated full-course note bodies. 180 original practice questions remain lazy. Dictionary unchanged. RTU revised SEC paper deferred for startup budget; factual metadata-only correction retained. Required startup shell **3,994,850 bytes raw / 853,729 bytes estimated gzip**, compared with v152 3,935,604 / 844,497. Hosted verification pending.

## v154 preparation

Ten new GU II Minor identities and forty original companions (18,755 words), 131 shared exact topic routes with old canonical bodies unchanged, and revised provisional RTU SEC study collection (5,037 words). 180 new practice questions remain lazy; dictionary unchanged. Three Minor-specific inline study summaries avoid incorrectly importing major assessment material. Required startup shell **4,075,503 bytes raw / 862,938 bytes estimated gzip**, versus v153 3,994,850 / 853,729. Necessary catalogue increase for distinct identities; no new media or dependencies. Hosted verification pending.

## v155 preparation

GU Semester 7 has 501 exact original-practice MCQs (184 newly authored, 317 retained mappings) and 400 new original written questions across four major papers; 6,438 global MCQs total. Practice resources are on demand, with written self-assessment, question-only print/PDF and separate post-submit review. Existing navigation is intentionally unchanged while a separate visual redesign is reviewed. No content or personal state is removed. Required startup shell: **4,077,030 bytes raw / 863,358 bytes estimated gzip**, versus v154 4,075,503 / 862,938 (+1,527/+420). Hosted browser, PDF, migration and deployment verification pending.

## v156 visual review proposal (not published)

Direction-sensitive fluid-glass active navigation uses the existing five accessible mobile buttons, current colors, a noninteractive capsule and small native Web Animations keyframes with stretch, squash, overshoot, rebound and interruption continuity. Reduced motion snaps; desktop rail and existing reading/popup behavior are intended unchanged. No added dependency, media or academic data. Required startup shell: **4,082,728 bytes raw / 865,140 bytes estimated gzip** versus v155 4,077,030 / 863,358 (+5,698/+1,782). Hosted actual six-width light/dark frame capture, previous browser and GU practice/PDF/offline tests and owner visual approval required before publication.

## v157 data-only GU practice release preparation

Adds 500 verified dedicated GU Semester I (297 new plus 203 verified mappings), 500 Semester II and 500 Semester IV original-practice MCQ entries. Existing Semester VII 501 MCQs and 400 written remain byte-identical. Global 7,735 MCQs; dedicated GU 2,001 MCQs +400 written. All 6,438 previous global rows and dictionary 10,000 remain unchanged. Lazy MCQ resources +1,593,778 raw / +382,720 estimated gzip; no eager academic files. Prior v156 fluid navigation core/CSS and its actual motion regression preserved exactly. Required startup shell: **4,082,728 raw / 865,140 estimated gzip** versus v156 4,082,728 / 865,140, version marker change only. Hosted full browser, PDF, offline, native animation and deployment verification pending.

## v158 full-app glass and optional Google login review (not published)

The existing color palette and approved fluid mobile navigation remain unchanged. One screen-only material stylesheet refines cards, compact control wells and elevated overlays; readers retain calm opaque text surfaces and reduced-transparency/contrast fallbacks. A tiny PW-specific startup bridge shows a dedicated account landing only for a genuinely fresh homepage or explicit Account route; returning guests and deep links bypass it. The verified separate Google provider is loaded only on the account page (no automatic sign-in or cloud synchronization). Normal guest launch does not fetch the login module, Google SDK or official Google button image. All v157 study assets and user data remain unchanged. Required startup shell: **4,095,339 raw / 869,007 estimated gzip**, versus v157 4,082,728 / 865,140 (+12,611/+3,867), below the existing 4.1MB/950KB bounds. Actual hosted 4-width light/dark screenshots, all prior native-motion and academic/offline tests, signed-out account readiness and owner review are required before publication.

## v159 academic and size release candidate

Adds six independent GU VAC52 resources (4,693 original words), 21 exact GU official label corrections preserving historical saved-title routes, optional DU Semester VII DSE6–9 collections (25,778 words, 47 native topics), and 1,500 GU Semesters III, VI and VIII original practice MCQs. Dedicated GU 3,501 MCQs +400 written; global 9,235 MCQs; dictionary unchanged at 10,000. All previous academic bodies, notice feed, full-app glass, account UI and provider data isolation retained. A narrow print selector restores visible article content without expanding closed disclosure panels. The new data is fetched on demand.

Three first-party scripts receive reversible leading-whitespace-only normalization (exact parser AST, token, comment and line-break/ASI identity and compile verification); same-method startup shell **4,092,421 raw / 871,882 estimated gzip** versus verified v158 **4,095,845 / 869,026** (-3,424 raw / +2,856 estimated gzip). The expansion before normalization was 4,117,744 raw: normalization removed 25,323 bytes without deleting teaching content. Native route and offline path comparison, exact new reader and GU practice loader checks passed; full hosted browser/PDF/offline/migration checks remain required. This is a payload estimate, not a claim of measured faster device loading. The 4.1MB raw/950KB gzip limits are unchanged.

## v160 mandatory Google entry and private opt-in sync (development candidate)

Required UI sign-in replaces optional guest access; static GitHub Pages assets remain public. Google-only account session from Firebase project political-world-study; app content stays free. Sync is separately opt-in and limited to verified study IDs and two preferences, with per-item revision and explicit conflict resolution. No free-text notes, calendar or attendance uploads. Offline restoration uses bounded, pinned public SDK static modules only; no OAuth response cache. Required shell **4,093,250 raw / 872,134 estimated gzip** versus v159 4,092,421 / 871,882 (+829/+252), beneath existing limits. Auth/sync modules and SDK are additional on-demand startup network resources for required sign-in and are not included in shell metric; actual device startup/network and offline restoration must be verified.

The verified-session and sync-journal hardening require a current verified Google ID token; stale account callbacks and deferred write races are covered by synthetic regression. The 107th Amendment academic correction updates 17 existing native pages (two GU7 exact-prefix dated caveats only), five unique generated MCQs/six physical rows and one generated PYQ model-answer field. The previous 249 reader pages, all answer keys, index and total 9,235 questions remain exact. Official Gazette links and the implementation-vs-enactment distinction are retained. All academic changes are lazy except the guarded single inline reader sentence. The hosted full browser and Firestore emulator checks remain required.
