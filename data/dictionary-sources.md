# Political Science Dictionary — first expansion batch
- first-batch.json: 414 newly authored, alphabetically sorted records, each `[term, definition, category]`. Existing app dictionary at v102 has 38 pairs; exact case-insensitive term overlap is zero. Combined count is 452.
- The definitions are original concise summaries (not extracts). Broad topical references consulted for concepts and fact-checking; not citations individually mapped to each term. Standard glossary entries do not purport to resolve contested academic debates or give legal advice.
- The category is optional metadata; existing rendering destructures [term, definition], so these rows can be combined directly, although category filters and paging/lazy-loading would support continued growth.
- Six categories: political theory and philosophy; comparative politics and political institutions; public administration and governance; international relations; Indian polity and constitutional law; research methodology.
- For future expansion deduplicate exact normalized names and synonyms; prefer genuine concepts, institutions, doctrines and methods rather than keyword permutations or mechanically expanded phrases. At scale, external data and a paginated/lazy rendering strategy are advisable.

## References (accessed 23 Dec 2026)
- OpenStax, *Introduction to Political Science* (open educational text), chapters on political science, theory, comparative political institutions, international relations and global governance: https://openstax.org/books/introduction-political-science/pages/preface
- Stanford Encyclopedia of Philosophy, *Republicanism*: https://plato.stanford.edu/entries/republicanism/
- Stanford Encyclopedia of Philosophy, *Original Position* and *John Rawls*: https://plato.stanford.edu/entries/original-position/ ; https://plato.stanford.edu/entries/rawls/
- India, official Constitution (Legislative Department): https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- Parliament of India, Lok Sabha, parliamentary terms: https://sansad.in/ls/about/important-parliamentary-terms ; FAQ: https://sansad.in/ls/faq
- Election Commission of India, institutional mandate: https://www.eci.gov.in/about-eci
- United Nations, full Charter: https://www.un.org/en/about-us/un-charter/full-text ; UN peacekeeping legal mandates: https://peacekeeping.un.org/en/mandates-and-the-legal-basis-for-peacekeeping
- OECD, public policy evaluation: https://www.oecd.org/en/publications/improving-governance-with-policy-evaluation_89b1577d-en/full-report/foreword_914bba8f.html ; decentralization: https://www.oecd.org/en/topics/decentralisation.html
- World Bank, public sector management and institutions glossary: https://databank.worldbank.org/metadataglossary/country-policy-and-institutional-assessment/series
- CIOMS, International Ethical Guidelines, informed consent: https://www.ncbi.nlm.nih.gov/books/NBK614414/

The constitutional and statutory terminology was checked against broad official materials, especially where precise constitutional roles were named. Definitions with legal or theoretical controversy use qualified phrasing. Existing 38 terms were preserved untouched.


---

# Political World Dictionary: expansion batch 002
File: `second-batch.json` (593 newly authored entries, 9,599 definition words). Each row is an alphabetically ordered [term, definition, category] triple. Combined with the original 38 and first-batch.json's 414 entries, the cumulative dictionary will contain 1,045 entries.

## Coverage
- Indian polity and constitutional law: 128
- International relations and global institutions: 124
- Political economy and development: 96
- Comparative politics and political institutions: 90
- Public administration and governance: 85
- India foreign policy and PSIR: 70

## Quality control
- Validated JSON, three string fields, nonempty term/category, original concise definitions, initial capitalization, terminal punctuation, and definition length.
- Exact and normalized uniqueness against all 452 earlier records using Unicode decomposition, removal of punctuation and spaces, and case folding. No term-key overlap and no internal normalized duplicates.
- Removed 119 lower-priority, ambiguous or near-alias entries from the draft, including simultaneous use of delegated and subordinate legislation, institutional liberalism (existing liberal institutionalism), and redundant constitutional-remedy terminology.
- Named institutions use a single entry combining widely used abbreviations with full names where helpful; future batches should treat each abbreviated or full name independently as aliases of that canonical row and avoid adding duplicates.
- Reference materials below were consulted to verify important terminology, distinctions and institutional details, not wholesale source text. Definitions are independently authored and scope qualifications are used where law or theory is contested. References are grouped by subject and not individually mapped to all entries. No claim that every entry was independently verified line by line against an external document. The dictionary is educational, not legal advice.
- Quantities, current officeholders and membership lists were generally omitted to avoid stale claims. Category labels are metadata; no in-app design or repository files were altered.

