# Saketh Solomon — Personal Engineering Blog

I write about building software, contributing to open source, and what I learn from AI, machine learning and robotics projects.

[Read the engineering blog](https://sakethalladaaa.github.io/sakethallada.github.io/) · [Janlekha project notes](projects/janlekha/README.md) · [Sources and coverage](projects/janlekha/evidence.md) · [Run the blog locally](#run-the-blog-locally)

## JANLEKHA

**Know Your Representative. Track Their Promises. Follow Public Money.**

Janlekha is an independent, non-partisan research project about India’s Parliament. It helps a reader find who represents a place, examine what the representative disclosed at election time, and follow the public records behind a local development project.

**If an MP recommended a project in my area, was the work approved, paid for and completed?** The records for those steps come from different tables. Janlekha brings them together and shows the evidence for each step, including the gaps.

> **Project status — local review build, 22–23 December 2026.** This repository documents the working prototype and its tests. The public blog is live. The Janlekha application, research workbook and offline reader remain in local review. This documentation does not contain the application bundle, source datasets or private editorial records.

### What a reader can do

| Question | How Janlekha helps |
| --- | --- |
| Who represents my area? | Search by MP, state, parliamentary seat, assembly segment or a documented district name. When a district overlaps several seats, choose from the matches. |
| Who held this seat after the election? | Compare the June 2024 election result with a dated parliamentary roster. A vacancy or a new member stays separate from the original winner’s record. |
| What did the winner declare? | Inspect movable and immovable assets, the total, available liabilities and earlier declarations. Follow the report link to check the figures. |
| What happened in Parliament? | Review attendance, questions, debates and private member’s bills alongside service dates and roles. Compare two to four MPs without a composite score. |
| Where did public money go? | Explore regional figures under the Members of Parliament Local Area Development Scheme (MPLADS). In the pilot areas, open a work record to compare sanction, payments and completion. |
| How are disputed claims handled? | Check the evidence labels, review process and corrections policy. Sensitive records require separate decisions from a researcher and an editor. |

### A walk through the prototype

1. **Start with a place.** Searching for `500001` brings up the Hyderabad district example. The reader can examine Hyderabad, Secunderabad and Malkajgiri. The PIN alone cannot determine a parliamentary seat.
2. **Open a representative.** A profile brings together the parliamentary term, party, seat, available education details and activity. Each section explains the period it covers. The directory also lists nominated Rajya Sabha members separately.
3. **Check a project.** In Projects, search for Sikkim work `WS/MP013/2024-2025/136719`. The records show a sanction of ₹20,00,000, successful payments of ₹19,99,677 and a separate completion entry. The payment figure alone cannot establish completion. [MPLADS dashboard](https://mplads.mospi.gov.in/digigov/dashboard.html)
4. **Check the source.** Open the cited report or portal and compare its date, geography and unit with the displayed figure. If something looks wrong, the correction form prepares a draft for the reader to inspect before sending.

### What the December snapshot covers

| Area | Coverage in the local review build |
| --- | --- |
| Parliament | 783 sitting members observed on 22 December 2026. The Lok Sabha had 539 members and four vacancies. The Rajya Sabha had 244 members, including 12 nominees, and one vacancy. |
| Elections | 543 Lok Sabha results from 2024. One candidate won two constituencies, so these are seat results. |
| Geography | All 36 states and union territories, 543 searchable Lok Sabha seats and 512 historical constituency outlines. The remaining 31 seats are available in the list. |
| Parliamentary activity | 783 matched PRS records through 3 December 2026, including 719 attendance values and 720 detailed education descriptions. |
| Affidavits | The application links 536 sitting Lok Sabha members to 2024 financial summaries. A separate election study covers all 543 winning seats. |
| Public funds | 108 state and financial-year records and 759 matched allocation limits. The detailed pilot covers 442 recommendations, 237 sanctioned works and 86 completion entries across four constituencies. |

These figures describe a dated observation. The [evidence guide](projects/janlekha/evidence.md) explains the source, period and denominator for each measure and why the app and the election study have different totals.

### What the numbers mean

- **Affidavits are self-declarations.** They describe what a candidate reported at filing. A change in reported assets alone cannot establish wrongdoing.
- **Public funds move through several stages.** MPs recommend works. Authorities administer the scheme. An allocation limit, a sanctioned amount and a payment answer different questions.
- **Missing values stay unknown.** A blank liability, attendance or payment field does not become zero. A missing seat outline does not remove the constituency from search.
- **Disclosures and court findings are separate.** The legal, investigation and promise registers have working review tools. No individual cases, agency findings or promise verdicts have cleared the publication process in this edition. An empty register says nothing about a particular MP.

### How I built it

Python adapters read permitted reports and structured exports. The pipeline checks identifiers, dates and totals, then stores versioned observations in SQLite. React and TypeScript power the searchable interface. Bun generates static entry pages that can sit alongside the blog. The local build supports direct profile links, a keyboard-accessible map alternative and an offline review copy.

The project also includes a separate **MyNeta and ADR research study**. A searchable offline reader and a 12-sheet workbook let reviewers compare election disclosures with later membership, follow report-page references and inspect conflicting source counts. The [research notes](projects/janlekha/evidence.md#the-myneta-and-adr-study) explain how the figures were reconciled.

**Read the [engineering walkthrough](projects/janlekha/README.md)** for the system design, implementation history, validation results, review workflow and remaining release work.

## Engineering journal

- [My First Serious Open-Source Engineering Journey](posts/apicurio-registry-journey.html)
- [Why I’m Starting This Engineering Blog](posts/building-in-public.html)

## Run the blog locally

This branch contains the original static blog. Open [index.html](index.html) directly or run the following command from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). This previews the blog files in your checkout. It does not launch Janlekha.

## Updating the blog and GitHub Pages

For the original blog layout, add an HTML file under [posts](posts/) and link it from the Writing section of [index.html](index.html). Preview the page and check its links before requesting review.

The repository’s default branch is `main`. GitHub Pages currently serves [the docs directory on the blog branch](https://github.com/sakethalladaaa/sakethallada.github.io/tree/codex/sakeths-blog/docs). Changes to this README leave the published site untouched. Any future Janlekha release requires a separate review of the application, source permissions and generated files.
