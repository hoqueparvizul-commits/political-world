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

---

# Political World dictionary expansion batch 005

**507 original new entries**; 7,662 definition words, 109,735 bytes; SHA-256 a08017c0be115593790b4d6686d88fc69e9e4e17ea83e1bb056b9f6877dfb2a6. Projected total 2,623 including all 2,116 existing terms.

## Coverage
- Political sociology and communication: 119
- Public administration and governance: 107
- Human rights and international law: 83
- African comparative politics and political history: 60
- Environmental politics and global governance: 48
- Latin American comparative politics and political history: 43
- African regional governance: 25
- Latin American regional governance: 22

Quality review excluded 70 of 577 draft entries, primarily overlaps with existing concepts, weak compound labels, synonyms, and a nonstandard treaty label. The validator compares against the four actual indexed batches plus 38 inline entries, and confirms zero normalized duplicates and zero parenthetical alias collisions. Definitions are original, concise, alphabetized and educational, not legal advice. Treaty descriptions concern their functions, not claims about all countries' membership or present compliance. Historical institutions are dated or identified as historical. The grouped topical references support selected facts and concepts; do not infer that every entry was independently externally verified.

## References consulted
Political sociology and communication:
- OpenStax, introductory political science, participation and opinion: https://openstax.org/books/introduction-political-science/pages/5-summary ; political socialization: https://openstax.org/books/introduction-political-science/pages/6-1-political-socialization ; political culture and socialization key terms: https://openstax.org/books/introduction-political-science/pages/6-key-terms
- OpenStax, Introduction to Sociology, collective behavior and social movements (chapter 21): https://assets.openstax.org/oscms-prodcms/media/documents/IntroductionToSociology2e-OP_tbTLqMj.pdf
- OpenStax, public opinion: https://openstax.org/books/american-government-4e/pages/6-1-the-nature-of-public-opinion

Public administration:
- OECD Directorate for Public Governance, procurement, regulation, integrity and digital government: https://www.oecd.org/en/about/directorates/directorate-for-public-governance.html
- OECD public integrity recommendation (official instrument): https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0435
- OECD Public Integrity Handbook, participation: https://www.oecd.org/en/publications/oecd-public-integrity-handbook_ac8ed8e8-en/full-report/participation_4dc32420.html
- OECD Open Government for Stronger Democracies, legal and regulatory framework: https://www.oecd.org/en/publications/open-government-for-stronger-democracies_5478db5b-en/full-report/component-6.html

International human rights and labour:
- UN human rights treaty framework: https://www.un.org/en/global-issues/human-rights
- OHCHR, UN human rights treaty system and core treaty bodies: https://www.ohchr.org/Documents/Publications/FactSheet30Rev1.pdf
- UN General Assembly resolution adopting the Convention on the Rights of Persons with Disabilities: https://mandates.un.org/mandate/A/RES/61/106
- ILO Declaration on Fundamental Principles and Rights at Work: https://www.ilo.org/declaration/thedeclaration/lang--en/index.htm
- ILO international labour standards conventions, protocols and recommendations: https://www.ilo.org/international-labour-standards/conventions-protocols-and-recommendations
- ILO social dialogue and tripartism: https://www.ilo.org/socialdialogue

Environmental governance:
- UNEP global environmental commitments and treaty overview: https://www.unep.org/en/what-we-do/environmental-law-and-governance/global-environmental-commitments
- UNEP regional seas-related multilateral environmental agreements: https://www.unep.org/en/what-we-do/ocean-seas-and-coasts/regional-seas-programme/regional-seas-related-multilateral
- UNEP indicator on multilateral environmental agreements (chemical and waste treaties): https://www.unep.org/en/indicator-1241
- UNFCCC Kyoto Protocol: https://unfccc.int/process-and-meetings/the-kyoto-protocol
- UNFCCC Adaptation Fund: https://unfccc.int/Adaptation-Fund
- UNFCCC climate finance arrangements: https://unfccc.int/resource/bigpicture/

# African and Latin American reference block for dictionary batch 005

150 independently drafted political science terms on comparative African and Latin American politics, national constitutional development, regional organizations, political traditions, independence and democratization. Historical terms describe institutions in their named setting and period rather than asserting current institutional operation. The sources below support the thematic and institutional checks; this list does not imply an individual external check for every definition. Contemporary membership counts and officeholders deliberately omitted.

## Africa
- African Union: foundational act and institutional overview https://www.au.int/en/constitutive-act ; https://au.int/en/overview ; Pan-African Parliament https://www.au.int/en/pap ; Peace and Security Council https://www.au.int/en/psc ; African Peer Review Mechanism https://au.int/en/aprm ; human rights and legal organs https://www.au.int/en/legal-organs
- African Commission on Human and Peoples' Rights: Charter text https://achpr.au.int/en/charter/african-charter-human-and-peoples-rights ; Maputo Protocol statement and implementation https://achpr.au.int/en/news/press-releases/2026-07-14/press-statement-23rd-anniversary-adoption-maputo-protocol ; AU rights mechanism context https://achpr.au.int/sites/default/files/files/2026-10/eng2nd-joint-forum-special-mechanisms-report.pdf
- ECOWAS: revised treaty https://www.ecowas.int/wp-content/uploads/2022/08/Revised-treaty.pdf ; institutional mandate https://www.ecowas.int/basic-information/
- South African Department of Justice: 1996 Constitution and parliamentary chapter https://www.justice.gov.za/legislation/constitution/ ; https://justice.gov.za/legislation/constitution/chp04.html ; Chapter Nine institutional overview https://justice.gov.za/jt/jt-202603.html
- Kenya Law Reform Commission: constitutional Senate role https://klrc.go.ke/index.php/constitution-of-kenya/121-chapter-eight-the-legislature/122-part-1-establishment-and-role-of-parliament/264-96-role-of-the-senate ; revenue allocation https://klrc.go.ke/index.php/constitution-of-kenya/146-chapter-twelve-public-finance/150-part-4-revenue-allocation/386-217-division-of-revenue
- Comparative Constitutions Project, archived constitutional text of Nigeria https://www.constituteproject.org/constitution/Nigeria_2023
- UN General Assembly primary decolonization resolution https://digitallibrary.un.org/record/662085?ln=en ; UN peace operations on Namibia's democratic independence process https://peacekeeping.un.org/en/special-representative-of-the-secretary-general-for-namibia-1978-1989 ; UN historical Namibia mandate https://dppa.un.org/en/united-nations-high-commissioner-for-namibia-1967-1988

## Americas
- Organization of American States, founding Charter text https://www.oas.org/en/sla/dil/inter_american_treaties_A-41_charter_OAS.asp ; Inter-American Democratic Charter https://www.oas.org/en/democratic-charter/pdf/demcharter_en.pdf ; Commission and Court legal system overview https://www.oas.org/en/iachr/jsForm/?File=%2Fen%2Fiachr%2Fmandate%2Fbasics%2Fintro.asp
- MERCOSUR: foundational documents and protocols https://www.mercosur.int/en/documents/founding-texts ; institutional structure https://www.mercosur.int/en/about-mercosur/organizational-chart ; official integration objectives https://www.mercosur.int/en/about-mercosur/objectives-of-mercosur ; Ouro Preto Protocol historical overview https://www.mercosur.int/ouro-preto-30-anos-do-marco-historico-que-consolido-al-mercosur
- Comparative Constitutions Project, archived constitutional texts: Bolivia (2009) https://www.constituteproject.org/constitution/Bolivia_2009 ; Cuba (2019) https://www.constituteproject.org/constitution/Cuba_2019

---

# Political World dictionary expansion 006

**477 original new terms**, 7,844 definition words, 109,333 UTF-8 bytes. SHA-256 68c55aa56199ed3786472daf433c0b4f15a442db45317192c403bdacc79943cc. Projected cumulative count: **3,100** from the previous 2,623.

## Coverage
- Political theory and philosophy: 161
- International political history and diplomacy: 130
- Southeast Asian comparative politics and political history: 56
- East Asian comparative politics and political history: 53
- Oceania comparative politics and constitutional development: 32
- Political theory and political analysis: 28
- Asia-Pacific regional institutions and diplomacy: 17

The focus is political thought and ideologies, historically significant agreements, regional institutions and foundational comparative/system theories. No weapon specifications, operational advice, current officeholders, or extensive attack details are included. Historical and legal institutions are contextualized, not presented as legal advice. The validator compared all 2,623 existing rows (38 inline plus five indexed chunks) and excluded 54 of 531 candidates as prior terms, near aliases, weak compounds or nonessential concepts. All remaining terms pass normalized exact and parenthetical alias uniqueness checks and definitions use original concise wording. Grouped authoritative and academic sources support selected claims and conceptual context; they are not a claim of individual external verification for each term.

## Political thought references consulted
- Stanford Encyclopedia of Philosophy, Ancient Political Philosophy: https://plato.stanford.edu/entries/ancient-political/
- SEP, Aristotle's Political Theory: https://plato.stanford.edu/entries/aristotle-politics/
- SEP, Hegel's Social and Political Philosophy: https://plato.stanford.edu/entries/hegel-social-political/
- SEP, Locke's Political Philosophy: https://plato.stanford.edu/archives/sum2026/entries/locke-political/
- SEP, Hobbes's Moral and Political Philosophy: https://plato.stanford.edu/archives/spr2024/entries/hobbes-moral/
- SEP, Rousseau: https://plato.stanford.edu/entries/rousseau/
- SEP, Kant's Social and Political Philosophy: https://plato.stanford.edu/entries/kant-social-political/
- SEP, Antonio Gramsci: https://plato.stanford.edu/entries/gramsci/
- SEP, Conservatism: https://plato.stanford.edu/entries/conservatism/
- SEP, Anarchism: https://plato.stanford.edu/entries/anarchism/
- SEP, Democracy: https://plato.stanford.edu/entries/democracy/
- OpenStax, Introduction to Political Science, chapter 6: https://openstax.org/books/introduction-political-science/pages/6-summary

## International political history and regional integration
- US Department of State Office of the Historian, historical archive: NATO https://history.state.gov/milestones/1945-1952/nato ; Marshall Plan https://history.state.gov/milestones/1945-1952/marshall-plan ; Warsaw Treaty https://history.state.gov/milestones/1953-1960/warsaw-treaty ; Détente https://history.state.gov/milestones/1969-1976/detente ; SALT https://history.state.gov/milestones/1969-1976/salt ; late Cold War US-Soviet relations https://history.state.gov/milestones/1981-1988/u.s.-soviet-relations ; post-Soviet political agreements https://history.state.gov/milestones/1993-2000/clinton-yeltsin . These are historical archives, not current policy statements.
- OSCE, primary Helsinki Final Act: https://odihr.osce.org/sites/default/files/f/documents/0/f/16378.pdf ; institutional history https://www.osce.org/history ; summit documents https://resources.osce.org/node/660560
- European Union, foundational agreements and reform history: https://european-union.europa.eu/principles-countries-history/principles-and-values/founding-agreements_en
- European Council and Council of the EU, treaty development: https://www.consilium.europa.eu/en/policies/how-eu-treaties-shaped-the-council-of-the-eu-and-the-european-council/
- EUR-Lex, ordinary legislative procedure and legal basis: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=legissum%3Aordinary_legislative_procedure
- European Parliament, legislative procedure overview: https://www.europarl.europa.eu/infographic/legislative-procedure/index_en.html

# East and Southeast Asia and Oceania reference block for dictionary batch 006

158 independently drafted definitions concerning constitutional and political history, comparative institutions, regional cooperation and decolonization. Historical orders are described in their own periods. No current officeholders, membership counts, military operational details or legal advice. These primary and academic constitutional references were consulted for thematic and selected factual verification, not a claim of separate external verification for every definition.

## East and Southeast Asia
- Comparative Constitutions Project, archived national constitutional texts: Japan (1946) https://constituteproject.org/constitution/Japan_1946 ; Korea (1987) https://www.constituteproject.org/constitution/Republic_of_Korea_1987 ; Indonesia (1945 text, revised through 2002) https://constituteproject.org/constitution/Indonesia_2002?lang=en ; Malaysia (1957, revised through 2025) https://www.constituteproject.org/constitution/Malaysia_2025 ; Philippines (1987) https://www.constituteproject.org/constitution/Philippines_1987?lang=en ; Vietnam (2013 text) https://www.constituteproject.org/constitution/Socialist_Republic_of_Vietnam_2013.html ; Thailand (2017) https://www.constituteproject.org/constitution/Thailand_2017?lang=en ; Timor-Leste (2002) https://www.constituteproject.org/constitution/East_Timor_2002 .
- ASEAN institutional and treaty source documents: ASEAN Charter https://asean.org/book/the-asean-charter-23rd-reprint/ ; TAC https://asean.org/our-communities/asean-political-security-community/outward-looking-community/treaty-of-amity-and-cooperation-in-southeast-asia-tac ; Bali Concord II https://asean.org/speechandstatement/declaration-of-asean-concord-ii-bali-concord-ii/ ; ASEAN Political-Security Community https://forestry.asean.org/our-communities/asean-political-security-community/ ; ASEAN Community fact sheet https://asean.org/wp-content/uploads/2023/12/ASEAN-Community-Fact-Sheet-2023-FINAL.pdf ; ASEAN treaty catalogue https://agreement.asean.org/home/index/2.html .

## Pacific and Oceania
- United Nations, decolonization and former Pacific trust territories https://www.un.org/en/global-issues/decolonization ; UN peacebuilding, Bougainville peace agreement and referendum https://www.un.org/peacebuilding/en/content/papua-new-guinea .
- Parliament of New Zealand, description of constitutional system https://www.parliament.nz/en/visit-and-learn/how-parliament-works/our-system-of-government ; parliamentary education publication discussing founding laws https://www.parliament.nz/media/11589/what-is-parliament-workbook-indesign_2025-update.pdf .
- Governor-General of New Zealand, constitutional sources and free association https://gg.govt.nz/office-governor-general/roles-and-functions-governor-general/constitutional-role/constitution/constitution .
- Waitangi Tribunal, jurisdiction and claims process https://waitangitribunal.govt.nz/en/about/about-the-waitangi-tribunal/about-the-tribunal ; https://waitangitribunal.govt.nz/en/claims-process/about-the-claims-process/the-claims-process .
- New Zealand Ministry of Foreign Affairs and Trade, constitutional relationships with the Cook Islands https://www.mfat.govt.nz/en/countries-and-regions/australia-and-pacific/cook-islands and Niue https://www.mfat.govt.nz/en/countries-and-regions/australia-and-pacific/niue ; NZ government historical encyclopedia, Pacific political transitions https://teara.govt.nz/en/pacific-islands-and-new-zealand/print .

---

# Political World dictionary expansion batch 007

**501 original new entries**, 8,072 definition words, 115,743 UTF-8 bytes. SHA-256 42dc89b6b2e5b11bad7032cd09a7d1ecb69197782cbaa118631d54820cea3396. Combined total after integration: **3,601**.

## Coverage
- Public finance and political economy: 134
- Indian political history and constitutional development: 127
- Gender politics and social policy: 62
- West Asian comparative politics and constitutional development: 61
- Eastern European and post-Soviet comparative politics: 57
- Central Asian and Caucasian political institutions and historical development: 27
- Indian social policy and statutory governance: 21
- West Asian, Central Asian and Eastern European regional cooperation: 12

The validator read the actual six previously indexed batches plus 38 starter terms (3,100 total), and excluded 66 of 567 new candidate terms for overlap, weak labels or less central coverage. Every retained entry is independently worded and satisfies schema, punctuation and exact normalized and parenthetical alias uniqueness checks. Tax and legal concepts are educational; historical acts are described as enacted, not assertions of current eligibility, law or implementation. Political history is described in political and institutional terms. Grouped references below were consulted for topical and selected specific facts, not per-entry independent external verification.

## References consulted
### Fiscal governance, development and political economy
- IMF, fiscal transparency framework and evaluation: https://www.imf.org/en/topics/fiscal-policies/fiscal-transparency ; https://www.imf.org/en/about/factsheets/sheets/2023/how-does-the-imf-encourage-greater-fiscal-transparency
- IMF, Fiscal Transparency Handbook, terminology: https://www.elibrary.imf.org/view/book/9781484331859/back-1.xml
- IMF, public finance governance and inclusive growth: https://www.elibrary.imf.org/abstract/journals/001/2021/098/article-A001-en.xml
- IMF, public financial management architecture: https://www.elibrary.imf.org/abstract/book/9781475531091/int001.xml
- UN primary 2030 Agenda resolution and development goals: https://mandates.un.org/mandate/A/RES/70/1 ; https://sdgs.un.org/2030agenda
### India
- Legislative Department, official constitutional and amendment acts archive: https://www.legislative.gov.in/documents
- NCERT, Nationalism in India, political movements and late colonial constitutional debates: https://www.ncert.nic.in/textbook/pdf/jess302.pdf
- UK Parliament historical constitutional briefing on Government of India Act 1919: https://lordslibrary.parliament.uk/research-briefings/lln-2019-0153/
- Government of Assam, Punchhi Commission: https://art.assam.gov.in/frontimpotentdata/punchhi-committee ; Government of India PIB, Sarkaria Commission and Interstate Council: https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=5667
- Indian Economic Service, Panchayati Raj institutions and historical reform committees: https://ies.gov.in/arthapedia/concept/local-governance-system-rural-india-panchayati-raj-and-73rd-amendment
- India Code, original MGNREGA legislation: https://www.indiacode.nic.in/bitstream/123456789/2014/5/a2005-42.pdf
- India Code, National Food Security Act: https://www.indiacode.nic.in/indiacode/handle/123456789/2113
- Ministry of Education, Right of Children to Free and Compulsory Education Act 2009 appended to education framework: https://www.education.gov.in/sites/upload_files/mhrd/files/upload_document/SSA-Frame-work.pdf
- India Code, Rights of Persons with Disabilities Act: https://www.indiacode.nic.in/handle/123456789/13684
- India Code, Prevention of Atrocities Act 1989: https://www.indiacode.nic.in/indiacode/handle/123456789/1920
- India Code, social welfare statute listings including manual scavenging prohibition, domestic violence and workplace sexual harassment legislation: https://www.indiacode.nic.in/handle/123456789/2180/simple-search?etal=0&filter_field_1=actyear&filter_field_2=department&filter_type_1=equals&filter_type_2=equals&filter_value_1=%5B2000+TO+2024%5D&filter_value_2=Social+Welfare&order=desc&query=&rpp=10&sort_by=score&start=0
### Feminist political theory and social policy
- Stanford Encyclopedia of Philosophy, Feminist Political Philosophy: https://plato.stanford.edu/entries/feminism-political/
- SEP, feminist ethics and intersectionality: https://plato.stanford.edu/entries/feminism-ethics/
- SEP, feminist epistemology: https://plato.stanford.edu/entries/feminism-epistemology/
- SEP, feminist philosophy of law: https://plato.stanford.edu/archives/spr2026/entries/feminism-law/
- SEP, feminist perspectives on globalization: https://plato.stanford.edu/entries/feminism-globalization/
- SEP, feminist perspectives on objectification: https://plato.stanford.edu/entries/feminism-objectification/

# West Asia, Central Asia, Caucasus and Eastern European reference block for batch 007

157 original concise glossary definitions on named regional institutions, constitutional and political histories, national and autonomy movements, regional legal agreements, and political transitions. Historical instruments are labelled by date or period; an entry about an older constitutional text does not assert that text remains in force. Contested territorial statuses are described as claims, arrangements or disputes rather than settled sovereign outcomes. The following primary and academic constitutional references were consulted for thematic and selected institutional verification; not every definition was independently source-checked.

## West Asia
- Comparative Constitutions Project archived primary constitution texts: Iraq 2005 https://constituteproject.org/constitution/Iraq_2005?lang=en ; Iran 1979 text, revised 1989 https://www.constituteproject.org/constitution/Iran_1989 ; Turkey 1982 text, revised 2002 https://www.constituteproject.org/constitution/Turkey_2002?lang=en .
- Israeli Knesset, Basic Laws and constitutional authority: https://main.knesset.gov.il/EN/activity/Pages/BasicLaws.aspx ; https://main.knesset.gov.il/EN/activity/Pages/BasicLawsAndConstitution.aspx ; Human Dignity and Liberty text https://m.knesset.gov.il/EN/activity/documents/BasicLawsPDF/BasicLawLiberty.pdf .
- United Nations, historical Palestine question and diplomatic agreements: https://www.un.org/unispal/en/history ; https://www.un.org/unispal/en/timeline ; https://www.un.org/unispal/en/history2/origins-and-evolution-of-the-palestine-problem/part-v-1989-2000 .
- Gulf Cooperation Council founding Charter: https://www.gcc-sg.org/en/AboutUs/Pages/Primarylaw.aspx .

## Central Asia and Caucasus
- Comparative Constitutions Project archived national constitutional texts: Kyrgyzstan 2021 https://www.constituteproject.org/constitution/Kyrgyz_Republic_2021 ; Uzbekistan 2023 https://www.constituteproject.org/constitution/Uzbekistan_2023?lang=en ; Kazakhstan 2026 https://www.constituteproject.org/constitution/Kazakhstan_2026?lang=en ; Georgia 1995 text revised 2018 https://www.constituteproject.org/constitution/Georgia_2018?lang=en .
- UN Peacemaker, 1997 Tajikistan peace agreement https://peacemaker.un.org/en/node/9402 ; UN General Assembly recognition of permanent neutrality of Turkmenistan https://digitallibrary.un.org/record/284240?ln=en .
- UN International Law Commission materials, Caspian Sea legal status agreement background and treaty reference https://legal.un.org/ilc/sessions/72/pdfs/english/slr_russia.pdf .

## Eastern Europe and regional governance
- Comparative Constitutions Project archived national constitutional texts: Poland 1997 https://www.constituteproject.org/constitution/Poland_1997?lang=en ; Czech Republic 1993 revised 2013 https://constituteproject.org/constitution/Czech_Republic_2013?lang=en ; Hungary 2011 https://www.constituteproject.org/constitution/Hungary_2011?lang=en ; Romania 1991 revised 2003 https://constituteproject.org/constitution/Romania_2003?lang=en ; Ukraine 1996 revised 2004 https://www.constituteproject.org/constitution/Ukraine_2004?lang=en .
- OSCE, Dayton Peace Agreement and Bosnia constitutional framework https://bih.osce.org/bih/126173 ; https://bih.osce.org/news/mission-bosnia-and-herzegovina/667476 .
- UN Peacemaker, Ohrid Framework Agreement https://peacemaker.un.org/en/node/9364 ; UN peace operations on Kosovo's future status proposal https://digitallibrary.un.org/record/624988/files/UN_peace_operations_2007.pdf ; UN Secretary-General statement on Kosovo independence declaration https://www.un.org/sg/en/content/former-secretary-general/statements/2008-02-18/secretary-generals-statement-the-security-council-kosovo .
- Council of the EU and European Commission, Eastern Partnership https://www.consilium.europa.eu/en/policies/eastern-partnership/ ; https://enlargement.ec.europa.eu/european-neighbourhood-policy/eastern-partnership_en .

---

# Political World dictionary expansion 008

**499 original entries**, 7,997 definition words, **107,849 compact UTF-8 JSON bytes**, SHA-256 ec3bc2cb4c9bedb8f23291ac6acb903de475fc22c8a8b3bdef74a8987400af74. Projected total **4,100**.

Compact JSON saves 10,480 bytes (8.9%) against the identical indented file; illustrative gzip size is 27,062 bytes (actual network compression is hosting-dependent). No app-core or startup asset is changed. The existing manifest-based loader requests dictionary data only when the dictionary is opened, with bounded display. Avoid preloading the new chunk.

## Coverage
- Global institutions and international cooperation: 127
- Trade governance and international political economy: 109
- Political methodology and empirical analysis: 105
- North American constitutional politics and political history: 67
- British and Irish constitutional development: 37
- Western European constitutional politics: 29
- Nordic political institutions and constitutional traditions: 25

Validation read all seven actual indexed JSON chunks and the inline starter glossary (3,601 existing terms). Of 590 new candidates, 91 were excluded for similarity to existing terms, weak conceptual distinctions or lower educational priority. Every included entry passes normalized and parenthetical-alias uniqueness checks, three-string row schema, punctuation, alphabetical order and exact SHA-256 verification. Text remains concise but substantive. Historical legal instruments are described by their institutional purpose rather than as current legal advice. Disarmament and peace-operation concepts are described institutionally, without military operational details. Topical references support selected factual and conceptual checks, not a claim that every entry was independently externally verified.

## References consulted
### UN institutions and multilateral development/peace cooperation
- United Nations, official system organization overview: https://www.un.org/en/about-us/un-system ; https://www.un.org/en/about-us/specialized-agencies
- UN documentation guides, specialized agencies and funds/programmes: https://research.un.org/en/docs/unsystem/sa ; https://research.un.org/en/docs/unsystem/fundsprogs
- UN System Organizations, reporting and organizational relationships: https://open.un.org/system/organizations/
- UN International Civil Service Commission, common system: https://icsc.un.org/Home/CommonSystem
- United Nations Peacekeeping, peace and security terminology: https://peacekeeping.un.org/en/terminology
- United Nations, 2030 Agenda: https://sdgs.un.org/2030agenda
- International Labour Organization, international labour standards: https://www.ilo.org/international-labour-standards/conventions-protocols-and-recommendations

### Trade governance
- WTO original legal texts, GATT: https://www.wto.org/english/docs_e/legal_e/gatt47_01_e.htm ; GATS: https://www.wto.org/english/docs_e/legal_e/26-gats_01_e.htm ; SCM: https://www.wto.org/english/docs_e/legal_e/24-scm_01_e.htm ; SPS: https://www.wto.org/english/docs_e/legal_e/15sps_01_e.htm ; TRIMs: https://www.wto.org/english/docs_e/legal_e/18-trims_e.htm ; Agriculture: https://www.wto.org/english/docs_e/legal_e/14-ag_02_e.htm ; Trade Facilitation: https://www.wto.org/english/docs_e/legal_e/tfa_e.htm
- WTO schedules of concessions and commitments: https://www.wto.org/english/docs_e/legal_e/schedlegal_e.htm
- WTO agriculture policy and legal framework: https://www.wto.org/english/tratop_e/agric_e/agric_e.htm
- WTO, safeguards and trade remedies: https://www.wto.org/english/thewto_e/whatis_e/tif_e/agrm8_e.htm
- WTO glossary and Doha historical negotiation terms: https://www.wto.org/english/thewto_e/dda_e/status_e/jargon_e.htm ; https://www.wto.org/english/thewto_e/minist_e/min99_e/english/about_e/23glos_e.htm
- WTO tariff binding: https://www.wto.org/english/thewto_e/glossary_e/tariff_binding_e.htm

### Political methodology
- Political Analysis, The Statistics of Causal Inference: https://www.cambridge.org/core/journals/political-analysis/article/abs/statistics-of-causal-inference-a-view-from-political-methodology/314EFF877ECB1B90A1452D10D4E24BB3
- Political Analysis, selection on observables and weighting estimators: https://www.cambridge.org/core/journals/political-analysis/article/what-to-observe-when-assuming-selection-on-observables/93F4301758EF014561A2CA7279088136
- Political Analysis, survey experiments and causal mechanisms: https://www.cambridge.org/core/journals/political-analysis/article/analyzing-causal-mechanisms-in-survey-experiments/05B982CEB2A9E3A10BF0C36F5D12711A
- American Political Science Review, causal mechanisms: https://www.cambridge.org/core/journals/american-political-science-review/article/abs/unpacking-the-black-box-of-causality-learning-about-causal-mechanisms-from-experimental-and-observational-studies/9D2ACE9F784B99A30216D216FBF88553
- Political Analysis, text-as-data and manipulation checks: https://www.cambridge.org/core/journals/political-analysis/article/textasdata-approach-for-using-openended-responses-as-manipulation-checks/C0A94C4CC5D0ECC72E8A670050D76ED4
- NIST statistical techniques handbook (prior consulted reference reused): https://itl.nist.gov/div898/handbook/quantgal.htm

# North American, British, Irish, Western and Nordic reference block for dictionary batch 008

158 separately drafted political science definitions covering US constitutional and political history, Canadian federalism, British and Irish institutions and reforms, Iberian and Western European constitutional development, and Nordic governance models. No current officeholders or temporary institutional counts. Historical legal instruments are identified by date or historical scope; entries do not constitute legal advice. The primary and academic constitutional sources below were consulted for thematic and selected factual verification, not a claim of separate external verification for every definition.

## North America
- US Congress, original Constitution amendments literal text https://constitution.congress.gov/static/files/Literal_Print_of_Constitution_MCT_1.9.26.pdf ; Constitution Annotated, historical interpretation and congressional authority https://constitution.congress.gov/static/files/GPO-CONAN-2024-SUPP.pdf ; https://constitution.congress.gov/static/files/constitutional-authority-statements.pdf .
- Government of Canada, Constitution and federal/provincial authority https://justice.canada.ca/eng/rp-pr/cp-pm/just/05.html ; provinces and territories history https://www.canada.ca/en/intergovernmental-affairs/services/provinces-territories.html ; guide to Charter rights and limitations https://www.canada.ca/en/canadian-heritage/services/how-rights-protected/guide-canadian-charter-rights-freedoms.html ; Justice Canada explanation of section 33 https://justice.canada.ca/eng/csj-sjc/rfc-dlc/ccrf-ccdl/check/art33.html .

## British and Irish constitutional institutions
- UK Parliament, comparative devolution framework https://commonslibrary.parliament.uk/research-briefings/cbp-8599/ ; reserved and devolved matters https://commonslibrary.parliament.uk/research-briefings/cbp-8544/ ; parliamentary sovereignty https://commonslibrary.parliament.uk/research-briefings/cbp-10377/ ; legislative consent and Sewel convention https://commonslibrary.parliament.uk/research-briefings/cbp-8883/ ; Erskine May parliamentary procedure https://erskinemay.parliament.uk/section/15447/legislative-consent-motions-of-devolved-legislatures .
- Ireland's archived 1937 constitution revised through 2019, full legal text https://www.constituteproject.org/constitution/Ireland_2019?lang=en ; Government of Ireland 2026 institutional overview https://assets.gov.ie/static/documents/07bf6929/National_Risk_Assessment_Ireland_2026.pdf .

## Western and Nordic Europe
- Comparative Constitutions Project archived texts: Spain (1978, revised 2011) https://www.constituteproject.org/constitution/Spain_2011 ; Belgium (1831 and revised 2025) https://www.constituteproject.org/constitution/Belgium_1831 ; https://constituteproject.org/constitution/Belgium_2025?lang=en ; Austria (1920 revised 2013) https://constituteproject.org/constitution/Austria_2013 ; Denmark (1953) https://www.constituteproject.org/constitution/Denmark_1953 ; Norway (1814 revised 2016) https://www.constituteproject.org/constitution/Norway_2016?lang=en ; Iceland (revised 2013) https://www.constituteproject.org/constitution/Iceland_2013 .
- Netherlands government, Constitution and Kingdom Charter including judicial review limitation https://www.government.nl/themes/government-and-democracy/constitution/constitution-and-charter .
- Austrian federal legal information system, Federal Constitutional Law https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10000138 .
- Swedish parliament, fundamental laws and Instrument of Government https://www.riksdagen.se/en/how-the-riksdag-works/democracy/the-constitution/ ; English primary text https://www.riksdagen.se/globalassets/03.-dokument-och-lagar/bestall-och-ladda-ner/other-languages/grundlagar-2023-engelsk-web.pdf ; official documents and transparency https://www.riksdagen.se/en/documents-and-laws/official-documents/ .

---

# Political World dictionary expansion batch 009

**481 original new terms**, 8,266 definition words, **105,815 compact UTF-8 JSON bytes**, SHA-256 51f262278e2e8b30bd0829d6be813c03c60f206722682cd84d646a4e3aa93089. Projected total **4,581**.

The identical indented data would occupy 115,917 bytes, so compact JSON saves 10,102 bytes (8.7%). Illustrative gzip size: 26,339 bytes. Actual network compression depends on hosting. No startup asset or application core is changed; new data remains in an external manifest-indexed chunk requested on dictionary entry.

## Coverage
- Administrative organization and behavioural public policy: 126.
- Formal political theory and collective decision-making: 102.
- Citizenship, nationalism and migration politics: 95.
- Northeast Indian politics and institutional agreements: 55.
- Indian regional movements and state policy history: 45.
- Indian federal institutions and territorial development: 39.
- Indian local and decentralized governance: 19.

The validator read all eight indexed chunks and 38 inline records (4,100 total), and filtered 80 of 561 new candidates for near overlap, weak labels or lower educational priority. Every retained entry meets three-string row format, alphabetical ordering, meaningful punctuation and normalized and parenthetical-alias uniqueness. Definitions are independently worded, academic explanations rather than legal advice. Historical arrangements are contextualized. Grouped sources below are mapped to topical categories and consulted for conceptual and selected factual verification; this is not a claim of independent source verification for every single entry.

## Source mapping by subject