## Reference materials (accessed 23 December 2026)

### Indian government, Constitution and legislative procedure
- Government of India, Legislative Department, Constitution of India, edition incorporating amendments through the 106th Amendment: https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- Lok Sabha, important parliamentary terms: https://sansad.in/ls/about/important-parliamentary-terms
- Lok Sabha, parliamentary FAQs (financial procedure, questions, privileges): https://sansad.in/ls/faq
- Lok Sabha, questions and answers procedure: https://sansad.in/ls/questions/questions
- Indian Parliament, institutional overview: https://sansad.in/ls/about/introduction

### Comparative politics, public policy and political economy
- International IDEA, *Electoral System Reform and Design*: https://www.idea.int/sites/default/files/publications/electoral-system-reform-and-design.pdf
- International IDEA, *Electoral System Design: The New International IDEA Handbook*: https://www.idea.int/sites/default/files/publications/electoral-system-design-the-new-international-idea-handbook.pdf
- OpenStax, *Introduction to Political Science*, relevant comparative and international politics chapters (background reference): https://openstax.org/books/introduction-political-science/pages/preface
- OECD, development evaluation criteria including relevance, coherence, effectiveness, efficiency, impact and sustainability: https://www.oecd.org/en/publications/applying-evaluation-criteria-thoughtfully_543e84ed-en/full-report/the-six-criteria-their-purpose-and-role-within-evaluation_9b247e09.html
- IMF, economic and financial glossary: https://www.imf.org/en/about/glossary
- WTO, official public glossary: https://www.wto.org/english/thewto_e/minist_e/min99_e/english/about_e/23glos_e.htm
- WTO, overview of agreements: https://www.wto.org/english/thewto_e/whatis_e/tif_e/agrm1_e.htm
- UNDP, Human Development Index measurements: https://hdr.undp.org/data-center/human-development-index

### Global institutions, international law and Indian external relations
- United Nations, Charter: https://www.un.org/en/about-us/un-charter/full-text
- United Nations, principal organs: https://www.un.org/en/about-us/main-bodies
- UNHCR, terminology for refugees, displaced and stateless people: https://www.unhcr.org/glossary
- United Nations, Convention on the Law of the Sea (convention text): https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf
- World Bank Group, five institutions and mandates: https://www.worldbank.org/ext/en/who-we-are/how-we-work
- European Union, institutional law and responsibilities: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=LEGISSUM%3Aeu_institutions
- Council of the European Union, institutional role: https://www.consilium.europa.eu/en/council-eu/
- India's Ministry of External Affairs, parliamentary answer on Neighbourhood First and Act East policies: https://www.mea.gov.in/Images/CPV/LU-157-EN-02-02-2024.pdf
- Ministry of External Affairs, *Encyclopedia of India-China Cultural Contacts*, contextual reference for Panchsheel: https://www.mea.gov.in/images/pdf/India-ChinaEncyclopedia_Vol-2.pdf

Future expansion: continue with political theory and Indian political thought (doctrines, concepts, ideologies rather than bare names), comparative constitutional systems by country, public administration thinkers and models, research-method terminology and regional relations. Preserve exact count and avoid padding with alternate names or duplicated general/specific definitions.

---

# Political World Dictionary: expansion batch 003
File: `dictionary-batch-003.json` (597 original glossary entries; 10,201 definition words; UTF-8 JSON). The combined dictionary contains 1,642 distinct entries after integration: 38 core + 414 batch 001 + 593 batch 002 + 597 batch 003.

## Coverage
- Political theory and philosophy: 146
- Research methodology: 132
- Indian political thought and political history: 115
- International relations and global institutions: 93
- Public administration and governance: 62
- Comparative government and institutions: 49

The expansion emphasizes contemporary theory and the actual student curriculum: Taylor and Kymlicka, Rawls, Sen, Sandel, Young, Fraser, Nozick, Arendt and Foucault; historical Indian statecraft, Gandhi and Ambedkar, caste and regional politics; research design and statistics; Riggs, Simon, Weber, Barnard, Fayol, classical administration; comparative constitutional institutions and IR theory. The entries are concise independently worded definitions, not biographies, keyword stuffing or extracts from course notes.

