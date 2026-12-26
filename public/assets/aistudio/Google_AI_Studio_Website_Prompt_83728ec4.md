# Google AI Studio prompt: Dr. Akbar Karimi personal website

## BEFORE YOU PASTE (not part of the prompt)

1. In AI Studio, open **Build** mode. Attach: your headshot (rename it `akbar-karimi-portrait.jpg`) and PDF copies of both CVs (convert the .docx files to PDF first).
2. Replace every `[[ ... ]]` placeholder below. If you don't have the information, delete that line. Do not leave it for the AI to invent.
3. Make sure the titles match your CVs and LinkedIn. Your CVs say "Technical Advisor, AlDhafer International (2016-present)". This prompt says "General Manager". Update the CVs and LinkedIn to match, or change the prompt. A recruiter who checks both must not see a conflict.
4. After the build, view the page source of the published URL and confirm your text is visible in the HTML, not only injected by JavaScript. See the checklist at the end.

---

## PROMPT STARTS HERE

You are a senior web designer and front-end engineer. Build a professional personal website for **Dr. Akbar Karimi**. The site must work as a detailed, searchable CV, a research profile and an executive profile at once. It must be a production-quality, mobile-first site, optimised for search engines (SEO), generative-engine search (GEO) and accessibility.

### 1. Purpose and audience

Visitors are university hiring committees, research collaborators, water-utility and consultancy clients, development-bank and government officers, and business partners. Within 10 seconds the site must answer three questions: who is this person, what is he credible for, and how do I contact him.

The tone is confident, precise, factual and understated. It is not salesy. Every claim must be supported by the facts in this brief. **Never invent facts, statistics, clients, testimonials, awards, logos, publications, dates or titles.** If something is not in this brief or the attached CVs, leave it out.

### 2. Technical requirements (SEO safeguards are mandatory)

- Stack: React + Vite + Tailwind (or the AI Studio default), but **all page text must be present in the initial HTML**. Use static pre-rendering or static site generation. If that is not possible, keep every section's text in the static HTML and use JavaScript only for enhancement. Content that appears only after JavaScript runs is not acceptable.
- Single-page layout with anchor sections (`#about`, `#leadership`, `#experience`, `#projects`, `#research`, `#publications`, `#skills`, `#contact`). Also create separate crawlable pages if easy: `/publications`, `/projects`.
- Semantic HTML: one `<h1>` only, an ordered `<h2>`/`<h3>` hierarchy, `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- `<head>`: unique `<title>` (60 characters or fewer), meta description (155 characters or fewer), canonical URL `https://akbar-karimi.netlify.app/`, Open Graph and Twitter Card tags, and `og:image` using the supplied portrait (cropped to 1200x630).
- JSON-LD structured data: a `Person` (name, honorificPrefix "Dr.", jobTitle, url, image, email, telephone, address Muscat/OM, sameAs links, alumniOf Sharif University of Technology and Shiraz University, knowsAbout list, award), plus `Organization` entries for AlDhafer International and Modern Blue Horizon International linked through `worksFor` / `affiliation`, plus a `ProfilePage` wrapper. Keep every value consistent with the visible text.
- Generate `robots.txt` and `sitemap.xml`.
- Performance: Lighthouse 90+ on mobile. Use lazy-loaded images, WebP/AVIF where possible, `font-display: swap`, no heavy libraries.
- Accessibility: WCAG AA contrast, visible keyboard focus, alt text on all images, skip-to-content link, `prefers-reduced-motion` respected.
- All external links: `rel="noopener"`.

### 3. Visual identity (balanced between academic, research and executive)

The design must feel like a respected water-resources scientist who also runs a company. Think "research institute meets boardroom".

- **Layout rhythm:** a dark ink-navy hero and footer, with light "paper" content sections in between for long reading. The hero carries the personality. The body sections favour readability, which suits academic readers.
- **Colour tokens:**
  - ink `#0B1215`
  - deep-water navy `#10202B`
  - paper `#F5F2EA`
  - text on paper `#1A2328`
  - water teal `#2FB8AC` (research accent)
  - desert terracotta `#D9814A` (practice and leadership accent)
  - hairline `#D8D2C4`
