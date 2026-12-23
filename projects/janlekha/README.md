# JANLEKHA · Engineering walkthrough

[Back to the project overview](../../README.md#janlekha) · [Evidence and coverage](evidence.md) · [Validation](#what-the-tests-covered) · [Release checklist](#before-public-release)

Janlekha brings together records about members of both houses of India’s Parliament. Its central design choice is to keep the **person**, **seat**, **term**, **election result** and **source document** separate. A later change of office should never move an earlier financial declaration to the new representative.

This case study describes the local review build tested on 22–23 December 2026. The application source, data, generated site and unpublished editorial material remain outside this documentation branch.

## What the application contains

| Part of the prototype | Reader experience |
| --- | --- |
| Home and representative search | Browse national totals with dates and coverage. Search English names, available Hindi labels, spelling variants and selected local place names. |
| Directory and profiles | Filter by house, state, party and nomination. Follow a profile to parliamentary service, education, financial declarations and available public works. |
| Map and geography | Switch between state and constituency views. Inspect representation and regional spending. A keyboard-accessible seat list covers places with missing geometry. |
| Compare | Place two to four members side by side. Check whether their service windows and roles make a comparison meaningful. |
| Public funds and projects | Select a recommendation year, inspect state totals, then look up pilot works by ID. Open an individual record to see the responsible authority and dated events. |
| Legal records, investigations and promises | View reviewed events in time order when approved evidence exists. Empty states identify gaps. No individual findings are approved in this edition. |
| Research, methodology and data | Read worked explanations of spending periods and attendance exclusions. Inspect source descriptions, the coverage register and the attributed PRS adaptation in the local build. |
| Corrections | Prepare a correction with a record reference and supporting source. The reader decides whether to submit the draft. |

## How records reach the interface

```mermaid
flowchart TD
    A["Permitted official records and research reports"] --> B["Python adapters and evidence references"]
    B --> C{"Do identity, date and total checks pass?"}
    C -->|No| D["Hold for reconciliation"]
    C -->|Yes| E["Versioned SQLite records"]
    E --> F["Candidate data for the application"]
    G["Sensitive claims and proposed corrections"] --> H{"Researcher and editor approve this version?"}
    H -->|No| I["Keep in the private review queue"]
    H -->|Yes| F
    F --> J["Review changes, source permissions and coverage"]
    J --> K["Build static pages and run browser tests"]
    K --> L["Local review build"]
```

A successful build produces a local preview. It has no authority to approve a sensitive record or publish a site.

### Collection and matching

1. **Check the source.** Record the issuing body, publication date if available, retrieval date, exact table or page and permission to retain the material. Use authorised exports or manual checks when automated access is unavailable.
2. **Keep identifiers in context.** Member IDs include the house. Election keys include election year, state code and parliamentary constituency number. Assembly mappings also carry their source year.
3. **Resolve spelling differences.** A secondary record must agree with the house, state or nomination, relevant seat and a unique name match. An explicit spelling exception records both the source label and expected target. Ambiguous matches stay out.
4. **Reconcile changes.** A missing person on a new roster triggers a check against notices. A disappearance alone cannot determine whether the person resigned, died, retired or changed office.
5. **Keep the last good snapshot.** A failed database import rolls back the transaction and records the failure. A new observation can supersede an old value without erasing the prior version.

### Storage and calculations

SQLite stores membership and terms, election returns, geography, reported assets, activity, scheme accounts, projects, source references and ingestion history. It also tracks the latest version of each record and which import introduced a change.

The importer stores state totals and declared assets in whole rupees. It keeps account limits, sanctioned work amounts and payments in integer paise where the source has fractional rupees. Display code converts paise to rupees once. Missing amounts remain null, including when a payment record cannot be matched.

The editorial desk uses a separate local database. Draft allegations, unapproved promise assessments, raw source files and reviewer notes remain outside the website. A reviewer must check the generated JavaScript as well as visible downloads because the browser bundle can contain data.

### Interface and build

| Technology | Role in the project |
| --- | --- |
| Python | Source-specific adapters, PDF and CSV processing, matching, validation, refresh checks and editorial tools |
| SQLite | Transactional imports, normalized records, evidence links and changes between snapshots |
| React and strict TypeScript | Search, profiles, comparisons, interactive charts and accessible controls |
| SVG and GeoJSON | Historical boundaries with a list alternative. The browser requests geometry when the map opens. |
| Bun | Type checks, tests and the build that creates direct entry points for static hosting |
| Playwright and axe-core | Browser flows, keyboard navigation, responsive layouts and automated accessibility checks |

Search and filtering run in the browser. Reading the prepared data requires no account or paid API. External evidence links need a network connection. A separate single-file edition lets reviewers explore the site offline.

The build stages the generated tree, checks a manifest for unexpected edits and limits replacement to the Janlekha subdirectory. The separate blog keeps its existing posts and assets. The local integration adds a project link to the blog homepage. That integration has not been deployed.

## Implementation history

| Phase | Implemented locally | Remaining work |
| --- | --- | --- |
| 1. Source audit and architecture | Checked availability, formats, use restrictions, dates and identifiers. Built a single-member prototype and a versioned storage model. | Recheck access and reuse rights for each new edition. |
| 2. Parliamentary directory | Expanded to both houses, separate nominee records, vacancy notices and 2024 election returns. | Extend earlier terms, party changes and by-election histories with primary sources. |
| 3. Finances and activity | Linked declared assets, parliamentary participation, state-level MPLADS totals and a work-level pilot. | Expand individual work coverage, payment evidence and financial histories. |
| 4. Legal and investigation records | Built distinct status histories, response fields, private review and rejection checks. | Verify each proceeding, subsequent order, appeal and response before publication. |
| 5. Promise tracking | Built evidence fields for the original statement, responsible authority, jurisdiction, deadlines and progress. | Review the original context and implementation evidence for each proposed entry. |
| 6. Exploration and research | Added map navigation, comparisons, research explainers, source notes and corrections. | Replace outdated geography, broaden local search and test further languages. |
| 7. Release preparation | Generated the static review site and offline edition, defined checks and exercised the blog integration locally. | Complete editorial, licensing, accessibility and deployment review. |
| Election research supplement | Produced a 12-sheet workbook and an offline reader. Reconciled 2024 winners with a later roster. | Resolve conflicting summary counts and verify further declarations where access permits. |

## Editorial decisions and corrections

A researcher checks identity, jurisdiction, source date and the original wording. For legal material the review covers the latest operative order, connected proceedings, acquittals, dismissals, appeals and the representative’s response. An investigation, filed allegation and court ruling have distinct statuses.

A promise needs an attributable statement, the authority responsible for delivery, the area affected, any deadline and evidence of implementation. An individual MP’s commitment remains separate from a party manifesto or a government programme. If progress cannot be verified, the record stays unresolved.

The researcher and editor record separate decisions for the same version. Either can reject it. Changed evidence requires a new review. The local desk records reviewer identifiers, so the editor must independently verify who made each decision. Later corrections should be visible alongside the original finding.

Please keep private addresses, identifiers, unpublished allegations and raw evidence out of public issues. For a documentation error, identify the section, explain the discrepancy and link to the relevant public source.

## What the tests covered

The following results apply to the December review copies. They describe local checks and do not imply a hosted CI run, a live data feed or accessibility certification.

| Check | Result and scope |
| --- | --- |
| Data pipeline | 45 Python tests passed, including membership, election joins, financial reconciliation, geography, rollback and editorial review. |
| Frontend | Strict TypeScript checks and three client test suites passed. |
| Browser and accessibility | 40 automated axe checks covered phone and desktop views, both themes and key navigation flows. Manual screen-reader testing remains open. |
| Static site | The release test checked 1,905 HTML entry points and their base paths. It exercised the blog layout, a download, a financial calculation and a correction draft without sending it. |
| Research workbook | All 12 sheets reopened. Checks covered 11 filterable tables, 6,340 formula cells and 3,843 saved link formulas. In-memory edits tested recalculation and missing liabilities. The checks verified stored targets. External pages may change. |
| Offline reader | Tests opened all 543 seat rows and 783 roster entries. Filtering, vacancy and successor handling, detail views and keyboard-accessible controls were checked at desktop and phone widths. |

## Refresh and release

The local implementation includes a checks workflow and a read-only refresh workflow. The latter requests a daily check at 03:17 UTC and supports manual review tasks for new publications. It stages change reports for review. A scheduled check cannot approve a claim, update the live roster or deploy the application. These workflows remain outside this documentation branch.

### Before public release

- Recheck official rosters, vacancy notices, corrections, source dates and each geographical exception.
- Confirm reuse rights for every dataset, map, illustration and export. Check the compiled bundle and Git history for restricted material.
- Complete independent editorial and applicable legal review. Verify how people can respond to a claim or request a correction.
- Test keyboard and screen-reader navigation, slow connections, both themes and direct links under the GitHub Pages project path.
- Build a clean release from the current Pages source and only the material cleared for publication. Test the existing blog and prepare a rollback before requesting approval.

[Read the source and coverage guide](evidence.md) · [Return to the engineering blog README](../../README.md)