## Quality control
- Reproducible validation against the **actual current repository snapshot** in the v108 preparation tree, including the 38 starter records in the core JS and both data chunks enumerated in dictionary-index.json.
- Normalization uses Unicode decomposition, removal of punctuation and spaces, and case folding. Zero normalized exact overlaps with the previous 1,045 terms; no within-batch duplicate. Also checks aliases in parenthetical full names or acronyms, avoiding distinct duplicate rows for the same abbreviation; future batches should preserve this discipline.
- Reviewed 734 candidate concepts and retained 597 after excluding lower-priority, peripheral or near-alias terms. Terms such as bureaucratic discretion, red tape, French cohabitation, and rajamandala were excluded where their meanings were already substantially present. Distinct named doctrines or explicitly different theoretical concepts remain separate.
- Every row contains exactly three nonempty string fields, valid UTF-8, sensible sentence capitalization and punctuation, and compact definitions at least 6 words and below 400 characters. All rows alphabetically ordered. The output is data only, with no app or repository modifications.
- References below were consulted as topical verification of selected key concepts and institutional facts. They are not individually mapped to every row. The definitions use original explanatory wording; do not imply that every term has been independently externally cross-checked. Legal terms are for academic revision, rather than legal advice. Security concepts remain non-operational institutional and theoretical definitions.

## References consulted (23 December 2026)

### Political theory
- Stanford Encyclopedia of Philosophy, Authority: https://plato.stanford.edu/entries/authority/
- Stanford Encyclopedia of Philosophy, Aristotle: https://plato.stanford.edu/entries/aristotle/
- Stanford Encyclopedia of Philosophy, Rawls and Original Position: https://plato.stanford.edu/entries/rawls/ ; https://plato.stanford.edu/entries/original-position/
- Stanford Encyclopedia of Philosophy, Equality and Capability Approach: https://plato.stanford.edu/entries/equality/ ; https://plato.stanford.edu/entries/capability-approach/
- Stanford Encyclopedia of Philosophy, Multiculturalism, Citizenship and Recognition: https://plato.stanford.edu/entries/multiculturalism/ ; https://plato.stanford.edu/entries/citizenship/ ; https://plato.stanford.edu/entries/recognition/
- Stanford Encyclopedia of Philosophy, Arendt: https://plato.stanford.edu/entries/arendt/
- Stanford Encyclopedia of Philosophy, Foucault: https://plato.stanford.edu/archives/fall2024/entries/foucault/

### Indian political thought, history and polity
- IGNOU eGyanKosh, state formation and classical Indian thought: https://egyankosh.ac.in/bitstream/123456789/64794/1/Unit16.pdf
- Indian Knowledge Systems, Kautilya’s Arthaśāstra: https://iksindia.org/uploads/ebook/Arthashastra_textbook.pdf
- Government of India-supported Gandhi Heritage Portal: https://www.gandhiheritageportal.org/
- Dr Babasaheb Ambedkar, Writings and Speeches, vol. 1: https://www.drambedkarwritings.gov.in/upload/uploadfiles/files/Volume_01.pdf
- Dr Babasaheb Ambedkar, Writings and Speeches, vol. 9: https://drambedkarwritings.gov.in/upload/uploadfiles/files/Volume_09.pdf
- Government of India, Ambedkar biography and political history: https://drambedkarwritings.gov.in/content/innerpage/about-dr-b-r-ambedkar.php
- Government of India, Constitution, including amendments through 106th Amendment: https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- Government of India, PESA Act 1996: https://www.indiacode.nic.in/bitstream/123456789/1973/1/A1996-40.pdf
- Government of Assam, Assam Accord: https://assamaccord.assam.gov.in/portlets/the-assam-accord
- Government of India, Assam Accord/Bodoland institutional context: https://www.pmindia.gov.in/en/news_updates/cabinet-approves-high-level-committee-to-implement-clause-6-of-assam-accord-several-longstanding-demands-of-bodos-also-approved/

### Social-science methods and public administration
- UN Statistics, National Statistical System handbook: https://unstats.un.org/unsd/dnss/docViewer.aspx?docID=1709
- UN Statistics, household survey design and method standards: https://unstats.un.org/unsd/dnss/docs-nqaf/USA_standards_stat_surveys.pdf
- UN Statistics, survey weights and sample surveys: https://unstats.un.org/unsd/hhsurveys/pdf/chapter_2.pdf
- IGNOU eGyanKosh, administrative thinkers: https://egyankosh.ac.in/handle/123456789/55753
- IGNOU eGyanKosh, public organization and administrative paradigms: https://www.egyankosh.ac.in/handle/123456789/18055
- IGNOU, comparative public administration and Riggs: https://www.egyankosh.ac.in/bitstream/123456789/19171/1/Unit-5.pdf

