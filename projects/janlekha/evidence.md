# Janlekha · Sources and coverage

[Project overview](../../README.md#janlekha) · [Engineering walkthrough](README.md) · [Election study](#the-myneta-and-adr-study) · [Public funds](#following-public-money)

A person can win an election in 2024, appear in a later parliamentary report and leave office before the next roster check. Each of those records can be accurate. Janlekha keeps the date, scope and unit of each record so a reader can see which question it answers.

The main application snapshot was observed on **22 December 2026**. The election study was checked on **23 December 2026**. Live sources can change after those dates.

## Membership and election history

| Record | What this edition establishes | Evidence |
| --- | --- | --- |
| Lok Sabha | 539 members listed across 543 seats, with four vacancies supported by notices | [Digital Sansad membership](https://sansad.in/ls/members) |
| Rajya Sabha | 232 elected members and 12 nominees listed, with one vacancy out of 245 seats | [Digital Sansad membership](https://sansad.in/rs/members) |
| General election | Winners and party affiliations for 543 seats in June 2024 | [Election Commission notification 308/2024/EPS, pp. 23–38](https://egazette.gov.in/WriteReadData/2024/254573.pdf#page=23) |
| Seat catalogue | Election constituency numbers, names and reservations | [Election Commission of India, 2024 election atlas](https://www.eci.gov.in/EBooks/atlas-2024/files/basic-html/page17.html) |

The application counts roster records. It distinguishes a seat’s reservation from a person’s background. It never infers caste from a seat, surname or place. A conflict between notification and retirement dates in one Rajya Sabha record led to omission of the disputed date while preserving the verified membership.

### Why 543 rows do not mean 543 different winners

The election result is one row per seat. Rahul Gandhi won both [Wayanad](https://egazette.gov.in/WriteReadData/2024/254573.pdf#page=28) and [Rae Bareli](https://egazette.gov.in/WriteReadData/2024/254573.pdf#page=35). The later roster lists [Priyanka Gandhi Vadra for Wayanad](https://sansad.in/ls/members/biography/5836?from=members) and [Rahul Gandhi for Rae Bareli](https://sansad.in/ls/members/biography/4074?from=members). An analysis of winning seats counts both 2024 results. An analysis of people must account for the duplicate winner.

The separate election study reconciled the 543 results with the later roster. **536 seats had the same member, three had a different member and four were vacant.** The historical declaration stays with the person who made it. This check does not reconstruct every intervening by-election or party change.

## The MyNeta and ADR study

The study uses published summaries and an existing report from the Association for Democratic Reforms (ADR) and National Election Watch (NEW). It does not claim a full export of MyNeta profiles. The separate offline reader supports name, seat, state, party and coverage filters. The workbook contains the page references and calculations behind the comparisons.

### Why the financial coverage differs

| Measure | Application profiles | Election study |
| --- | --- | --- |
| Starting population | 539 sitting Lok Sabha members | 543 seats won in 2024 |
| 2024 assets | 536 matched members | 543 seat rows with totals and components |
| Earlier declarations | 204 matched comparisons with 2019 | 206 comparisons with 2019 and eight comparisons with intervening by-elections |
| Liabilities | Three matches in the initial summary | Ten values from the larger table on page 34. The other 533 remain unavailable here. |
| Rajya Sabha finances | No individual history linked | Separate group figures from the November 2026 report |

For the election study, movable plus immovable assets reconciled to the reported total for every seat. Seven rows flag a component that ADR calculated. The report supplies age at filing for every seat. Its age groups agree with the counts calculated from the individual rows.

The workbook shows the amount in rupees and converts totals to crores by dividing by 10,000,000. It calculates the percentage change as `100 × (later assets − earlier assets) ÷ earlier assets` only when both values exist and the earlier value is positive. It preserves the prior election and constituency. The result is a nominal change over that interval.

For the ten available liability rows, the workbook subtracts the main liability amount once. It displays disputed amounts separately. A blank liability cannot support a net-asset calculation. The figures describe declarations at filing and carry no independent audit or present-day valuation.

### A discrepancy worth preserving

[MyNeta’s 2024 election summary](https://www.myneta.info/LokSabha2024/) and the [ADR and NEW report dated 6 June 2024, page 24](https://www.adrindia.org/sites/default/files/Lok_Sabha_Elections_2024_Criminal_and_Financial_background_details_of_Winning_Candidates_Finalver_English%20%281%29.pdf#page=24) both report 251 winning entries with case disclosures. MyNeta shows 169 with serious-case disclosures. The dated report gives 170. The reason remains unverified.

The study keeps both figures with their source versions. The state breakdown follows the dated report because its rows reconcile to that report’s total. Serious cases overlap the broader category. These are counts of winning entries with disclosures. They cannot establish the number of proceedings, a finding of guilt or a current legal outcome.

### Workbook map

| Worksheet | What a reviewer can check |
| --- | --- |
| Overview | Covered populations, percentages, source discrepancies and missing data |
| Winners | Seat, election party, age at filing, asset components, total and evidence pages |
| Earlier filings | Prior election, constituency, reported amounts and nominal change |
| Liabilities | The ten published amounts, disputed figures and the subtraction used |
| Members | The later two-house roster, terms, education, activity periods and member IDs |
| States | State and union territory coverage, later vacancies and financial summaries |
| Parties | Winning seats, reported assets and education and age groups by election party |
| Demographics | Population-specific age, education, asset and gender summaries |
| Disclosures | Aggregate state figures from the June 2024 report |
| Elections | Historical samples for 2009, 2014, 2019 and 2024 with their own denominators |
| Seat changes | Seven Lok Sabha exceptions and the separate Rajya Sabha vacancy |
| Source guide | Publisher, reporting period, date checked, link and interpretation |

### Study sources and reuse

- Association for Democratic Reforms, 2024. [Lok Sabha election highlights](https://www.myneta.info/LokSabha2024/), MyNeta web summary.
- Association for Democratic Reforms and National Election Watch, 6 June 2024. [Lok Sabha winning candidates’ background report](https://www.adrindia.org/sites/default/files/Lok_Sabha_Elections_2024_Criminal_and_Financial_background_details_of_Winning_Candidates_Finalver_English%20%281%29.pdf). The study uses the asset tables on pages 43–77 and the comparison tables on pages 78–109.
- Association for Democratic Reforms and National Election Watch, November 2026 edition. [Rajya Sabha report summary](https://www.adrindia.org/node/100099). The analysis covered 230 of 233 members in its sample. Three affidavits were unavailable. Applying that sample to the December roster would mix different populations.
- Election Commission of India. [Candidate affidavit portal](https://affidavit.eci.gov.in/). Review the original filing against the election, seat, identity and party before relying on a transcription.

The research files remain local for private, non-commercial review. [ADR’s terms](https://adrindia.org/content/adr-terms-use) address citation, publication notice, redistribution and written consent for systematic collection. Janlekha is independent and implies no endorsement by any source.

## Following public money

The Members of Parliament Local Area Development Scheme allows MPs to recommend works. The implementing authorities administer the funds. A recommended amount, allocation limit, sanction, successful payment and recorded completion each describe a different event.

| Evidence | Scope in this edition | Reading rule |
| --- | --- | --- |
| [Ministry reply to Rajya Sabha question 3504, annexures I and II](https://sansad.in/getFile/annex/270/AU3504_AuIFjE.pdf?source=pqars) | 36 states and union territories over three financial years, from 2023–24 to 16 March 2026 | The report groups expenditure by the year of recommendation. The last year is partial. |
| [MPLADS and eSAKSHI dashboard](https://mplads.mospi.gov.in/digigov/dashboard.html) | 759 matched allocation limits across the parliamentary roster | A limit cannot establish release or actual expenditure. |
| Work-level pilot on the same dashboard | North Goa, South Goa, Sikkim and Andaman and Nicobar Islands | The pilot is a small sample. Its amounts must stay separate from national aggregates. |

Across the 108 state-year records, the ministry reported ₹7,832.73 crore of expenditure against ₹10,590.17 crore sanctioned. The ratio describes the selected works and time period. It cannot measure an individual MP’s effectiveness or the percentage of projects completed.

The pilot contains **442 recommendations, 237 sanctioned works and 86 entries in the completion register**. Successful-payment totals were available for 218 sanctioned works. The other 19 remain unknown. Recommendations without reliable work IDs contribute to the reported recommendation totals without forcing a link to a particular sanction.

To check the Sikkim example in the [project overview](../../README.md#janlekha), select the 18th Lok Sabha and Sikkim in the dashboard. Look up `WS/MP013/2024-2025/136719` in the sanctioned works, expenditure and completed works reports. Compare the work ID in each source. Differences between a sanction and a payment require context before drawing conclusions.

## Parliamentary participation

[PRS Legislative Research, MP Track](https://prsindia.org/mptrack) provides the participation and qualification records used for this edition. The local adaptation normalises names, identifiers, dates and percentage displays and retains source attribution under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The extracts end on 3 December 2026. The Lok Sabha window begins on 24 June 2024 or the later start of service. The Rajya Sabha tracker can combine multiple terms from June 2009. Compare dates and roles before comparing counts. Ministers, presiding officers and partial-term members can have different reporting rules.

The match covers 783 members. Attendance is available for 719 and detailed education descriptions for 720. An unavailable attendance value is excluded from a comparison. It never counts as an absence.

## Geography and search limits

The district and assembly index draws from the [2008 delimitation order](https://www.eci.gov.in/Documents/Delimitation/DelimitationofParliamentaryAssemblyConstituenciesOrder-2008%28English%29.pdf) and a [March 2026 notification for Delhi](https://egazette.gov.in/WriteReadData/2026/270683.pdf#page=4). It includes 3,745 assembly segments across 514 parliamentary seats and 528 district headings or election jurisdictions. A historical district name can differ from the present administrative district.

The map uses simplified December 2023 archives of [Survey of India state boundaries](https://github.com/ramSeraph/indian_admin_boundaries/releases/tag/states) and [BharatMaps parliamentary boundaries](https://github.com/ramSeraph/indian_admin_boundaries/releases/tag/constituencies) from the Indian Open Maps project. The build withheld 20 outdated outlines and another 11 that failed a state-alignment check. All 543 seats remain accessible through the list.

PIN examples are limited to `500001`, `600001` and `221001`. The [Hyderabad district list](https://hyderabad.telangana.gov.in/constituencies/) and the [delimitation schedule](https://ceotelangana.nic.in/Delimitation/English.pdf#page=11) illustrate why an administrative district can touch several parliamentary seats. The prototype does not determine a polling station or an exact constituency from a home address.

[Return to the engineering walkthrough](README.md) · [Back to the main README](../../README.md)