### Citizenship, nationalism and migration politics
- UNHCR master glossary, legal and institutional protection terminology, status and durable solutions: https://www.unhcr.org/glossary
- UNHCR, protection-related complementary admission pathways and policy objectives: https://www.unhcr.org/what-we-do/build-better-futures/solutions/complementary-pathways-admission-third-countries
- UNHCR, key terms for complementary pathways and durable solutions: https://www.unhcr.org/complementary-pathways-guidance/wp-content/uploads/sites/159/2024/12/Complementary-Pathways_Glossary-of-Key-Terms.pdf
- UNODC, the distinction and legal framework for trafficking in persons and smuggling of migrants: https://www.unodc.org/e4j/en/tip-and-som/module-13/key-issues/international-legal-frameworks-and-definitions.html ; https://sherloc.unodc.org/cld/ar/education/tertiary/tip-and-som/module-1/key-issues/migrant-smuggling-v-irregular-migration.html
- Stanford Encyclopedia of Philosophy, nationalism, national identity and self-determination: https://plato.stanford.edu/entries/nationalism/index.html
- Stanford Encyclopedia of Philosophy, global justice, borders and political membership: https://plato.stanford.edu/entries/justice-global/index.html

### Formal political theory and collective decision-making
- Stanford Encyclopedia of Philosophy, Social Choice Theory: https://plato.stanford.edu/entries/social-choice/index.html
- SEP, Arrow's Theorem and conditions of collective aggregation: https://plato.stanford.edu/entries/arrows-theorem/
- SEP, Prisoner's Dilemma and formal collective-action problems: https://plato.stanford.edu/entries/prisoner-dilemma/
- SEP, Normative Economics and Economic Justice: https://plato.stanford.edu/entries/economic-justice/
- OpenStax, Introduction to Political Science, collective dilemmas and group decisions: https://openstax.org/books/introduction-political-science/pages/6-3-collective-dilemmas-making-group-decisions

### Administrative organization and behavioural public policy
- IGNOU eGyanKosh, Organisation and Leadership (motivation and organizational behaviour): https://egyankosh.ac.in/bitstream/123456789/16920/1/Unit-12.pdf
- IGNOU eGyanKosh, postmodern approach and organizational humanism: https://egyankosh.ac.in/bitstream/123456789/57797/3/Unit-16.pdf
- OECD, Tools and Ethics for Applied Behavioural Insights (BASIC Toolkit): https://www.oecd.org/en/publications/tools-and-ethics-for-applied-behavioural-insights-the-basic-toolkit_9ea76a8f-en.html
- OECD, ethical behavioural science principles: https://www.oecd.org/en/publications/good-practice-principles-for-ethical-behavioural-science-in-public-policy_e19a9be9-en.html
- OECD, behavioural insights for public integrity: https://www.oecd.org/en/publications/behavioural-insights-for-public-integrity_9789264297067-en/full-report/component-7.html
- OECD, policy framework on sound public governance: https://www.oecd.org/en/publications/2020/12/policy-framework-on-sound-public-governance_931b05fc.html
- World Bank, Governance and the Law, institutions and public-sector governance: https://www.worldbank.org/en/publication/wdr2017

### Indian political history, federal and decentralized institutions
# Indian federalism, state politics and Northeast India reference block for dictionary batch 009

158 independently formulated terms concerning Indian federal and territorial arrangements, decentralization, the political development of Northeast India, statehood movements and regional institutional settlements. Historical arrangements are dated or identified as historical; peace-agreement entries describe institutional purposes, not claims that all provisions have been implemented. The primary sources below were consulted for thematic and selected factual checks; this is not a claim of individual external verification for every definition.

## Constitutional and federal institutions
- Legislative Department, Government of India, Constitution of India: https://www.legislative.gov.in/static/uploads/2025/08/b9a933fb88c0a5afba254256bc55a3f0.pdf
- India Code, States Reorganisation Act 1956: https://www.indiacode.nic.in/indiacode/handle/123456789/1680?view_type=browse ; Jammu and Kashmir Reorganisation Act 2019: https://www.indiacode.nic.in/bitstream/123456789/15875/1/the_jammu_and_kashmir_reorganisation_act_2019.pdf ; Andhra Pradesh Reorganisation Act 2014 listing: https://www.indiacode.nic.in/handle/123456789/1362/simple-search?etal=0&filter_field_1=department&filter_field_2=department&filter_field_3=department&filter_field_4=department&filter_field_5=actyear&filter_field_6=ministry&filter_type_1=equals&filter_type_2=equals&filter_type_3=equals&filter_type_4=equals&filter_type_5=equals&filter_type_6=equals&filter_value_1=+States&filter_value_2=States&filter_value_3=States&filter_value_4=States&filter_value_5=2014&filter_value_6=Home+Affairs&order=asc&query=&rpp=85&sort_by=dc.date.issued_dt&title_page=1 .
- Union Ministry of Home Affairs, Centre-State Division and Zonal Councils: https://mha.gov.in/centre-state-division ; annual report on statutory cooperation mechanisms: https://www.mha.gov.in/sites/default/files/AnnualReport_27122024.pdf .

## Local institutions and northeastern governance
- Kerala Local Self-Government Department, People's Plan Campaign background: https://lsgd.kerala.gov.in/en/evolution/power-to-the-people/ .
- India Code, Nagaland Village and Area Councils Act: https://www.indiacode.nic.in/bitstream/123456789/11037/1/the_nagaland_village_area_and_area_councils_act_1979.pdf ; Manipur Village Authorities Act: https://www.indiacode.nic.in/indiacode/handle/123456789/1666?col=123456789%2F1362&view_type=search ; Manipur Hill Areas District Councils Act: https://www.indiacode.nic.in/bitstream/123456789/1600/1/197176.pdf .
- Government of India's North Eastern Council, establishment and amended regional planning mandate: https://www.necouncil.gov.in/about-us/nec-act-1971 ; https://necouncil.gov.in/about-us/nec-amendment-act-2002 ; https://necouncil.gov.in/about-us/nec-regional-plan .
- Union Ministry of Home Affairs, northeastern peace agreements summary (May 2025): https://www.mha.gov.in/sites/default/files/2025-05/NE_MajorInitiaPeaceProcess_20052025.pdf .
- Assam government, original Assam Accord and commitments: https://assamaccord.assam.gov.in/portlets/the-assam-accord ; agitation history: https://assamaccord.assam.gov.in/portlets/martyrs-of-assam-agitation-0 ; tribal land governance historical account: https://airtsc.assam.gov.in/sites/default/files/swf_utility_folder/departments/dairtsc_wpt_uneecopscloud_com_oid_6/portlet/level_1/files/BULLETIN%202014-2015.pdf .
- Assam Department of Tribal Affairs, autonomous councils and statutory executive functions: https://directoratetribalaffairsplain.assam.gov.in/frontimpotentdata/autonomous-councils ; https://wptbc.assam.gov.in/portlet-innerpage/autonomous-councils ; state statutory index: https://legislative.assam.gov.in/portlet-innerpage/assam-acts-1951-2000 .
- Meghalaya government, traditional local governance and autonomous district councils: https://meghalaya.gov.in/22429-sq-km ; https://meghalaya.gov.in/node/15414 ; https://meghalaya.gov.in/khasi-hills-autonomous-district-council-khadc .

## Regional movements and historical arrangements
- Ministry of Home Affairs, Committee for Consultations on the Situation in Andhra Pradesh report including historical agreements: https://www.mha.gov.in/files/commissions_committees_documents/CCSAP_REPORT_060111.pdf ; expert committee on Andhra Pradesh capital and territorial governance: https://mha.gov.in/files/documents/ExpertCommittee_CapitalAP_Final_0_1_1.pdf .
- Telangana government, state political history: https://www.telangana.gov.in/about/state-profile/ ; Union Press Information Bureau, parliamentary statement on Telangana state formation: https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=104006 .
- Government of Goa, political milestones and 1967 opinion poll: https://dip.goa.gov.in/milestones-of-goa/ .
- Ministry of Tribal Affairs, Report of the Scheduled Areas and Scheduled Tribes Commission 1960–61, discussion of land tenure and Chotanagpur tenancy: https://tribal.nic.in/downloads/other-important-reports/Dhebhar-Commission-Report-01.pdf .

---

# Political World dictionary expansion batch 010
453 original entries; 7,702 definition words; 96,990 compact UTF-8 bytes (illustrative gzip 24,441 bytes). SHA-256 c0713f2b2129a858491d31960e40bb233d0b134071f137acefd18e69a7e69fc0. Projected combined total: 5,034.

- Development politics and social policy: 95
- International law and diplomacy: 92
- Urban and regional governance: 81
- Caribbean political history and constitutional institutions: 60
- Smaller European states and territorial governance: 54
- Central American comparative politics and constitutional development: 42
- Caribbean and Central American regional cooperation: 29

Validation against all 4,581 actual prior inline and indexed entries; 59 of 512 candidates excluded for overlap, generic labels or lower educational relevance. Compact lazy JSON does not alter app startup content. All entries independently worded, sorted, validated for schema, normalized titles and aliases. Legal descriptions are academic, not legal advice; historical context and legal qualifications are preserved. Sources provide topical and selected factual verification; no claim that every term has undergone independent external verification.

## Urban and regional governance
- OECD, regional, rural and urban development: https://www.oecd.org/en/topics/regional-rural-and-urban-development.html
- OECD, regional development implementation toolkit: https://www.oecd.org/en/about/projects/implementing-the-oecd-recommendation-on-regional-development-policy-toolkit.html
- OECD, Place-Based Policies for the Future: https://www.oecd.org/en/publications/place-based-policies-for-the-future_e5ff6716-en/full-report/context-and-definition_17ea0def.html
- OECD, governance of place-based policies and regional institutions: https://www.oecd.org/en/publications/place-based-policies-for-the-future_e5ff6716-en/full-report/governance-of-place-based-policies-now-and-in-the-future_d828f57d.html
- OECD urban systems: https://www.oecd.org/en/topics/urban-systems.html
- World Bank, Multilevel-Governance and Decentralization for Delivery Program: https://www.worldbank.org/en/brief/2023/06/11/the-multilevel-governance-and-decentralization-for-delivery-program-mddp

## International law and diplomacy
- United Nations legal text, Vienna Convention on the Law of Treaties: https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf
- UN Convention on the Law of the Sea, primary treaty: https://www.un.org/Depts/los/convention_agreements/texts/unclos/unclos_e.pdf
- UN primary law-of-sea texts, parts II–IV: https://www.un.org/Depts/los/convention_agreements/texts/unclos/part2.htm ; https://www.un.org/Depts/los/convention_agreements/texts/unclos/part3.htm ; https://www.un.org/Depts/los/convention_agreements/texts/unclos/part4.htm
- United Nations historical overview of law-of-sea development: https://legal.un.org/avl/ha/uncls/uncls.html
- International Court of Justice, court guide to jurisdiction and proceedings: https://api.icj-cij.org/sites/default/files/documents/the-court-at-a-glance-en.pdf

## Development and social policy
- World Bank, Social Protection: https://www.worldbank.org/ext/en/topic/social-policy/social-protection
- World Bank, inequality and shared prosperity: https://www.worldbank.org/ext/en/topic/poverty/inequality-and-shared-prosperity
- World Bank, Multilevel-Governance and Decentralization for Delivery Program: https://www.worldbank.org/en/brief/2023/06/11/the-multilevel-governance-and-decentralization-for-delivery-program-mddp
# Caribbean, Central American and smaller European states reference block (batch 010)

185 original concise definitions concerning constitutional development, regional institutions and substantive historical political movements. Country constitutions are identified by their historical date rather than asserting that unamended original texts remain in force. Political organizations are included only where materially relevant to democratization, independence or constitutional transformation. The primary and archived constitutional sources below support selected factual and thematic checks, not independent external verification of every entry.

## Caribbean and regional governance
- CARICOM original treaty and revised treaty establishing CSME: https://caricom.org/treaties/treaty-establishing-the-caribbean-community/ ; https://caricom.org/treaties/revised-treaty-of-chaguaramas-establishing-the-caricom-including-the-csme/ .
- CARICOM institutional structure, regional integration history and treaty archive: https://caricom.org/how-we-work/ ; https://caricom.org/projects/caricom-single-market-and-economy/ ; https://caricom.org/treaties/ .
- UN Department of Political and Peacebuilding Affairs, Caribbean Community relationship: https://dppa.un.org/en/caribbean-community ; UN Charter Chapter XI: https://www.un.org/about-us/un-charter/chapter-11 ; Special Committee territorial governance resolutions: https://mandates.un.org/mandate/A/RES/55/144 ; https://mandates.un.org/mandate/A/RES/53/67 .
- Comparative Constitutions Project archived constitutional texts: Bahamas 1973 https://www.constituteproject.org/constitution/Bahamas_1973?lang=en ; Dominican Republic 2015 https://www.constituteproject.org/constitution/Dominican_Republic_2015?lang=en .

## Central America
- UN Peacemaker primary texts, Esquipulas II https://peacemaker.un.org/es/node/9275 ; Chapultepec peace agreement https://peacemaker.un.org/en/node/9167 ; Guatemala agreement on firm and lasting peace https://peacemaker.un.org/sites/default/files/document/files/2024/05/gt961229agreementonfirmandlastingpeace.pdf ; Nicaragua peace agreement archive https://peacemaker.un.org/en/areas-of-work/peace-agreements-database-and-language-of-peace-tool/peace-agreements-search?field_country_entity_target_id=Nicaragua .
- US Department of State historical archive on the Panama Canal treaty negotiations https://history.state.gov/milestones/1977-1980/panama-canal .
- Comparative Constitutions Project, archived legal texts: Honduras 1982 revised 2013 https://www.constituteproject.org/constitution/Honduras_2013 ; Panama 1972 revised 2004 https://www.constituteproject.org/constitution/Panama_2004 ; Costa Rica constitutional text revised 2020 https://www.constituteproject.org/constitution/Costa_Rica_2020.pdf?lang=es .

## Smaller European states
- Assembly of the Portuguese Republic, Constitution and institutional history https://www.parlamento.pt/Legislacao/paginas/constituicaorepublicaportuguesa.aspx ; construction of democracy during 1974–76 https://www.parlamento.pt/Parlamento/Paginas/construcao-democracia_1974-1976.aspx ; constitutional revisions and autonomous regions https://www.parlamento.pt/sites/EN/Parliament/Paginas/Constitutional-revisions.aspx .
- Comparative Constitutions Project archived texts: Liechtenstein 1921 revised 2020 https://www.constituteproject.org/constitution/Liechtenstein_2020 ; Monaco 1962 revised 2002 https://www.constituteproject.org/constitution/Monaco_2002?lang=en .

---

# Political World dictionary expansion 011
479 original entries, 7,903 definition words, 107,128 compact UTF-8 JSON bytes (illustrative gzip 25,482). SHA-256 b3fbd9231ed6656f173aa0acc9cef1c6a77e540df1f044c1b91024929ea83efb. Projected total 5,513.

- Comparative public law and judicial institutions: 110
- Energy, resources and environmental public policy: 100
- Elections, representation and democratic administration: 71
- West African political institutions and history: 56
- Central and Eastern African political institutions and history: 54
- Southern African and island-state comparative governance: 44
- African regional institutions and indigenous governance: 38
- Indian electoral and constitutional law: 6

All 5,034 existing terms checked; 121 of 600 candidate entries excluded for exact duplicates, near aliases, generic compounds or weak institutional relevance. Every retained entry passes normalized title and alias collision checks, schema, meaningful punctuation and alphabetical sorting. Definitions are original academic explanations, not advice about particular legal cases or energy systems. Grouped sources support selected facts, legal terms and conceptual context, not a claim of individual external verification of every term. Compact data remains lazy-loaded.

## Electoral institutions and public law
- International IDEA, Electoral System Design: https://www.idea.int/sites/default/files/publications/electoral-system-design-the-new-international-idea-handbook.pdf
- International IDEA, Electoral System Reform and Design: https://www.idea.int/sites/default/files/publications/electoral-system-reform-and-design.pdf
- International IDEA, quota design and definitions: https://www.idea.int/data-tools/data/gender-quotas-database/about
- Election Commission of India, Model Code of Conduct: https://www.eci.gov.in/mcc
- Election Commission of India, election symbols: https://www.eci.gov.in/election-symbol/
- India Code, Representation of the People Act 1950: https://www.indiacode.nic.in/indiacode/handle/123456789/1663
- India Code, Representation of the People Act 1951: https://www.indiacode.nic.in/indiacode/handle/123456789/2096
- India's Legislative Department, Constitution text: https://www.legislative.gov.in/static/uploads/2025/07/359f70a69695affb9d72f8393102bd2e.pdf
- Supreme Court of India, constitutional institutions overview: https://www.sci.gov.in/constitution/
- Supreme Court of India, official landmark judgment summaries including 2024 electoral bonds and 2026 electoral-roll revision judgments: https://www.sci.gov.in/landmark-judgment-summaries/ ; https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2024
- Supreme Court of India, 2017 privacy judgment summaries: https://www.sci.gov.in/landmark-judgment-summaries/?judgment_year=2017

## Energy and resource governance
- IEA, Electricity Market Design: https://www.iea.org/reports/electricity-market-design
- IEA, access and affordability: https://www.iea.org/topics/access-and-affordability
- IEA, Household Energy Affordability: https://www.iea.org/reports/household-energy-affordability/executive-summary
- IEA, India energy profile and policy context: https://www.iea.org/countries/india
- IEA, State of Energy Policy 2026: https://www.iea.org/reports/state-of-energy-policy-2026/executive-summary
- IRENA, renewable energy auction governance: https://www.irena.org/News/expertinsights/2026/Mar/How-Auctions-Can-Distribute-Risks-More-Equitably-and-Maximise-Benefits
# African comparative political institutions, political history and regional governance (batch 011)

192 original concise academic definitions covering underrepresented African states, peace agreements, Indigenous political institutions, and regional governance. Historical constitutional instruments are described as such; inclusion does not claim that their original provisions remain in force. Contested autonomy arrangements are presented without treating disputed sovereignty claims as settled. No military operational detail, casualty lists or current officeholders. Primary and institutional sources below support selective factual and thematic checks; the references are not an assertion that every definition has undergone individual external verification.

- African Union, founding Constitutive Act: https://achpr.au.int/en/node/884 ; African Governance Architecture: https://www.au.int/en/aga/about ; AU mechanisms on conflict prevention and peace: https://www.au.int/en/conflict-resolution-peace-security ; regional economic communities framework: https://au.int/en/recs .
- African Union Handbook 2023, regional institutions and relationships: https://au.int/sites/default/files/documents/31829-doc-African_Union_Handbook_2023_ENGLISH.pdf ; African Integration Report 2025, discussion of APSA and East African institutional architecture: https://au.int/sites/default/files/documents/45243-doc-20250722_African_Integration_Report_main_report_EN_1_1.pdf .
- United Nations Peacemaker, primary Sudan Comprehensive Peace Agreement: https://peacemaker.un.org/en/documents/2005-sudanese-comprehensive-peace-agreement ; full agreement and protocols: https://peacemaker.un.org/sites/default/files/document/files/2024/05/sd060000the20comprehensive20peace20agreement.pdf ; Darfur settlement: https://peacemaker.un.org/en/node/9468 ; UNMIS background and Machakos protocol: https://peacekeeping.un.org/sites/default/files/past/unmis/background.shtml .
- UNESCO safeguarding records and original nomination documentation on Oromo Gada institutions: https://ich.unesco.org/en/RL/gada-system-an-indigenous-democratic-socio-political-system-of-the-oromo-01164 ; https://ich.unesco.org/en/individual-case-study-00988?id=00005 ; https://ich.unesco.org/doc/src/30580.pdf .
- South African government, traditional leadership and customary institutional arrangements: https://www.gov.za/about-government/government-system/traditional-affairs ; government paper on customary governance and African comparative examples: https://www.cogta.gov.za/cgta_2016/wp-content/uploads/2023/10/White-Paper-on-Traditional-Leadership-and-Governance.pdf .
- OHADA regional judicial institution, official mandate: https://www.ohada.org/en/ccja-at-a-glance/ ; https://www.ohada.org/en/ccja-tasks-and-responsibilities/ .

---

## Dictionary batch 012: labour politics, public policy, digital government, political theory, comparative institutions

476 new original educational definitions. Previous total 5,513; new total 5,989. This batch contains 75 labour and social policy terms, 89 health/education/agricultural governance terms, 67 digital-state terms, 67 political theory and international institutions terms, and 178 East Asian, German and French political development terms. Definitions explain concepts rather than reproduce source wording; selected concepts and official institutional details were checked against the following thematic references. This mapping is not a claim of individual external verification of every entry. Legal arrangements vary by jurisdiction and definitions describe institutions rather than giving legal advice.

- ILO official NORMLEX conventions inventory: https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB%3A12020%3A0%3A%3ANO%3A%3A%3A (numbered conventions); ILO collective bargaining and labour relations https://www.ilo.org/topics-and-sectors/collective-bargaining-and-labour-relations ; ILOSTAT collective bargaining coverage and union density https://ilostat.ilo.org/blog/beyond-the-numbers-exploring-the-relationship-between-collective-bargaining-coverage-and-inequality/ ; extension and wage bargaining https://www.ilo.org/resource/77-joint-effects-minimum-wages-and-collective-bargaining . Labour institutions and employment protection, pension and benefits terminology.
- WHO health-financing policy https://www.who.int/teams/health-financing-and-economics/health-financing/health-financing-policy ; pooling https://www.who.int/activities/pooling/pooling ; provider purchasing guidance https://iris.who.int/bitstream/handle/10665/204283/9789241510110_eng.pdf . Health financial protection, pooling, purchasing and service design.
- OECD school funding https://www.oecd.org/en/publications/value-for-money-in-school-education_f6de8710-en/full-report/component-7.html ; equity and funding formula https://www.oecd.org/en/publications/equity-and-inclusion-in-education_e9072e21-en/full-report/component-6.html ; UNESCO recommendation on status of higher education personnel https://www.unesco.org/en/legal-affairs/recommendation-concerning-status-higher-education-teaching-personnel . School autonomy, education finance and academic governance.
- FAO land governance https://www.fao.org/land-water/land/land-governance-and-planning/en ; water governance https://www.fao.org/land-water/water/governance/ ; land-water rights interface https://www.fao.org/4/j2601e/j2601e07.htm ; responsible tenure guidelines https://www.fao.org/policy-support/home/voluntary-guidelines-on-the-responsible-governance-of-tenure-of-land--fisheries-and-forests-in-the-context-of-national-food-security/en . Agricultural policies, tenure, water allocation and governance.
- OECD Digital Government Policy Framework https://www.oecd.org/en/publications/the-oecd-digital-government-policy-framework_f64fed2a-en.html ; E-Leaders Handbook https://www.oecd.org/en/publications/the-e-leaders-handbook-on-the-governance-of-digital-government_ac7f2531-en/full-report/component-8.html . Digital services, privacy, information rights and regulated systems.
- Stanford Encyclopedia of Philosophy, democracy https://plato.stanford.edu/entries/democracy/ ; public justification https://plato.stanford.edu/entries/justification-public/ ; legitimacy https://plato.stanford.edu/entries/legitimacy/ ; legal obligation https://plato.stanford.edu/entries/legal-obligation/ . Political obligation, democratic judgment and normative justification.
- OECD international regulatory cooperation https://www.oecd.org/en/publications/international-regulatory-co-operation_5b28b589-en/full-report/why-does-international-regulatory-co-operation-matter-and-what-is-it_fcb1a9c4.html ; https://www.oecd.org/en/topics/international-regulatory-co-operation.html . International governance, mutual recognition and regulatory equivalence.

# East Asian and European comparative institutions and political development (batch 012)

178 original concise glossary entries covering underrepresented East Asian and German/French historical and contemporary institutional contexts. Historical arrangements are dated or described as historical, rather than claiming unamended constitutional rules remain operative. Definitions avoid current officeholders, military operational detail, and electoral thresholds likely to change except where foundationally specified by constitutional instruments. Consulted primary and official institutional sources for selected factual and thematic verification; this note does not assert individual external verification of every entry.

## East Asia
- Supreme People's Court of China, constitutional text and historical public supervision law: https://english.court.gov.cn/2015-07/17/c_1170165.htm ; https://english.court.gov.cn/2016-04/12/c_1170175_2.htm .
- Hong Kong Basic Law official text, central-territorial competencies and Article 23: https://www.basiclaw.gov.hk/en/basiclaw/chapter2.html ; interpretation and amendment arrangements Article 158: https://www.basiclaw.gov.hk/en/basiclaw/chapter8.html ; PRC constitutional foundational provisions: https://www.basiclaw.gov.hk/en/constitution/chapter1.html .
- Japanese House of Representatives, Constitution including institutional selection, local government and amendment provisions: https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/english/constitution_e.htm ; official overview of National Diet structure: https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/guide/structure.htm ; parliamentary Cabinet system: https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/guide/parliamentary.htm ; constitutional separation of powers: https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/guide/separation.htm .
- Constitutional Court of Korea, official jurisdiction and impeachment procedures: https://ccourt.go.kr/site/eng/ex/bbs/List.do?cbIdx=1081 ; https://www.ccourt.go.kr/site/eng/03/10301040000002020081101.jsp .

## Western European constitutional institutions
- German Bundestag official Basic Law: https://www.bundestag.de/parlament/aufgaben/rechtsgrundlagen/grundgesetz/ ; framework of parliamentary law: https://www.bundestag.de/en/parliament/function/legal/legal-197642 ; legislative passage: https://www.bundestag.de/en/parliament/function/legislation/passage-245704 ; mediation procedure: https://www.bundestag.de/en/parliament/function/legislation/mediation-245702 ; joint Mediation Committee: https://www.bundestag.de/en/committees/mediation .
- French Presidency, official translated Constitution of 1958 and institutional history: https://www.elysee.fr/en/french-presidency/constitution-of-4-october-1958 ; French public administration constitutional information service, missions of Constitutional Council and review mechanisms: https://www.vie-publique.fr/fiches/19551-quelles-sont-les-missions-du-conseil-constitutionnel .

---

## Dictionary batch 013: international monetary governance, development finance, tax, dispute settlement and comparative institutions

482 new original educational definitions. Previous total 5,989; new total 6,471. Selected source checks support the thematic coverage, not individual external verification of every entry.

# Batch 013 main reconstruction source record

Original educational definitions in five categories: international monetary governance, sovereign debt and development financing, international investment and commercial governance, international taxation governance, constitutional and parliamentary procedures. None depends on today's officeholder, a current lending rate or current membership count. Historical arrangements and prospective proposals are labelled as such where appropriate.

Primary references consulted for the framework and factual checks:
- IMF lending facilities, conditions and resources: https://www.imf.org/en/about/factsheets/imf-lending ; https://www.imf.org/en/about/glossary ; https://www.imf.org/annual-report/2026/who-we-are/resources/
- IMF low-income country support: https://www.imf.org/en/about/factsheets/imf-support-for-low-income-countries
- IMF financing assurances and sovereign arrears guidance: https://www.imf.org/en/publications/policy-papers/issues/2024/11/18/guidance-note-on-the-financing-assurances-and-sovereign-arrears-policies-and-the-fund-s-557389
- IMF safeguards assessment: https://www.imf.org/en/about/factsheets/sheets/2023/protecting-imf-resources-safeguards-assessments-of-central-banks
- World Bank financing instruments: https://www.worldbank.org/en/what-we-do/products-and-services/financing-instruments ; https://www.worldbank.org/en/programs/program-for-results-financing
- World Bank Independent Evaluation Group glossary: https://ieg.worldbankgroup.org/evaluations/world-bank-group-outcome-orientation/glossary-0
- Paris Club official framework: https://clubdeparis.org/
- UNCITRAL dispute settlement and transparency rules: https://uncitral.un.org/en/texts/isds ; https://uncitral.un.org/en/texts/arbitration/transparency/faqs ; https://uncitral.un.org/en/transparencyregistry
- ICSID Convention, regulations and rules: https://icsid.worldbank.org/
- OECD corporate taxation reporting: https://www.oecd.org/en/topics/country-by-country-reporting-for-tax-purposes.html ; https://www.oecd.org/en/topics/global-minimum-tax.html ; https://www.oecd.org/en/topics/sub-issues/beps-multilateral-instrument.html
- OECD global minimum tax administrative guidance: https://www.oecd.org/content/dam/oecd/en/topics/policy-sub-issues/global-minimum-tax/administrative-guidance-global-anti-base-erosion-rules-pillar-two-june-2024.pdf
- UK Parliament procedural guidance: https://guidetoprocedure.parliament.uk/articles/O6TVkCLh/bill-stages-overview ; https://guidetoprocedure.parliament.uk/articles/c6K8cej2/delegated-legislation-overview
- International IDEA constitutional court fundamentals: https://www.idea.int/sites/default/files/publications/the-fundamentals-of-constitutional-courts.pdf
- Hague Conference conventions: https://www.hcch.net/
- UNIDROIT legal instruments: https://www.unidroit.org/

Validated against canonical 5,989 entries and reconstructed regional complement of 177. Normalized names and parenthetical aliases are unique. Removed four exact collisions and ten semantic overlaps, including already indexed constitutional doctrines. Text recreated after workspace loss, not byte-identical to lost draft. No repository edits.

# Batch 013 regional recovery

Reconstructed after workspace loss; equivalent original content, not a byte-identical copy of the previously prepared file. The definitions are original short explanations rather than copied passages. Coverage spans Asian regional economic cooperation, South Asian constitutional institutions and Southeast Asian institutional development. It avoids current officeholders and treats historical systems as historical. Constitutional descriptions are not claims of uninterrupted contemporary institutional operation.

Primary-source reference points used for preparation:
- ASEAN legal instruments and institutional structure: https://asean.org/ and https://agreement.asean.org/
- Mekong River Commission, 1995 Mekong Agreement and procedures: https://www.mrcmekong.org/
- BIMSTEC charter and sectors: https://bimstec.org/
- Asian Development Bank regional cooperation and development funding: https://www.adb.org/what-we-do/regional-cooperation-integration/overview
- ASEAN+3 Macroeconomic Research Office: https://amro-asia.org/
- Asia-Pacific Economic Cooperation: https://www.apec.org/
- Asian Infrastructure Investment Bank: https://www.aiib.org/
- Pakistan National Assembly constitutional texts: https://na.gov.pk/en/downloads.php
- Bangladesh Constitution: http://bdlaws.minlaw.gov.bd/act-367.html
- Nepal Constitution and legislation: https://lawcommission.gov.np/
- Indonesia legal database: https://peraturan.bpk.go.id/
- Philippines Constitution and statutes: https://www.officialgazette.gov.ph/constitutions/1987-constitution/
- Philippines Supreme Court decisions: https://elibrary.judiciary.gov.ph/
- Bangsamoro Parliament: https://parliament.bangsamoro.gov.ph/
- Cambodia Extraordinary Chambers: https://www.eccc.gov.kh/
- Vietnam National Assembly: https://quochoi.vn/

Prior canonical dictionary: 5,989 records inclusive of inline starter and indexed chunks. Normalized and terminal-parenthetical unique-name comparison performed against all records. Removed several overlapping candidates (constitutional articles already represented by their associated institution, historical renamed agreement, and an already indexed ceasefire arrangement). No repository modifications.

---

## Dictionary batch 014: political sociology, indigenous rights, political behaviour, regional governance, migration and peace

425 new original educational definitions. Previous total 6,471; new total 6,896. Selected source checks support the thematic coverage, not individual external verification of every entry.

# Dictionary batch 014

425 original concise educational terms covering political sociology and collective action (109), Indigenous rights and nationality (95), electoral behaviour and administration (80), Latin American and African institutions (77), forced migration and peace processes (64). The text is not a reproduction of source wording. Historical instruments and context-sensitive institutional arrangements are described with qualifications when relevant. Primary and scholarly references support selected thematic factual checks, not a claim that each individual entry was independently externally verified. No current officeholders or operational violence guidance.

## Political sociology and democratic practice
- Tarrow, Power in Movement, political opportunities and constraints: https://www.cambridge.org/core/books/abs/power-in-movement/political-opportunities-and-constraints/671B8882CB094A0FAC776FB3B599457F
- Taylor, movement abeyance: https://onlinelibrary.wiley.com/doi/abs/10.1002/9780470674871.wbespm001.pub2
- International IDEA, Political Parties and Citizen Movements in Asia and Europe: https://www.idea.int/sites/default/files/publications/political-parties-and-citizen-movements-in-asia-and-europe.pdf
- International IDEA democracy methodology and political participation: https://www.idea.int/sites/default/files/2026-04/democracy-tracker-methodology-v3-2026.pdf
- APSA civic engagement: https://educate.apsanet.org/civic-engagement-resource-collection/apsas-statement-on-civic-engagement-and-voting
- American National Election Studies archive: https://www.icpsr.umich.edu/sites/rcmd/view/collections/3
- Comparative Study of Electoral Systems: https://cses.org/
- World Values Survey: https://www.worldvaluessurvey.org/
- European Social Survey: https://www.europeansocialsurvey.org/
- Afrobarometer: https://www.afrobarometer.org/
- International IDEA electoral management and electoral integrity resources: https://www.idea.int/