- **Typography:** display font **Syne** (700/800, headings only, used with restraint); body font **Source Serif 4** (a serif that suits academic reading); data and labels in **Inconsolata**. Set a clear type scale and generous line height (1.6).
- **Signature element:** in the hero, an animated line-art **river fork** that splits into two channels labelled "Research" and "Practice". It echoes diversion structures in dam and irrigation engineering. It doubles as the toggle control for the two lenses (section 5). Keep the animation slow, subtle and optional.
- Avoid stock-photo clichés, generic gradient blobs, glassmorphism and emoji. Cards use thin borders, small radius (8-12px) and no heavy shadows.
- Motion: one orchestrated page-load reveal in the hero and light scroll reveals elsewhere. No scattered effects.

### 4. Portrait

Use the attached photo `akbar-karimi-portrait.jpg` in the hero (rounded rectangle or circle, about 280-320px on desktop, smaller on mobile). Rules: crop and resize only. Do not retouch, restyle, alter the face, or generate any AI imagery of the person. Alt text: "Portrait of Dr. Akbar Karimi, water resources engineer". Reuse it, smaller, in the About section only if it does not look repetitive.

### 5. Information architecture

**Header / nav:** name mark "Akbar Karimi" at left; links About, Leadership, Experience, Projects, Research, Publications, Contact; at right a two-state toggle **Research | Practice** (see below). Sticky, with a subtle background blur.

**Lens toggle (Research | Practice):** changes only the emphasis (hero subline, accent colour, which summary paragraph is shown first, and the order of project cards). **All text for both lenses must remain in the HTML** so search engines index everything. Remember the user's last choice in localStorage, wrapped in try/catch.

**Section 1: Hero**
- Eyebrow: "Water Resources & Hydraulic Engineer · Muscat, Oman"
- H1: "Dr. Akbar Karimi"
- Role strip (three items, equal weight):
  - General Manager, AlDhafer International
  - Board Member, Modern Blue Horizon International
  - Head, School of Water Resources, **Coming Soon** (shown with a small "Coming soon" badge; **do not state a date, a host institution or any details**; use `[[HOST / LAUNCH DETAILS, if you want them public]]` only if I supply them)