### Comparative government and IR
- UK Parliament, parliamentary sovereignty and devolution: https://commonslibrary.parliament.uk/research-briefings/CBP-10377/ ; https://commonslibrary.parliament.uk/research-briefings/CBP-8599/ ; https://commonslibrary.parliament.uk/research-briefings/CBP-8883/
- U.S. National Archives, Constitution transcription: https://www.archives.gov/founding-docs/constitution-transcript
- U.S. Senate, legislative procedure glossary: https://www.senate.gov/about/research-tools/glossary.htm
- German Bundestag, constitutional framework and institutional functions: https://www.bundestag.de/en/parliament/function/legal/legal-197642 ; https://www.bundestag.de/en/parliament/function-197608
- French Constitutional Council, constitutional block: https://qpc360.conseil-constitutionnel.fr/constitutional-block
- Swiss government, Federal Council, Federal Assembly and double majority: https://www.ch.ch/en/political-system/government/ ; https://www.ch.ch/en/activities-of-the-swiss-parliament/ ; https://www.ch.ch/en/votes-and-elections/votes/popular-majority-and-majority-of-the-cantons/
- Japan House of Councillors, Constitution and institutions: https://www.sangiin.go.jp/eng/law/tcoj/index.htm ; https://www.sangiin.go.jp/eng/guide/relation/
- United Nations, Vienna Convention on the Law of Treaties: https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf
- UNFCCC, Paris Agreement, NDCs and global stocktake: https://unfccc.int/files/meetings/paris_nov_2015/application/pdf/paris_agreement_english_.pdf ; https://unfccc.int/process-and-meetings/the-paris-agreement/nationally-determined-contributions-ndcs ; https://unfccc.int/topics/global-stocktake/about-the-global-stocktake/frequently-asked-questions-about-the-global-stocktake

---

# Political World dictionary expansion 004

Fourth batch: **474 original entries**, 7,281 definition words, 98,604 UTF-8 JSON bytes. SHA-256: f20625d957df73de4eb1550161f0f30667c5ec61a5dcf1b6c047c4875ab304df. Combined count after integration: **2,116**.

## Coverage

- Research methodology: 146
- Comparative politics and political institutions: 120
- South Asian politics and institutions: 109
- Indian polity and constitutional law: 67
- South Asian regional cooperation and diplomacy: 32

Prior records were read from the v111 preparation checkout based on current published v110 dictionary. The real manifest contained 414, 593 and 597 entries, plus 38 core. Of 554 new candidates, 80 redundant, weak, uncertain-status or article-only duplicates were excluded. Remaining named constitutional provisions carry descriptive concept labels when appropriate. Every new term has an original compact explanation, complete UTF-8 three-string schema, meaningful punctuation and sorted title. Automated normalization and parenthetical alias checks passed against all 1,642 previous rows and within the batch. Topical sources below were consulted to support and verify selected claims; this is not per-term independent external verification. Legal explanations are for academic study, not legal advice, and historical constitutional arrangements are qualified as historical where appropriate.

## References consulted — methods, comparative politics and Indian law

- David Collier, Understanding Process Tracing, original scholarly article: https://www.cambridge.org/core/journals/ps-political-science-and-politics/article/understanding-process-tracing/183A057AD6A36783E678CB37440346D1
- World Bank, Impact Evaluation in Practice (methodological guide): https://documents1.worldbank.org/curated/en/823791468325239704/pdf/Impact-evaluation-in-practice.pdf
- World Bank, DIME research guidance on quasi-experimental methods: https://dimewiki.worldbank.org/Quasi-Experimental_Methods
- American Association for Public Opinion Research, Standard Definitions and response-rate guidance: https://aapor.org/standards-and-ethics/standard-definitions/ ; https://aapor.org/response-rates/
- NIST and SEMATECH, statistical methods handbook: https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm ; https://itl.nist.gov/div898/handbook/quantgal.htm
- SAGE research methods, scholarly encyclopedia entries on measurement, scales and causal models: https://methods.sagepub.com/ency/edvol/embed/encyclopedia-of-evaluation/chpt/measurement ; https://methods.sagepub.com/ency/edvol/embed/the-sage-encyclopedia-of-social-science-research-methods/chpt/scale ; https://methods.sagepub.com/ency/edvol/the-sage-encyclopedia-of-social-science-research-methods/chpt/causal-modeling
- International IDEA, official electoral system design handbook and database: https://www.idea.int/publications/catalogue/electoral-system-design-new-international-idea-handbook ; https://www.idea.int/data-tools/data/electoral-system-design-database
- International IDEA, election administration and electoral justice: https://www.idea.int/data-tools/data/electoral-management-design-database ; https://www.idea.int/data-tools/data/electoral-justice-database ; https://www.idea.int/publications/catalogue/electoral-justice-international-idea-handbook
- Legislative Department, Government of India, official Constitution text, May 2026 edition: https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- India Code, National Green Tribunal Act: https://www.indiacode.nic.in/indiacode/handle/123456789/2025
- India Code, Legal Services Authorities Act: https://www.indiacode.nic.in/indiacode/handle/123456789/1925
- India Code, Right to Information Act: https://www.indiacode.nic.in/indiacode/handle/123456789/17520