## Indigenous rights and nationality
- UN Declaration on the Rights of Indigenous Peoples: https://www.un.org/development/desa/Indigenouspeoples/wp-content/uploads/sites/19/2018/11/UNDRIP_E_web.pdf
- ILO Indigenous and Tribal Peoples Convention and standards: https://www.ilo.org/
- Canada's Nisga'a treaty official description: https://www.canada.ca/en/crown-indigenous-relations-northern-affairs/news/2022/05/celebrating-the-22nd-anniversary-of-the-nisgaa-treaty.html
- Canadian land claims and treaty instruments: https://natural-resources.canada.ca/sites/nrcan/files/earthsciences/pdf/treaties_and_comprehensive_land_claims_in_canada_WCAG.pdf
- Elections NZ Māori Electoral Option and local representation: https://elections.nz/democracy-in-nz/what-is-an-electoral-roll/what-is-the-maori-electoral-option ; https://elections.nz/democracy-in-nz/about-elections/what-are-local-elections
- Council of Europe minority languages and minority protections: https://www.coe.int/en/web/european-charter-regional-or-minority-languages ; https://www.coe.int/en/web/minorities
- Global Indigenous Data Alliance CARE Principles: https://www.gida-global.org/care

## Migration, peace and transitional justice
- UNHCR glossary: https://www.unhcr.org/glossary/
- ILO labour migration and employer responsibilities: https://www.ilo.org/ilo-helpdesk-questions-and-answers-business-and-labour-migration
- UN Peacemaker mediation process design: https://peacemaker.un.org/en/areas-of-work/mediation-process-design
- UN sustaining peace guidance: https://www.un.org/peacebuilding/sites/default/files/documents/guidance-on-sustaining-peace.170117.final_.pdf
- OHCHR transitional justice: https://www.ohchr.org/en/transitional-justice/about-transitional-justice-and-human-rights

## Regional institutions
- OAS Inter-American Democratic Charter: https://www.oas.org/en/iachr/mandate/Basics/democraticcharter.asp
- Inter-American Commission procedural and treaty materials: https://www.oas.org/en/iachr/
- Mercosur institutional structure and foundational texts: https://www.mercosur.int/en/about-mercosur/what-is-mercosur ; https://www.mercosur.int/en/documents/founding-texts
- ECLAC Escazú Agreement: https://www.cepal.org/en/escazuagreement
- African Union integration report: https://au.int/sites/default/files/documents/45243-doc-20250722_African_Integration_Report_main_report_EN_1_1.pdf
- African Union political affairs, governance and election observation: https://au.int/en/blockdatas/political-affairs-political-affairs-peace-and-security-paps/page-political-affairs-3
- African Union treaty collection: https://au.int/en/treaties

Validation: canonical manifest and inline starter total 6,471. Removed 12 normalized duplicates and 41 additional semantic or low-value candidates, leaving 425. All accepted names and terminal parenthetical aliases unique against canonical and newly accepted entries.

---

## Dictionary batch 015: comparative constitutional institutions, public finance, rights and normative political theory

442 new original educational definitions. Previous total 6,896; new total 7,338. Selected source checks support the thematic coverage, not individual external verification of every entry.

# Dictionary batch 015

442 new concise original entries: Latin American constitutional institutions and political development (104), Pacific constitutional and parliamentary institutions (98), African constitutional accountability and political institutions (77), normative political theory and rights analysis (88), public financial management and institutional accountability (75). The entries use original wording and primary or foundational scholarly references for selected institutional details and thematic checks, not a claim of individual external verification for all entries. Historical institutions are labelled accordingly; rights procedures are summarized, not legal advice.

## Constitutional institutions
- Peru Congress, constitutional text and electoral institutions: https://www.congreso.gob.pe/Docs/files/constitucionpolitica-27-04-2015.pdf ; https://www3.congreso.gob.pe/Docs/biblioteca/Constitucion/CP-ED-Nov2022/files/basic-html/page106.html ; https://leyes.congreso.gob.pe/Documentos/Leyes/26486.pdf
- Uruguay's official 1967 constitutional consolidation and administrative courts code: https://www.impo.com.uy/bases/constitucion/1967-1967 ; https://www.impo.com.uy/bases/codigo-contencioso-administrativo/20333-2024
- Brazil official federal Constitution, including specialized judicial remedies: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm ; original text: https://www.planalto.gov.br/ccivil_03/constituicao/douconstituicao88.pdf
- Argentina official legislation and constitutional texts: https://www.argentina.gob.ar/normativa
- Chile Biblioteca del Congreso Nacional: https://www.bcn.cl/leychile/
- South Africa Constitution and Chapter Nine institutions: https://www.justice.gov.za/legislation/constitution/SAConstitution-web-eng.pdf ; judiciary: https://www.justice.gov.za/legislation/constitution/chp08.html ; judicial appointments and accountability: https://www.justice.gov.za/faq/faq-jsc.html
- South African parliamentary structures and committee roles: https://www.parliament.gov.za/how-parliament-is-structured ; https://www.parliament.gov.za/role-of-parliamentary-committee ; constitutional decisions: https://www.concourt.org.za/
- Kenya legal texts including Constitution and legislation: https://new.kenyalaw.org/
- Ghana Parliament institutional and constitutional materials: https://www.parliament.gh/
- Nigeria electoral institutional mandates: https://www.inecnigeria.org/
- Australian Commonwealth Constitution: https://www.legislation.gov.au/C2004Q00685/asmade/1901-01-01/text/original/epub/OEBPS/document_1/document_1.html ; section 128 constitutional provisions: https://www.legislation.gov.au/C2004Q00685/1977-07-29/1977-07-29/text/1/pdf ; legislation database: https://www.legislation.gov.au/ ; High Court judgments: https://www.hcourt.gov.au/
- New Zealand parliamentary practice and committee scrutiny: https://www.parliament.nz/en/visit-and-learn/how-parliament-works/parliamentary-practice-in-new-zealand-2023-by-chapter/chapter-25-role-and-establishment-of-select-committees/ ; https://www.parliament.nz/en/visit-and-learn/how-parliament-works/fact-sheets/parliament-brief-the-legislative-process/ ; legislation: https://www.legislation.govt.nz/
- Pacific Island legal information repository providing primary legislation: https://www.paclii.org/

## Public financial management
- OECD spending reviews and quality budget institutions: https://www.oecd.org/en/topics/sub-issues/spending-reviews.html ; https://www.oecd.org/en/publications/quality-budget-institutions_8e811202-en.html
- PEFA framework and public finance performance: https://www.pefa.org/resources ; https://www.pefa.org/pfm-tracker-2025/en/report/global-pfm-performance/
- INTOSAI standards and public sector performance auditing: https://intosai.org/focus-areas/audit-standards.html ; https://www.issai.org/pronouncements/issai-300-performance-audit-principles/

## Normative political theory
- Stanford Encyclopedia of Philosophy, rights and legal rights: https://plato.stanford.edu/entries/rights/ ; https://plato.stanford.edu/entries/legal-rights/
- SEP authority, paternalism and coercion: https://plato.stanford.edu/entries/authority/ ; https://plato.stanford.edu/entries/paternalism/ ; https://plato.stanford.edu/entries/coercion/
- SEP civil disobedience, republicanism and global justice: https://plato.stanford.edu/entries/civil-disobedience/ ; https://plato.stanford.edu/entries/republicanism/ ; https://plato.stanford.edu/entries/justice-global/

The canonical previous count is 6,896, with 38 starter entries and 14 indexed files. All new terms validated for normalized and parenthetical alias uniqueness against the previous dictionary and within this batch. Excluded three exact normalized overlaps and 21 further semantic or weak candidates after cross-review; other initial regional drafting corrections were made before validation.

---

## Dictionary batch 016: public integrity, disaster governance, treaty oversight and comparative constitutional institutions

424 new original educational definitions. Previous total 7,338; new total 7,762. Selected source checks support the thematic coverage, not individual external verification of every entry.

424 original definitions retained from 429 candidates after exact term/alias and semantic review; five duplicate/weak candidates omitted. The FSTMB name and founding year were checked against the Bolivian Chamber of Deputies. Mexico's National Women's Institute was marked historical following the official 2024 transfer of functions. Sources below support selected institutional details and thematic coverage; this is not a claim that every definition was individually externally verified. Descriptions of constitutional institutions refer to formal roles rather than practical autonomy. Historical institutions are labelled accordingly.