- Subline (Research lens): "PhD water resources engineer and academic: 27 peer-reviewed papers, two national research grants as Principal Investigator, 20+ years across Oman, Iran and Iraq."
- Subline (Practice lens): "20+ years delivering dam safety, flood, river and reservoir engineering, now leading a technical services company in Oman."
- Credential chips: PhD, Sharif University of Technology · Engineers Australia Professional Engineer (Washington Accord) · EngNZ CPEng eligible via mutual recognition · TRC / Sultan Qaboos Research Award 2019
- Contact row (all visible, as the owner has chosen): erajkarimi@gmail.com · +968 9117 5743 · LinkedIn · ResearchGate
- Two buttons: "Get in touch" (jumps to #contact) and "Download CV (PDF)" (link to `/Karimi_CV.pdf`; I will supply the file).

**Section 2: Key numbers** (count-up optional, but final numbers must be in the HTML): 27 journal papers · 524 citations (Google Scholar, May 2026) · h-index 12 / i10-index 13 · 11 funded projects (2 as PI) · 20+ years · 35+ regional infrastructure projects (Golestan, Iran) · 40+ capstone projects supervised · 4 MSc theses supervised.

**Section 3: About** (two paragraphs, one per lens, both in the HTML)
- Common opening: "Senior water resources engineer and academic with a PhD from Sharif University of Technology and over 20 years of international experience across hydrology, hydraulics, water quality, wastewater treatment, reservoir engineering and the water-energy-food nexus in Iran, Oman and Iraq."
- Research paragraph: 27 peer-reviewed journal papers and 15 conference papers; PI on two national TRC grants in Oman, including a multi-dam pumped-storage study published in *Energy Conversion and Management* (Elsevier, 2026); Co-Investigator on nine further funded projects; twelve years of curriculum leadership at NUST Oman; 4 MSc theses supervised; TRC / Sultan Qaboos Research and Innovation Award in Water Sciences (2019).
- Practice paragraph: delivery across hydrological investigation, flood and dam-safety analysis, river engineering, urban drainage and sewer design, wastewater treatment process design, groundwater and seawater-intrusion management and multi-reservoir allocation; technical leadership of a USD 600,000-700,000 tank-calibration programme for Shell Oman, OmanOil and Al Maha, including leading the client presentations that secured two of those contracts (2018 and 2020; the Al Maha contract runs through 2027).

**Section 4: Leadership & Ventures** (new section, three cards; keep claims modest)
1. **AlDhafer International**, General Manager. Link: https://aldhaferinternational.com. Description: tank calibration (Dover-authorised), automatic tank gauge (ATG) and fuel-station services; 200+ stations; recent work on AI for smart fuel inventory, fuel-station network planning and risk assessment. `[[GM start year]]`
2. **Modern Blue Horizon International**, Board Member. `[[2-3 factual lines about what the company does, plus website]]`. If I give no details, show the card with the name and role only.
3. **School of Water Resources**, Head (**Coming Soon**). Show only: "In development. Details to be announced." No institution, date, programme list or claims.

**Section 5: Experience timeline** (vertical, newest first; each entry has dates, organisation, title and 1-3 factual lines)
- General Manager, AlDhafer International, Muscat `[[year]]`-present. Earlier role there: Technical Advisor (Industry-Academia Liaison), 2016-`[[year]]`: introduced 3D laser scanning (DOVER FS) to the calibration workflow; applied GEO5/GeoStudio to diagnose groundwater-soil-tank interaction at a coastal site.
- Assistant Professor and Principal Investigator, NUST Caledonian Campus, Muscat, Feb 2021 - Aug 2026: PI on two TRC grants; led a physical hydraulic modelling laboratory for multi-dam pumped-storage research; 40+ capstone projects; Chair, Biosafety & Ethics Committee (2020-2026); Coordinator, Internal Scrutiny (QA) Committee (2019-2026).
- Lecturer, NUST, 2014 - Feb 2021: hydraulics, water resources, fluid mechanics, wastewater treatment, surveying; created the Wadi Dayqah Dam capstone framework; TRC/Sultan Qaboos Award (March 2019).
- Co-Supervisor (part-time), UNESCO Chair in Water Resources, Omdurman Islamic University, Sudan, 2019-2021: Roseires and Sennar reservoir operation on the Blue Nile; 3 peer-reviewed/conference outputs.
- Specialist Hydraulic Consultant, ARTELIA Oman (formerly SOGREAH), Feb-May 2017: independent hydraulic design review of Wadi Dayqah Dam (100 MCM), flood routing and dam-break modelling, spillway validation under PMF conditions.
- Post-doctoral Research Fellow, Sultan Qaboos University, 2013-2014: coupled SEAWAT-GAMS optimisation model (with Prof. Kaveh Madani) for seawater intrusion in the Al-Batinah aquifer.
- Visiting Professor, Sharif University of Technology (Kish Island campus), 2011-2013.
- Water Resources Engineer / Hydraulic Modeler, ABRAN Consulting Engineers, Tehran / Kirkuk, 2011-2013: stormwater and combined-sewer design for Kirkuk (2,000 km2 catchment); Al-Khasa River engineering.
- Assistant Professor, Islamic Azad University (East-Tehran), 2006-2013: 12 undergraduate modules; 4 MSc theses; Co-I on 6 funded grants.
- Project Leader / Strategic Water Resources Consultant, ABFA Water and Wastewater Company, Shiraz, 2012-2013: emergency planning for a 300 km transmission corridor.
- Water Resources Engineer, SAZE-PARDAZI Consulting Engineers, Qazvin, 2011-2012: Barajin Forest Park water-supply design and geotechnical redesign.
- Research Co-PI and Optimisation Specialist (part-time), Ministry of Energy / Tehran University / IAU, 2011-2012: Karkheh Basin dam scheduling (42 dams, 6 provinces).
- Water Resources Engineer, Shaloodehkhak Consulting Engineers, Golestan, 2008-2014: 35 irrigation, flood-control and hydraulic projects; geo-risk assessment of a 500 km gas pipeline.
- Water Allocation Modeller, Water Planning Bureau, Iran Ministry of Energy, 2004-2006: Karkheh Basin allocation model that fed Iran's Fourth Five-Year Development Plan.

**Section 6: Flagship projects** (cards in challenge / approach / outcome format; filterable by tag: Dam safety, Flood and river, Urban drainage, Water allocation, Groundwater, Digital)
1. Wadi Dayqah Dam, design review and dam-safety validation (ARTELIA Oman, 2017). Tools: HEC-HMS, HEC-RAS, ArcGIS. Outcome: spillway safety confirmed under PMF conditions; findings fed a TRC grant and a 2026 Elsevier paper.
2. Wadi Dayqah multi-dam pumped-storage system, physical and numerical modelling (NUST, PI, 2021-2022). Outcome: geometrically scaled physical 4-dam model; rule curves via EPANET, GAMS and WEAP; lead-author paper in *Energy Conversion and Management*, 356, 121283 (2026).
3. Kirkuk urban stormwater, sewer and river engineering (ABRAN, 2011-2013). Tools: SWMM, HEC-RAS, Civil 3D, SewerCAD. Outcome: 2-50 year flood analysis, scour analysis and bank-protection design. Note honestly that the wastewater-plant component was deferred when security conditions ended the project in 2012.
4. Golestan Province: 35 irrigation and hydraulic infrastructure projects (2008-2014). Outcome includes HEC-RAS analysis that led the Ministry of Education to reallocate an at-risk school site.
5. Northern Iran 500 km gas pipeline geo-risk assessment (2009-2011): ArcGIS risk map and remediation programme adopted for retrofitting.
6. Karkheh Basin multi-reservoir allocation (42 dams, 6 provinces, 15,000 MCM): GAMS model that fed Iran's Fourth Five-Year Development Plan.
7. Blue Nile (Roseires and Sennar) reservoir operation, Sudan (co-supervision, 2019-2021): optimal rule curves and release limits; 3 publications.
8. Al-Batinah coastal aquifer seawater-intrusion management (post-doc, 2013-2014): coupled SEAWAT-GAMS model; *Arabian Journal of Geosciences* (2016).
9. AlDhafer tank-calibration technical advisory (2016-present): 3D laser scanning introduced; GEO5/GeoStudio diagnosis of groundwater-tank interaction.

**Section 7: Digital tools and apps** (cards with a screenshot placeholder `[[screenshot]]`, a short description, and a visit link; add a "Personal project" or "Client work, AlDhafer International" label on each)
- **AquaCalcs**: free public calculator suite for water-resources, civil and environmental engineering. Personal project. https://aquacalcs.onhercules.app
- **Flood-Resilient Homes Brisbane**: cloud app (Google Cloud Run / Python) combining Bureau of Meteorology forecast feeds, Gemini AI image processing and cost-benefit flood-mitigation analysis. Personal project. https://brisbanehomeplanner.onhercules.app
- **Aqua-AI: Reservoir Quality Forecaster**: machine-learning web app that predicts reservoir water-quality parameters (eutrophication, thermal stratification, nutrient cycling). Client work, AlDhafer International. `[[URL]]`
- **GeoEnergy Planner**: planning tool built for AlDhafer International. `[[URL and one-line description]]`
- **aldhaferinternational.com**: company website. Show as "Company website". https://aldhaferinternational.com
- **FEWREM** hydro-planning software (Ministry of Energy-funded; used in Iran's Fourth Five-Year Development Plan) and the **SEAWAT-GAMS-Visual Basic** optimisation tool: list as "Earlier research software", text only.

**Section 8: Research, grants and concept paper**
- Table of the 11 funded projects: 2021-22 PI, Wadi Dayqah Dam as a Mega Battery and Renewable Energy Resource for Oman (TRC-RG, MOHERI/BFP/RGP/EI/21/337); 2020-21 PI, Novel Fouling-Resistant Membrane for Wastewater Treatment (TRC-URG, MOHERI/BFP/URG/EBR/20/148); nine Co-I projects (2006-2014) funded by Iran's Ministry of Energy / WRMC and Islamic Azad University on conjunctive use, reservoir operation, groundwater monitoring and allocation.
- Concept paper card: **"Re-Engineering Water Bankruptcy"**, a Multi-Layer, Multi-Period (MLMP) framework using a Deficit Business Model (DBM). Author: Dr. Akbar Karimi. ResearchGate DOI: 10.13140/RG.2.2.10222.78400. Describe it as a **concept paper proposing a framework**; use conditional language ("proposes", "could"). Do not claim it has been validated, tested or adopted.
- Teaching: module table (Advanced Wastewater Treatment, Water Resources Engineering, Hydraulics and Lab, Fluid Mechanics, Land Surveying, Research Methodology, capstone supervision); 12 years as Module Leader at NUST; AI-assisted teaching (student chatbots across 4 modules, 2025-2026). Professional training delivered: QGIS for the Royal Navy of Oman (2021, 2023); water-quality and disinfection by-products courses for Nama Water (2022); ArcGIS course, Gorgan, Iran (2011).

**Section 9: Publications** (all text in the HTML; use `<details>` for the long lists, with the first 5 journal papers visible)
Use the full lists in the Appendix. Add a note: "Google Scholar metrics as of May 2026: 524 citations, h-index 12, i10-index 13." Link the Google Scholar profile `[[SCHOLAR URL]]` and ResearchGate `[[RESEARCHGATE PROFILE URL]]`. Keep the 27 journal and 15 conference entries in the order given.

**Section 10: Skills**
Grid of cards with proficiency notes:
- Hydrology and hydraulics: HEC-HMS, HEC-RAS 1D/2D, SWMM, EPANET, WaterGEMS, AFT Impulse (HEC-HMS, HEC-RAS and SWMM: super user)
- Water resources planning: WEAP, MODSIM, GAMS (GAMS user since 2002)
- Groundwater: MODFLOW (ModelMuse), SEAWAT
- GIS and spatial: ArcGIS, QGIS, Civil 3D
- Stormwater and sewer: SewerCAD
- AI and automation: Claude API, Google AI Studio (Gemini), ChatGPT, Python (intermediate), Visual Basic (advanced)
- Statistics and machine learning: MINITAB, SPSS, SVM, Bayesian networks
- Geotechnical and structural (supporting): GEO5, GeoStudio; ETABS, SAFE, SAP2000
- **Australian / NZ platforms: TUFLOW and RORB: "not yet used on a live project; HEC-HMS/HEC-RAS experience is directly transferable."** Keep this honest wording exactly. Do not claim TUFLOW or RORB experience.
- Languages: Persian (native), English (professionally fluent), Arabic (B1), Turkish/Azeri (B1).

**Section 11: Education and credentials**
- PhD, Water Resources Management (Civil Engineering), Sharif University of Technology, 2010 (supervisor Prof. Reza Ardakanian). MSc, Water Resources Engineering, Sharif, 2004. BSc, Civil Engineering, Shiraz University, 2002. WES evaluation: PhD and MSc equivalent to Canadian/US degrees.
- Engineers Australia Professional Engineer (Washington Accord basis, assessed 2009). Engineering New Zealand CPEng: eligible via the EA mutual recognition agreement.
- Awards: TRC / Sultan Qaboos Research and Innovation Award in Water Sciences (March 2019). Peer reviewer for 9 journals (Water Resources Management, Environmental Monitoring & Assessment, KSCE Journal of Civil Engineering, Global and Planetary Change, Scientia Iranica, Hydrology Research, River Research and Applications, Arabian Journal of Geosciences, Environmental Engineering).

**Section 12: References**
Names and affiliations only, **no email addresses**: Prof. Reza Ardakanian (Sharif University of Technology / UN University); Prof. Kaveh Madani (Imperial College London / Yale / UNU-INWEH); Prof. Reza Kerachian (University of Tehran); Prof. Mohammad Reza Nikoo (Sultan Qaboos University); Prof. Nasser Talebbeydokhti (Shiraz University); Prof. Seyed Jamshid Mousavi (Amirkabir University of Technology); Dr. Behnam Vakhshouri (University of Technology Sydney); Dr. Mohammad Amin Shoushtari (NUST Oman). Add: "Contact details available on request."

**Section 13: Contact and footer**
- Heading: "Get in touch". Line: "For research collaboration, technical advisory, partnerships and academic engagement."
- Show: erajkarimi@gmail.com, +968 9117 5743 (tel link), LinkedIn https://linkedin.com/in/akbar-karimi-5997981b6, ResearchGate `[[URL]]`, Google Scholar `[[URL]]`. Optional: a simple contact form that uses a `mailto:` fallback (no backend needed).
- Footer: Muscat, Oman · "Personal identifiers (date of birth, nationality, marital status) intentionally omitted." · copyright with the current year and "Last updated [month year]".

### 6. Writing and honesty rules (strict)

1. Use only facts in this brief and the attached CVs. If unsure, omit.
2. Never use superlatives I did not supply ("world-class", "leading", "renowned").
3. Keep "Coming Soon" items clearly labelled as future. Never describe the School of Water Resources as operating.
4. Keep client work clearly labelled as client work. Use company names as text only; no logos of Shell, OmanOil, Al Maha or any third party.
5. Use plain, active, specific language. No filler or buzzwords.
6. Do not mention job-seeking, visas, relocation plans or any country-targeted positioning.

### 7. Deliverables

1. The complete site, ready to export to GitHub or Netlify.
2. `robots.txt`, `sitemap.xml`, favicon, and `og-image` (1200x630).
3. A short README: how to deploy to Netlify, where to edit text, and how to replace placeholders.
4. A final self-check listing any placeholder `[[ ]]` that is still unfilled and any claim you were unsure about.

---

## APPENDIX A: Journal articles (27), use exactly, in this order

1. Karimi A., Nikoo M.R., Hoseini Karani M.M., Al-Saadi S., Habibi K. (2026). Hydro-economic optimisation of a novel multi-dam pumped-storage system for energy arbitrage and water-supply reliability in arid regions. *Energy Conversion and Management*, 356, 121283.
2. Saad Omer T., Ahmed S., Karimi A. (2021). Optimal operation of multipurpose reservoirs in series: Roseires and Sennar case study. *Land Reclamation and Water Management*, (2), 5-23.
3. Saad Omer T., Ahmed S.E., Karimi A. (2021). Value of reservoir operation coordinating in hydropower enhancement for Roseires and Sennar dam system in Sudan. *Current Trends in Civil & Structural Engineering*, 8(1).
4. Torabi Haghighi A., Sadegh M., Behrooz-Koohenjani S., Hekmatzadeh A.A., Karimi A., Kløve B. (2020). The mirage water concept and index-based approach to quantify causes of hydrological changes in semi-arid regions. *Hydrological Sciences Journal*.
5. Nikoo M.R., Karimi A., Kerachian R., Govahi K. (2019). Optimum operation of reservoirs in Karkheh Basin considering non-integrated development and climate change. *Iranian Journal of Science and Technology, Transactions of Civil Engineering*.
6. Izady A., Abdalla O.A.E., Joodavi A., Karimi A., Chen M., Tompson A. (2017). Groundwater recharge estimation in arid hardrock-alluvium aquifers using water table fluctuation and groundwater balance approaches. *Hydrological Processes*, 31.
7. Izady A., Abdalla O., Sadeghi M., Majidi M., Karimi A., Chen M. (2016). A novel approach to modeling wastewater evaporation based on dimensional analysis. *Water Resources Management*, 30(8).
8. Kalbus E., Zekri S., Karimi A. (2016). Intervention scenarios to manage seawater intrusion in a coastal agricultural area in Oman. *Arabian Journal of Geosciences*, 9.
9. Daneshmand F., Karimi A., Nikoo M.R., Bazargan-Lari M.R., Adamowski J. (2014). Mitigating socioeconomic-environmental impacts during drought by optimizing conjunctive management of water resources. *Water Resources Management*.
10. Nikoo M.R., Varjavand I., Kerachian R., Pirooz M.D., Karimi A. (2014). Multi-objective optimum design of double-layer perforated-wall breakwater: application of NSGA-II and bargaining models. *Applied Ocean Research*.
11. Nikoo M.R., Kerachian R., Azadnia A.A., Karimi A., Jafarzadegan K. (2013). A long-term water and waste load allocation model in river-reservoir systems under uncertainty. *Environmental Monitoring and Assessment*.
12. Nikoo M.R., Karimi A., Kerachian R., Poursepahi-Samian H., Daneshmand F. (2013). Rules for optimal operation of reservoir-river-groundwater systems considering water quality targets. *Water Resources Management*.
13. Nikoo M.R., Karimi A., Kerachian R. (2013). Optimal long-term operation of reservoir-river systems under hydrologic uncertainties: interval programming. *Water Resources Management*, 27, 3865-3883.
14. Nikoo M.R., Kerachian R., Karimi A. (2013). A fuzzy transformation model for water and waste load allocation in rivers. *Environmental Monitoring and Assessment*, 185(3), 2483-2502.
15. Nikoo M.R., Kerachian R., Karimi A. (2012). A nonlinear interval model for water and waste load allocation in river basins. *Water Resources Management*, 26(10), 2911-2926.
16. Karimi A., Ardakanian R. (2011). Development of a long-term water allocation model for agriculture and industry demands. *Water Resources Management*, 24, 1717-1746.
17. Nikoo M.R., Karimi A., Kerachian R., Bashi-Azghadi S.N. (2012). Long-term optimum water and waste load allocation rules in river-reservoir-groundwater system: SVR. *Journal of Iranian Water and Environmental Engineering*, 1(1), 1-11.
18. Soltani M.A., Karimi A., Bazargan-Lari M.R., Shirangi E. (2008). Stochastic multi-purpose reservoir operation planning by scenario optimization and differential evolutionary algorithm. *Journal of Applied Science*, 8(22).
19. Ardakanian R., Karimi A. (2006). Applying parameters uncertainty to hydrothermal coordination model for multi-purpose reservoirs (HTCOM). *International Journal on Hydropower and Dams*, Issue 3.
20. Ayazi A., Karimi A. (2013). Assessment of Karkheh multi-reservoir systems' operation coordinating impacts on long-term water supply. *Water Engineering Journal*, 6, 99-116.
21. Karimi A., Nikoo M.R., Kerachian R., Shirangi E. (2013). Optimization of long-term conjunctive water use at basin scale considering water quality constraints: Zayandehrood. *Iran Water Research Journal*, 6(11), 155-165.
22. Karimi A., Nikoo M.R., Kerachian R., Mokhtarpour A. (2012). Optimization of long-term conjunctive water use: Zayandehrood water basin. *Water Research Journal*, Shahr-e-Kord University.
23. Karimi A., Nikoo M.R., Kerachian R., Shirangi S.E. (2011). Assessment of water transport projects impact on long term water supply in Zayandehrood Basin. *Water Research Journal*, 6(11).
24. Ardakanian R., Karimi A. (2011). Development and application of a long-term water allocation model in assessment of water policies. *Sharif Journal*, 27-2(1), 95-105.
25. Ardakanian R., Karimi A. (2008). Dynamic long-term water allocation model for irrigation. *Civil Engineering Journal*, Islamic Azad University, 1(1), 10-42.
26. Ardakanian R., Karimi A. (2006). Application of finite elements concept in water resources management: FEWREM model and software. *Iran Water Resources Research Journal*, 2(2), 1-14.
27. Ardakanian R., Karimi A. (2005). Applying uncertainty in energy demand to hydro-thermal coordination model for multi-purpose reservoirs. *Iran Water Resources Research Journal*, 1(1), 68-77.

## APPENDIX B: Conference papers (15)

1. Karimi A., Nematollahi B., Nikoo M.R. (2023). Efficient reservoir operation in an arid region with extreme hydrologic flows: Wadi Dayqah Dam, Oman. CIC23, Qatar University.
2. Karimi A., Saad Omer T., Ahmed S.E. (2022). Managing a two-reservoir system for water supply: Roseires & Sennar Dams. 23rd Gulf Engineering Forum, Muscat.
3. Karimi A. (2016). How multi-reservoir operation coordinating reduces impacts of Kawar Dam construction on Salman Farsi Dam. Water Resources in Arid Areas Conference, SQU.
4. Zekri S., Karimi A., Madani K. (2014). The value of cooperation in coastal aquifer management: lessons for Oman. IEEE SMC 2014, San Diego.
5. Kalbus E., Zekri S., Karimi A. (2014). Benefits of improved irrigation technologies and recharge dams in arid area affected by seawater intrusion. Water Symposium 2014, Blenheim, New Zealand.
6. Kalbus E., Zekri S., Karimi A. (2014). Can smart irrigation technologies reverse saltwater intrusion in arid coastal aquifer? German Association for Hydrogeology, Bayreuth.
7. Nikoo M.R., Karimi A., Mahjouri N. (2013). Optimum operating rules in reservoir-river-groundwater systems: SVR. IPWE2013, ASCE/EWRI, Izmir.
8. Nikoo M.R., Karimi A., Kerachian R. (2013). Optimum water allocation rules in Zayandehrood waterbasin. IPWE2013, ASCE/EWRI, Izmir.
9. Karimi A., Nikoo M.R., Kerachian R. (2013). Interval parameter optimization for basin-wide surface and groundwater allocation. IPWE2013, ASCE/EWRI, Izmir.
10. Roozbahani R., Torabi P.S., Karimi A. (2011). Water deficit sharing: a new approach to conflict resolution among stakeholders. MODSIM 2011, Perth, Australia.
11. Karimi A., Ghasemi A., Mazidi M. (2011). Assessment of socio-economic impacts of water storage pools on Gorganrud agriculture. 21st ICID Congress, Tehran.
12. Bazargan Lari M.R., Bashi-Azghadi S.N., Modiri F., Karimi A. (2011). Application of regret theory in optimum design of pollution detection system. 9th International Civil Engineering Congress, Isfahan.
13. Safari S., Karimi A., Bazargan Lari M.R. (2011). Derivation of optimal operation rules for Zayandehrood Dam by SVM. 9th International Civil Engineering Congress, Isfahan.
14. Nikoo M.R., Bashi-Azghadi S.N., Kerachian R., Karimi A. (2012). Selecting monitoring wells using ELECTRE-III. ICEEBS 2012, Dubai.
15. Karimi A., Ardakanian R. (2007). Application of FEWREM in Karkheh Dam to Hour-Al-Azim Hydrosystem. 2nd Iranian Water Resources Management Conference, Isfahan.

## PROMPT ENDS HERE

---

## AFTER THE BUILD: CHECKLIST (not part of the prompt)

1. **View source**: right-click the published page, choose "View page source", and search for a sentence from your About section. If it is missing, the text is JavaScript-only. Re-prompt: "Pre-render all sections to static HTML."
2. **Lighthouse** (Chrome DevTools): aim for 90+ on SEO, Accessibility and Best Practices.
3. **Rich results test**: paste the URL into Google's Rich Results Test and confirm the Person schema is valid.
4. **Hallucination check**: read every card against your CVs. Check titles, dates, numbers and anything under Leadership & Ventures.
5. **Consistency check**: make sure LinkedIn, ResearchGate, the CVs and this site all give the same AlDhafer and Modern Blue Horizon titles.
6. **Search Console**: submit the new `sitemap.xml` and request indexing for the home page.
7. Keep the old static page until the new one is verified.
