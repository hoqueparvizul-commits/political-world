# Political World: official notice refresh

This updater is configured to run on GitHub Actions independently of ChatGPT and a reader’s device. It is intended for the public Political World repository’s `main` branch. It checks selected official indexes at minutes 11, 26, 41 and 56 UTC, and has a manual dry run that does not commit. It verifies and commits only new public notice metadata to the existing `data/university-notices.json`. It requires no personal access token, external service secret, notification permission, or Pages setting change.

## What it can see

- Gauhati University: the official admissions notice list and academic record cards. The main examination and results URLs currently expose links rather than reliable HTML notice rows and are probe-only.
- Rabindranath Thakur Vishwavidyalaya (RTU Assam): static official general/exam notice and results rows.
- Dibrugarh University: the public notifications category through the same public JSON API used by the verified university website, linked back to the official university posts. No scraping of a logged-in portal. Only its public notifications category is included.
- University of Delhi: dated items in the official general notifications view. The separate examination site returned HTTP 503 in the sampled session and is probe-only.
- Jawaharlal Nehru University: dated document links in the official notices table.
- Banaras Hindu University: dated individual public notices in the university admissions subdomain. The separate general index was unavailable in the sampled session; its probe does not publish.
- University of Hyderabad: narrowly matched admissions headlines in the official academic office's spotlight list. These lack reliable publication metadata, so they remain explicitly undated.
- Jamia Millia Islamia: dated Controller of Examinations notice details.
- Aligarh Muslim University: current-session notices in the official Controller of Examinations' Notices & Updates section. No synthetic publication date.

A fixture replay of snapshots captured from the public sources produced eligible titles from all nine campuses and 38 novel candidates against the existing 41-row feed on 24 December 2026 (IST). These findings establish working extraction at this snapshot, not guaranteed coverage of every category, subdepartment, archive, login-gated result, or future redesign. Official source links already in the app are preserved. No source-specific claim of completeness is made.

## Safety, privacy and correctness

Sources are fixed and narrowly allowlisted. The job accepts defined row shapes and unique item links, skips navigational text and disallowed document paths/hosts, and does not read linked PDFs, student tables, or accounts. It extracts official titles only and writes a neutral instruction to check applicability, dates and revisions at source. It rejects recipient lists, personal data patterns, implausible dates, unrelated content and unrecognised markup. Individual names can appear in publicly titled events; do not add any student or sensitive records to the generator.

Timestamps named `published` come from explicit posted/publication fields; recognised undated rows use null. `observedOn` is the actual date the scraper first added a headline (IST), never a publication date. `checkedOn` is retained for compatibility and changes only when the feed itself changes, not after every successful check. The workflow's per-source summary records each actual run and why specific sources were skipped. It does not write status files to main when no records change. Existing hand-verified records are retained, even if the corresponding source is temporarily unavailable. Only automated history beyond 250 generated records per campus is rotated. Cached older records remain readable while sources are temporarily unavailable.

## Deployment and validation

1. Add the workflow and both Python scripts to main through the normal repository process. Verify Actions has repository permission to write the data file. If branch protection blocks the token, the job must fail without forcing, changing protections, or switching Pages settings.
2. Run **Refresh official university notices → Run workflow** with publish unchecked. Review the per-source summary before permitting a publishing run.
3. The app should request the public raw branch feed while online, then fall back to its same-origin packaged feed. Only the app integration requires a normal Pages publish. Later feed-only workflow commits using the default token do not trigger a Pages build, and no Pages build is needed to serve the raw JSON. Confirm CORS and the same site, and test offline fallback. This patch deliberately excludes app code and Pages configuration.
4. Use the single concurrency group. If another commit wins the push race, no files are overwritten; the next schedule works from latest main. Every generated commit contains only the feed.

Run the tests from the repo root: `python .github/scripts/test_refresh_notices.py`. Read-only live run: `python .github/scripts/refresh_notices.py`. The optional fixture and as-of inputs are dry-run only. Source errors and schema drift do not create new items. Fix selectors using snapshots and negative as well as positive fixture tests. Do not publish examples as real notices.

GitHub scheduling is best-effort: runs can be delayed or dropped, and public repository schedules may be automatically disabled after 60 days without repository activity. GitHub's raw endpoint advertised a browser/CDN max-age of 300 seconds in validation, so do not promise real-time delivery. This is a continuously recurring checker, not a device push notification service. See [Actions schedule behavior](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) and [GitHub token behavior](https://docs.github.com/en/actions/concepts/security/github_token).

2026-12-24 IST: The workflow is active, validated workflow dispatch succeeds, but native scheduled events had not yet appeared in history. Following GitHub’s [troubleshooting guidance](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows), the cron offset was refreshed while preserving the 15-minute frequency. A separate scheduled health check serves as a backup only when the last successful refresh is overdue. Actual native execution must still be verified.

### 25 December 2026: bounded transport-timeout retry

The public RTU general and results indexes returned recognised official HTML on one direct check and transport timeouts on a subsequent check. The updater retries the same allowlisted endpoint exactly once after one second only for a connection/read timeout, and declines the retry if the first operation took over 13 seconds (existing 12-second request timeout; workflow remains capped at eight minutes). HTTP denials, rate limits, other transport errors, redirects, invalid content/schema, and unrecognised/dynamic layouts are not retried. Regression tests replay an actual already-retained dated RTU results row and require duplicate exclusion, no extra notices, no retry for denial, and stop after the second timeout. The Dibrugarh HTML portal remains dynamically rendered and its public API may be temporarily unavailable; the officially documented BHU general notice page returned only client-side template placeholders. These limitations are not evidence of no new notices. The unchanged feed retains all previously verified notices.