# South Asia reference block for dictionary batch 004

141 independently drafted glossary entries (South Asian institutions, constitutional history, diplomacy). Historical constitutions and transitional institutions are specifically marked as such where appropriate; terms are not assertions of present institutional operation. The definitions are academic explanations rather than legal advice. Current officeholders, partisan characterizations, and military operational details are excluded. These sources were consulted for thematic verification; the source list is not an assertion of individual external verification for every term.

- United Nations Peacemaker, Afghanistan Bonn Agreement (original 2001 text): https://peacemaker.un.org/en/documents/agreement-provisional-arrangements-afghanistan-pending-re-establishment-permanent and https://peacemaker.un.org/sites/default/files/document/files/2022/07/afbonnagreementenglish2001.pdf
- Bangladesh Parliament, institutional history and legislative structure: https://www.parliament.gov.bd/about/history and https://www.parliament.gov.bd/
- Comparative Constitutions Project, full constitutional texts archived by publication year: Bangladesh (rev. 2018): https://constituteproject.org/constitution/Bangladesh_2018 ; Bhutan (2008): https://www.constituteproject.org/constitution/Bhutan_2008?lang=en ; Nepal (2015): https://www.constituteproject.org/constitution/Nepal_2015?lang=en ; Maldives (2008): https://www.constituteproject.org/constitution/Maldives_2008?lang=en .
- National Assembly of Pakistan, institutional history and constitutional materials: https://www.na.gov.pk/en/content.php?id=75 and https://www.na.gov.pk/en/downloads.php .
- Parliament of Sri Lanka, constitutional instruments and amendments: https://www.parliament.lk/en/constitution-main ; https://www.parliament.lk/en/constitution-amendments-upto-the-seventeenth-amendment ; https://www.parliament.lk/en/learn/how-parliament-works/constitutional-council
- SAARC Secretariat, charter, conventions, agreements (compiled primary treaty texts): https://saarc-sec.org/index.php/resources/publications/65-compilation-of-saarc-charterconventionsagreements-1985-2016/file ; original SAFTA agreement https://www.saarc-sec.org/medias/AgreementOnSouthAsianFree_2026_05_11_03_49_45.pdf ; SARSO founding agreement https://www.saarc-sec.org/index.php/resources/agreements-conventions/37-agreement-on-the-establishment-of-south-asian-regional-standards-organisation/file
- World Bank, Indus Waters Treaty and Permanent Indus Commission: https://www.worldbank.org/en/brief/2018/07/11/fact-sheet-the-indus-waters-treaty-1960-and-the-world-bank ; World Bank overview of South Asian transboundary river cooperation https://www.worldbank.org/en/events/2023/10/31/flowing-waters-harnessing-transboundary-rivers-in-south-asia
- Ministry of External Affairs, primary India-Bhutan Friendship Treaty: https://www.mea.gov.in/Images/pdf/india-bhutan-treaty-07.pdf ; India-Pakistan Simla Agreement: https://www.mea.gov.in/Portal/LegalTreatiesDoc/PA72B1578.pdf ; parliamentary answer on India-Bangladesh Land Boundary Agreement: https://www.mea.gov.in/Images/attach/lu2722_new.pdf ; India-Sri Lanka Maritime Agreement signed in 1974: https://www.mea.gov.in/images/pdf/rti_aladigurusamy_80014_v1.pdf