- [UN Convention Against Corruption](https://legal.un.org/avl/HA/uncc/uncc.html), [OECD Public Integrity Handbook](https://www.oecd.org/en/publications/oecd-public-integrity-handbook_ac8ed8e8-en.html)
- [UNDRR terminology](https://www.undrr.org/drr-glossary/terminology), [risk management](https://www.undrr.org/terminology/disaster-risk-management), [risk governance](https://www.undrr.org/terminology/disaster-risk-governance)
- [OHCHR treaty-body handbook](https://www.ohchr.org/Documents/Publications/HR_PUB_15_2_TB%20Handbook_EN.pdf)
- [Colombia 1991 Constitution, official consolidated text](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=4125), [Ecuador Constitution 2008](https://www.gob.ec/sites/default/files/regulations/2020-06/CONSTITUCION%202008.pdf)
- [Mexico Constitution, government library March 2026](https://ci.inegi.org.mx/media/Normateca/CPM/CPM114_03032026.pdf), [2014 electoral reform](https://ine.mx/sobre-el-ine/reforma-constitucional-2014/), [2024 institutional transfer decree](https://sidofqa.segob.gob.mx/notas/docFuente/5744005), [official Secretariat for Women data profile](https://www.datos.gob.mx/organization/about/secretaria_mujeres)
- [Bolivia Constitution](https://www.vicepresidencia.gob.bo/IMG/pdf/nueva_constitucion_politica_del_estado.pdf), [Chamber of Deputies FSTMB](https://diputados.gob.bo/noticias/camara-de-diputados-otorga-reconocimientos-a-la-federacion-de-trabajadores-mineros-de-bolivia-en-su-aniversario/), [Venezuela Constitution](https://incret.gob.ve/public/documentos/CONSTITUCION_DE_LA_REPUBLICA_BOLIVARIANA_DE_VENEZUELA.pdf)
- [Morocco official Constitution 2011](https://www.sgg.gov.ma/Portals/0/constitution/constitution_2011_Fr.pdf), [Tunisia Parliament](https://www.arp.tn/blog/1/post/8473), [Algeria 2020 constitutional revision, official gazette](https://www.joradp.dz/FTP/JO-francais/2020/F2020082.pdf), [Egypt Parliament Constitution](https://www.parliament.gov.eg/Constitution.aspx), [amendment record](https://www.parliament.gov.eg/News_Show.aspx?frm=3537).

### Batch 017 – Comparative constitutional institutions

Original glossary definitions, based on the institutional frameworks and constitutional sources below; country-specific applications supplement, rather than replace, general concepts. Historical arrangements are marked as such; associated statute and institutional details should be read in their jurisdictional context.
- [Malaysia Parliament constitutional reference](https://www.parlimen.gov.my/index.php?action=001&id=123&lang=en&modload=content&uweb=yg), [Parliament general information](https://www.parlimen.gov.my/maklumat-umum.html?uweb=dr).
- [Singapore Constitution](https://sso.agc.gov.sg/act/cons1963?ProvIds=P15-), [Ministry of Manpower tripartism](https://www.mom.gov.sg/employment-practices/tripartism-in-singapore/what-is-tripartism), [tripartite institutions](https://www.mom.gov.sg/employment-practices/tripartism-in-singapore/set-ups-and-initiatives), [HDB social integration](https://www.hdb.gov.sg/about-us/our-role/foster-thriving-communities), [Singapore government historical account](https://www.sg101.gov.sg/economy/surviving-our-independence/1965-1970/).
- [Canada constitutional text](https://laws-lois.justice.gc.ca/eng/Const/FullText.html), [Library of Parliament executive roles](https://library-biblio.parl.ca/sites/PublicWebsite/default/en_CA/ResearchPublications/202509E).
- [Swedish Parliament constitutional framework](https://www.riksdagen.se/en/how-the-riksdag-works/democracy/the-constitution/), [Riksdag and society](https://www.riksdagen.se/en/how-the-riksdag-works/democracy/the-riksdag-in-swedish-society/).
- [Norwegian Storting constitution](https://www.stortinget.no/en/in-english/about-the-storting/the-constitution/), [Storting institutional role](https://www.stortinget.no/en/in-english/about-the-storting/).
- [Danish Constitution](https://www.thedanishparliament.dk/democracy/the-constitutional-act), [Greenland Committee](https://www.thedanishparliament.dk/committees/committees/the-greenland-committee).
- [Finland English Constitution](https://www.finlex.fi/en/legislation/translations/1999/eng/731), [Finnish parliamentary committees](https://parliament.fi/en/members-and-parliamentary-bodies/committees).
- [Iceland government constitutional text](https://www.government.is/library/01-Ministries/Prime-Ministers-Office/constitution_of_iceland.pdf).
- [Spanish Congress Constitution](https://www.congreso.es/en/normas/constitucion), [English text](https://www.congreso.es/constitucion/ficheros/c78/cons_ingl.pdf), [constitutional organs](https://constitucion.congreso.es/organos-constitucionales).
- [Italian Senate Constitution](https://www.senato.it/en/constitution), [official English text](https://www.senato.it/sites/default/files/media-documents/Costituzione_INGLESE_2023.pdf), [Parliament and Senate powers](https://www.senato.it/en/parliamentary-business/powers-senate).
- [Portugal Assembly Constitution, English](https://www.parlamento.pt/Legislacao/Documents/Constitution7thRev2010EN.pdf).

### Batch 018 – policy evaluation, implementation, appraisal and foresight
Original definitions based on the following methodological sources, with general research-method terms included where they directly support public policy analysis.
- [UK Magenta Book evaluation guidance](https://www.gov.uk/government/publications/the-magenta-book/magenta-book-central-government-guidance-on-evaluation-html), [analytical methods annex](https://www.gov.uk/government/publications/the-magenta-book/magenta-book-annex-a-analytical-methods-for-use-within-an-evaluation-html), [realist evaluation guide](https://www.gov.uk/government/publications/the-magenta-book/supplementary-guide-realist-evaluation-html).
- [CDC evaluation framework](https://www.cdc.gov/evaluation/php/evaluation-framework/), [evaluation standards](https://www.cdc.gov/evaluation/php/evaluation-framework/about-evaluation-standards.html).
- [OECD evaluation glossary](https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/06/glossary-of-key-terms-in-evaluation-and-results-based-management-for-sustainable-development-second-edition_2767e14e/632da462-en-fr-es.pdf).
- [Proctor et al., implementation outcomes taxonomy](https://pmc.ncbi.nlm.nih.gov/articles/PMC3068522/), [National Implementation Research Network](https://implementation.fpg.unc.edu/wp-content/uploads/Active-Implementation-Frameworks-One-pager.pdf).
- [HM Treasury Green Book 2026](https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026), [discount rate review](https://www.gov.uk/government/publications/green-book-discount-rate-review-2026/review-of-discounting-in-the-green-book-terms-of-reference).
- [UK Futures Toolkit](https://www.gov.uk/government/publications/futures-toolkit-for-policy-makers-and-analysts/the-futures-toolkit-html), [OECD strategic foresight](https://www.oecd.org/en/about/programmes/strategic-foresight.html), [anticipatory innovation governance](https://www.oecd.org/en/publications/anticipatory-innovation-governance_cce14d80-en.html).

### Batch 019 – Comparative constitutional law, European rights oversight, and official statistics
Original explanatory definitions following primary treaty/institutional sources. No copied legal passages, no generated aliases counted.
- EU Treaty (TEU), https://eur-lex.europa.eu/eli/treaty/teu_2016/2024-09-01 ; TFEU, https://eur-lex.europa.eu/eli/treaty/tfeu_2016/2024-09-01 ; CJEU fundamental cases https://curia.europa.eu/site/jcms/qua1_5960/en/fundamental-cases-at-the-court-of-justice ; EU legal instrument types https://commission.europa.eu/law/law-making-process/types-eu-law_en ; comitology https://commission.europa.eu/law/law-making-process/adopting-eu-law/implementing-and-delegated-acts/comitology_en ; Council voting https://www.consilium.europa.eu/en/council-eu/how-does-the-council-vote/qualified-majority/ ; COREPER https://www.consilium.europa.eu/en/council-eu/how-the-work-in-the-council-is-organised/what-is-coreper/ ; European Parliament oversight https://research.europarl.europa.eu/EPRS_STU%282025%29765768?locale=EN .
- ECHR official convention/protocols https://www.echr.coe.int/en/european-convention-on-human-rights ; admissibility guide https://www.echr.coe.int/documents/604084/839313/Admissibility_guide_ENG.pdf ; Court formations https://www.echr.coe.int/en/judicial-formations ; practice directions https://www.echr.coe.int/practice-directions ; CoE execution supervision https://www.coe.int/en/web/execution/the-supervision-process ; execution glossary https://www.coe.int/en/web/execution/glossary ; monitoring bodies https://www.coe.int/en/web/portal/monitoring-bodies ; social charter procedures https://www.coe.int/en/web/european-social-charter/implementing-the-european-social-charter .
- UN Fundamental Principles of Official Statistics https://unstats.un.org/fpos/ ; National Statistical System handbook https://unstats.un.org/capacity-development/handbook/chapters/Ch3_Handbook_20230417.pdf ; NQAF https://unstats.un.org/UNSDWebsite/nqaf/Attachment%20B-UNNAQF%20Manual%20in%20PDF.pdf ; census registers handbook https://unstats.un.org/unsd/demographic-social/publication/handbook-registers-phc.pdf ; UN CRVS https://unstats.un.org/unsd/demographic/standmeth/principles/m19rev3en.pdf ; UN Legal Identity Agenda https://unstats.un.org/legal-identity-agenda ; World Bank ID4D https://id4d.worldbank.org/guide/glossary ; US Census coverage https://www.census.gov/newsroom/blogs/random-samplings/2021/12/post-enumeration-measuring-coverage-error.html ; apportionment https://www.census.gov/data/tables/2020/dec/2020-apportionment-data.html .
Specific authorities per raw term in block1.txt, block2.txt, block3.txt. The EU procedural autonomy source correction is C-289/21, not C-291/21, and Rewe 33/76. EU direct effect and procedural autonomy differ from previously indexed research-method and political theory meanings. European Parliament censure is a specific treaty instrument and distinct from Indian censure motion. Exclusions for overlapping or peripheral concepts: EU double majority voting (existing qualified majority voting), EU accession criteria (existing Copenhagen criteria), statistical interoperability (existing interoperability), administrative record linkage (existing data linkage), statistical dissemination embargo, census synthetic data and verbal autopsy (scope). The 233 raw candidate lines are screened for exact normalized aliases, with these seven exclusions.

### Batch020 UK territorial constitutional institutions and devolved finance
Original definitions; source references verified in primary statutes and official parliamentary/government materials. Scotland Act (SA) https://www.legislation.gov.uk/ukpga/1998/46 ; Government of Wales Act (GOWA) https://www.legislation.gov.uk/ukpga/2006/32 ; Northern Ireland Act (NIA) https://www.legislation.gov.uk/ukpga/1998/47 ; reserved matters Commons Library https://commonslibrary.parliament.uk/research-briefings/CBP-8544/ ; Commons legislative consent https://commonslibrary.parliament.uk/research-briefings/CBP-8883/ ; NI Assembly procedure https://www.niassembly.gov.uk/news-and-media/assembly-explained/guide-to-procedure/plenary-a-to-z/ ; UK intergovernmental review https://www.gov.uk/government/publications/the-review-of-intergovernmental-relations/review-of-intergovernmental-relations-html ; Belfast Agreement https://www.gov.uk/government/publications/the-belfast-agreement ; UK funding policy https://assets.publishing.service.gov.uk/media/684859e3d0ca5d7801e4e6f6/Statement_of_Funding_Policy.pdf ; Scottish fiscal framework https://www.gov.scot/publications/fiscal-framework-review-independent-report/pages/5/ ; Welsh fiscal framework https://www.gov.wales/fiscal-framework-welsh-government-agreed ; NI interim fiscal framework update https://www.gov.uk/government/publications/northern-ireland-interim-fiscal-framework-implementation-update-relative-funding-methodology/northern-ireland-interim-fiscal-framework-implementation-update .
Explicit source references per row in terms.txt. 75 candidates, one synonym ('Northern Ireland petition of concern', existing 'Petition of concern') excluded; generic D'Hondt seat method is distinct from the statutory ministerial allocation mechanism. All 74 actual retained terms screened against 8,434 previous terms; no source or code overwritten. Section 75 phrasing distinguishes equality due regard from regard to desirability of good relations. No current officeholder claims.

### Batch 021: Australian federal elections and constitutional administration
34 independent definitions verified against official sources; two otherwise useful candidates (collective Cabinet solidarity and caretaker conventions) omitted because the bank already covers collective responsibility and caretaker government. Australian legal rules are jurisdiction-specific, not universal. Sources correspond to each line of the batch's term ledger.
- AEC-TCP: Australian Electoral Commission, https://results.aec.gov.au/17496/website/HouseStateTppFlow-17496-NAT.htm
- AEC-DECL: AEC, https://www.aec.gov.au/FAQs/voter-information-letters.htm
- AEC-GLOSS: AEC, https://emailfooter.aec.gov.au/footer/glossary.htm
- AEC-COUNT: AEC, https://www.aec.gov.au/Voting/counting/election_night.htm and https://www.aec.gov.au/elections/federal_elections/1998/report/scrutiny.htm
- AEC-SEN: AEC, https://www.aec.gov.au/voting/how_to_vote/practice/practice-senate.htm
- AEC-REDIST: AEC, https://www.aec.gov.au/Electorates/Redistributions/steps.htm and https://www.aec.gov.au/redistributions/2025/act/final-redistribution.html
- CONST: Federal Register of Legislation, https://www.legislation.gov.au/constitution; PEO constitutional overview https://peo.gov.au/understand-our-parliament/how-parliament-works/the-australian-constitution/the-australian-constitution-online/overview
- PEO: Parliamentary Education Office glossary https://peo.gov.au/understand-our-parliament/glossary
- PMC-ORG: PM&C Cabinet Handbook 16th edition, https://www.pmc.gov.au/resources/cabinet-handbook/organisation
- PMC-FORM: https://www.pmc.gov.au/resources/cabinet-handbook/forms-cabinet-business
- PMC-SUB: https://www.pmc.gov.au/resources/cabinet-handbook/cabinet-submission-process
- PMC-COM: https://www.pmc.gov.au/resources/cabinet-handbook/annexa
- PMC-CONV: https://www.pmc.gov.au/resources/cabinet-handbook/cabinet-conventions

### Batch 022: New Zealand elections, parliamentary procedure and Treaty governance
31 independently written, source-checked definitions. Generic election count omitted as insufficiently distinctive. Jurisdiction-specific legal provisions should be read with applicable statutory exceptions.
- NZ-MMP: Elections NZ https://elections.nz/democracy-in-nz/what-is-new-zealands-system-of-government/what-is-mmp and https://elections.nz/democracy-in-nz/what-is-new-zealands-system-of-government/how-are-mps-elected
- NZ-COUNT: https://elections.nz/democracy-in-nz/about-elections/how-are-general-election-votes-counted
- NZ-INTEGRITY: https://elections.nz/democracy-in-nz/about-elections/election-integrity
- NZ-ELECT: Electoral Act 1993 s268 https://www.legislation.govt.nz/act/public/1993/0087/latest/DLM310495.html ; https://elections.nz/democracy-in-nz/what-are-electorates/who-reviews-electorate-boundaries
- NZ-BILLS: New Zealand Parliament https://www.parliament.nz/en/visit-and-learn/how-parliament-works/fact-sheets/parliament-brief-the-legislative-process
- NZ-FIN: https://www.parliament.nz/en/pb/parliamentary-rules/standing-orders-2026-by-chapter/chapter-6-financial-procedures/
- NZ-URG: https://www.parliament.nz/en/visit-and-learn/how-parliament-works/fact-sheets/what-is-urgency
- NZ-PROC: https://www.parliament.nz/en/pb/parliamentary-rules/standing-orders-2026-by-chapter/chapter-3-general-procedures/
- NZ-FORM: DPMC Cabinet Manual https://www.dpmc.govt.nz/our-business-units/cabinet-office/supporting-work-cabinet/cabinet-manual/6-elections-transitions-and-government-formation/government-formation
- NZ-CAB: https://www.dpmc.govt.nz/our-business-units/cabinet-office/supporting-work-cabinet/cabinet-manual/5-cabinet-decision-making/principles-cabinet-decision-making
- NZ-MAND: Te Tari Whakatau Red Book https://www.whakatau.govt.nz/te-tira-kurapounamu-treaty-settlements/the-red-book/large-natural-groups
- NZ-REDRESS: https://whakatau.govt.nz/te-tira-kurapounamu-treaty-settlements/find-a-treaty-settlement/ngai-tai-ki-tamaki and https://www.whakatau.govt.nz/te-tira-kurapounamu-treaty-settlements/find-a-treaty-settlement/maniapoto
- NZ-DIST: Waitangi Tribunal https://www.waitangitribunal.govt.nz/en/inquiries/district-inquiries/what-is-a-district-inquiry
- NZ-KAU: https://www.waitangitribunal.govt.nz/en/inquiries/kaupapa-inquiries/kaupapa-inquiries

### Batch 023: German constitutional adjudication and parliamentary oversight
32 original, jurisdiction-specific terms; case descriptions are historical holdings rather than representations of all subsequent legal developments. German Basic Law reference reflects official English text amended through March 2025; current constitutional jurisdiction Article 94, not the pre-amendment numbering. Parenthetical case dates removed as alias keys; dates retained in text or title.
- DE-ORG: Federal Constitutional Court https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/TypesOfProceedings/OrganstreitProceedings/organstreitproceedings_node.html
- DE-ABSTRACT: https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/TypesOfProceedings/AbstractJudicialReviewProceedings/abstractjudicialreviewproceedings_node.html
- DE-REF: https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html Article 100; https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/TypesOfProceedings/SpecificJudicialReviewProceedings/specificjudicialreviewproceedings_node.html
- DE-FED: https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/TypesOfProceedings/DisputesBetweenTheFederationAndTheLaender/disputesbetweenthefederationandthelaender.html
- DE-GG: https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html
- DE-ELECT: https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/TypesOfProceedings/ElectoralComplaints/electoralcomplaints_node.html
- DE-FUND: https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2024/bvg24-009.html
- DE-HISTORY: https://www.bundesverfassungsgericht.de/EN/TheFederalConstitutionalCourt/History/history_node.html and https://www.bundesverfassungsgericht.de/EN/Decisions/DecisionsPublishedInTheOfficialDigest/_functions/akkordeon_band1-9.html
- DE-CENSUS: https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/EN/1983/12/rs19831215_1bvr020983en.html
- DE-SOLANGE: https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/EN/2000/06/ls20000607_2bvl000197en.html
- DE-LISBON: https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/EN/2009/06/es20090630_2bve000208en.html
- DE-PSPP: https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2020/bvg20-032.html
- DE-CLIMATE: https://www.bundesverfassungsgericht.de/e/rs20210324_1bvr265618en.html
- DE-BUDGET: https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/EN/2023/11/fs20231115_2bvf000122en.html
- DE-FORGOTTEN1: https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2019/bvg19-083.html
- DE-FORGOTTEN2: https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2019/bvg19-084.html
- DE-REFORM: https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2024/bvg24-064.html
- DE-SCRUT: German Bundestag https://www.bundestag.de/en/parliament/function/scrutiny/instruments_scrutiny-245710
- DE-ELDERS: https://www.bundestag.de/en/parliament/elders/815058-815058
- DE-INQUIRY: https://www.bundestag.de/en/committees/bodies/inquiry

### Batch 024: Swiss federalism, direct democracy and parliamentary procedure
27 original jurisdiction-specific definitions. Federal mandatory referendum requirements distinguish constitutional amendments and supranational accession from other constitutional referendum classes. Generic double majority excluded because existing entry explicitly covers Switzerland. Sources checked 24 December 2026.
- CH-CONST: https://www.parlament.ch/centers/documents/en/20240301_BV-en.pdf (Federal Constitution, arts. 140, 142, 149–150; Parliament Act)
- CH-STATES: https://www.parlament.ch/en/organe/council-of-states
- CH-JOINT: https://www.parlament.ch/en/organe/united-federal-assembly
- CH-MAJ: https://www.ch.ch/en/votes-and-elections/votes/popular-majority-and-majority-of-the-cantons/
- CH-INIT: https://www.ch.ch/fr/systeme-politique/droits-politiques/initiatives/initiative-federale/
- CH-INSTR: https://www.parlament.ch/fr/%C3%BCber-das-parlament/portrait-du-parlement/objets-soumis-deliberation-et-procedure-parlementaire/initiative-parlementaires-initiatives-deposees-par-des-cantons-et-interventions/ and https://www.parlament.ch/fr/%C3%BCber-das-parlament/portrait-du-parlement/statut-assemblee-federale/assemblee-federale-et-le-conseil-federal/interventions-parlementaires
- CH-OFFICE: https://www.parlament.ch/en/organe/national-council/office-national-council
- CH-COMMON: https://www.parlament.ch/fr/%C3%BCber-das-parlament/portrait-du-parlement/organisation-assemblee-federale/organes-communs-aux-deux-conseils
- CH-DRAFT: https://www.parlament.ch/en/organe/committees/other-committees/committee-drc
- CH-FINDEL: https://www.parlament.ch/en/organe/Pages/Finanzdelegation.aspx
- CH-FIN: https://www.parlament.ch/en/organe/committees/supervisory-committees/committees-fc
- CH-CONTROL: https://www.parlament.ch/en/organe/committees/supervisory-committees/control-committees-cc/sachbereiche
- CH-SERV: https://www.parlament.ch/en/%C3%BCber-das-parlament/parliamentary-services
- CH-CURIA: https://www.parlament.ch/en/ratsbetrieb/curia-vista/
- CH-CANTG: https://www.ch.ch/en/political-system/cantons/cantonal-government-role-and-composition/
- CH-CANTP: https://www.ch.ch/en/political-system/cantons/cantonal-parliament-role-and-composition/
- CH-EQ: https://www.efv.admin.ch/dam/efv/en/dokumente/finanzausgleich/dokumentation/finanzausgleich-2020.pdf.download.pdf/Finanzausgleich-2020-e.pdf
- CH-EQR: https://www.estv.admin.ch/en/fiscal-equalization-nfe

### Batch 025: Dutch constitutional institutions and parliamentary governance
Original definitions, source identifiers per row in terms.txt:
- NL-CONST: https://open.overheid.nl/documenten/oep-94525e126947fe282e35bda581b3d76e644f2793/stb-2023-105
- NL-PAR: https://www.government.nl/themes/government-and-democracy/parliament/senate-and-house-of-representatives
- NL-FORM: https://www.government.nl/government/about-the-government/forming-a-new-government
- NL-CONF: https://www.government.nl/themes/government-and-democracy/parliament/relationship-between-government-and-parliament
- NL-GOV: https://www.government.nl/government/about-the-government
- NL-SEN: https://www.senate.nl/9370000/1/j9vvkfvj6b325az/vkqidrcykkun/f%3D/vkqidruoyfo3.pdf
- NL-QUEST: https://www.houseofrepresentatives.nl/how-parliament-works/democracy-netherlands/duties-and-rights/right-question-cabinet
- NL-PET: https://www.houseofrepresentatives.nl/members_of_parliament/committees/verz
- NL-INQ: https://www.houseofrepresentatives.nl/how-parliament-works/democracy-netherlands/duties-and-rights/right-investigation-and-inquiry
- NL-RVS: https://www.raadvanstate.nl/talen/en/
- NL-EL: https://english.kiesraad.nl/elections/elections-of-the-house-of-representatives
- NL-SE: https://english.kiesraad.nl/elections/elections-of-the-senate
- NL-COL: https://english.kiesraad.nl/elections/electoral-colleges-for-the-senate
- NL-TERR: https://www.government.nl/themes/government-and-democracy/public-administration/provinces-municipalities-and-water-authorities
- NL-BES: https://www.government.nl/themes/government-and-democracy/caribbean-parts-of-the-kingdom/governance-of-bonaire-st-eustatius-and-saba
- NL-KING: https://www.government.nl/themes/government-and-democracy/caribbean-parts-of-the-kingdom/governance-of-aruba-curacao-and-st-maarten
- NL-BUD: https://www.government.nl/themes/economy/budget-day/budget-process
- NL-KING-RVS: https://www.raadvanstate.nl/publicaties/toespraken-vice-president/70-years-charter-for-the-kingdom/
- NL-CENTRAL: https://www.government.nl/themes/government-and-democracy/public-administration/organisation-of-central-government
- NL-COMM: https://www.government.nl/themes/government-and-democracy/provinces/king%E2%80%99s-commissioner
- NL-JOINT: https://www.government.nl/themes/government-and-democracy/provinces/provincial-executive-members/the-tasks-of-provincial-executive-members
- NL-MAYOR: https://www.government.nl/themes/government-and-democracy/municipalities/mayors/selection-appointment-dismissal-and-resignation
- NL-ALDER: https://www.government.nl/themes/government-and-democracy/municipalities/portfolio-holders/tasks-of-portfolio-holders
- NL-AFFAIRS: https://www.government.nl/themes/government-and-democracy/caribbean-parts-of-the-kingdom/responsibilities-of-the-netherlands-aruba-curacao-and-st-maarten
- NL-FISCAL: https://www.raadvanstate.nl/fiscalmonitoring/arrangements-finance/

### Batch 026: Japanese constitutional institutions and parliamentary procedure
Original study definitions based on the following official sources. Article references are recorded in terms.txt.
- JP-CONST: Constitution of Japan, House of Councillors https://www.sangiin.go.jp/eng/law/tcoj/index.htm
- JP-SESS: House of Councillors guide to Diet sessions https://www.sangiin.go.jp/eng/guide/activi/index2.htm
- JP-REL: House of Councillors relationship to other bodies https://www.sangiin.go.jp/eng/guide/relation/index.htm
- JP-COM: House of Representatives committee functions https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/guide/committee.htm
- JP-PAMP: House of Councillors official National Diet guide https://www.sangiin.go.jp/eng/pamphlet/pdf/202207-all-english.pdf
- JP-LEG: House of Councillors legislative procedure https://www.sangiin.go.jp/eng/guide/legi/
- JP-TYPES: House of Representatives committee types https://www.shugiin.go.jp/internet/itdb_english.nsf/html/statics/guide/types.htm

### Batch 027: Belgian federalism and constitutional institutions
Original definitions verified against Belgian official institutions.
- B: Constitution (2025 consolidated): https://www.senate.be/doc/20250625_CONSTITUTION.pdf
- C: https://chancellery.belgium.be/en/directorate-general-secretariats-and-coordination/
- S: https://www.senate.be/english/SenateCompetencesEN.html and https://www.senate.be/english/ParlRelationEN.html
- P: https://www.dekamer.be/kvvcr/pdf_sections/pri/fiche/en_11_06.pdf
- R: https://www.vlaanderen.be/en/finance-flanders/discover-flanders/flanders-part-of-a-federal-state/the-political-structure
- F: https://budget-finances.cfwb.be/en/about-us/belgian-institutions/q/2025/ and https://pdg.be/en/desktopdefault.aspx/tabid-3989/7169_read-41453/desktopdefault.aspx
- T: https://diplomatie.belgium.be/en/treaties/how-does-treaty-come-about
- E: https://diplomatie.belgium.be/en/policy/coordination-european-affairs/directorate-general-european-affairs/coordination
- J: https://en.const-court.be/court/presentation/jurisdiction
- V: https://www.dekamer.be/kvvcr/pdf_sections/pri/fiche/en_04_00.pdf

### Batch 028 — South Korean constitutional and parliamentary governance
31 original definitions; checked against authoritative constitutional, parliamentary, judicial and local-government sources. Source codes in terms.txt.
- C: Constitution, https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=1
- N: National Assembly Act, https://elaw.klri.re.kr/eng_mobile/ganadaDetail.do?hseq=75207&key=NATIONAL+ASSEMBLY+ACT&param=N&type=abc
- J: Constitutional Court, https://www.ccourt.go.kr/site/eng/ex/bbs/List.do?cbIdx=1081
- J1: https://www.ccourt.go.kr/site/eng/03/10301020000002020081101.jsp
- J2: https://english.ccourt.go.kr/site/eng/03/10301030000002020081101.jsp
- J3: https://ccourt.go.kr/site/eng/03/10301050000002020081101.jsp
- J4: https://ccourt.go.kr/site/eng/03/10302030000002020081101.jsp
- L: Local Autonomy Act https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=74756&key=&type=new
- L1: Resident Ordinance Initiative https://elaw.klri.re.kr/eng_mobile/viewer.do?hseq=63862&key=10&type=part
- L2: Recall of Elected Officials Act https://elaw.klri.re.kr/eng_mobile/ganadaDetail.do?hseq=63960&key=RECALL+OF+ELECTED+OFFICIALS+ACT&param=R&type=abc
- A: https://www.acrc.go.kr/menu.es?mid=a20102000000
- H: https://www.humanrights.go.kr/eng/contents/view?contentsNo=137&menuLevel=3&menuNo=132

### Batch 029 — French Fifth Republic constitutional and parliamentary governance
32 original definitions, terminology checked against the Constitution and official parliamentary/government resources.
C: https://qpc360.conseil-constitutionnel.fr/constitution-4-octobre-1958 ; English constitutional block https://qpc360.conseil-constitutionnel.fr/constitutional-block
S: https://www.senat.fr/lng/en/the-senates-role/the-legislative-process.html ; https://www.senat.fr/connaitre-le-senat/role-et-fonctionnement/la-navette-parlementaire.html
A: https://www.assemblee-nationale.fr/dyn/synthese/fonctionnement-assemblee-nationale/travail-legislatif/la-procedure-legislative
O: https://questions.assemblee-nationale.fr/synthese/deputes-groupes-parlementaires/la-place-des-groupes-d-opposition-et-des-groupes-minoritaires
V: https://www.vie-publique.fr/fiches/19523-quest-ce-quune-motion-de-censure-lassemblee-nationale
B: https://www.vie-publique.fr/fiches/288583-quest-ce-que-le-vote-bloque
R: https://vie-publique.fr/fiches/23968-en-quoi-consiste-le-referendum-dinitiative-partagee
J: https://qpc360.conseil-constitutionnel.fr/commentaire-decision-2010-617-dc-0
G: https://www.vie-publique.fr/files/collection_number/portrait/photo/9782111455788.pdf pp336–358

## Batch 030 — Czech constitutional institutions and democratic governance (30)
Original concise definitions for comparative politics; sources verified against official primary materials. Source codes:
- C: https://pspen.psp.cz/chamber-members/legal-framework/ ; https://www.psp.cz/docs/laws/constitution.html
- L: https://pspen.psp.cz/chamber-members/legal-framework/legislative-activity/
- S: https://www.senat.cz/informace/pro_verejnost/infocentrum/19_0049_brozura_senat_vse_en.pdf
- J: https://usoud.cz/en/competences
- K: https://www.usoud.cz/en/legal-basis
- CH: https://www.usoud.cz/fileadmin/user_upload/ustavni_soud_www/Pravni_uprava/AJ/Charter_of_Fundamental_Rights_and_Freedoms.pdf
- LIS: https://usoud.cz/en/decisions/2008-11-26-pl-us-19-08-treaty-of-lisbon-i
- SA: https://www.nssoud.cz/en/about-the-court/general-information
- EL: https://www.nssoud.cz/en/administrative-justice/the-procedural-guide/justice-in-electoral-matters-and-local-and-regional-referdum
- PP: https://www.nssoud.cz/en/administrative-justice/the-procedural-guide/justice-in-matters-concerning-political-parties-or-political-movements
- AUD: https://nkuweb.nku.cz/en/about-us/
- O: https://www.ochrance.cz/en/o-nas/
- G: https://vlada.gov.cz/en/ppov/lrv/uvod-en-24877/
- E: https://pspen.psp.cz/chamber-members/eu-international-cooperation/
- M: https://vlada.gov.cz/en/jednani-vlady/policy-statement/policy-statement-of-the-government-193762/
Term-level references:
- Czech Charter of Fundamental Rights and Freedoms: CH;K
- Czech constitutional material core: C Art 9;LIS
- Czech constitutional order: C Art 112;K
- Czech constitutional amendment supermajority: C Art 39.4;L
- Czech constitutional transfer of powers: C Arts 10a,39.4
- Czech international treaty precedence: C Art 10
- Czech Chamber of Deputies: C Arts 15–18,42,68,72
- Czech Senate: C Arts 15–18,40;S
- Czech Senate statutory measures: C Art 33;S
- Czech Article 40 mandatory Senate consent: C Art 40;L
- Czech lower-house override of Senate: C Arts 47–48;L
- Czech presidential legislative veto: C Art 50
- Czech regional legislative initiative: C Art 41.2
- Czech exclusive lower-house budget authority: C Art 42
- Czech parliamentary no-confidence procedure: C Art 72
- Czech three-attempt government formation: C Art 68
- Czech Chamber self-dissolution: C Art 35
- Czech presidential constitutional charge: C Art 65;K
- Czech Article 66 presidential incapacity: C Art 66
- Czech Constitutional Court: C Arts 83–87;J
- Czech treaty pre-ratification review: C Art 87.2;J;LIS
- Czech municipal constitutional complaint: C Art 87.1(c);J
- Czech Supreme Administrative Court: SA;C Art 91
- Czech electoral judicial review: EL
- Czech political party dissolution jurisdiction: PP;J
- Czech Supreme Audit Office: C Art 97;AUD
- Czech Public Defender of Rights: O
- Czech Government Legislative Council: G
- Czech parliamentary EU scrutiny reserve: E
- Czech mixed model of public administration: C Art 105;M

## Batch 031 — Polish democratic and constitutional governance (35)
Original definitions of comparative-political institutions and procedures; constitutional design, not a claim that every institution's current practice conforms to that design. Three overlapping terms excluded: constitutional complaint, Council of Ministers, investigative committee. Primary sources:
- C: https://www.sejm.gov.pl/prawo/konst/angielski/konse.htm
- S: https://www.senat.gov.pl/en/about-the-upper-house/
- X: https://www.senat.gov.pl/en/about-the-senate/konstytucja/chapter-x/
- R: https://www.senat.gov.pl/en/about-the-senate/konstytucja/chapter-xii/
- I: https://api.sejm.gov.pl/eli/acts/DU/2018/2120/text.html
- T: https://bip.brpo.gov.pl/en/content/constitution-republic-poland
- A: https://www.nik.gov.pl/en/about-us/
- H: https://bip.brpo.gov.pl/en/content/about-commissioner-human-rights
- L: https://www.gov.pl/web/civilservice/basic-information-about-poland ; https://www.gov.pl/attachment/81791d32-d898-47f0-86a5-1f6fd2f2c2bb (p94)
- V: https://www.paih.gov.pl/en/polish-regions/voivodships/
Term-level references:
- Polish Senate: C Arts 95–97;S
- Polish National Assembly: C Arts 114,130,145
- Marshal of the Sejm: C Arts 110,131
- Polish parliamentary citizens' legislative initiative: C Art 118.2;I
- Polish Senate legislative reconsideration: C Art 121;S
- Polish presidential statutory veto: C Art 122
- Polish urgent legislative procedure: C Art 123
- Polish constitutional confirmatory referendum: C Art 235.6;R
- Polish national referendum: C Art 125
- Polish constitutional transfer of competences: C Art 90
- Polish presidential constitutional accountability: C Art 145
- Polish presidential incapacity procedure: C Art 131
- Polish three-stage government formation: C Arts 154–155
- Polish constructive vote of no confidence: C Art 158
- Polish individual ministerial censure: C Art 159
- Polish State Tribunal: C Arts 198–201
- Polish Constitutional Tribunal: C Arts 188–197;T
- Polish constitutional question of law: C Art 193
- Polish National Council of the Judiciary: C Arts 179,186–187
- Polish Supreme Audit Office (NIK): C Arts 202–207;A
- Polish Commissioner for Human Rights: C Arts 208–212;H
- Polish Commissioner for Children's Rights: C Art 72.4
- Polish National Broadcasting Council: C Arts 213–215
- Polish Monetary Policy Council: C Art 227;X
- Polish budget initiative monopoly: C Art 221;X
- Polish budgetary dissolution power: C Art 225;X
- Polish constitutional public debt ceiling: C Art 216.5;X
- Polish gmina: C Art 164;L
- Polish powiat: L;V
- Polish voivodeship: L;V
- Polish voivode: C Arts 152,171;V
- Polish voivodeship marshal: L p94
- Polish regional assembly (sejmik): L p94
- Polish local self-government referendum: C Art 170
- Polish regional chambers of audit: C Art 171.2

## Batch 032 — Austrian federal constitutional institutions and participatory governance (30)
Original comparative government definitions based on primary constitutional and institutional sources. Excluded generic overlapping administrative complaint, initiative motion and revenue sharing.
- C: https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=bundesnormen&Gesetzesnummer=10000138
- NC: https://www.parlament.gv.at/en/explore/members-and-entities/the-national-council
- FC: https://www.parlament.gv.at/en/explore/members-and-entities/the-federal-council/index.html
- FA: https://www.parlament.gv.at/en/explore/members-and-entities/federal-assembly/index.html
- F: https://www.parlament.gv.at/en/explore/political-system/the-federal-state-of-austria/index.html
- G: https://www.parlament.gv.at/verstehen/politisches-system/bund-laender/landesregierungen/index.html
- L: https://www.parlament.gv.at/en/explore/making-laws/how-laws-are-made
- D: https://www.parlament.gv.at/en/explore/democracy-and-elections/parliament-and-elections/index.html ; https://www.parlament.gv.at/beteiligen/hilfe/haeufige-fragen
- P: https://www.parlament.gv.at/en/explore/political-system/the-federal-president
- Q: https://www.parlament.gv.at/en/explore/exercising-control/political-control/right-of-interpellation
- I: https://www.parlament.gv.at/en/explore/exercising-control/political-control/investigating-committees/index.html
- EU: https://www.parlament.gv.at/verstehen/politisches-system/bund-laender/prinzip
- J: https://www.vfgh.gv.at/kompetenzen-und-verfahren/functions.en.html
- A: https://www.rechnungshof.gv.at/rh/home/wer-wir-sind/RechnungshofOesterreich/Austrian_Court_of_Audit.html
- O: https://volksanwaltschaft.gv.at/en/for-human-rights/
Term-level references:
- Austrian National Council: C Arts 24,26,74;NC
- Austrian Federal Council: C Arts 34–37;FC
- Austrian Federal Assembly: C Arts 38–40;FA
- Austrian provincial diet: C Arts 34–35,95;F
- Austrian provincial governor: C Arts 101–103;G
- Austrian indirect federal administration: C Arts 102–103;G
- Austrian residual provincial competence: C Art 15.1;F
- Austrian Article 15a agreement: C Art 15a;https://ris.bka.gv.at/eli/bgbl/1930/1/A15a/NOR40045742
- Austrian federal council suspensive objection: C Art 42;FC
- Austrian federal council absolute veto: C Art 44.2;L
- Austrian constitutional total revision: C Art 44.3
- Austrian constitutional partial revision referendum: C Art 44.3
- Austrian popular initiative (Volksbegehren): C Art 41.2;D
- Austrian binding referendum (Volksabstimmung): C Arts 43–45;D
- Austrian public consultation (Volksbefragung): C Art 49b;D
- Austrian presidential recall referendum: C Art 60.6;P
- Austrian presidential constitutional impeachment: C Arts 68,142;FA
- Austrian National Council individual ministerial no confidence: C Art 74;NC
- Austrian parliamentary right of citation: C Art 75;https://www.parlament.gv.at/en/services/inquiry-service/faq/parliament
- Austrian parliamentary minority inquiry committee: C Art 53;I
- Austrian parliamentary urgent question: Q
- Austrian provincial common EU position: C Art 23d;EU
- Austrian Constitutional Court individual application: J;C Arts 139–140
- Austrian Constitutional Court party application: J;C Arts 139–140
- Austrian Court of Audit: C Arts 121–128;A
- Austrian Ombudsman Board: C Arts 148a–148j;O
- Austrian municipal own sphere of competence: C Arts 116,118
- Austrian municipal delegated sphere of competence: C Art 119
- Austrian Vienna dual municipal-provincial status: C Arts 108–112;G
- Austrian federal constitutional supermajority: C Art 44.1

## Batch 033 — Romanian constitutional and parliamentary governance (30)
Original comparative-political definitions based on official consolidated constitutional provisions (not the pre-2003 text) and primary institutional sources. Four generic or overlapping candidates excluded.
- C: https://avp.ro/wp-content/uploads/2020/08/constitutioneng.pdf
- P: https://www.cdep.ro/ords/pls/dic/site.page?id=371&idl=2&par1=3
- J: https://www.cdep.ro/ords/pls/dic/site.page?id=339&idl=2&par1=5
- O: https://avp.ro/index.php/en/contact-the-ombudsperson/atributiile-avocatului-poporului-engl/
- E: https://avp.ro/index.php/en/area-of-activity/constitutional-and-administrative-litigation-service/overview/
Term-level references:
- Romanian Chamber of Deputies: C Arts 61–62,75;P
- Romanian Senate: C Arts 61–62,75;P
- Romanian first-notified chamber: C Art 75;P
- Romanian decision-making chamber: C Art 75;P
- Romanian minority parliamentary representation: C Art 62.2
- Romanian citizens' legislative initiative: C Art 74
- Romanian presidential legislative reconsideration: C Art 77;P
- Romanian presidential dissolution of Parliament: C Art 89;P
- Romanian presidential suspension referendum: C Art 95;P
- Romanian presidential high-treason procedure: C Art 96
- Romanian presidential interim succession: C Art 98
- Romanian motion of censure: C Art 113
- Romanian government assumption of responsibility: C Art 114;P
- Romanian legislative delegation: C Art 115.1–3
- Romanian emergency ordinance: C Art 115.4–8
- Romanian Legislative Council: C Art 79
- Romanian Constitutional Court: C Arts 142–146;J
- Romanian exception of unconstitutionality: C Art 146(d);E
- Romanian constitutional conflict jurisdiction: C Art 146(e);J
- Romanian constitutional 45-day cure period: C Art 147.1;J
- Romanian People's Advocate: C Arts 58–60;O
- Romanian Superior Council of Magistracy: C Arts 133–134
- Romanian Court of Accounts: C Art 140
- Romanian Economic and Social Council: C Art 141
- Romanian constitutional citizens' revision initiative: C Art 150
- Romanian constitutional revision referendum: C Art 151.3
- Romanian constitutional limits on revision: C Art 152
- Romanian county council: C Art 122
- Romanian prefect: C Art 123.1–2
- Romanian prefectural judicial challenge: C Art 123.5

## Batch 034 — Slovenian constitutional and parliamentary governance (30)
Original comparative-political definitions referencing the independent Constitutional Court's current English consolidated constitution, rather than inferring current rules from original text or older constitutional amendments. The National Council is not treated as an equal parliamentary chamber; the 2013 amendment removed its former power to demand legislative referendums. Definitions concern constitutional design, not claims about institutional effectiveness.
- C: https://www.us-rs.si/en/legal-basis/constitution (Official Gazette RS through No. 98/25)
- J: https://www.us-rs.si/en/case-law/decisions/u-i-47418 (Constitutional Court decision explains National Council's special position)
- N: https://www.ds-rs.si/en/about-national-council (official composition and indirect electoral design)
- F: https://www.us-rs.si/en/information-center/frequently-asked-questions?lang=en (Constitutional Court jurisdiction)
- Cross-check for Articles 90 and 96–97, 116–118, 168–171: https://www.us-rs.si/wp-content/uploads/2021/07/CONSTITUTION-2021-precisceni-dokument-dodan-62a-clen.pdf
Term-level references:
- Slovenian National Assembly: C Arts 80, 87, 111
- Slovenian National Council: C Arts 96–97;J;N
- Slovenian reserved national-community deputies: C Art 80
- Slovenian National Assembly electoral threshold: C Art 80
- Slovenian electoral-law supermajority: C Art 80
- Slovenian National Council functional representation: C Art 96;J;N
- Slovenian National Council suspensive veto: C Arts 91,97;J
- Slovenian National Council legislative initiative: C Art 97;J;N
- Slovenian citizens' legislative initiative: C Art 88
- Slovenian legislative referendum: C Art 90
- Slovenian legislative referendum exclusions: C Art 90
- Slovenian mandatory parliamentary inquiry: C Art 93
- Slovenian presidential promulgation deadline: C Art 91
- Slovenian parliamentary extraordinary session: C Art 85
- Slovenian presidential deputisation: C Art 106
- Slovenian presidential emergency decrees: C Art 108
- Slovenian presidential constitutional impeachment: C Art 109
- Slovenian three-stage prime-ministerial investiture: C Art 111
- Slovenian parliamentary appointment of ministers: C Art 112
- Slovenian constructive vote of no confidence: C Art 116
- Slovenian government confidence procedure: C Art 117
- Slovenian ministerial interpellation: C Art 118
- Slovenian government constitutional impeachment: C Art 119
- Slovenian delegated public authority: C Art 121
- Slovenian administrative open competition: C Art 122
- Slovenian Court of Audit: C Arts 150–151
- Slovenian medium-term budget balance rule: C Art 148
- Slovenian constitutional amendment initiative: C Art 168
- Slovenian constitutional amendment referendum: C Arts 169–170
- Slovenian constitutional complaint: C Art 160;F

## Batch 035 — Croatian constitutional and parliamentary governance (30)
Original comparative institutional definitions about Croatia, distinguishing historical changes from current procedures, generic concepts from jurisdiction-specific implementation, and separate minority, diaspora and territorial representation channels. The existing term Croatian Sabor is deliberately excluded.
- C: https://www.sabor.hr/en/information-access/important-legislation/constitution-republic-croatia-consolidated-text
- H: https://www.sabor.hr/en/about-parliament
- E: https://www.sabor.hr/en/press/news/law-constituencies-passed-opposition-warns-gerrymandering (2023 constituency reform; representation model)
- ED: https://www.sabor.hr/index.php/en/constituency/11th-constituency-11-term (nonresident electoral constituency)
- JH: https://www.usud.hr/en/history-and-development-croatian-constitutional-judicature
- J: https://www.usud.hr/en/jurisdiction
- CC: https://www.sabor.hr/en/information-access/important-legislation/constitutional-act-constitutional-court-republic-croatia (constitutional complaint jurisdiction)
- G: https://mpudt.gov.hr/oministarstvu/ustrojstvo/uprava-za-politickisustav-i-opcu-upravu/lokalna-i-podrucnaregionalna-samouprava/popis-zupanija-gradova-iopcina/22319?big=1&lang=fi (Ministry territorial register)
- L: https://www.sabor.hr/en/about-parliament/legislative-procedure
- A: https://sabor.hr/index.php/en/committees/national-council-monitoring-anti-corruption-strategy-implementation-11-term
- O: https://www.sabor.hr/en/committees/council-civilian-oversight-security-and-intelligence-agencies-7-term (legal framework, not historical membership)
- B: https://www.ombudsman.hr/en/about-us/
- BF: https://www.ombudsman.hr/en/frequently-asked-questions/
- EU: https://sabor.hr/en/information-access/important-legislation/act-co-operation-croatian-parliament-and-government
Term-level references:
- Croatian Chamber of Counties: H
- Croatian parliamentary transition of 2000: H
- Croatian territorial constituency model: E
- Croatian diaspora parliamentary constituency: E; ED
- Croatian minority parliamentary representation: E
- Croatian minority organic-law threshold: C Art 83
- Croatian citizen-triggered referendum: C Art 87
- Croatian decree delegation: C Art 88
- Croatian opposition-led inquiry commission: C Art 92
- Croatian presidential party resignation: C Art 96
- Croatian presidential impeachment procedure: C Art 105
- Croatian non-partisan interim government: C Arts 110–112
- Croatian Constitutional Court Act’s constitutional status: JH
- Croatian constitutional complaint: CC
- Croatian constitutional review of expired legislation: J
- Croatian referendum constitutionality review: J
- Croatian Zagreb dual local-regional status: G
- Croatian Narodne novine: L; C Art 90
- Croatian P.Z.E. bill designation: L
- Croatian bill constitutional-ground review: L
- Croatian National Council for Anti-Corruption Strategy Monitoring: A
- Croatian Council for Civilian Oversight of Security and Intelligence Agencies: O
- Croatian Ombudswoman's equality mandate: B; BF
- Croatian Ombudswoman's external whistleblower channel: B
- Croatian National Preventive Mechanism: BF; B
- Croatian EU Base (EU baza): EU Art 2, 6
- Croatian EU scrutiny annual work programme: EU Art 5
- Croatian EU subsidiarity reasoned opinion: EU Art 13
- Croatian EU passerelle opposition procedure: EU Art 12
- Croatian EU nominee scrutiny: EU Art 15

## Batch 036 — Estonian representative and digital governance (30)
Original comparative political-science definitions distinguish electoral mandate tiers, electoral supervision and administration, non-partisan constitutional review and parliamentary or digital public-accountability institutions. No existing Singing Revolution term is repeated. The e-Residency status is expressly not political citizenship or a residence permit.
- C: https://www.riigiteataja.ee/en/akt/521052015001?leiaKehtiv= (current consolidated constitution; 2025 revisions cross-check https://www.riigiteataja.ee/akt/523042025002)
- P: https://www.riigikogu.ee/en/introduction-and-history/introduction/what-does-riigikogu/
- E: https://www.valimised.ee/en/estonian-elections-nutshell/ascertaining-results/ascertaining-election-results-riigikogu-elections
- SEO: https://www.valimised.ee/en/electoral-organizers/state-electoral-office/state-electoral-office-estonia
- NEC: https://www.valimised.ee/en/electoral-organizers/national-electoral-committee/composition-competence-and-functions-national
- IV: https://www.valimised.ee/en/internet-voting/more-about-i-voting/introduction-i-voting
- IPC: https://www.valimised.ee/en/internet-voting/more-about-i-voting/activities-i-voting-and-voting-paper-compared
- VER: https://www.valimised.ee/en/internet-voting/guidelines/checking-i-vote
- PR: https://www.valimised.ee/en/estonian-elections-nutshell/president-republic-estonia-elections
- PA: https://president.ee/en/president/legal-authority/
- JH: https://www.oiguskantsler.ee/en/about-us/history-institution
- J: https://www.oiguskantsler.ee/en/areas-activity/constitutional-review
- JA: https://www.oiguskantsler.ee/en/contacts/application-chancellor-justice
- JC: https://www.oiguskantsler.ee/en/areas-activity/protection-rights-children-and-youth
- CA: https://www.riigiteataja.ee/en/akt/507042014003 (submission of collective addresses; cross-check current text https://www.riigiteataja.ee/public-api/api/v1/en/akt/529122024003/blob-html)
- CP: https://www.riigikogu.ee/en/parliament-of-estonia/have-your-say/submit-collective-proposal/
- PS: https://www.riigikogu.ee/en/introduction-and-history/introduction/parliamentary-supervision/
- SB: https://www.riigikogu.ee/en/riigikogu/committees/state-budget-control-select-committee/
- AC: https://www.riigikogu.ee/en/riigikogu/committees/anti-corruption-select-committee/
- FD: https://www.riigikogu.ee/en/parliament-of-estonia/chancellery-riigikogu/board-and-departments/
- XT: https://www.ria.ee/en/state-information-system/data-exchange-platforms/data-exchange-layer-x-tee
- DT: https://ria.ee/en/state-information-system/people-centred-data-exchange/data-tracker
- ER: https://learn.e-resident.gov.ee/hc/en-gb/articles/360000711978-What-is-e-Residency?mobile_site=false
- MA: https://www.riigiteataja.ee/en/akt/504042019005
Term-level references:
- Estonian Riigikogu: P; E
- Estonian personal electoral mandate: E
- Estonian district electoral mandate: E
- Estonian compensation mandate: E
- Estonian modified d’Hondt formula: E
- Estonian State Electoral Office: SEO
- Estonian National Electoral Committee: NEC
- Estonian internet voting (i-voting): IV
- Estonian individual i-vote verification: VER
- Estonian paper-ballot precedence: IPC
- Estonian presidential electoral body: PR
- Estonian presidential party-membership suspension: PA
- Estonian presidential legislative reconsideration: C §107
- Estonian referendum defeat dissolution: C §105
- Estonian restricted referendum subjects: C §106
- Estonian consecutive-parliaments amendment procedure: C §165
- Estonian entrenched referendum chapters: C §162
- Estonian Chancellor of Justice (Õiguskantsler): JH; J
- Estonian Chancellor's twenty-day conformity request: C §142; J
- Estonian Chancellor's discrimination conciliation: JA
- Estonian Ombudsman for Children mandate: JC
- Estonian collective address: CA; CP
- Estonian significant national importance deliberation: PS
- Estonian State Budget Control Select Committee: SB
- Estonian Anti-Corruption Select Committee: AC
- Estonian parliamentary Foresight Centre: FD
- Estonian X-tee: XT
- Estonian Data Tracker: DT
- Estonian e-Residency: ER
- Estonian minority cultural autonomy: MA; C §50

## Batch 037 — Latvian constitutional and electoral governance (30)
Original country-specific political-science entries distinguish the two separate routes to parliamentary dissolution or recall, popular petitions from binding legislative initiatives, and nationwide list eligibility from constituency seat distribution and candidate preference ordering. Current 2026 election authority guidance confirms separate support and opposition markings, instead of assuming historic plus/strike-out ballot layout from older English translation. The existing Baltic Way entry is not repeated.
- C: https://likumi.lv/ta/en/id/57980-the-constitution-of-the-republic-of-latvia (official constitutional text; recent open-ballot and recall amendments included)
- H: https://www.saeima.lv/en/about-saeima/centenary-of-the-saeima
- S: https://www.saeima.lv/en/about-saeima/the-functions-of-the-saeima/ ; https://www.saeima.lv/en/14th-saeima/organisacional-chart-14
- P: https://www.saeima.lv/en/14th-saeima/the-presidium-14
- G: https://www.saeima.lv/en/13th-saeima/parliamentary-groups-en/
- R: https://www.saeima.lv/en/about-saeima/work-of-the-saeima/rules-of-procedure/
- F: https://m.saeima.lv/faktulapas/Iesniegums_Saeima_EN.pdf (2026 parliamentary information sheet)
- I: https://www.saeima.lv/en/14th-saeima/committees-and-subcommittees
- L: https://www.saeima.lv/en/legislative-process/con-
- E: https://likumi.lv/ta/en/en/id/35261-the-saeima-election-law
- EN: https://m.likumi.lv/ta/id/35261-saeimas-velesanu-likums ; https://arhivs.cvk.lv/lv/biezak-uzdotie-jautajumi-par-15-saeimas-velesanam/ (2026 ballot guidance)
- K: https://www.knab.gov.lv/en/about-us
- KF: https://www.knab.gov.lv/en/financing-political-organisations-parties
- A: https://www.lrvk.gov.lv/en/about-us/sao-of-latvia/about-sao-of-latvia
- AP: https://www.lrvk.gov.lv/en/news/a-new-recommendations-platform-everyone-can-track-the-implementation-of-recommendations-and-the-changes-achieved
- CL: https://likumi.lv/ta/en/en/id/63354-constitutional-court-law
- O: https://www.tiesibsargs.lv/en/about-us/about-ombudsmans-office/
- D: https://www.saeima.lv/en/aktualitates/saeimas-zinas/32319-saeima-to-hold-/34604-35-years-since-the-restoration-of-the-independence-of-latvia-to-be-celebrated-with-a-rich-programme-of-events
- NC: https://likumi.lv/ta/en/en/id/77481-on-the-status-of-those-former-ussr-citizens-who-do-not-have-the-citizenship-of-latvia-or-that-of-any-other-state (1995 law; legal origins, not current child nationality policy)
- ST: https://likumi.lv/ta/en/en/id/69512-law-on-the-statehood-of-the-republic-of-latvia
Term-level references:
- Latvian Satversme: H; C
- Latvian Saeima: S
- Latvian Saeima Presidium: P
- Latvian Council of Parliamentary Groups: G
- Latvian Mandate, Ethics and Submissions Committee: R; F
- Latvian parliamentary group non-transfer rule: G
- Latvian parliamentary inquiry request: I
- Latvian collective submission: F
- Latvian fully elaborated popular bill initiative: C Art 78; L
- Latvian voter-initiated parliamentary recall: C Art 14
- Latvian non-citizen legal status: NC
- Latvian presidential dissolution referendum: C Arts 48–50
- Latvian presidential open-ballot election: C Art 36
- Latvian presidential law suspension: C Art 72
- Latvian urgent-law procedure: C Art 75
- Latvian core constitutional articles referendum: C Art 77; S
- Latvian EU membership terms referendum: C Art 68
- Latvian national electoral threshold: E §38
- Latvian overseas vote allocation to Rīga: EN §44
- Latvian candidate preference scoring: E §39; EN
- Latvian parliamentary list deposit: EN §12
- Latvian parliamentary list vacancy succession: EN
- Latvian Corruption Prevention and Combating Bureau (KNAB): K
- Latvian political donations disclosure system: KF
- Latvian State Audit Office: A; C Arts 87–88
- Latvian audit recommendation outcomes platform: AP
- Latvian constitutional review of suspended local decisions: CL §16
- Latvian Ombudsman legislative correction referral: O; CL §17
- Latvian 4 May Independence Restoration Declaration: D
- Latvian 1991 Law on Statehood: ST

## Batch 038 — Lithuanian constitutional and accountability institutions (35)
Original comparative institutional definitions use Lithuania's current electoral code, parliamentary procedural sources and official authorities. Existing Lithuanian Act of Re-establishment of Independence and Baltic Way entries are deliberately excluded. Historical local self-government procedural translations are checked against current practice where relevant; current fiscal roles distinguish the 2026 Fiscal Monitoring Centre from audit activities.
- EL: https://e-seimas.lrs.lt/portal/legalActPrint/lt?category=TAD&csrt=16254273843012006717&documentId=28a7cbf395fb11ef955ff95815eb5ce5&jfwid=10r5fz8nol
- EN: https://e-seimas.lrs.lt/portal/legalActPrint/lt?actualEditionId=MmTkNhIWKT&category=TAD&csrt=445877406739026010&documentId=44e06821075711edbfe9c72e552dd5bd&jfwid=11h1g6wgej
- EV: https://pre-prod.vrk.lt/en/information-in-easy-to-understand-language (electoral commission public explanation)
- B: https://www.lrs.lt/sip/portal.show?p_k=2&p_r=35300
- CH: https://www.lrs.lt/sip/portal.show?p_k=2&p_r=38252
- SR: https://e-seimas.lrs.lt/portal/legalActPrint/lt?category=TAD&csrt=4176281480698090820&documentId=eac9d4424d0b11f0a19dcea0bcc863ad&jfwid=qwqyq44si
- LP: https://www.lrs.lt/sip/portal.show?p_k=2&p_r=35365&p_t=161668&printVersion=1
- C: https://e-seimas.lrs.lt/portal/legalActPrint/lt?category=TAD&documentId=TAIS.275302&jfwid=-1ac9ufbrh2
- C1: https://www.lrs.lt/home/Konstitucija/Constitution.htm
- C2: https://e-seimas.lrs.lt/portal/legalActPrint/lt?category=TAD&documentId=TAIS.211295&jfwid=rivwzvpvg
- Constitutional cross-check: https://e-seimas.lrs.lt/rs/actualedition/TAIS.1890/zYKbdHruYC/ ; https://www.lrs.lt/home/Konstitucija/Konstitucija20220522.htm
- O: https://www.lrski.lt/en/about-ombudspersons-office/
- NH: https://www.lrski.lt/en/veiklos-sritys/nacionaline-zmogaus-teisiu-institucija/
- EC: https://vtek.lt/en/about-us/who-we-are/
- EW: https://vtek.lt/en/about-us/what-we-do/
- LO: https://e-seimas.lrs.lt/rs/actualedition/TAIS.104674/UKDHiXlkww/
- PI: https://vtek.lt/daznai-uzduodami-klausimai/
- ST: https://www.stt.lt/en/about-stt/4965
- SA: https://www.stt.lt/en/analytical-anti-corruption-intelligence/4977
- AU: https://www.valstybeskontrole.lt/EN/post/15576/about-the-national-audit-office
- AC: https://www.valstybeskontrole.lt/EN/post/15583
- FM: https://www.valstybeskontrole.lt/EN/Post/18796/the-national-audit-office-is-strengthening-fiscal-oversight-the-fiscal-monitoring-centre-begins-to-operate
- FY: https://www.valstybeskontrole.lt/EN/FiscalMonitoring
- PA: https://e-seimas.lrs.lt/rs/legalact/TAD/af632a7051bd11e78869ae36ddd5784f/
- LG: https://e-seimas.lrs.lt/rs/legalact/TAD/f126d4114f9311e78869ae36ddd5784f/
- STL: https://stt.lt/en/corruption-prevention/anti-corruption-assessment-of-legislation/4984
- LI: https://e-seimas.lrs.lt/rs/legalact/TAD/77c4cbf2a04c11f09f0b91920886a0ad/
- LGC: https://e-seimas.lrs.lt/portal/legalActPrint/lt?actualEditionId=TMUxYpWlhP&category=TAD&documentId=TAIS.5884&jfwid=-oc9ydz4g4
Term-level references:
- Lithuanian Seimas: EL
- Lithuanian mixed parallel electoral system: EL; EN
- Lithuanian overseas single-member constituency: EL
- Lithuanian joint-list electoral threshold: EN
- Lithuanian nationwide preferential ballot: EV
- Lithuanian Seimas Board: B
- Lithuanian Conference of Chairs: CH
- Lithuanian committee leadership cross-party allocation: SR
- Lithuanian committee substitute member mechanism: SR
- Lithuanian citizens' legislative initiative: LP
- Lithuanian citizen-triggered referendum: C Art 9
- Lithuanian constitutional-law amendment threshold: C2 Art 69
- Lithuanian parliamentary presidential-veto override: C2 Art 72
- Lithuanian legislative promulgation fallback: C2 Arts 71–72
- Lithuanian reciprocal early presidential election: C Art 87
- Lithuanian presidential nomination signature threshold: C Art 79
- Lithuanian constitutional impeachment: C Art 74
- Lithuanian entrenched independent republic clause: C Art 148
- Lithuanian constitutional complaint reopening effect: C1 Art 107
- Lithuanian Seimas Ombudspersons: O
- Lithuanian Ombudspersons' national trafficking rapporteur: O
- Lithuanian Ombudspersons' NHRI mandate: NH
- Lithuanian Chief Official Ethics Commission (COEC): EC; EW
- Lithuanian transparent legislative process information system: LO
- Lithuanian lobbied-official declaration duty: LO
- Lithuanian PINREG private-interest register: PI
- Lithuanian Special Investigation Service (STT): ST
- Lithuanian analytical anti-corruption intelligence: SA
- Lithuanian National Audit Office: AU; AC
- Lithuanian Fiscal Monitoring Centre: FM; FY
- Lithuanian public-service administration separation: PA
- Lithuanian elected community elders: LG; LGC
- Lithuanian expanded meeting of elders: LG; LGC
- Lithuanian anti-corruption assessment of legislation: STL
- Lithuanian Legislative Information System: LI

## Batch 039 — International ocean and fisheries governance (40)
Original definitions emphasize international relations, treaty regimes and institutional cooperation, rather than biological or nautical trivia. Existing continental shelf, high seas freedoms, flag state, port state, ISA, IMO, MARPOL, and generic genetic resource benefit-sharing entries are excluded. Distinguish BBNJ treaty design from operational implementation: the UN's December 2026 notices show temporary batch references pending an operational clearing-house mechanism. No speculative treaty ratification numbers or deep-seabed mining authorization are claimed.
- UN: https://www.un.org/en/global-issues/oceans-and-the-law-of-the-sea
- BB: https://www.un.org/bbnjagreement/en
- BT: https://treaties.un.org/doc/Treaties/2023/06/20230620%2004-28%20PM/Ch_XXI_10.pdf (certified treaty text); https://www.un.org/bbnjagreement/en/bbnj-agreement/text-bbnj-agreement
- BR: https://treaties.un.org/doc/Treaties/2023/06/20230620%2004-28%20PM/Ch_XXI_10.pdf#page=86
- CH: https://www.un.org/bbnjagreement/sites/default/files/2025-07/20250718BBNJCHMFlowChart_0.pdf
- BN: https://www.un.org/bbnjagreement/en/notification-2026-004
- BC: https://www.un.org/bbnjagreement/en/Information-sharing/CBTMT
- IT: https://www.itlos.org/en/main/the-tribunal/the-tribunal/
- IJ: https://www.itlos.org/en/main/jurisdiction/competence/
- IH: https://www.itlos.org/en/main/jurisdiction/how-to-submit-a-case/
- U: https://www.un.org/depts/los/convention_agreements/texts/unclos/part15.htm
- UC: https://www.un.org/depts/los/settlement_of_disputes/choice_procedure.htm
- UD: https://www.un.org/Depts/los/convention_agreements/convention_declarations.htm
- CL: https://www.un.org/depts/los/clcs_new/commission_purpose.htm
- CD: https://www.un.org/Depts/los/convention_agreements/texts/unclos/part6.htm
- CG: https://static.un.org/Depts/los/clcs_new/documents/Guidelines/CLCS_11A1.htm
- A: https://www.un.org/depts/los/convention_agreements/texts/unclos/part11-2.htm
- LTC: https://isa.org.jm/organs/the-legal-and-technical-commission/
- IO: https://isa.org.jm/Organs/
- FS: https://www.un.org/depts/los/convention_agreements/texts/fish_stocks_agreement/CONF164_37.htm
- FC: https://static.un.org/Depts/los/LEGISLATIONANDTREATIES/losic/losic2e.pdf#page=10
- RM: https://www.fao.org/iuu-fishing/international-framework/regional-mechanisms/en/
- IUU: https://www.fao.org/iuu-fishing/background
- PS: https://www.fao.org/port-state-measures/background/overview/en
- FG: https://www.fao.org/iuu-fishing/international-framework/voluntary-guidelines-for-flag-state-performance/en/
- CS: https://www.fao.org/iuu-fishing/international-framework/voluntary-guidelines-for-catch-documentation-schemes/en/
- GR: https://www.fao.org/global-record/background/about/en
- UV: https://www.fao.org/global-record/background/unique-vessel-identifier/en/
- W: https://www.wto.org/english/news_e/news25_e/fish_15sep25_e.htm ; https://www.wto.org/english/docs_e/legal_e/fish_e.htm
- PSSA: https://www.imo.org/en/ourwork/environment/pages/pssas.aspx
- MS: https://www.imo.org/en/ourwork/environment/pages/special-areas-marpol.aspx
- RS: https://www.unep.org/en/what-we-do/ocean-seas-and-coasts/unep-regional-seas-programme
Term-level references:
- Areas beyond national jurisdiction (ABNJ): UN
- BBNJ Agreement: BB
- BBNJ Conference of the Parties: BT Art 47; BR
- BBNJ Scientific and Technical Body: BR; BT Art 49
- BBNJ Clearing-House Mechanism: CH; BT Art 51
- BBNJ standardized batch identifier: BN; BT Art 12
- BBNJ pre-collection notification: BN
- BBNJ area-based management tools: BB; BR
- BBNJ traditional knowledge access safeguard: BT Art 13
- BBNJ capacity-building and marine technology transfer: BC; UN
- International Tribunal for the Law of the Sea (ITLOS): IT
- Seabed Disputes Chamber: IJ
- UNCLOS Article 287 choice of forum: U; UC
- UNCLOS Annex VII arbitration: U Art 287
- UNCLOS Annex VIII special arbitration: U Art 287
- UNCLOS provisional measures pending arbitration: IJ; U Art 290
- UNCLOS prompt release procedure: IH; U Art 292
- UNCLOS optional dispute-settlement exceptions: UC; UD
- Commission on the Limits of the Continental Shelf (CLCS): CL
- Continental shelf delineation versus delimitation: CD; CG
- International seabed Area: A
- ISA Legal and Technical Commission: LTC
- ISA Council: IO
- ISA Enterprise: IO
- United Nations Fish Stocks Agreement (UNFSA): FS
- Straddling fish stocks: FS Art 7
- Highly migratory fish stocks: FS Art 7
- Fisheries conservation-measure compatibility: FC
- Regional Fisheries Management Organization (RFMO): RM
- Illegal, unreported and unregulated fishing (IUU fishing): IUU
- Agreement on Port State Measures (PSMA): PS
- Voluntary Guidelines for Flag State Performance: FG
- Catch documentation scheme (CDS): CS
- FAO Global Record of Fishing Vessels: GR
- Unique Vessel Identifier (UVI): UV
- WTO Agreement on Fisheries Subsidies: W
- WTO Fish Fund: W
- Particularly Sensitive Sea Area (PSSA): PSSA
- MARPOL Special Area: MS
- UNEP Regional Seas Programme: RS

## Batch 040 — Outer-space law and international governance (40)
Original political science definitions on international treaty regimes, multilateral cooperation, accountability, resource access, space-data governance and Indian policy institutions. Excludes pre-existing UNOOSA and ITU generic entries. Distinguishes voluntary guidance and political commitments from treaty obligations, and state responsibility for national activities from compensation liability. No engineering, weapon design or operational targeting content.
- T: https://www.unoosa.org/pdf/publications/st_space_61E.pdf (UN treaty compilation, Outer Space Treaty Arts I–XI)
- T2: https://www.unoosa.org/res/oosadoc/data/documents/2025/stspace/stspace61rev_3_0_html/st_space_61rev03E.pdf (updated UN treaty compilation, binding instruments)
- RA: https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/travaux-preparatoires/rescue-agreement.html (official treaty history)
- RG: https://www.unoosa.org/res/oosadoc/data/documents/2025/stspace/stspace95_0_html/st_space_095E.pdf (official toolkit, registration law and resolutions)
- RR: https://www.unoosa.org/oosa/en/spaceobjectregister/resources/index.html
- MA: https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/intromoon-agreement.html
- COP: https://www.unoosa.org/documents/pdf/aboutus/UNOOSA_Overview.pdf#page=25
- WG: https://www.unoosa.org/oosa/en/ourwork/copuos/working-groups-o.html
- AR: https://www.unoosa.org/res/oosadoc/data/documents/2025/stspace/stspace93_0_html/UNOOSA_Annual_Report_2024E.pdf#page=9
- LT: https://lts.unoosa.org/unoosa_lts/en/resources/guidelines/guidelinesabout.html
- DB: https://www.unoosa.org/documents/pdf/spacelaw/sd/Space_Debris_Compendium_COPUOS_2_May_2025.pdf
- RS: https://www.unoosa.org/oosa/en/ourwork/spacelaw/principles/remote-sensing-principles.html
- SB: https://www.unoosa.org/oosa/en/ourwork/spacelaw/principles/space-benefits-declaration.html
- AS: https://www.unoosa.org/oosa/en/ourwork/spacelaw/nationalspacelaw/index.html
- SP: https://www.unoosa.org/oosa/en/ourwork/un-spider/tas.html
- AA: https://www.nasa.gov/wp-content/uploads/2022/11/Artemis-Accords-signed-13Oct2020.pdf (signed instrument)
- ISS: https://www.esa.int/cs/articles/international-space-station-legal-framework
- IR: https://www.itu.int/pub/R-REG-RR/en
- IT: https://www.itu.int/en/mediacentre/backgrounders/Pages/Regulation-of-Satellite-Systems.aspx
- IP: https://www.isro.gov.in/media_isro/pdf/IndianSpacePolicy2023.pdf
- IN: https://www.isro.gov.in/IN-SPACe.html
- NS: https://www.isro.gov.in/ISRO_EN/NSIL.html
Term-level references:
- Outer Space Treaty: T
- Outer-space non-appropriation principle: T Art II
- Province of all mankind principle: T Art I
- Outer-space freedom of exploration and use: T Art I
- Outer-space state responsibility: T Art VI
- Space activities authorization and continuing supervision: T Art VI; RG
- Outer-space due regard and consultation: T Art IX
- Outer-space harmful contamination safeguard: T Art IX
- Outer-space information-sharing duty: T Art XI
- Space Rescue and Return Agreement: RA; T2
- Space Liability Convention: T2
- Launching state: RG Art I
- Space-object absolute liability: T2 Liability Art II
- Space-object fault-based liability: T2 Liability Art III
- Space Liability Convention Claims Commission: T2 Liability Arts XIV–XIX
- Space Registration Convention: RG
- State of registry in space law: RG; T Art VIII
- United Nations Register of Objects Launched into Outer Space: RG; RR
- UN General Assembly Resolution 62/101 on registration practices: RG
- Moon Agreement: MA
- Committee on the Peaceful Uses of Outer Space (COPUOS): COP
- COPUOS Legal Subcommittee: WG
- COPUOS Scientific and Technical Subcommittee: AR
- COPUOS Legal Aspects of Space Resource Activities Working Group: WG
- Long-term Sustainability Guidelines for Outer Space Activities (LTS Guidelines): LT
- Space debris mitigation governance: DB
- UN Remote Sensing Principles: RS
- Space Benefits Declaration: SB
- Accessing Space Treaty Resources Online (ASTRO): AS
- UN-Space: AR
- United Nations Platform for Space-based Information for Disaster Management and Emergency Response (UN-SPIDER): SP
- International Charter Space and Major Disasters: SP
- Artemis Accords: AA
- International Space Station Intergovernmental Agreement: ISS
- International Space Station cross-waiver of liability: ISS
- ITU Radio Regulations: IR; IT
- Master International Frequency Register (MIFR): IT
- Indian Space Policy 2023: IP
- Indian National Space Promotion and Authorisation Centre (IN-SPACe): IN
- NewSpace India Limited (NSIL): NS

## Batch 041 — International public health governance (40)
Original political-science definitions emphasize institutional governance, multilateral obligations, evaluation, financial accountability and equity. Existing WHO, IHR, One Health, generic public-health emergency declarations and health-emergency frameworks are deliberately excluded. Treat IHR recommendations as non-binding advice and note that the 2025 Pandemic Agreement remains unsigned pending the PABS annex, with negotiation target May 2027 as confirmed by WHO in November 2026. No clinical or pathogen-production guidance.
- G: https://www.who.int/about/governance
- PB: https://www.who.int/about/accountability/budget
- AC: https://www.who.int/about/funding/assessed-contributions
- WF: https://www.who.int/about/funding/
- IA: https://www.who.int/news/item/19-09-2025-amended-international-health-regulations-enter-into-force
- EC: https://apps.who.int/gb/bd/pdf_files/IHR_2014-2022-2024-en.pdf (consolidated IHR amendments)
- NF: https://www.who.int/teams/ihr/national-focal-points
- ER: https://www.who.int/news-room/questions-and-answers/item/emergencies-ten-things-you-need-to-do-to-implement-the-international-health-regulations
- SR: https://www.who.int/teams/ihr/standing-recommendations
- AM: https://resolutionsportal.who.int/akn?query=%2Fakn%2Fun%2Fstatement%2Fdeliberation%2Fwhowha%2F2024-06-01%2Fwha77_17%2Feng%40%2F%21main ; https://www.who.int/news-room/questions-and-answers/item/international-health-regulations-amendments
- AN: https://www.who.int/publications/m/item/annex-2-of-the-international-health-regulations-%282005%29
- CF: https://apps.who.int/gb/bd/pdf_files/IHR_2014-2022-2024-en.pdf#page=31
- ME: https://www.who.int/emergencies/operations/international-health-regulations-monitoring-evaluation-framework
- ME2: https://extranet.who.int/sph/ihrmef-elements
- BM: https://ihrbenchmark.who.int/assess?locale=en
- PA: https://apps.who.int/gb/ebwha/pdf_files/WHA78/A78_R1-en.pdf
- PN: https://www.who.int/news/item/13-11-2026-member-states-reiterate-commitment-to-finalize-pandemic-agreement-pabs-annex-by-may-2027
- IG: https://www.who.int/about/governance/world-health-assembly/intergovernmental-working-group-on-the-who-pandemic-agreement
- PA2: https://www.who.int/health-topics/who-pandemic-agreement
- PF: https://www.thepandemicfund.org/background
- PT: https://www.thepandemicfund.org/who-we-are/technical-advisory-panel
- GO: https://goarn.who.int/
- GF: https://resources.theglobalfund.org/en/grant-life-cycle/ ; https://www.theglobalfund.org/en/how-we-fund-our-grants/
- CCM: https://www.theglobalfund.org/en/country-coordinating-mechanism/
- GV: https://www.gavi.org/partner-countries/programmatic-policies/eligibility-policy
- GC: https://www.gavi.org/partner-countries/programmatic-policies/co-financing-policy
- FT: https://fctc.who.int/convention/the-who-framework-convention-on-tobacco-control-an-overview
- F5: https://fctc.who.int/resources/publications/m/item/guidelines-for-implementation-of-article-5.3
- FP: https://fctc.who.int/resources/publications/i/item/9789241505246
- PQ: https://www.who.int/news-room/fact-sheets/detail/prequalification-of-medicines-by-who
Term-level references:
- World Health Assembly (WHA): G
- WHO Executive Board: G
- WHO regional committee: G
- WHO General Programme of Work (GPW): PB
- WHO programme budget: PB
- WHO assessed contributions: AC
- WHO core voluntary contributions: WF
- Public health emergency of international concern (PHEIC): IA; EC
- IHR pandemic emergency: IA
- National IHR Authority: IA
- National IHR Focal Point: NF
- IHR Emergency Committee: EC
- IHR temporary recommendations: ER
- IHR standing recommendations: SR
- IHR Review Committee: SR; AM
- IHR Annex 2 decision instrument: AN
- IHR core public health capacities: ER
- IHR States Parties Committee: AM; EC
- IHR Coordinating Financial Mechanism: CF
- IHR Monitoring and Evaluation Framework: ME
- IHR States Parties Self-Assessment Annual Reporting (SPAR): BM
- Joint External Evaluation (JEE): BM
- Intra-action review: BM
- National Action Plan for Health Security (NAPHS): ME; ME2
- WHO Pandemic Agreement: PA; PN
- Pathogen Access and Benefit-Sharing (PABS) system: PN; IG
- Pandemic Agreement Intergovernmental Working Group (IGWG): IG
- Pandemic Agreement Global Supply Chain and Logistics Network: PA2
- Pandemic Fund: PF
- Pandemic Fund Technical Advisory Panel: PT
- Global Outbreak Alert and Response Network (GOARN): GO
- Global Fund to Fight AIDS, Tuberculosis and Malaria: GF
- Global Fund Country Coordinating Mechanism (CCM): CCM
- Global Fund Technical Review Panel: GF
- Gavi eligibility and transition policy: GV
- Gavi co-financing policy: GC
- WHO Framework Convention on Tobacco Control (FCTC): FT
- FCTC Article 5.3 conflict-of-interest safeguard: F5
- Protocol to Eliminate Illicit Trade in Tobacco Products: FP
- WHO health-product prequalification: PQ

## Batch 042 — International digital and AI governance (40)
Original political-science terms distinguish binding regulatory statutes and treaties from voluntary declarations, forums and policy standards. The EU AI Act sources reference the consolidated July 2026 version; entries describe legal design rather than claiming all phased rules are already applicable. Existing generic data governance and digital public infrastructure concepts are excluded. ICANN is not described as a governmental or intergovernmental regulator; technical IANA functions are described only in terms of political and organizational accountability.
- GDC: https://www.un.org/global-digital-compact/en
- UP: https://www.un.org/independent-international-scientific-panel-ai/en/faq
- UD: https://www.un.org/global-dialogue-ai-governance/en?trk=public_post_comment-text
- UR: https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence
- RAM: https://www.unesco.org/ethics-ai/en/ram?hub=195885
- UE: https://www.unesco.org/ethics-ai/en/eia
- OP: https://www.oecd.org/en/topics/sub-issues/ai-principles.html
- CE: https://www.coe.int/en/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence ; https://www.coe.int/en/web/conventions/by-subject-matters1?module=treaty-detail&treatynum=225
- EA: https://eur-lex.europa.eu/eli/reg/2024/1689 (consolidated 27 July 2026)
- A5: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5?view=full
- A27: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27
- A85: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-85
- A51: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-51?trk=article-ssr-frontend-pulse_little-text-block
- A72: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-72
- A86: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-86?trk=public_post_comment-text
- A50: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50?full=1
- EO: https://digital-strategy.ec.europa.eu/en/policies/ai-office
- EB: https://digital-strategy.ec.europa.eu/en/policies/ai-board
- ESP: https://digital-strategy.ec.europa.eu/en/policies/ai-scientific-panel
- EF: https://digital-strategy.ec.europa.eu/en/policies/ai-advisory-forum
- EG: https://digital-strategy.ec.europa.eu/en/policies/ai-act-governance-and-enforcement
- EC: https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act
- EP: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- IGF: https://intgovforum.org/en/about
- TA: https://intgovforum.org/en/content/about-igf-faqs-0
- MG: https://intgovforum.org/en/filedepot_download/339/30209
- IC: https://www.icann.org/resources/pages/about-icann
- ICC: https://www.icann.org/en/community
- GAC: https://gac.icann.org/work-products/public/fact-sheets-igf-ist.pdf
- ECM: https://www.icann.org/en/ec
- IA: https://www.iana.org/about/governance
- IT: https://www.icann.org/en/announcements/details/icann-marks-10-years-since-the-iana-stewardship-transition-01-10-2026-en
- IO: https://www.iana.org/about/oversight
Term-level references:
- Global Digital Compact: GDC
- UN Independent International Scientific Panel on AI: UP
- UN Global Dialogue on AI Governance: UD
- UNESCO Recommendation on the Ethics of Artificial Intelligence: UR
- UNESCO AI Readiness Assessment Methodology (RAM): RAM
- UNESCO Ethical Impact Assessment (EIA): UE
- OECD AI Principles: OP
- Council of Europe Framework Convention on AI: CE
- EU Artificial Intelligence Act (AI Act): EA
- AI Act prohibited practices: A5
- AI Act high-risk classification: EA
- AI Act fundamental rights impact assessment: A27
- AI Act complaint to market surveillance authority: A85
- General-purpose AI systemic-risk classification: A51
- AI Act post-market monitoring: A72
- AI Act serious incident reporting: EA Art 73
- AI Act right to individual decision explanation: A86
- AI Act transparency disclosure obligations: A50
- European AI Office: EO
- European Artificial Intelligence Board: EB
- AI Act Scientific Panel: ESP
- AI Act Advisory Forum: EF
- AI Act market surveillance authority: EG
- General-purpose AI Code of Practice: EC
- AI Pact: EP
- World Summit on the Information Society (WSIS): IGF
- Tunis Agenda for the Information Society: TA
- Internet Governance Forum (IGF): IGF
- IGF Multistakeholder Advisory Group (MAG): MG
- IGF national and regional initiatives: IGF
- Internet Corporation for Assigned Names and Numbers (ICANN): IC
- ICANN Supporting Organizations: ICC
- ICANN Governmental Advisory Committee (GAC): GAC
- ICANN Empowered Community: ECM
- Internet Assigned Numbers Authority functions (IANA functions): IA
- Public Technical Identifiers (PTI): IA
- IANA stewardship transition: IA; IT
- Regional Internet Registries (RIRs): IO
- Internet Engineering Task Force (IETF): IO
- AI Act provider–deployer accountability distinction: EA

## Batch 043 — International cultural heritage governance (40)
Original political science entries focus on international treaty design, multilateral cooperation, community participation, sovereignty, cultural rights, institutional capacity and restitution. No site tourism lists or generic cultural-property synonyms. Existing UNESCO, 2003 Intangible Cultural Heritage Convention, cultural diplomacy, cultural rights and Indigenous repatriation are excluded; World Heritage procedures checked against July 2026 Operational Guidelines.
- WH: https://whc.unesco.org/en/conventiontext
- WG: https://whc.unesco.org/document/227447.pdf (Operational Guidelines dated 29 July 2026)
- TL: https://whc.unesco.org/en/326
- WP: https://whc.unesco.org/document/227447.pdf#page=116
- WD: https://whc.unesco.org/en/dangerThe
- RM: https://whc.unesco.org/en/reactive-monitoring/
- WF: https://whc.unesco.org/en/conventiontext/#IV
- WA: https://whc.unesco.org/en/intassistance/
- WB: https://whc.unesco.org/en/advisorybodies
- IC: https://ich.unesco.org/en/convention
- IL: https://ich.unesco.org/en/purpose-of-the-lists-00807
- IR: https://ich.unesco.org/en/register
- II: https://ich.unesco.org/en/inventorying-intangible-heritage-00080
- IP: https://ich.unesco.org/en/involvement-of-communities-00033
- UC: https://www.unesco.org/en/legal-affairs/convention-means-prohibiting-and-preventing-illicit-import-export-and-transfer-ownership-cultural
- CR: https://www.unesco.org/en/fight-illicit-trafficking/return-and-restitution-cases
- UD: https://www.unidroit.org/instruments/cultural-property/1995-convention/
- HC: https://www.unesco.org/en/heritage-armed-conflicts/about
- HP: https://www.unesco.org/en/heritage-armed-conflicts/first-protocol
- HS: https://www.unesco.org/en/legal-affairs/second-protocol-hague-convention-1954-protection-cultural-property-event-armed-conflict
- HE: https://www.unesco.org/en/heritage-armed-conflicts/enhanced-protection
- HB: https://www.unesco.org/en/heritage-armed-conflicts/emblem
- UW: https://www.unesco.org/en/legal-affairs/convention-protection-underwater-cultural-heritage
- UP: https://www.unesco.org/en/underwater-heritage/principles-2001
- DC: https://www.unesco.org/en/legal-affairs/convention-protection-and-promotion-diversity-cultural-expressions
- DP: https://www.unesco.org/creativity/en/article16
- DF: https://www.unesco.org/creativity/en/ifcd/what-ifcd
- DQ: https://www.unesco.org/creativity/en/policy-and-monitoring/periodic-reports
- MW: https://www.unesco.org/en/memory-world/about
Term-level references:
- World Heritage Convention: WH
- World Heritage Committee: WH
- World Heritage Centre: WH; RM
- World Heritage Outstanding Universal Value (OUV): WG
- World Heritage List: WH
- World Heritage Tentative List: TL
- World Heritage Preliminary Assessment: WP
- World Heritage List in Danger: WD
- World Heritage reactive monitoring: RM
- World Heritage desired state of conservation: WD
- World Heritage Fund: WF
- World Heritage International Assistance: WA
- International Council on Monuments and Sites (ICOMOS): WB
- International Centre for the Study of the Preservation and Restoration of Cultural Property (ICCROM): WB
- Intangible cultural heritage safeguarding: IC
- Intangible heritage Representative List: IL
- List of Intangible Cultural Heritage in Need of Urgent Safeguarding: IL
- Register of Good Safeguarding Practices: IR
- Intangible heritage community-based inventorying: II
- Intangible heritage nomination consent: IP
- Intangible Cultural Heritage Fund: IC Art 25
- UNESCO 1970 Convention on illicit cultural property trafficking: UC
- Cultural property export certification: UC Art 6
- Cultural property wartime forced export: UC Art 11
- UNESCO Intergovernmental Committee on Return and Restitution (ICPRCP): CR
- UNIDROIT Convention on Stolen or Illegally Exported Cultural Objects: UD
- Cultural-object acquisition due diligence: UD Arts 4–6
- 1954 Hague Convention for the Protection of Cultural Property: HC
- First Protocol to the 1954 Hague Convention: HP
- Second Protocol to the 1954 Hague Convention: HS
- Enhanced protection of cultural property: HE
- Blue Shield emblem: HB
- Convention on the Protection of Underwater Cultural Heritage: UW
- In situ preservation of underwater heritage: UP
- Underwater heritage commercial exploitation restriction: UW Annex
- Convention on the Diversity of Cultural Expressions: DC
- Preferential treatment under the 2005 Cultural Expressions Convention: DP
- International Fund for Cultural Diversity (IFCD): DF
- Cultural Expressions Convention quadrennial periodic reports: DQ
- UNESCO Memory of the World Programme: MW

### Batch 044 — Transboundary water governance (40 original definitions)
Sources (official primary texts and implementing institutions):
- WC: [UN Convention on the Law of the Non-navigational Uses of International Watercourses, 1997](https://legal.un.org/ilc/texts/instruments/english/conventions/8_3_1997.pdf), articles 5–7, 10–19, 20, 25–26, 33.
- UNECE: [Convention on the Protection and Use of Transboundary Watercourses and International Lakes, 1992](https://unece.org/fileadmin/DAM/env/water/pdf/watercon.pdf), articles 2, 9; [UNECE official overview](https://www.unece.org/fileadmin/DAM/env/water/publications/brochure/Brochures_Leaflets/A4_trifold_en_web_2018.pdf).
- AQ: [International Law Commission, Draft Articles on the Law of Transboundary Aquifers, 2008](https://legal.un.org/ilc/texts/instruments/english/draft_articles/8_5_2008.pdf), articles 3–6, 10–13.
- IC: [UNECE Water Convention Implementation Committee](https://unece.org/environment-policy/water/about-the-convention/convention-bodies/implementation-committee).
- SDG: [UN-Water SDG 6.5.2 indicator methodology](https://www.unwater.org/our-work/sdg-6-integrated-monitoring-initiative/indicator-652-proportion-transboundary-basin-area).
- BWT: [Boundary Waters Treaty, 1909](https://ijc.org/en/who/mission/bwt), articles II, III, VIII.
- IJC: [International Joint Commission role and authority](https://www.ijc.org/en/who/role).
- DRPC: [Danube River Protection Convention](https://www.icpdr.org/about-icpdr/framework/convention).
- ICPDR: [International Commission for the Protection of the Danube River](https://www.icpdr.org/about-icpdr/framework/about-us).
- RHINE: [Convention on the Protection of the Rhine](https://www.iksr.org/en/icpr/legal-basis/convention/).
- EU: [EU Water Framework Directive, consolidated 10 May 2026](https://eur-lex.europa.eu/eli/dir/2000/60/2026-05-10), articles 2, 3, 4, 9, 11, 13–14.
- PH: [UNECE Protocol on Water and Health reporting and targets](https://unece.org/environmental-policy/conventions-and-protocols/sixth-reporting-exercise-under-protocol-water-and); [Protocol obligations and framework](https://unece.org/faqs-becoming-party).

Term-level references:
- UN Watercourses Convention of 1997 — WC
- UNECE Water Convention of 1992 — UNECE
- Equitable and reasonable utilization of shared waters — WC
- Equitable participation in watercourse governance — WC
- Watercourse significant-harm obligation — WC
- Watercourse planned-measures notification — WC
- Watercourse notification reply period — WC
- Watercourse emergency implementation exception — WC
- Vital human needs priority in shared water uses — WC
- Impartial watercourse fact-finding commission — WC
- Joint watercourse ecosystem protection — WC
- Shared watercourse regulation cooperation — WC
- Watercourse installation protection duty — WC
- Draft Articles on the Law of Transboundary Aquifers — AQ
- Transboundary aquifer sovereignty — AQ
- Transboundary aquifer utilization plan — AQ
- Aquifer recharge and discharge zone protection — AQ
- Transboundary aquifer monitoring harmonization — AQ
- Water Convention Implementation Committee — IC
- Water Convention advisory procedure — IC
- Water Convention public information submissions — IC
- Operational transboundary water cooperation arrangement — SDG
- SDG indicator 6.5.2 — SDG
- Joint transboundary water quality objectives — UNECE
- Reciprocal equal access to water injury remedies — BWT
- Boundary Waters Treaty of 1909 — BWT
- International Joint Commission (IJC) — IJC
- International Joint Commission order of approval — IJC
- International Joint Commission reference — IJC
- Boundary Waters Treaty order of precedence — BWT
- Great Lakes Water Quality Agreement — IJC
- Danube River Protection Convention — DRPC
- International Commission for the Protection of the Danube River (ICPDR) — ICPDR
- Rhine Protection Convention of 1999 — RHINE
- EU Water Framework Directive — EU
- River basin district — EU
- Water services cost recovery principle — EU
- Water Framework Directive programme of measures — EU
- Protocol on Water and Health — PH
- Water and Health Protocol intersectoral targets — PH

### Batch 045 — International civil aviation governance (40 original definitions)
Official primary sources:
- CH: [ICAO Chicago Convention, Doc 7300](https://www.icao.int/sites/default/files/2025-02/7300_5ed.pdf), articles 1, 6, 37–38, 48–55, 83–85; [ICAO dispute settlement FAQ](https://www.icao.int/icao-frequently-asked-questions-1).
- TR: [ICAO International Air Services Transit Agreement administrative package](https://www.icao.int/sites/default/files/secretariat/legal/Administrative%20Packages/transit_en.pdf).
- HIST: [ICAO Chicago Conference history](https://www.icao.int/introduction); [ICAO SARPs history](https://www.icao.int/sites/default/files/postalhistory/standards_and_recommended_practices.htm).
- F: [ICAO nine freedoms overview, Doc 9626](https://www.icao.int/sites/default/files/sp-files/APAC/Documents/DGCA/AG4-DGCA%2050%20Eco%20Dev%2007%202013.pdf); [ICAO regulation manual](https://www.icao.int/sustainability/Documents/Compendium_FairCompetition/InternationalOrganisations/ICAO-doc/ICAO-Doc9626_en.pdf).
- ASA: [ICAO WASA explanatory notes](https://wasa.icao.int/aboutwasa/wasaexplanatorynotes); [ICAO model air services agreement](https://www.icao.int/template-air-services-agreement).
- ANC: [ICAO Air Navigation Commission](https://www.icao.int/about-icao/AirNavigationCommission).
- MC: [Montreal Convention text](https://www.icao.int/sustainability/economic-policy/Documents/Montreal-Convention-1999.pdf), articles 3–4, 19, 33, 50; [ICAO administrative package](https://www.icao.int/sites/default/files/secretariat/legal/Administrative%20Packages/mtl99_en.pdf).
- COR: [ICAO CORSIA FAQ](https://www.icao.int/sites/default/files/environmental-protection/CORSIA/CORSIA-FAQ.html); [ICAO standardized reporting templates](https://www.icao.int/CORSIA/standardized-templates).
- CCR: [ICAO CORSIA Central Registry](https://www.icao.int/CORSIA/CCR).
- SLOT: [EU Regulation 95/93 on airport slots](https://eur-lex.europa.eu/eli/reg/1993/95/oj/eng), article 4.

Term-level references:
- Sovereignty over national airspace — CH
- Scheduled international air service authorization — CH
- International Air Services Transit Agreement (IASTA) — TR
- International Air Transport Agreement of 1944 — HIST
- First freedom of the air — F
- Second freedom of the air — F
- Third freedom of the air — F
- Fourth freedom of the air — F
- Fifth freedom of the air — F
- Sixth freedom of the air — F
- Seventh freedom of the air — F
- Eighth freedom of the air — F
- Ninth freedom of the air — F
- Bilateral air services agreement — ASA
- Open skies air services agreement — ASA
- Airline designation clause — ASA
- Airline ownership and effective control clause — ASA
- Air services capacity regime — ASA
- Air transport tariff approval regime — ASA
- Airline code-sharing authorization — ASA
- ICAO Assembly — CH
- ICAO Council — CH
- ICAO Air Navigation Commission — ANC
- ICAO Standards and Recommended Practices (SARPs) — HIST
- ICAO Article 38 notification of differences — CH
- ICAO Article 84 dispute settlement — CH
- ICAO Article 83 registration of agreements — CH
- ICAO World Air Services Agreements database (WASA) — ASA
- Montreal Convention of 1999 — MC
- Montreal Convention fifth jurisdiction — MC
- Air carrier mandatory liability insurance — MC
- Air carrier liability for delay — MC
- Electronic air carriage documentation — MC
- Carbon Offsetting and Reduction Scheme for International Aviation (CORSIA) — COR
- CORSIA emissions monitoring plan — COR
- CORSIA independent emissions verification — COR
- CORSIA eligible emissions units — COR
- CORSIA emissions unit cancellation report — COR
- CORSIA Central Registry (CCR) — CCR
- Independent airport slot coordinator — SLOT

### Batch 046 — International telecommunications governance (40 original definitions)
Official primary treaty texts and institutional references:
- CON: [ITU Constitution and Convention collection](https://www.itu.int/en/history/Pages/ConstitutionAndConventionExpanded.aspx); [ITU Constitution, Basic Texts 2023](https://www.itu.int/en/council/Documents/basic-texts-2023/Constitution-E.pdf).
- GOV: [ITU institutional governance](https://www.itu.int/hub/membership/how-we-are-governed/); [Guide to conferences, assemblies and events](https://www.itu.int/en/history/Documents/GuideToConferencesAssembliesEvents.pdf); [2026 governing body elections](https://pp.itu.int/2026/en/newsroom/highlights/itu-council-and-radio-regulations-board-elected/).
- MEM: [ITU-R membership and preparatory work](https://www.itu.int/itu-r-membership/).
- STUDY: [ITU study groups and recommendation governance](https://www.itu.int/en/mediacentre/backgrounders/Pages/itu-study-groups.aspx).
- COUNCIL: [ITU Council, 2026 session](https://council.itu.int/2026/en/about/).
- APP: [ITU-T delegate guide, 2025](https://www.itu.int/en/ITU-T/info/Documents/ITU-T_delegate_guide_202501-E.pdf).
- ITR: [ITU international telecommunication regulations overview](https://www.itu.int/en/wcit-12/Pages/itrs.aspx); [ITU regulations collection](https://www.itu.int/en/history/Pages/RegulationsCollection.aspx); [WCIT final acts, 2012](https://www.itu.int/wftp3/Public/epub_shared/GS/WCIT-12/E/web/WCIT-12-FIN-ACT-E_opf_files/pdfs/_WCIT-12-FIN-ACT-E_.pdf).
- REG: [ITU Master International Frequency Register](https://www.itu.int/en/ITU-R/terrestrial/broadcast/Pages/MIFR.aspx).
- BC: [ITU-UNESCO Broadband Commission 2010–2025 historical summary](https://broadband.itu.int/expiration-of-broadband-advocacy-targets/).
- WTO: [WTO telecommunications services and applicable agreements](https://www.wto.org/englIsh/tratop_e/serv_e/telecom_e/telecom_e.htm).
- RP: [WTO Telecommunications Reference Paper, 1996](https://www.wto.org/english/tratoP_e/serv_e/telecom_e/tel23_e.htm).
- UMC: [ITU universal and meaningful connectivity framework](https://www.itu.int/itu-d/sites/projectumc/aboutumc/).
- DBN: [India Digital Bharat Nidhi Rules 2024](https://preprodeservices.dot.gov.in/sites/default/files/circular-notifications/Digital%20Bharat%20Nidhi%20Rules%2C%202024.pdf).
- ROW: [India Telecommunications Right of Way Rules 2024](https://www.eservices.dot.gov.in/sites/default/files/circular-notifications/telecommunications-right-of-way-rules-2024.pdf).
- MNP: [Telecom Regulatory Authority of India: Mobile Number Portability](https://www.trai.gov.in/faqcategory/mobile-number-portability).

Term-level references:
- ITU Constitution and Convention — CON
- ITU Plenipotentiary Conference — GOV
- ITU Council — GOV
- ITU Radio Regulations Board — GOV
- ITU Radiocommunication Sector (ITU-R) — GOV
- ITU Telecommunication Standardization Sector (ITU-T) — GOV
- ITU Telecommunication Development Sector (ITU-D) — GOV
- World Radiocommunication Conference (WRC) — GOV
- Regional Radiocommunication Conference — GOV
- Radiocommunication Assembly — GOV
- World Telecommunication Standardization Assembly (WTSA) — GOV
- World Telecommunication Development Conference (WTDC) — GOV
- Conference Preparatory Meeting for radiocommunication — MEM
- ITU sector membership — CON
- ITU study group — STUDY
- ITU Council Independent Management Advisory Committee — COUNCIL
- ITU-T traditional approval process — APP
- ITU-T alternative approval process — APP
- ITU recommendations incorporated by reference — STUDY
- International Telecommunication Regulations (ITRs) — ITR
- World Conference on International Telecommunications (WCIT) — ITR
- World Administrative Telegraph and Telephone Conference of 1988 — ITR
- ITU optional protocol on compulsory dispute settlement — CON
- ITU-UNESCO Broadband Commission for Sustainable Development — BC
- Formal international recognition of frequency assignments — REG
- Telecommunication Annex to GATS — WTO
- WTO Telecommunications Reference Paper — WTO
- Major supplier in basic telecommunications — RP
- Essential telecommunications facility — RP
- Telecommunications interconnection — RP
- Telecommunications cost-oriented interconnection rates — RP
- Telecommunications interconnection dispute resolution — RP
- Telecommunication competitive safeguards — RP
- Telecommunication licence transparency — RP
- Independent telecommunications regulator — RP
- Telecommunications scarce resource allocation — RP
- Universal and meaningful connectivity (UMC) — UMC
- Digital Bharat Nidhi — DBN
- Telecommunications right of way — ROW
- Mobile number portability — MNP

### Batch 047 — International development cooperation governance (40 original definitions)
Official primary and institutional references:
- GLOSS: [OECD glossary of development finance statistical terms and concepts](https://www.oecd.org/en/topics/sub-issues/oda-standards/glossary-of-statistical-terms-and-concepts-of-development-finance.html).
- PSI: [OECD ODA definition, eligibility and private sector instruments](https://www.oecd.org/en/topics/sub-issues/oda-eligibility-and-conditions/official-development-assistance--definition-and-coverage.html).
- CPA: [OECD country programmable aid methodology](https://www.oecd.org/en/data/insights/data-explainers/2025/02/country-programmable-aid-in-official-development-assistance.html); [OECD Development Co-operation Profiles methodological notes](https://www.oecd.org/en/publications/development-co-operation-profiles_2dcf1367-en/full-report/methodological-notes-on-the-development-co-operation-profiles-2024_9613078a.html).
- LIST: [OECD ODA recipients and eligible international organizations](https://www.oecd.org/en/topics/sub-issues/oda-eligibility-and-conditions/dac-list-of-oda-recipients.html).
- FAQ: [OECD ODA frequently asked questions](https://www.oecd.org/en/data/insights/data-explainers/2024/07/frequently-asked-questions-on-official-development-assistance-oda.html).
- MDF: [OECD Multilateral Development Finance 2026](https://www.oecd.org/en/publications/multilateral-development-finance-2026_0720370a-en/full-report/the-landscape-of-multilateral-development-co-operation_72505bde.html).
- MARK: [OECD DAC statistical policy marker methodology, 2025–26](https://one.oecd.org/document/DCD/DAC/STAT%282025%2950/REV2/en/pdf).
- GENDER: [OECD DAC gender policy marker guidance](https://one.oecd.org/document/DCD/DAC/GEN%282025%292/en/pdf).
- GP: [OECD Global Partnership monitoring indicator framework](https://www.oecd.org/en/publications/making-development-co-operation-more-effective_26f2638f-en/full-report/indicators-coverage_2e9e1c48.html).
- DDC: [OECD decentralized development cooperation policy recommendations](https://www.oecd.org/en/publications/the-impact-of-decentralised-development-co-operation_59c2f7c7-en/full-report/policy-recommendations_efb3d4ee.html).
- DCF: [UN DESA ECOSOC Development Cooperation Forum institutional background](https://financing.desa.un.org/sites/default/files/2025-05/Backgrounder%20on%20DCF_May%202025.pdf).
- FFD: [UN Fourth International Conference on Financing for Development outcome document, 2025](https://financing.desa.un.org/sites/default/files/2025-06/n2515389.pdf), opening reaffirmation of Monterrey (2002), Doha (2008), Addis (2015), and Sevilla commitments.
- EVAL: [OECD DAC evaluation criteria](https://www.oecd.org/en/topics/sub-issues/development-co-operation-evaluation-and-effectiveness/evaluation-criteria.html); [OECD evaluation systems in development cooperation](https://www.oecd.org/en/publications/evaluation-systems-in-development-co-operation-2023_a255365e-en/full-report/component-6.html).

Term-level references:
- Country programmable aid (CPA) — CPA
- Development Assistance Committee (DAC) — GLOSS
- DAC List of ODA recipients — LIST
- ODA graduation — LIST
- DAC list of ODA-eligible international organizations — LIST
- Other official flows (OOF) — GLOSS
- Official development finance (ODF) — GLOSS
- ODA private sector instruments — PSI
- ODA bilateral flow — FAQ
- ODA multilateral flow — FAQ
- Earmarked multilateral development funding — MDF
- Imputed multilateral flows — GLOSS
- Multilateral agency outflow — FAQ
- Vertical development fund — MDF
- In-donor refugee costs in ODA — CPA
- ODA imputed student costs — CPA
- Development finance commitment — GLOSS
- Development finance gross disbursement — GLOSS
- Development finance net disbursement — GLOSS
- Partially untied aid — GLOSS
- Creditor Reporting System (CRS) — GLOSS
- DAC purpose code — MARK
- DAC policy marker — MARK
- DAC gender equality policy marker — GENDER
- DAC democratic and inclusive governance marker — MARK
- DAC disability inclusion policy marker — MARK
- Global Partnership country monitoring exercise — GP
- Development cooperation mutual accountability — GP
- Development cooperation predictability — GP
- Inclusive development partnership — GP
- Development cooperation country results framework — GP
- Decentralized development cooperation — DDC
- Development Cooperation Forum (DCF) — DCF
- Monterrey Consensus of 2002 — FFD
- Doha Declaration on Financing for Development of 2008 — FFD
- DAC Network on Development Evaluation (EvalNet) — EVAL
- Sevilla Commitment of 2025 — FFD
- DAC development evaluation criteria — EVAL
- Development cooperation evaluation independence — EVAL
- Development cooperation evaluation utilization — EVAL

### Batch 048 — Global food security and agricultural governance (40 original definitions)
Official primary and institutional references:
- CFS: [FAO Committee on World Food Security history and mandate](https://www.fao.org/cfs/about/the-committee/).
- HLPE: [High Level Panel of Experts mandate](https://www.fao.org/cfs/cfs-hlpe/about/mission/).
- ADVISORY: [CFS chairperson, Bureau, and Advisory Group](https://www.fao.org/cfs/structure/chairperson-bureau-advisory-group/en).
- GSF: [CFS Global Strategic Framework](https://www.fao.org/cfs/policy-products/voluntary-guidelines-and-policy-recommendations/global-strategic-framework-for-food-security---nutrition); [framework text](https://www.fao.org/fileadmin/templates/cfs/Docs1314/GSF/GSF_Version_3_EN.pdf).
- FSN: [CFS Voluntary Guidelines on Food Systems and Nutrition](https://www.fao.org/cfs/policy-products/voluntary-guidelines-and-policy-recommendations/voluntary-guidelines-on-food-systems-and-nutrition/en).
- RAI: [CFS responsible investment principles](https://www.fao.org/cfs/policy-products/voluntary-guidelines-and-policy-recommendations/principles-for-responsible-investment-in-agriculture-and-food-systems).
- FFA: [CFS framework for protracted crises](https://www.fao.org/cfs/policy-products/voluntary-guidelines-and-policy-recommendations/framework-for-action-for-food-security-and-nutrition-in-protracted-crises).
- TEN: [FAO Voluntary Guidelines on Responsible Governance of Tenure](https://www.fao.org/family-farming/detail/en/c/273697/).
- RTF: [FAO right to food policy and ICESCR Article 11](https://www.fao.org/policy-support/policy-themes/right-to-food/en/); [Right to Food Guidelines](https://www.fao.org/right-to-food/resources/voluntary-guidelines/en).
- PLANT: [FAO International Treaty on Plant Genetic Resources overview](https://www.fao.org/plant-treaty/overview/en/); [FAO Commission for Genetic Resources plant treaty](https://www.fao.org/cgrfa/policies/global-instruments/plant-treaty/en/); [Global Information System Article 17](https://www.fao.org/plant-treaty/areas-of-work/global-information-system/en).
- MLS: [Multilateral System overview](https://www.fao.org/plant-treaty/areas-of-work/the-multilateral-system/overview/en); [multilateral benefit sharing](https://www.fao.org/plant-treaty/areas-of-work/the-multilateral-system/mls-benefits/en).
- BSF: [Plant Treaty Benefit-sharing Fund](https://www.fao.org/plant-treaty/areas-of-work/benefit-sharing-fund/bsf-overview/en/).
- TPB: [Plant Treaty third-party beneficiary](https://www.fao.org/plant-treaty/areas-of-work/the-multilateral-system/tbc/en/).
- FARM: [Plant Treaty Farmers' Rights](https://www.fao.org/plant-treaty/areas-of-work/farmers-rights/faqs/en).
- CODEX: [FAO-WHO Codex Alimentarius](https://www.fao.org/fao-who-codexalimentarius/about-codex/en/).
- PROC: [Codex texts and development procedure](https://www.fao.org/fao-who-codexalimentarius/codex-texts/procedural); [Codex standard elaboration FAQ](https://www.fao.org/fao-who-codexalimentarius/about-codex/faq/faq-detail/en/c/454756/).
- IPPC: [International Plant Protection Convention institutional overview](https://www.ippc.int/en/about/overview/); [Commission on Phytosanitary Measures](https://www.ippc.int/en/commission/cpm/); [IPPC institutional structure](https://www.ippc.int/en/who-we-are/).
- IPC: [IPC acute food insecurity classification and analytical functions](https://www.ipcinfo.org/ipcinfo-website/ipc-overview-and-classification-system/ipc-acute-food-insecurity-classification/en/).
- FAM: [IPC famine facts and methodological distinctions](https://www.ipcinfo.org/famine-facts/en).
- FRC: [IPC famine review committee](https://www.ipcinfo.org/ipcinfo-website/frc/).
- AMIS: [FAO Agricultural Market Information System](https://www.fao.org/statistics/statistics/statistical-capacity-development/agricultural-market-information-system/en); [FAO AMIS governance overview](https://www.fao.org/brussels/news/news-detail/Op-ed-FAO-Chief-Economist-M%C3%A1ximo-Torero---Strengthening-what-we-know-already-works-G20-Agricultural-Market-Information-System-%28AMIS%29/en).

Term-level references:
- Committee on World Food Security (CFS) — CFS
- Committee on World Food Security reform of 2009 — CFS
- CFS Plenary — CFS
- CFS Bureau — CFS
- CFS Advisory Group — CFS
- CFS participant status — CFS
- High Level Panel of Experts on Food Security and Nutrition (HLPE-FSN) — HLPE
- Rome-based food and agriculture agencies — CFS
- Civil Society and Indigenous Peoples' Mechanism (CSIPM) — ADVISORY
- Global Strategic Framework for Food Security and Nutrition (GSF) — GSF
- Voluntary Guidelines on Food Systems and Nutrition — FSN
- CFS Principles for Responsible Investment in Agriculture and Food Systems — RAI
- CFS Framework for Action on Food Security and Nutrition in Protracted Crises — FFA
- Voluntary Guidelines on Responsible Governance of Tenure (VGGT) — TEN
- Right to adequate food — RTF
- Right to Food Guidelines of 2004 — RTF
- International Treaty on Plant Genetic Resources for Food and Agriculture (ITPGRFA) — PLANT
- Plant Treaty's Multilateral System of Access and Benefit-sharing — MLS
- Standard Material Transfer Agreement (SMTA) — MLS
- Plant Treaty Benefit-sharing Fund — BSF
- Plant Treaty third-party beneficiary — TPB
- Plant Treaty Farmers' Rights to decision-making — FARM
- Plant Treaty non-monetary benefit sharing — MLS
- Plant Treaty Global Information System — PLANT
- Codex Alimentarius Commission — CODEX
- Codex international food standards — CODEX
- Codex standard elaboration procedure — PROC
- Codex accelerated standard-setting procedure — PROC
- Codex commodity standard — PROC
- International Plant Protection Convention (IPPC) — IPPC
- Commission on Phytosanitary Measures (CPM) — IPPC
- International Standards for Phytosanitary Measures (ISPMs) — IPPC
- Regional Plant Protection Organization (RPPO) — IPPC
- Integrated Food Security Phase Classification (IPC) — IPC
- IPC acute food insecurity classification — IPC
- IPC famine area classification — FAM
- IPC famine review committee — FRC
- Agricultural Market Information System (AMIS) — AMIS
- AMIS Global Market Information Group — AMIS
- AMIS Rapid Response Forum — AMIS

### Batch 049 — International humanitarian response governance (40 original definitions)
Primary/institutional authorities:
- OCHA: [UN OCHA institutional history and Resolution 46/182](https://www.unocha.org/ocha).
- HPC: [OCHA Humanitarian Programme Cycle overview](https://knowledge.base.unocha.org/wiki/spaces/hpc/pages/3993075713/About%2Bthe%2BHPC).
- HRP: [OCHA Humanitarian Response Planning guidance](https://knowledge.base.unocha.org/wiki/spaces/hpc/pages/3992879112/Response%2BPlanning).
- JIAF: [OCHA Joint Intersectoral Analysis Framework](https://knowledge.base.unocha.org/wiki/spaces/hpc/pages/3993403412/JIAF%2BQuestions%2Band%2BAnswers).
- CERF: [OCHA CERF official FAQ and funding windows](https://www.unocha.org/uns-global-emergency-fund-cerf-faq).
- FTS: [OCHA Financial Tracking Service overview](https://www.unocha.org/publications/report/world/financial-tracking-service-fts-tracking-humanitarian-funding-overview-0).
- UNDAC: [OCHA UN Disaster Assessment and Coordination](https://www.unocha.org/united-nations-disaster-assessment-and-coordination); [OCHA international emergency coordination](https://www.unocha.org/we-coordinate).
- GB: [European Commission Grand Bargain overview](https://civil-protection-humanitarian-aid.ec.europa.eu/what/humanitarian-aid/grand-bargain_en); [Grand Bargain original agreement](https://gblocalisation.ifrc.org/wp-content/uploads/2018/06/grand_bargain_final_22_may_final-2_0.pdf).
- LOC: [Grand Bargain localization workstream](https://gblocalisation.ifrc.org/); [OCHA localization](https://www.unocha.org/es/node/68).
- AAP: [IASC institutional commitments and AAP/PSEA linkages](https://psea.interagencystandingcommittee.org/sites/default/files/IASC%20Essential%20Linkages%20Between%20AAP%20and%20PSEA%20-%202-pager.pdf).
- CENG: [IASC collective communication and community engagement guide](https://psea.interagencystandingcommittee.org/sites/default/files/CDAC%20-%20Collective%20Communication%20%26%20Community%20Engagement%20-%20How%20To%20Guide.pdf).
- MOVE: [ICRC International Red Cross and Red Crescent Movement](https://www.icrc.org/en/international-red-cross-and-red-crescent-movement).
- PRINC: [ICRC Fundamental Principles](https://www.icrc.org/en/our-fundamental-principles).
- CONF: [ICRC International Conference](https://www.icrc.org/en/international-conference).
- COUNCIL: [ICRC Council of Delegates](https://www.icrc.org/en/document/council-delegates).
- STAT: [Red Cross and Red Crescent Movement Statutes](https://casebook.icrc.org/case-study/statutes-international-red-cross-and-red-crescent-movement).
- DREF: [IFRC Disaster Response Emergency Fund](https://www.ifrc.org/disaster-response-emergency-fund-dref); [IFRC DREF response pillar](https://go.ifrc.org/dref/response-pillar); [IFRC DREF anticipatory pillar](https://go.ifrc.org/dref/anticipatory-pillar).
- IDRL: [IFRC International Disaster Response Law](https://disasterlaw.ifrc.org/IDRL); [IDRL Model Act](https://www.ifrc.org/docs/IDRL/MODEL%20ACT%20ENGLISH.pdf).
- DECREE: [IFRC Model Emergency Decree](https://disasterlaw.ifrc.org/media/1324).

Term-level references:
- UN General Assembly Resolution 46/182 — OCHA
- Emergency Relief Coordinator (ERC) — OCHA
- UN Consolidated Appeals Process — HPC
- Humanitarian Programme Cycle (HPC) — HPC
- Humanitarian Needs Overview (HNO) — HPC
- Humanitarian Response Plan (HRP) — HRP
- Humanitarian response monitoring — HRP
- Joint Intersectoral Analysis Framework (JIAF) — JIAF
- Humanitarian Coordinator (HC) — CERF
- Financial Tracking Service (FTS) — FTS
- CERF Rapid Response window — CERF
- CERF Underfunded Emergencies window — CERF
- United Nations Disaster Assessment and Coordination (UNDAC) — UNDAC
- International Search and Rescue Advisory Group (INSARAG) — UNDAC
- Grand Bargain on humanitarian financing — GB
- Grand Bargain 3.0 framework — GB
- Humanitarian localization — LOC
- Grand Bargain localization funding commitment — LOC
- Grand Bargain localization marker — LOC
- Humanitarian quality funding — GB
- Humanitarian accountability to affected populations (AAP) — AAP
- Collective humanitarian community engagement — CENG
- Protection from sexual exploitation and abuse (PSEA) — AAP
- International Red Cross and Red Crescent Movement — MOVE
- International Committee of the Red Cross (ICRC) — MOVE
- International Federation of Red Cross and Red Crescent Societies (IFRC) — MOVE
- National Red Cross and Red Crescent Society — MOVE
- Auxiliary role in humanitarian action — PRINC
- International Conference of the Red Cross and Red Crescent — CONF
- Council of Delegates of the Red Cross and Red Crescent Movement — COUNCIL
- Standing Commission of the Red Cross and Red Crescent — STAT
- Red Cross and Red Crescent principle of unity — PRINC
- Red Cross and Red Crescent principle of universality — PRINC
- IFRC Disaster Response Emergency Fund (DREF) — DREF
- DREF Response Pillar — DREF
- DREF Anticipatory Pillar — DREF
- International disaster response law (IDRL) — IDRL
- IDRL Guidelines — IDRL
- IDRL Model Act — IDRL
- IDRL Model Emergency Decree — DECREE

### Batch 050 — Global education governance (40 original definitions)
Primary/institutional authorities:
- SDG: [UNESCO Education 2030 governance and Incheon implementation framework](https://www.unesco.org/sdg4education2030/en/about-us); [High-Level Steering Committee](https://www.unesco.org/sdg4education2030/en/high-level-steering-committee).
- BENCH: [UIS national SDG 4 benchmarks](https://www.uis.unesco.org/en/methods-and-tools/sdg-4-benchmarks).
- MON: [UNESCO Global Education Monitoring Report mandate](https://www.unesco.org/gem-report/en/monitoring-sdg4).
- DATA: [UIS education data, EDSC and GAML](https://www.uis.unesco.org/en/themes/education-literacy).
- ISCED: [UIS ISCED statistical classification](https://www.uis.unesco.org/en/methods-and-tools/isced).
- CADE: [UNESCO 1960 Convention against Discrimination in Education](https://www.unesco.org/en/legal-affairs/convention-against-discrimination-education?hub=70211).
- PROTO: [UNESCO 1962 protocol establishing conciliation and good offices commission](https://www.unesco.org/en/legal-affairs/protocol-instituting-conciliation-and-good-offices-commission-be-responsible-seeking-settlement-any?hub=66535).
- TEACH: [UNESCO 1966 recommendation and scope](https://www.unesco.org/en/teachers/1966recommendation).
- HE: [UNESCO 1997 higher education recommendation](https://www.unesco.org/en/legal-affairs/recommendation-concerning-status-higher-education-teaching-personnel).
- CEART: [UNESCO legal action and supervision of teacher recommendations](https://www.unesco.org/en/right-education/legal-action).
- PEACE: [UNESCO 2023 education recommendation](https://www.unesco.org/en/legal-affairs/recommendation-education-peace-and-human-rights-international-understanding-cooperation-fundamental?hub=66535).
- GLOBAL: [UNESCO Global Convention on Higher Education](https://www.unesco.org/en/higher-education/global-convention/about).
- REGION: [UNESCO regional higher education conventions and implementation networks](https://www.unesco.org/en/higher-education/conventions).
- BOLOGNA: [European Commission Bologna Process and EHEA](https://education.ec.europa.eu/education-levels/higher-education/inclusive-and-connected-higher-education/bologna-process).
- ECTS: [European Commission ECTS](https://education.ec.europa.eu/eu/education-levels/higher-education/inclusive-and-connected-higher-education/european-credit-transfer-and-accumulation-system).
- GPE: [Global Partnership for Education official institutional terms](https://www.globalpartnership.org/list-gpe-terms).
- GPEF: [GPE country grants and funding mechanisms](https://www.globalpartnership.org/funding/how-apply-grants).
- OECD: [OECD education and skills programmes](https://www.oecd.org/en/topics/education-and-skills.html).

Term-level references:
- Incheon Declaration on Education 2030 — SDG
- Education 2030 Framework for Action — SDG
- Global Education Cooperation Mechanism (GCM) — SDG
- SDG 4 Education 2030 High-Level Steering Committee (HLSC) — SDG
- Global Education Meeting (GEM) — SDG
- National SDG 4 benchmarks — BENCH
- Global Education Monitoring Report (GEM Report) — MON
- UNESCO Institute for Statistics (UIS) — DATA
- Education Data and Statistics Commission (EDSC) — DATA
- Global Alliance to Monitor Learning (GAML) — DATA
- International Standard Classification of Education (ISCED) — ISCED
- Convention against Discrimination in Education (1960) — CADE
- Education Discrimination Conciliation Protocol (1962) — PROTO
- ILO-UNESCO Recommendation concerning the Status of Teachers (1966) — TEACH
- UNESCO Recommendation concerning the Status of Higher-Education Teaching Personnel (1997) — HE
- ILO-UNESCO Committee of Experts on Teaching Personnel (CEART) — CEART
- UNESCO Recommendation on Education for Peace, Human Rights and Sustainable Development (2023) — PEACE
- Global Convention on Recognition of Higher Education Qualifications — GLOBAL
- Lisbon Recognition Convention — REGION
- Tokyo Convention on Higher Education Qualifications — REGION
- Addis Convention on Higher Education Qualifications — REGION
- Buenos Aires Convention on Higher Education Qualifications — REGION
- Arab States Higher Education Recognition Convention (2022) — REGION
- African Network of National Implementation Structures (ANNIS) — REGION
- Asia-Pacific Network of National Information Centres (APNNIC) — REGION
- Bologna Process — BOLOGNA
- European Higher Education Area (EHEA) — BOLOGNA
- European Credit Transfer and Accumulation System (ECTS) — ECTS
- Global Partnership for Education (GPE) — GPEF
- GPE Partnership Compact — GPE
- Local Education Group (LEG) — GPE
- Joint Sector Review (JSR) — GPE
- GPE System Transformation Grant (STG) — GPE
- GPE System Capacity Grant (SCG) — GPE
- GPE Multiplier — GPEF
- Girls' Education Accelerator (GEA) — GPE
- Education Out Loud (EOL) — GPE
- Knowledge and Innovation Exchange (KIX) — GPE
- Programme for International Student Assessment (PISA) — OECD
- Indicators of Education Systems (INES) — OECD

### Batch 051 — Competition governance (40 original definitions)
Primary/institutional authorities:
- CCI: [Competition Commission of India: antitrust mandate](https://www.cci.gov.in/antitrust/); [combination review](https://www.cci.gov.in/regulation-of-combination); [official legal framework and Act](https://www.cci.gov.in/combination/legal-framwork/act); [CCI official FAQs](https://www.cci.gov.in/faqs).
- AMEND: [Competition (Amendment) Act 2023, Gazette](https://www.cci.gov.in/public/images/legalframeworkact/en/the-competition-amendment-act-20231681363446.pdf); [CCI explanatory booklet](https://cci.gov.in/images/publications_booklet/en/competition-amendment-act-2023-salient-features1684831868.pdf); [CCI annual report 2024–25, combination framework](https://cci.gov.in/images/annualreport/en/annual-report-2024-251765448016.pdf#page=47).
- OECD: [Competition assessment](https://www.oecd.org/en/topics/sub-issues/competitive-and-fair-markets/competition-assessment.html); [Competition Assessment Toolkit Volume I, principles](https://www.oecd.org/content/dam/oecd/en/publications/reports/2019/01/competition-assessment-toolkit-principles-version-4-0-volume-i_931b4e2c/5f9fa6ca-en.pdf#page=51).
- NEUT: [OECD Competitive Neutrality Toolkit](https://www.oecd.org/en/publications/competitive-neutrality-toolkit_3247ba44-en.html); [Regulatory framework](https://www.oecd.org/en/publications/competitive-neutrality-toolkit_3247ba44-en/full-report/component-6.html).
- ICN: [International Competition Network overview](https://www.internationalcompetitionnetwork.org/about/); [working group mandates](https://www.internationalcompetitionnetwork.org/working-groups/).
- OECD2: [OECD Recommendation on Fighting Bid Rigging in Public Procurement](https://legalinstruments.oecd.org/public/doc/284/body-text.en.html); [2025 guidelines on bid rigging](https://www.oecd.org/en/publications/oecd-guidelines-for-fighting-bid-rigging-in-public-procurement-2025-update_cbe05a56-en/full-report/component-3.html).
- EU: [European Commission antitrust overview](https://competition-policy.ec.europa.eu/antitrust-and-cartels/overview_en); [Article 101 investigation decisions](https://competition-policy.ec.europa.eu/antitrust-and-cartels/procedures/article-101-investigations_en); [cartel settlement](https://competition-policy.ec.europa.eu/antitrust-and-cartels/procedures/settlement_en).
- DAMAGE: [EC antitrust damages actions](https://competition-policy.ec.europa.eu/antitrust-and-cartels/actions-damages_en).
- MERGER: [EC merger policy](https://competition-policy.ec.europa.eu/mergers_en); [ICN Recommended Practices for Merger Analysis 2025](https://www.internationalcompetitionnetwork.org/wp-content/uploads/2025/06/MWG-RPs-Merger-Analysis-2025.pdf); [ICN self-assessment, countervailing power](https://www.internationalcompetitionnetwork.org/wp-content/uploads/2018/05/MWG_MergerAnalysisRPSelfAssessmentTool.pdf#page=32).
- GREEN: [CCI Green Channel](https://www.cci.gov.in/public/combination/green-channel-view); [CCI annual report 2024–25](https://cci.gov.in/images/annualreport/en/annual-report-2024-251765448016.pdf#page=47).
- REMEDY: [EC study on structural and behavioural remedies, Articles 7 and 9](https://competition-policy.ec.europa.eu/document/download/d04025e4-fd50-4ac4-8336-01a7bdf92713_en?filename=2025_ex-post_evaluation_antitrust_remedies_study_Factsheet.pdf#page=10).
- AID: [EC state aid overview](https://competition-policy.ec.europa.eu/state-aid/overview_en); [state aid procedures](https://competition-policy.ec.europa.eu/state-aid/procedures_en).

Definitions are original explanatory summaries, not legal advice; jurisdiction-specific rules are explicitly marked and variable deadlines or thresholds are not stated. Term-to-source mapping (same order as the authoring data):
- Competition policy — OECD
- Competition Commission of India (CCI) — CCI
- Indian Competition Act 2002 — CCI
- Indian Competition Amendment Act 2023 — AMEND
- Appreciable adverse effect on competition (AAEC) — CCI
- Competitive neutrality — NEUT
- Competition assessment of regulation — OECD
- Competition advocacy — ICN
- Competition for the market — OECD
- Regulatory competition exemption — NEUT
- International Competition Network (ICN) — ICN
- ICN Advocacy Working Group — ICN
- ICN Cartel Working Group — ICN
- ICN Merger Working Group — ICN
- ICN Unilateral Conduct Working Group — ICN
- Hard-core cartel — OECD2
- Bid rigging — OECD2
- Cartel leniency programme — EU
- Abuse of dominant position — EU
- Horizontal anti-competitive agreement — CCI
- Vertical restraint — CCI
- Hub-and-spoke arrangement — AMEND
- Antitrust prohibition decision — EU
- Antitrust commitment decision — EU
- Cartel settlement procedure — EU
- Private antitrust damages action — DAMAGE
- Merger control — MERGER
- Merger notification threshold — CCI
- Indian combination deal-value threshold — AMEND
- Indian Green Channel combination approval — GREEN
- Merger standstill obligation — CCI
- Merger unilateral effects — MERGER
- Merger coordinated effects — MERGER
- Countervailing buyer power — MERGER
- Structural competition remedy — REMEDY
- Behavioural competition remedy — REMEDY
- EU State aid control — AID
- EU State aid scoreboard — AID
- EU State aid recovery — AID
- EU State aid sector inquiry — AID

### Batch 052 — Disability rights and inclusion governance (40 original definitions)
Primary/institutional authorities:
- CRPD: [UN treaty text, Articles 2, 33 and 40](https://www.ohchr.org/Documents/HRBodies/CRPD/CRPD_ENG.pdf).
- EQ: [CRPD Committee General Comment 6, equality and non-discrimination](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=aAJWIfFvStvTXXNBHURjsS3qlc6xz1I6FnqPuWr7z07dSNy0kDaf8fRfCKTtiJoWzNKcnmFT2ec%2FUGDVuvEJlA%3D%3D).
- GC1: [CRPD Committee General Comment 1, legal capacity](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=YZiDlrQTRqO2xiD2jE6Wl2T3eihHtH8ZMLGmuMbAaFTVQP%2BS36hJYE9h8Qe%2FVIogORbmMLYBYY%2BHpHOsFQ9pQw%3D%3D).
- JUST: [CRPD Committee procedural accommodation guidance in concluding observations](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=pY6L03Y8Wfx1885Xwj%2BS9TzGB%2BR7aicrUS8d7ohDAQyZTbk1tdUZXY7e0VyzHWV4kvXQC5tzheK4WHl4yYeHtg%3D%3D).
- EDU: [CRPD Committee General Comment 4, inclusive education](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=1K1%2BcDzj0M5GRxuj6rBvaPzT4kv9cgnw5tFlxP3Wl%2FUQuKd6Of1%2FMa7GNzCUrXcOcQI1ZEmjF96L%2FobAg9qZ6A%3D%3D).
- LIVING: [CRPD Committee General Comment 5, independent living](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=jiNzP02Gvg6KswtobRWswWnS5AaO%2FlFz6NF6Ava4Toy1%2BLx4eLDxQxg9Z1A53mn4ALoFdjPFMLaM8ljPAm2aA%3D%3D).
- PART: [CRPD Committee General Comment 7, participation of representative organizations](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=j3guiQd0Hp2byJvITGx2HcxeXZdrqM4IeLGjasXGdMDUF4hnY9iaCr5CAsA7mWka21pAHThmMFo8I%2B59OiVpQQ%3D%3D).
- SR: [Human Rights Council mandate renewal resolution](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=q%2B1akXKFdAkjDMbS4ZNkm%2Bxk9k7QFS%2FXVSyOvNAbBjOb5RBbJsbjPyHHkPDSQ81mvjJxd3AVvBkL61QMlwTWQw%3D%3D).
- UNDIS: [UN Disability Inclusion Strategy](https://www.un.org/disabilitystrategy).
- UNP: [United Nations India disability rights coordination](https://india.un.org/en/286225-un-india-and-disability-rights).
- ILO: [ILO Convention C159](https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A12100%3A0%3A%3ANO%3A%3AP12100_ILO_CODE%3AC159).
- ILOR: [ILO Recommendation R168](https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB%3A12100%3A0%3A%3ANO%3A%3AP12100_ILO_CODE%3AR168).
- ICF: [WHO International Classification of Functioning](https://www.who.int/classifications/international-classification-of-functioning-disability-and-health).
- WG: [WHO practical manual, Washington Group instruments, p95](https://www.who.int/docs/default-source/classification/icf/drafticfpracticalmanual2.pdf#page=95).
- IND: [Official Indian RPwD Act 2016, sections 2, 14, 21, 32, 34, 38, 60–81, 84](https://divyangjan.depwd.gov.in/upload/uploadfiles/files/RPWD%20ACT%202016.pdf).
- AIC: [Accessible India Campaign](https://depwd.gov.in/en/accessible-india-campaign/).
- UDID: [Department of Empowerment of Persons with Disabilities, UDID](https://depwd.gov.in/en/unique-disability-id-udid/).
- RCI: [Rehabilitation Council of India Act 1992](https://www.indiacode.nic.in/indiacode/handle/123456789/1977?col=123456789%2F1362&view_type=search).

Term-level references:
- Medical model of disability — EQ
- Social model of disability — EDU
- Charity model of disability — EQ
- Inclusive equality — EQ
- Universal design — CRPD
- Supported decision-making — GC1
- Substitute decision-making — GC1
- Best interpretation of will and preferences — GC1
- Procedural accommodation — JUST
- Disability-inclusive education — EDU
- Educational segregation on disability grounds — EDU
- Personal assistance for independent living — LIVING
- Community-based disability support — LIVING
- Organizations of persons with disabilities (OPDs) — PART
- CRPD active involvement duty — PART
- CRPD national focal point — CRPD
- CRPD independent monitoring framework — CRPD
- CRPD Conference of States Parties (COSP) — CRPD
- Special Rapporteur on the Rights of Persons with Disabilities — SR
- UN Disability Inclusion Strategy (UNDIS) — UNDIS
- Twin-track disability inclusion approach — UNDIS
- Disability inclusion accountability framework — UNDIS
- UN Partnership on the Rights of Persons with Disabilities (UNPRPD) — UNP
- ILO Vocational Rehabilitation and Employment Convention (C159) — ILO
- ILO Vocational Rehabilitation and Employment Recommendation (R168) — ILOR
- International Classification of Functioning, Disability and Health (ICF) — ICF
- Washington Group disability question set — WG
- Indian benchmark disability — IND
- Indian high-support disability needs assessment — IND
- Indian limited guardianship — IND
- Indian disability equal opportunity policy requirement — IND
- Indian disability employment reservation — IND
- Indian higher education disability seat reservation — IND
- Indian Chief Commissioner for Persons with Disabilities — IND
- Indian Central Advisory Board on Disability — IND
- Indian State Advisory Board on Disability — IND
- Special Court under the RPwD Act — IND
- Accessible India Campaign — AIC
- Unique Disability ID (UDID) scheme — UDID
- Rehabilitation Council of India (RCI) — RCI

### Batch 053 — Transnational civil justice governance (40 original definitions)
Primary institutional authorities:
- HCCH: [Hague Conference institutional overview and purpose](https://www.hcch.net/en/about/).
- STAT: [Hague Conference statute](https://www.hcch.net/en/instruments/conventions/full-text/?cid=98).
- HIST: [HCCH history, including international judicial network](https://www.hcch.net/en/about/history).
- AUTHOR: [HCCH official directory of designated authorities by treaty](https://www.hcch.net/en/instruments/authorities2/).
- APOST: [HCCH Apostille Convention and e-APP](https://www.hcch.net/en/instruments/specialised-sections/apostille).
- EAPP: [HCCH background note on electronic Apostille Programme](https://assets.hcch.net/docs/764f82b4-a8d6-4073-8e1b-4db0f12c880e.pdf).
- ACCESS: [1980 International Access to Justice Convention text](https://www.hcch.net/en/instruments/conventions/full-text/?cid=91).
- SERVICE: [1965 Service Convention text](https://www.hcch.net/en/instruments/conventions/full-text/?cid=17).
- EVID: [1970 Evidence Convention text](https://www.hcch.net/en/instruments/conventions/full-text/?cid=82).
- CHOICE: [2015 HCCH choice of law principles and commentary](https://www.hcch.net/en/instruments/conventions/full-text/?cid=135).
- ABDUCT: [1980 Child Abduction Convention, arts 3, 13, 16](https://www.hcch.net/en/instruments/conventions/full-text/?cid=24).
- ADOPT: [1993 Intercountry Adoption Convention, arts 4, 10–11, 23](https://www.hcch.net/en/instruments/conventions/full-text/?cid=69).
- CHILD: [1996 Child Protection Convention](https://www.hcch.net/en/instruments/conventions/full-text/?cid=70).
- TRANSFER: [HCCH Practical Handbook on 1996 Child Protection Convention, chapter 5](https://assets.hcch.net/docs/eca03d40-29c6-4cc4-ae52-edad337b6b86.pdf#page=59).
- ADULT: [2000 Protection of Adults Convention](https://www.hcch.net/en/instruments/conventions/full-text/?cid=71).
- MAINT: [2007 Child Support Convention](https://www.hcch.net/en/instruments/conventions/full-text/?cid=131).
- MPROT: [2007 Maintenance Obligations Protocol](https://www.hcch.net/en/instruments/conventions/full-text/?cid=133).

Term-level references:
- Private international law — HCCH
- Hague Conference on Private International Law (HCCH) — HCCH
- HCCH Council on General Affairs and Policy (CGAP) — STAT
- HCCH Permanent Bureau — STAT
- HCCH Council of Diplomatic Representatives — STAT
- HCCH Special Commission — HCCH
- HCCH national organ — STAT
- International Hague Network of Judges (IHNJ) — HIST
- Central authority under Hague conventions — AUTHOR
- Hague Apostille Convention of 1961 — APOST
- Document legalization — APOST
- Apostille certificate — APOST
- Electronic Apostille Programme (e-APP) — APOST
- Apostille electronic register — EAPP
- Apostille competent authority — APOST
- Hague Access to Justice Convention of 1980 — ACCESS
- Cross-border legal aid equality — ACCESS
- Security for costs nationality exemption — ACCESS
- Cross-border service of process — SERVICE
- Hague Service Convention forwarding authority — SERVICE
- Hague Service Convention certificate of service — SERVICE
- Letter of request for foreign evidence — EVID
- Hague Evidence Convention Article 23 declaration — EVID
- Hague Choice of Law Principles of 2015 — CHOICE
- Party autonomy in choice of law — CHOICE
- Overriding mandatory provisions — CHOICE
- Ordre public in choice of law — CHOICE
- Hague Child Abduction Convention of 1980 — ABDUCT
- Wrongful removal or retention under the Hague Convention — ABDUCT
- Grave risk exception to child return — ABDUCT
- Custody merits separation in child-return proceedings — ABDUCT
- Hague Intercountry Adoption Convention of 1993 — ADOPT
- Intercountry adoption subsidiarity principle — ADOPT
- Intercountry adoption accredited body — ADOPT
- Hague adoption Article 23 certificate — ADOPT
- Hague Child Protection Convention of 1996 — CHILD
- Cross-border transfer of child-protection jurisdiction — TRANSFER
- Hague Protection of Adults Convention of 2000 — ADULT
- Hague Child Support Convention of 2007 — MAINT
- Hague Maintenance Obligations Protocol of 2007 — MPROT

### Batch 054 — Global energy cooperation governance (40 original definitions)
Primary institutional authorities:
- IEAS: [IEA institutional structure and governance](https://www.iea.org/about/structure).
- IEAO: [IEA oil security and emergency response](https://www.iea.org/about/oil-security-and-emergency-response); [Oil Security Policy](https://www.iea.org/reports/oil-security-policy).
- TCP: [IEA Technology Collaboration Programme](https://www.iea.org/programmes/technology-collaboration-programme).
- MIN: [IEA Critical Minerals Security Programme](https://www.iea.org/programmes/critical-minerals-security-programme).
- OPEC: [OPEC statute](https://www.opec.org/opec_web/static_files_project/media/downloads/publications/OPEC_Statute.pdf); [OPEC institutional overview](https://opec.org/assets/assetdb/children-book-english-1.pdf#page=60).
- DOC: [OPEC Declaration of Cooperation history](https://www.opec.org/pr-detail/66-10-dec-2022.html); [OPEC ministerial monitoring mandate](https://www.opec.org/pr-detail/1783605-7-june-2026.html).
- COC: [OPEC Charter of Cooperation and Declaration comparison](https://opec.org/assets/assetdb/children-book-english-1.pdf#page=62).
- GECF: [GECF institutional overview](https://www.gecf.org/About-Us/Overview).
- GECFB: [GECF governing and specialised bodies](https://www.gecf.org/About-Us/Governing-and-Specialised-Bodies).
- IEF: [IEF institutional overview](https://www.ief.org/about/the-ief); [Global Energy Dialogue](https://www.ief.org/about/global-energy-dialogue).
- JODI: [IEF Joint Organisations Data Initiative](https://www.ief.org/about/jodi).
- IRENA: [IRENA institutional statute and organs](https://www.irena.org/-/media/Files/IRENA/Remember/Assembly/Fifteenth-session-of-the-Assembly/A_15_7-Audited-Financial-Statements-of-IRENA-for-2023.pdf#page=16); [Assembly](https://www.irena.org/About/Institutional-Structure/Assembly).
- IRENAC: [IRENA Council](https://www.irena.org/About/Institutional-Structure/Council).
- ETAF: [IRENA Energy Transition Accelerator Financing](https://www.irena.org/Energy-Transition/Partnerships/ETAFLaunch).
- CIP: [IRENA SIDS Lighthouses report, financing platforms](https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2025/Jan/IRENA_SIDS_LHI_progress_2025.pdf#page=59).
- SIDS: [IRENA SIDS Lighthouses initiative](https://www.irena.org/Events/2023/Sep/Actions-towards-accelerating-SIDS-Energy-Transition-to-Strengthen-Climate-Resilience).
- ISA: [ISA Framework Agreement](https://www.isolaralliance.org/framebook/indexflip.html).
- ISAA: [ISA Assembly authority](https://isolaralliance.org/governance/third-assembly).
- OSOWOG: [ISA One Sun One World One Grid](https://www.isolaralliance.org/work/osowog/).
- ECT: [Energy Charter Treaty overview and legal text](https://www.energycharter.org/process/energy-charter-treaty-1994/energy-charter-treaty/).
- IEC: [International Energy Charter FAQ and legal status](https://www.energycharter.org/iec/frequently-asked-questions/).
- ECC: [Energy Charter Conference](https://www.energycharter.org/who-we-are/energy-charter-conference/).
- ECTD: [Energy Charter Treaty dispute settlement rules](https://www.energycharter.org/what-we-do/dispute-settlement/overview/).
- JETP: [World Bank, country platforms and international partners groups](https://documents1.worldbank.org/curated/en/099427511122436202/pdf/IDU1eb55cea2153b214e2d188cd16a23e8b08a0a.pdf#page=2); [South Africa JETP factsheet](https://www.worldbank.org/en/news/factsheet/2023/06/05/factsheet-eskom-just-energy-transition-project-in-afe-south-africa).

Term-level references:
- International Energy Agency (IEA) — IEAS
- Agreement on an International Energy Program (IEP) — IEAO
- IEA Governing Board — IEAS
- IEA Standing Group on Emergency Questions (SEQ) — IEAS
- IEA Standing Group on Long-Term Co-operation (SLT) — IEAS
- IEA emergency oil stockholding obligation — IEAO
- IEA collective emergency response — IEAO
- Cross-border emergency oil stockholding agreement — IEAO
- IEA Technology Collaboration Programme (TCP) — TCP
- IEA Critical Minerals Security Programme — MIN
- Organization of the Petroleum Exporting Countries (OPEC) — OPEC
- OPEC Conference — OPEC
- OPEC Board of Governors — OPEC
- OPEC Economic Commission Board — OPEC
- OPEC and non-OPEC Declaration of Cooperation (DoC) — DOC
- OPEC and non-OPEC Charter of Cooperation (CoC) — COC
- Joint Ministerial Monitoring Committee (JMMC) — DOC
- Gas Exporting Countries Forum (GECF) — GECF
- GECF Ministerial Meeting — GECFB
- GECF Executive Board — GECFB
- GECF Technical and Economic Council (TEC) — GECFB
- International Energy Forum (IEF) — IEF
- Joint Organisations Data Initiative (JODI) — JODI
- Producer-consumer energy dialogue — IEF
- International Renewable Energy Agency (IRENA) — IRENA
- IRENA Assembly — IRENA
- IRENA Council — IRENAC
- Energy Transition Accelerator Financing Platform (ETAF) — ETAF
- Climate Investment Platform (CIP) — CIP
- SIDS Lighthouses Initiative — SIDS
- International Solar Alliance — ISA
- ISA Framework Agreement — ISA
- ISA Assembly — ISAA
- One Sun One World One Grid (OSOWOG) — OSOWOG
- Energy Charter Treaty (ECT) — ECT
- International Energy Charter — IEC
- Energy Charter Conference — ECC
- Energy Charter Treaty investor-state dispute mechanism — ECTD
- Just Energy Transition Partnership (JETP) — JETP
- JETP International Partners Group (IPG) — JETP

### Batch 055 — Gender equality and peace governance (40 original definitions)
Primary institutional authorities:
- GR25: [CEDAW General Recommendation 25, temporary special measures](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=NRC2YkxMW7XQXTZMpI9bCGhq7m1GyOidQCubi%2F40Ixp9Kq3l2R7f1rDbIrDVN49yhm1ChST%2Bu4pwnviEvMwRDw%3D%3D).
- GR30: [UN Women guide to CEDAW General Recommendation 30](https://www.unwomen.org/sites/default/files/Headquarters/Attachments/Sections/Library/Publications/2015/Guidebook-CEDAW-General-Recommendation-30-Women-Peace-Security-en.pdf).
- GRLIST: [OHCHR official CEDAW general recommendations register](https://tbinternet.ohchr.org/_layouts/15/TreatyBodyExternal/TBSearch.aspx?SymbolNo=CEDAW%2FC%2FGC%2F).
- GR34: [CEDAW General Recommendation 34, rural women](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=%2B7H9iPJgAhkYCZmIPUvdxvgDic8FEPOrYlOB1aSyALzLPlrRhpsteoQGjvBJFsetL%2Btq986j%2FRuWxtVUKddwaQ%3D%3D).
- GR37: [CEDAW General Recommendation 37, disaster risk and climate](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=qKuPLV3hFvT2D6zvLfCVF2cevH5bOlbKE40DsB4Gx9KV763eBsHpXiP6jRtie21C7ltRgpWGtv7z3bZq9os%2BkQ%3D%3D).
- GR40: [CEDAW General Recommendation 40, equal representation](https://docstore.ohchr.org/SelfServices/FilesHandler.ashx?enc=CrhS01WdScmUT12VopKn23L58YXl6YjcSPDWDkdjast84rNZpKVg1vdAaeHC37KUxten%2FKjzJa5YrJAWyrTLag%3D%3D).
- WPS: [UN Women global WPS norms and standards](https://chile.unwomen.org/en/what-we-do/peace-and-security/global-norms-and-standards); [UN WPS resolutions poster](https://knowledge.unwomen.org/sites/default/files/Headquarters/Attachments/Sections/Library/Publications/2017/WPS-Resolutions-Poster-EN.pdf).
- WPSN: [UN Women national action plans and coordination mechanisms evaluation](https://gate.unwomen.org/EvaluationDocument/Download?evaluationDocumentID=9560#page=24).
- WPSF: [UN Women peace and security facts and institutional funds](https://chile.unwomen.org/en/articles/facts-and-figures/facts-and-figures-women-peace-and-security).
- SWAP: [UN Women UN-SWAP framework](https://gendercoordinationandmainstreaming.unwomen.org/un-swap).
- CT: [UN Women UN-SWAP and UNCT-SWAP accountability](https://chile.unwomen.org/en/how-we-work/un-system-coordination/promoting-un-accountability).
- GEM: [UN system Gender Equality Marker](https://gendercoordinationandmainstreaming.unwomen.org/building-block/gender-equality-marker).
- GEAP: [UN system Gender Equality Acceleration Plan summary](https://chile.unwomen.org/sites/default/files/2024-12/geap_summary_final_1.pdf).
- GE: [UN Women Generation Equality initiative and compact](https://chile.unwomen.org/en/get-involved/generation-equality-initiative).
- ACC: [UN Women Gender Equality Accelerators](https://chile.unwomen.org/en/what-we-do/gender-equality-accelerators).
- AU: [African Union Solemn Declaration and Maputo Protocol](https://au.int/en/newsevents/20180129/high-level-consultation-ratification-maputo-protocol).
- AUW: [African Union envoy and Continental Results Framework](https://au.int/en/newsevents/20191024/joint-au-un-mission-horn-africa).
- FEM: [African Union FemWise-Africa](https://au.int/en/newsevents/20171002/african-union-convene-steering-committee-femwise-africa-ahead-imminent).
- BELEM: [OAS Convention on violence against women and legal instruments](https://www.oas.org/en/CIM/legal.asp).
- MESEC: [OAS MESECVI institutional overview](https://www.oas.org/en/mesecvi/about.asp).
- CEVI: [OAS MESECVI Committee of Experts](https://www.oas.org/en/mesecvi/experts.asp).
- CEP: [OAS MESECVI meetings and conference responsibilities](https://www.oas.org/en/mesecvi/meetings.asp).
- IST: [Council of Europe Istanbul Convention Committee of the Parties](https://www.coe.int/en/web/istanbul-convention/committee-of-the-parties).
- CARE: [UN Women toolkit on paid and unpaid care, ILO's five Rs](https://chile.unwomen.org/en/digital-library/publications/2022/07/a-toolkit-on-paid-and-unpaid-care-work).
- TRANS: [UN Women TransformCare and care-system reform](https://chile.unwomen.org/en/what-we-do/economic-empowerment/care-work).

Term-level references:
- CEDAW temporary special measures — GR25
- CEDAW General Recommendation 30 — GR30
- CEDAW General Recommendation 33 — GRLIST
- CEDAW General Recommendation 34 — GR34
- CEDAW General Recommendation 35 — GRLIST
- CEDAW General Recommendation 37 — GR37
- CEDAW General Recommendation 40 — GR40
- Women, Peace and Security national action plan — WPSN
- WPS regional action plan — WPSN
- Women, Peace and Security Focal Points Network — WPSN
- Security Council Informal Expert Group on WPS — WPSN
- Seven-point action plan on gender-responsive peacebuilding — WPS
- UN Security Council Resolution 1888 — WPS
- UN Security Council Resolution 1889 — WPS
- UN Security Council Resolution 1960 — WPS
- UN Security Council Resolution 2122 — WPS
- UN Security Council Resolution 2242 — WPS
- UN Security Council Resolution 2467 — WPS
- UN Security Council Resolution 2493 — WPS
- Women's Peace and Humanitarian Fund (WPHF) — WPSF
- Elsie Initiative Fund — WPSF
- UN System-wide Action Plan on Gender Equality (UN-SWAP) — SWAP
- UN Country Team Gender Equality Scorecard — CT
- UN Gender Equality Marker — GEM
- UN Gender Equality Acceleration Plan (GEAP) — GEAP
- Generation Equality initiative — GE
- Generation Equality Action Coalitions — GE
- Women, Peace and Security and Humanitarian Action Compact — GE
- UN Women Gender Equality Accelerators — ACC
- Solemn Declaration on Gender Equality in Africa — AU
- AU Continental Results Framework on WPS — AUW
- FemWise-Africa — FEM
- AU Special Envoy on Women, Peace and Security — AUW
- Belém do Pará Convention — BELEM
- Belém do Pará Follow-up Mechanism (MESECVI) — MESEC
- MESECVI Committee of Experts — CEVI
- MESECVI Conference of States Party — CEP
- Istanbul Convention Committee of the Parties — IST
- Five-R framework for decent care work — CARE
- TransformCare initiative — TRANS

### Batch 056 — European cooperative security and minority governance (40 original definitions)

Primary sources (OSCE and HCNM official institutional documents and thematic guidance; definitions independently paraphrased):

- Decision: https://www.osce.org/decision-making
- Related: https://www.osce.org/related-bodies
- Structure: https://www.osce.org/organizational-structure ; https://www.osce.org/structures-and-institutions
- Troika: https://www.osce.org/node/108325
- Secretariat: https://www.osce.org/secretariat
- Countries: https://www.osce.org/countries
- CPC: https://www.osce.org/cpc
- OCEEA: https://oceea.osce.org/node/660413
- Aarhus: https://aarhus.osce.org/
- Partners: https://www.osce.org/partners-for-cooperation
- Mechanism: https://www.osce.org/node/650184 ; https://odihr.osce.org/odihr/human-dimension-mechanisms
- Moscow: https://odihr.osce.org/odihr/20066
- Valletta: https://www.osce.org/node/58526
- VallettaTreaty: https://www.osce.org/files/f/documents/8/c/39615.pdf
- Elections: https://odihr.osce.org/odihr/elections
- Summit: https://resources.osce.org/node/660560
- Charter: https://resources.osce.org/sites/default/files/documents/publications/2026/10/2026-10-20_Commitments%20OSCE_V8_Digital.pdf
- Platform: https://cdn.osce.org/sites/default/files/f/documents/6/0/68767.pdf
- Hague: https://hcnm.osce.org/hcnm/hague-recommendations
- Oslo: https://hcnm.osce.org/hcnm/oslo-recommendations
- Lund: https://hcnm.osce.org/hcnm/lund-recommendations
- Bolzano: https://hcnm.osce.org/hcnm/bolzano-bozen-recommendations
- Ljubljana: https://hcnm.osce.org/hcnm/ljubljana-guidelines
- Graz: https://resources.osce.org/hcnm/graz-recommendations
- Siena: https://hcnm.osce.org/hcnm/siena-recommendations

Term-level references:

- OSCE Summit — Decision
- OSCE Review Conference — Related
- OSCE Ministerial Council — Decision
- OSCE Permanent Council — Decision
- OSCE Chairperson-in-Office — Structure
- OSCE Troika — Troika
- OSCE Secretary General — Structure
- OSCE Secretariat — Secretariat
- OSCE Parliamentary Assembly — Structure
- Office for Democratic Institutions and Human Rights (ODIHR) — Structure
- OSCE Representative on Freedom of the Media — Countries
- OSCE Conflict Prevention Centre — CPC
- Office of the Co-ordinator of OSCE Economic and Environmental Activities — OCEEA
- OSCE Aarhus Centres — Aarhus
- OSCE Asian Partners for Co-operation — Partners
- OSCE Mediterranean Partners for Co-operation — Partners
- OSCE Partnership Fund — Partners
- OSCE consensus-minus-one rule — Decision
- OSCE consensus-minus-two rule — Decision
- OSCE silence procedure — Decision
- OSCE Rules of Procedure — Decision
- Vienna Human Dimension Mechanism — Mechanism
- Moscow Human Dimension Mechanism — Moscow
- Valletta Mechanism — Valletta
- Convention on Conciliation and Arbitration within the OSCE — VallettaTreaty
- OSCE Court of Conciliation and Arbitration — VallettaTreaty
- CSCE Copenhagen Document — Elections
- CSCE Helsinki Document 1992 — Summit
- CSCE Budapest Document 1994 — Summit
- Lisbon Declaration on a Common and Comprehensive Security Model — Summit
- Charter for European Security — Charter
- Platform for Co-operative Security — Platform
- Astana Commemorative Declaration — Summit
- Hague Recommendations on Minority Education Rights — Hague
- Oslo Recommendations on Minority Linguistic Rights — Oslo
- Lund Recommendations on Minority Public Participation — Lund
- Bolzano/Bozen Recommendations — Bolzano
- Ljubljana Guidelines — Ljubljana
- Graz Recommendations — Graz
- Siena Recommendations on Contested Histories — Siena

### Batch 057 — Public procurement and fiscal accountability (40 original definitions)

Primary source materials (UNCITRAL model legislation and official guide, Open Contracting Partnership standards, IMF and PEFA diagnostic and statistical standards, World Bank research methods; original paraphrases, not advice concerning any jurisdiction):

- Model: https://uncitral.un.org/en/texts/procurement_infrastructure/2011Model ; https://uncitral.un.org/sites/default/files/procurement/procurem/ml-procurement-2011/2011-Model-Law-on-Public-Procurement-e.pdf#page=24 ; same official PDF pp32–33
- Methods: https://uncitral.un.org/sites/default/files/procurement/procurem/ml-procurement-2011/2011-Model-Law-on-Public-Procurement-e.pdf#page=37 ; https://uncitral.un.org/sites/uncitral.un.org/files/media-documents/uncitral/en/guide-enactment-model-law-public-procurement-e.pdf#page=367
- Guide: https://uncitral.un.org/sites/default/files/media-documents/uncitral/en/guide-enactment-model-law-public-procurement-e.pdf#page=131
- Preselect: https://uncitral.un.org/sites/default/files/media-documents/uncitral/en/guide-enactment-model-law-public-procurement-e.pdf#page=126
- Challenge: https://uncitral.un.org/sites/default/files/media-documents/uncitral/en/guide-enactment-model-law-public-procurement-e.pdf#page=325 ; https://uncitral.un.org/sites/default/files/media-documents/uncitral/en/guide-enactment-model-law-public-procurement-e.pdf#page=342
- OCDS: https://standard.open-contracting.org/latest/en/primer/how/ ; https://standard.open-contracting.org/latest/en/schema/identifiers/
- OC4IDS: https://standard.open-contracting.org/infrastructure/latest/en/projects/ ; https://standard.open-contracting.org/infrastructure/latest/en/reference/schema/
- PIMA: https://infrastructuregovern.imf.org/content/PIMA/Home/PimaTool/What-is-PIMA.html
- CPIMA: https://infrastructuregovern.imf.org/content/PIMA/Home/PimaTool/C-PIMA.html
- FTC: https://www.imf.org/en/topics/fiscal-policies/fiscal-transparency ; https://www.imf.org/external/np/fad/trans/Code2019.pdf
- PEFAClimate: https://www.pefa.org/resources/supplementary-framework-assessing-climate-responsive-public-financial-management
- PEFA: https://www.pefa.org/node/119 ; https://www.pefa.org/resources/ ; https://www.pefa.org/node/4602 ; https://www.pefa.org/node/4586
- RevenueComposition: https://www.pefa.org/index.php/node/4771
- DebtRecon: https://www.pefa.org/node/4803
- Compliance: https://www.pefa.org/index.php/node/4860
- RevenueAcct: https://www.pefa.org/node/4685 ; https://www.pefa.org/assessments/summary/5425
- GFSM: https://www.imf.org/external/pubs/ft/gfs/manual/2014/gfsfinal.pdf#page=21
- Integrity: https://www.pefa.org/node/4939
- Check: https://www.pefa.org/resources/pefa-check-quality-endorsement-pefa-assessments ; https://www.pefa.org/node/4722
- PIMAHandbook: https://infrastructuregovern.imf.org/content/PIMA/Home/Knowledge-Hub/FAQs.html
- PETS: https://documents1.worldbank.org/curated/en/388041468177874064/pdf/564480PUB0publ10Box349496B01PUBLIC1.pdf#page=11
- QSDS: https://documents1.worldbank.org/curated/en/456871468760491581/pdf/303420Survey0tools0dehn.pdf#page=3

Term-level references:

- UNCITRAL Model Law on Public Procurement — Model
- Restricted tendering — Methods
- Request for quotations (RFQ) — Methods
- Request for proposals without negotiation — Methods
- Two-stage tendering — Methods
- Request for proposals with dialogue — Methods
- Request for proposals with consecutive negotiations — Methods
- Competitive negotiations in procurement — Methods
- Electronic reverse auction — Methods
- Single-source procurement — Methods
- Procurement method justification — Methods
- Supplier prequalification — Preselect
- Supplier preselection — Preselect
- Abnormally low submission — Guide
- Tender security — Model
- Procurement proceedings record — Model
- Procurement challenge suspension — Challenge
- Procurement contract award notice — Model
- Open Contracting Process Identifier (OCID) — OCDS
- Quantitative Service Delivery Survey (QSDS) — QSDS
- Open Contracting for Infrastructure Data Standard (OC4IDS) — OC4IDS
- Public Investment Management Assessment (PIMA) — PIMA
- Climate Public Investment Management Assessment (C-PIMA) — CPIMA
- Fiscal Transparency Code — FTC
- Fiscal Transparency Evaluation (FTE) — FTC
- Climate-responsive PEFA assessment — PEFAClimate
- Aggregate expenditure outturn — PEFA
- Expenditure composition outturn — PEFA
- Aggregate revenue outturn — PEFA
- Revenue composition outturn — RevenueComposition
- Public Expenditure Tracking Survey (PETS) — PETS
- Government debt data reconciliation — DebtRecon
- Revenue compliance improvement plan — Compliance
- Revenue accounts reconciliation — RevenueAcct
- Revenue arrears aging — PEFA
- Government Finance Statistics Manual 2014 (GFSM 2014) — GFSM
- Expenditure commitment ceiling — PEFA
- Financial data integrity controls — Integrity
- PEFA Check — Check
- Capital maintenance needs assessment — PIMAHandbook

### Batch 058 — Urban land and territorial governance (40 original definitions)

Primary source materials (OECD/Lincoln Institute studies, World Bank handbooks, UN-Habitat frameworks, Eurostat methodology and official 2011 Census of India definitions; original scholarly publications by Molotch and Harvey). Entries are independently paraphrased; India census definitions are explicitly historical, not an assertion of any future census classification.

- LVC: https://www.oecd.org/en/publications/global-compendium-of-land-value-capture-policies_4f9559ee-en.html ; https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/06/global-compendium-of-land-value-capture-policies_64f3c257/4f9559ee-en.pdf#page=19
- Housing: https://www.oecd.org/en/publications/2021/05/brick-by-brick_eb010639/full-report/component-10.html
- LVCtax: https://www.oecd.org/en/publications/housing-taxation-in-oecd-countries_03dfe007-en/full-report/component-6.html ; https://www.oecd.org/en/publications/bricks-taxes-and-spending_7a22f9a6-en/full-report/component-8.html
- TIF: https://documents1.worldbank.org/curated/en/923071564730154679/pdf/Better-Cities-Better-World-A-Handbook-on-Local-Governments-Self-Assessments.pdf#page=342
- FiscalCad: https://documents1.worldbank.org/curated/en/403951468180872451/pdf/Municipal-finances-a-handbook-for-local-governments.pdf#page=194
- MultiCad: https://documents1.worldbank.org/curated/en/761961530810441394/pdf/Land-Policy-Notes-English.pdf#page=22 ; https://documents1.worldbank.org/curated/en/355111468771566081/pdf/multi-page.pdf#page=7
- FFP: https://unhabitat.org/knowledge/publications/fit-for-purpose-land-administration-guiding-principles-for-country-implementation ; https://unhabitat.org/sites/default/files/download-manager-files/Fit-For-Purpose%20Land%20Administration.pdf
- Continuum: https://unhabitat.org/framework-for-evaluating-continuum-of-land-rights-scenarios
- STDM: https://unhabitat.org/sites/default/files/2024/12/unccd-un-habitat_primer_on_urban-rural_linkages_and_land_web.pdf#page=41 ; https://unhabitat.org/node/145362
- GLTN: https://unhabitat.org/gltn
- TenurePlan: https://unhabitat.org/sites/default/files/2021/10/210910_tenure_lup_guide_web.pdf#page=12
- Planning: https://www.oecd.org/en/publications/brick-by-brick_b453b043-en/full-report/component-11.html ; https://www.oecd.org/en/publications/shrinking-smartly-and-sustainably_f91693e3-en/full-report/executive-summary_7da0e9df.html
- PublicSpace: https://unhabitat.org/knowledge/publications/city-wide-public-space-assessment-toolkit-a-guide-to-community-led-digital-inventory-and-assessment
- Molotch: Harvey Molotch, 1976, The City as a Growth Machine: Toward a Political Economy of Place, original journal article https://www.journals.uchicago.edu/doi/10.1086/226311
- Harvey: David Harvey, 1989, From Managerialism to Entrepreneurialism: The Transformation in Urban Governance in Late Capitalism, original journal article https://www.tandfonline.com/doi/abs/10.1080/04353684.1989.11879583
- Linkages: https://unhabitat.org/knowledge/publications/urban-rural-linkages-guiding-principles
- Subnational: https://unhabitat.org/knowledge/publications/sub-national-urban-policy-a-guide
- IGUTP: https://unhabitat.org/knowledge/publications/international-guidelines-on-urban-and-territorial-planning-a-synopsis ; https://unhabitat.org/knowledge/publications/international-guidelines-on-urban-and-territorial-planning-ig-utp-handbook
- UMF: https://unhabitat.org/knowledge/publications/the-global-urban-monitoring-framework
- CPI: https://unhabitat.org/sites/default/files/2020/06/urban_observatory_guide.pdf#page=44
- DEGURBA: https://ec.europa.eu/eurostat/en/web/degree-of-urbanisation/methodology ; https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Territorial_typologies_manual_-_degree_of_urbanisation ; https://ec.europa.eu/eurostat/documents/3859598/12519999/KS-02-20-499-EN-N.pdf/0d412b58-046f-750b-0f48-7134f1a3a4c2?t=1615477801160#page=43
- NSC: https://data.unhabitat.org/pages/national-sample-of-cities~88a0a4a9476344d2919366c47d8592fc ; https://unhabitat.org/knowledge/data-and-statistics
- Census: https://censusindia.gov.in/nada/index.php/catalog/364/download/1104/DH_2011_2502_PART_A_DCHB_DAMAN.pdf#page=33
- Outgrowth: https://censusindia.gov.in/nada/index.php/catalog/364/download/1104/DH_2011_2502_PART_A_DCHB_DAMAN.pdf#page=34
- VLR: https://sdglocalization.unhabitat.org/about-voluntary-local-reviews
- Local2030: https://sdglocalization.unhabitat.org/about
- GAF: https://unhabitat.org/governance-assessment-framework-for-metropolitan-territorial-and-regional-management-gaf-mtr
- WUF: https://unhabitat.org/sites/default/files/documents/2019-05/wuf7_report.pdf#page=133 ; https://unhabitat.org/sites/default/files/documents/2019-05/wuf9-report-may-2019_10.pdf#page=9
- Assembly: https://unhabitat.org/governance/unha

Term-level references:

- Infrastructure levy (betterment levy) — LVC
- Charge for additional development rights — LVC
- Transferable development rights (TDR) — Housing
- Land value tax — LVCtax
- Split-rate property taxation — LVCtax
- Tax increment financing (TIF) — TIF
- Public ground lease — LVC
- Fiscal cadastre — FiscalCad
- Multipurpose cadastre — MultiCad
- Fit-for-purpose land administration (FFP-LA) — FFP
- Continuum of land rights — Continuum
- Social Tenure Domain Model (STDM) — STDM
- Global Land Tool Network (GLTN) — GLTN
- Tenure-responsive land-use planning — TenurePlan
- Floor area ratio (FAR) — Planning
- City-wide public space assessment — PublicSpace
- Mixed-use zoning — Planning
- Infill development — Planning
- Leapfrog development — Planning
- Minimum lot size regulation — Planning
- Urban growth machine thesis — Molotch
- Urban entrepreneurialism — Harvey
- Urban-rural linkages — Linkages
- Subnational urban policy — Subnational
- International Guidelines on Urban and Territorial Planning (IG-UTP) — IGUTP
- Global Urban Monitoring Framework (UMF) — UMF
- City Prosperity Index (CPI) — CPI
- Degree of Urbanisation (DEGURBA) — DEGURBA
- National Sample of Cities (NSC) — NSC
- Urban centre in DEGURBA — DEGURBA
- Urban cluster in DEGURBA — DEGURBA
- Census town in India — Census
- Statutory town in India — Census
- Urban outgrowth in India — Outgrowth
- Urban agglomeration in India — Census
- Voluntary Local Review (VLR) — VLR
- Local2030 Coalition — Local2030
- Governance Assessment Framework for Metropolitan Territorial and Regional Management (GAF-MTR) — GAF
- World Urban Forum (WUF) — WUF
- UN-Habitat Assembly — Assembly

### Batch 059 — International intellectual property and development governance (40 original definitions)

Primary references (WIPO treaty texts and official summaries, WTO legal texts and policy explanations, India Code and official Indian authorities, UPOV and Medicines Patent Pool). These are original educational paraphrases, not legal advice; newer instruments are described as adopted without assuming their current entry into force or individual countries' ratification.

- Paris: https://www.wipo.int/en/web/treaties/ip/paris/summary_paris
- Berne: https://www.wipo.int/en/web/treaties/ip/berne/summary_berne
- PCT: https://www.wipo.int/en/web/treaties/registration/pct/summary_pct ; https://www.wipo.int/en/web/pct-system/introduction
- Madrid: https://www.wipo.int/en/web/treaties/registration/madrid/summary_madrid_marks
- Hague: https://www.wipo.int/en/web/treaties/registration/hague/summary_hague
- Lisbon: https://www.wipo.int/en/web/treaties/registration/lisbon/index ; https://www.wipo.int/en/web/treaties/registration/lisbon/summary_lisbon-geneva
- PLT: https://www.wipo.int/en/web/treaties/ip/plt/summary_plt
- PatentTreaties: https://www.wipo.int/en/web/patent-law/treaties ; https://www.wipo.int/en/web/treaties/wipo-publication-423
- Singapore: https://www.wipo.int/en/web/treaties/ip/singapore/summary_singapore
- Nice: https://www.wipo.int/en/web/treaties/classification/nice/summary_nice
- Locarno: https://www.wipo.int/en/web/treaties/classification/locarno/summary_locarno
- Strasbourg: https://www.wipo.int/en/web/treaties/classification/strasbourg/index
- Rome: https://www.wipo.int/en/web/treaties/ip/rome/index ; https://www.wipo.int/en/web/treaties/ip/rome/summary_rome
- WCT: https://www.wipo.int/en/web/treaties/ip/wct/index
- WPPT: https://www.wipo.int/en/web/treaties/ip/wppt/summary_wppt
- Beijing: https://www.wipo.int/en/web/beijing-treaty/
- Marrakesh: https://www.wipo.int/en/web/treaties/ip/marrakesh/summary_marrakesh
- Riyadh: https://www.wipo.int/en/web/treaties/ip/rdlt/index ; https://www.wipo.int/en/web/treaties/ip/rdlt/summary_rdlt
- GRATK: https://www.wipo.int/en/web/treaties/ip/gratk/index ; https://www.wipo.int/en/web/treaties/ip/gratk/summary_gratk
- UPOV: https://www.upov.int/en/about-upov/introduction ; https://www.upov.int/en/plant-variety-protection/learn/faqs/
- DevAgenda: https://www.wipo.int/en/web/development-agenda/recommendations ; https://www.wipo.int/pressroom/en/articles/2007/article_0071.html
- IGC: https://www.wipo.int/en/web/igc
- PriorArt: https://www.wipo.int/en/web/patents/faq_patents/
- CMO: https://www.wipo.int/en/web/copyright/collective-management
- Utility: https://www.wipo.int/en/web/patents/topics/utility-models
- TradeSecret: https://www.wipo.int/en/web/trade-secrets
- ThreeStep: https://www.wto.org/english/docs_e/legal_e/trips_e.htm (Article 13); https://www.wipo.int/edocs/pubdocs/en/wipo-pub-924-2023-en-collective-management-of-text-and-image-based-works.pdf#page=24
- SEP: https://www.wipo.int/en/web/patents/topics/sep ; https://www.wipo.int/en/web/patent-law/developments/standards
- MPP: https://medicinespatentpool.org/who-we-are/about-us ; https://medicinespatentpool.org/what-we-do/licensing-for-public-health ; https://medicinespatentpool.org/partners/how-to-get-or-give-a-licence
- Bolar: https://ipindia.gov.in/acts/patent-act-1970/section-107a ; https://www.wipo.int/en/web/patents/topics/exceptions-limitations
- Section3d: https://ipindia.gov.in/acts/patent-act-1970/section-3 ; https://ipindia.gov.in/writereaddata/Portal/IPOGuidelinesManuals/1_37_1_3-guidelines-for-examination-of-patent-applications-pharmaceutical.pdf#page=30
- PPVFR: https://www.indiacode.nic.in/indiacode/handle/123456789/1909?view_type=browse ; https://plantauthority.gov.in/sites/default/files/finalnewfaq23.02.2021.pdf#page=12
- TKDL: https://www.csir.res.in/en/documents/tkdl
- Article31bis: https://www.wto.org/english/tratop_e/trips_e/pharmpatent_e.htm ; https://www.wto.org/english/docs_e/legal_e/31bis_trips_annex_e.htm
- LDC: https://www.wto.org/english/tratop_e/trips_e/ldc_e.htm ; https://www.wto.org/ENGLISH/DOCS_E/legal_e/31bis_trips_08_e.htm ; https://www.wto.org/englIsh/res_e/booksp_e/analytic_index_e/trips_03_e.htm

Term-level references:

- Paris Convention for the Protection of Industrial Property — Paris
- Berne Convention for the Protection of Literary and Artistic Works — Berne
- Patent Cooperation Treaty (PCT) — PCT
- Madrid Protocol on International Registration of Marks — Madrid
- Hague Agreement on International Registration of Industrial Designs — Hague
- Lisbon System for Appellations of Origin and Geographical Indications — Lisbon
- Patent Law Treaty (PLT) — PLT
- Budapest Treaty on the International Recognition of the Deposit of Microorganisms for Patent Procedure — PatentTreaties
- Singapore Treaty on the Law of Trademarks — Singapore
- Nice Agreement on Trademark Classification — Nice
- Locarno Agreement on Industrial Design Classification — Locarno
- Strasbourg Agreement on International Patent Classification — Strasbourg
- Rome Convention on Performers, Phonogram Producers and Broadcasting Organizations — Rome
- WIPO Copyright Treaty (WCT) — WCT
- WIPO Performances and Phonograms Treaty (WPPT) — WPPT
- Beijing Treaty on Audiovisual Performances — Beijing
- Marrakesh Treaty for Access to Published Works — Marrakesh
- Riyadh Design Law Treaty (RDLT) — Riyadh
- WIPO Treaty on Intellectual Property, Genetic Resources and Associated Traditional Knowledge — GRATK
- UPOV Convention on Plant Varieties — UPOV
- WIPO Development Agenda — DevAgenda
- WIPO Committee on Development and Intellectual Property (CDIP) — DevAgenda
- WIPO Intergovernmental Committee on Intellectual Property and Genetic Resources, Traditional Knowledge and Folklore (IGC) — IGC
- Industrial property priority right — Paris
- Prior art in patent law — PriorArt
- Collective management organization (CMO) — CMO
- Utility model protection — Utility
- Trade secret protection — TradeSecret
- Copyright three-step test — ThreeStep
- Standard-essential patent (SEP) — SEP
- FRAND licensing commitment — SEP
- Patent pool — SEP
- Medicines Patent Pool (MPP) — MPP
- Regulatory review exception (Bolar exception) — Bolar
- Section 3(d) of India's Patents Act — Section3d
- Protection of Plant Varieties and Farmers' Rights Act 2001 — PPVFR
- Traditional Knowledge Digital Library (TKDL) — TKDL
- TRIPS Article 31bis mechanism — Article31bis
- TRIPS least-developed-country transition period — LDC
- TRIPS Article 66.2 technology-transfer incentives — LDC

### Batch 060 — International maritime governance and shipping accountability (40 original definitions)

Primary references from IMO and UNCTAD. Terms focus on international regulation, institutional accountability, environmental governance, economic integration and labour protection; definitions are independent paraphrases and do not provide operational guidance or imply that every state is party to every instrument. The HNS agreement is described as a treaty regime without asserting its entry into force.

- NMFT: https://wwwcdn.imo.org/localresources/en/OurWork/Legal/Documents/LEGMISC8.pdf#page=12
- Structure: https://www.imo.org/en/about/pages/structure.aspx ; https://www.imo.org/en/about/conventions/pages/convention-on-the-international-maritime-organization.aspx
- STCW: https://www.imo.org/en/about/conventions/pages/international-convention-on-standards-of-training%2C-certification-and-watchkeeping-for-seafarers-%28stcw%29.aspx
- FAL: https://www.imo.org/en/about/conventions/pages/convention-on-facilitation-of-international-maritime-traffic-%28fal%29.aspx
- BWM: https://www.imo.org/en/about/conventions/pages/international-convention-for-the-control-and-management-of-ships%27-ballast-water-and-sediments-%28bwm%29.aspx
- AFS: https://www.imo.org/en/about/conventions/pages/international-convention-on-the-control-of-harmful-anti-fouling-systems-on-ships-%28afs%29.aspx
- HongKong: https://www.imo.org/en/about/conventions/pages/the-hong-kong-international-convention-for-the-safe-and-environmentally-sound-recycling-of-ships.aspx
- Nairobi: https://www.imo.org/en/about/conventions/pages/nairobi-international-convention-on-the-removal-of-wrecks.aspx
- SAR: https://www.imo.org/en/about/conventions/pages/international-convention-on-maritime-search-and-rescue-%28sar%29.aspx
- Salvage: https://www.imo.org/en/about/conventions/pages/international-convention-on-salvage.aspx
- London: https://www.imo.org/en/ourwork/environment/pages/london-convention-protocol.aspx ; https://www.imo.org/en/about/conventions/pages/convention-on-the-prevention-of-marine-pollution-by-dumping-of-wastes-and-other-matter.aspx
- CLC: https://www.imo.org/en/about/conventions/pages/international-convention-on-civil-liability-for-oil-pollution-damage-%28clc%29.aspx
- Fund: https://www.imo.org/en/about/conventions/pages/international-convention-on-the-establishment-of-an-international-fund-for-compensation-for-oil-pollution-damage-%28fund%29.aspx
- Bunkers: https://www.imo.org/en/about/conventions/pages/international-convention-on-civil-liability-for-bunker-oil-pollution-damage-%28bunker%29.aspx
- HNS: https://www.imo.org/en/ourwork/legal/pages/hnsconvention.aspx ; https://www.imo.org/en/about/conventions/pages/international-convention-on-liability-and-compensation-for-damage-in-connection-with-the-carriage-of-hazardous-and-noxious-.aspx
- Athens: https://www.imo.org/en/about/conventions/pages/athens-convention-relating-to-the-carriage-of-passengers-and-their-luggage-by-sea-%28pal%29.aspx
- LLMC: https://www.imo.org/en/about/conventions/pages/convention-on-limitation-of-liability-for-maritime-claims-%28llmc%29.aspx
- Intervention: https://www.imo.org/en/about/conventions/pages/international-convention-relating-to-intervention-on-the-high-seas-in-cases-of-oil-pollution-casualties.aspx
- OPRC: https://www.imo.org/en/about/conventions/pages/international-convention-on-oil-pollution-preparedness%2C-response-and-co-operation-%28oprc%29.aspx
- PSC: https://www.imo.org/en/ourwork/iiis/pages/port%20state%20control.aspx
- Audit: https://www.imo.org/en/ourwork/msas ; https://www.imo.org/en/ourwork/msas/pages/
- Tacit: https://www.imo.org/en/about/conventions/statusofcon- ; https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2C-1974.aspx
- RO: https://www.imo.org/en/ourwork/iiis/pages/survey-verification-certification.aspx ; https://www.imo.org/en/ourwork/iiis/pages/recognized-organizations.aspx
- MSW: https://www.imo.org/en/ourwork/facilitation/pages/maritimesinglewindow-default.aspx
- GISIS: https://www.imo.org/en/knowledgecentre/pages/findinformation.aspx ; https://gisis.imo.org/Public/Default.aspx
- Registry: https://www.imo.org/en/ourwork/legal/pages/registration-of-ships.aspx
- GHG: https://www.imo.org/en/ourwork/environment/pages/2023-imo-strategy-on-reduction-of-ghg-emissions-from-ships.aspx
- DCS: https://www.imo.org/en/ourwork/environment/pages/data-collection-system.aspx
- Abandonment: https://www.imo.org/en/ourwork/legal/pages/seafarer-abandonment.aspx
- Joint: https://www.imo.org/en/ourwork/legal/pages/jointimoiloworkinggroupsonseafarerissues.aspx
- LSCI: https://unctadstat.unctad.org/insights/theme/111 ; https://unctad.org/news/new-context-calls-changing-how-we-measure-maritime-connectivity

Term-level references:

- No more favourable treatment in maritime regulation — NMFT
- IMO Assembly — Structure
- IMO Council — Structure
- IMO Maritime Safety Committee (MSC) — Structure
- IMO Marine Environment Protection Committee (MEPC) — Structure
- IMO Legal Committee — Structure
- IMO Technical Cooperation Committee — Structure
- IMO Facilitation Committee — Structure
- International Convention on Standards of Training, Certification and Watchkeeping for Seafarers (STCW) — STCW
- Convention on Facilitation of International Maritime Traffic (FAL) — FAL
- Ballast Water Management Convention (BWM) — BWM
- Anti-fouling Systems Convention (AFS) — AFS
- Hong Kong Convention on Ship Recycling — HongKong
- Nairobi International Convention on the Removal of Wrecks — Nairobi
- International Convention on Maritime Search and Rescue (SAR) — SAR
- International Convention on Salvage — Salvage
- London Convention on Marine Dumping — London
- London Protocol on Marine Dumping — London
- Civil Liability Convention for Oil Pollution Damage (CLC) — CLC
- International Oil Pollution Compensation Fund regime — Fund
- Bunkers Convention on Oil Pollution Liability — Bunkers
- HNS Convention on Maritime Damage and Compensation — HNS
- Athens Convention on Carriage of Passengers by Sea — Athens
- Convention on Limitation of Liability for Maritime Claims (LLMC) — LLMC
- Oil Pollution Intervention Convention of 1969 — Intervention
- International Convention on Oil Pollution Preparedness, Response and Co-operation (OPRC) — OPRC
- Port State Control (PSC) — PSC
- IMO Member State Audit Scheme (IMSAS) — Audit
- IMO Instruments Implementation Code (III Code) — Audit
- IMO tacit acceptance procedure — Tacit
- Recognized organization in maritime administration (RO) — RO
- Maritime Single Window (MSW) — MSW
- Global Integrated Shipping Information System (GISIS) — GISIS
- Open ship registry — Registry
- Genuine link requirement for ship nationality — Registry
- 2023 IMO Greenhouse Gas Strategy — GHG
- IMO Data Collection System for Ship Fuel Consumption (DCS) — DCS
- Seafarer abandonment — Abandonment
- Joint ILO-IMO Tripartite Working Group on Seafarers' Issues — Joint
- Liner Shipping Connectivity Index (LSCI) — LSCI

### Batch 061 — Parliamentary diplomacy and democratic institutional standards (41 original definitions)

Primary institutional sources: Inter-Parliamentary Union, Commonwealth Parliamentary Association, Commonwealth Secretariat, Venice Commission (Council of Europe), and Open Government Partnership. Original paraphrased definitions, with institutional and procedural distinctions. Commonwealth Parliamentary Association is titled without the acronym to preserve disambiguation from the existing country programmable aid (CPA) entry. These are supplementary study terms, not official examination syllabus claims.

- IPU: https://www.ipu.org/about-us
- IPU-STRUCTURE: https://www.ipu.org/about-ipu/structure-and-governance
- IPU-COUNCIL: https://www.ipu.org/about-ipu/structure-and-governance/governing-council
- IPU-EXEC: https://www.ipu.org/about-ipu/structure-and-governance/executive-committee
- IPU-WOMEN: https://www.ipu.org/about-ipu/structure-and-governance/governing-council/forum-women-parliamentarians
- IPU-YOUTH: https://www.ipu.org/about-ipu/structure-and-governance/governing-council/forum-young-parliamentarians
- IPU-STANDING: https://www.ipu.org/about-ipu/structure-and-governance/assemblies/faq-standing-committees
- IPU-UN: https://www.ipu.org/file/14836/download#page=6
- ASGP: https://www.ipu.org/about-ipu/structure-and-governance/association-secretaries-general-parliaments
- IPU-DEMOCRACY: https://www.ipu.org/impact/democracy-and-strong-parliaments/ipu-standards/universal-declaration-democracy
- IPU-ELECTIONS: https://www.ipu.org/impact/democracy-and-strong-parliaments/ipu-standards/declaration-criteria-free-and-fair-elections
- IPU-PRINCIPLES: https://www.ipu.org/impact/democracy-and-strong-parliaments/common-principles-support-parliaments
- IPU-INDICATORS: https://www.ipu.org/impact/democracy-and-strong-parliaments/ipu-standards/indicators-democratic-parliaments
- PARLINE: https://data.ipu.org/about/
- IPU-SDG: https://www.ipu.org/resources/publications/toolkits/2017-01/parliaments-and-sustainable-development-goals-self-assessment-toolkit
- CPA-SMALL: https://www.cpahq.org/our-networks/cpa-small-branches/
- IPU-HEARING: https://www.ipu.org/about-ipu/strategic-partnerships/annual-parliamentary-hearings-un
- IPU-SPEAKERS: https://www.ipu.org/about-ipu/strategic-partnerships/world-conference-speakers-parliament
- IPU-WTO: https://www.ipu.org/about-ipu/strategic-partnerships/parliamentary-conference-world-trade-organization
- CPA: https://www.cpahq.org/about-us/
- CPA-BENCH: https://www.cpahq.org/what-we-do/benchmarking/what-are-the-benchmarks/
- CPA-WOMEN: https://www.cpahq.org/our-networks/commonwealth-women-parliamentarians/
- CPA-NETWORK: https://www.cpahq.org/our-networks/commonwealth-parliamentarians-with-disabilities/
- CPA-ACCESS: https://www.cpahq.org/media/fnccpbti/accessibilityselfassessmentframework.pdf
- LATIMER: https://thecommonwealth.org/sites/default/files/press-release/documents/Compendium%20on%20Judicial%20Appt%20Tenure%20and%20Removal%20in%20the%20Commonwealth.pdf#page=151
- VENICE-ELECTION: https://www.coe.int/en/web/venice-commission/-/code-of-good-practice-in-electoral-matters-guidelines-and-explanatory-report-adopted-by-the-venice-commission-at-its-52nd-session-venice-18-19-october-2002-1
- VENICE-REF: https://www.coe.int/en/web/venice-commission/-/cdl-ad-2022-015-e
- VENICE-PARTY: https://www.venice.coe.int/webforms/documents/default.aspx?pdffile=CDL-AD%282020%29032#page=5
- VENICE-RULE: https://www.venice.coe.int/images/SITE%20IMAGES/Publications/Rule_of_Law_Check_List.pdf#page=10
- VENICE-STABILITY: https://docs-venice.coe.int/api/Document?pdffile=CDL-PI%282020%29020-e#page=4
- IPU-AUTONOMY: https://www.ipu.org/criteria-democratic-parliaments-1
- IPU-RESEARCH: https://www.ipu.org/file/457/download#page=6
- OGP: https://www.opengovpartnership.org/policy-area/open-parliaments/

Supplemental reference for referendum design: https://www.idea.int/publications/catalogue/html/journey-ballot-paper-practitioners-guide

Term-level references:

- Inter-Parliamentary Union (IPU) — IPU
- IPU Assembly — IPU-STRUCTURE
- IPU Governing Council — IPU-COUNCIL
- IPU Executive Committee — IPU-EXEC
- IPU Committee on Human Rights of Parliamentarians — IPU-COUNCIL
- IPU Forum of Women Parliamentarians — IPU-WOMEN
- IPU Forum of Young Parliamentarians — IPU-YOUTH
- IPU Committee to Promote Respect for International Humanitarian Law — IPU-COUNCIL
- IPU Standing Committee on Democracy and Human Rights — IPU-STANDING
- IPU Standing Committee on United Nations Affairs — IPU-UN
- IPU Standing Committee on Peace and International Security — IPU-STANDING
- Association of Secretaries General of Parliaments (ASGP) — ASGP
- IPU Universal Declaration on Democracy — IPU-DEMOCRACY
- IPU Declaration on Criteria for Free and Fair Elections — IPU-ELECTIONS
- Common Principles for Support to Parliaments — IPU-PRINCIPLES
- Indicators for Democratic Parliaments — IPU-INDICATORS
- IPU Parline — PARLINE
- Parliaments and Sustainable Development Goals self-assessment toolkit — IPU-SDG
- Parliamentary diplomacy — IPU
- CPA Small Branches network — CPA-SMALL
- Annual Parliamentary Hearing at the United Nations — IPU-HEARING
- World Conference of Speakers of Parliament — IPU-SPEAKERS
- Parliamentary Conference on the World Trade Organization — IPU-WTO
- Commonwealth Parliamentary Association — CPA
- CPA Benchmarks for Democratic Legislatures — CPA-BENCH
- Commonwealth Women Parliamentarians (CWP) — CPA-WOMEN
- Commonwealth Parliamentarians with Disabilities (CPwD) — CPA-NETWORK
- CPA Accessibility Self-Assessment Framework — CPA-ACCESS
- Commonwealth Latimer House Principles — LATIMER
- Venice Commission Code of Good Practice in Electoral Matters — VENICE-ELECTION
- Revised Code of Good Practice on Referendums — VENICE-REF
- Venice Commission and ODIHR Guidelines on Political Party Regulation — VENICE-PARTY
- Venice Commission Rule of Law Checklist — VENICE-RULE
- Stability of electoral law — VENICE-STABILITY
- Unity of content in referendums — VENICE-REF
- Unity of form in referendums — VENICE-REF
- Unity of hierarchical level in referendums — VENICE-REF
- Impartial official referendum information — VENICE-REF
- Parliamentary institutional autonomy — IPU-AUTONOMY
- Nonpartisan parliamentary research service — IPU-RESEARCH
- Open parliament — OGP
