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
