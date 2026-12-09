// All site content lives here. Edit this file to add projects, places or links;
// index.html only renders it.
// Coordinates are [longitude, latitude].

window.SITE = {
  person: {
    name: "Mattia Amadio",
    title: "PhD · Disasterologist",
    tagline: "Climate and disaster risk specialist. I make maps, analytical tools and geo-apps to inform about natural hazards and related risk, globally and locally.",
    location: "Venice, Italy",
    photo: "img/pic.png",
    cv: "files/CV_2026.pdf",
    links: [
      { label: "GitHub", url: "https://github.com/matamadio" },
      { label: "ORCID", url: "https://orcid.org/0000-0003-0359-4230" },
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/Mattia_Amadio" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/mattia-amadio-a750a843/" }
    ],
    // What I do, shown under the intro.
    skills: [
      { name: "Hazard & risk analytics", text: "Exposure, vulnerability and impact modelling for floods and other natural hazards, from city to global scale." },
      { name: "Climate risk screening", text: "Country-level climate and disaster risk diagnostics for World Bank operations in 30+ countries." },
      { name: "Geodata management", text: "Collecting, reviewing and curating hazard and risk datasets; open metadata standards (FAIR)." },
      { name: "Open tools & web catalogs", text: "Python toolkits, geo-dashboards and data catalogs that others can reuse." }
    ],
    tools: ["Python", "QGIS", "ArcGIS", "R", "Jupyter", "JSON Schema", "AI"]
  },

  // Products: things people can open and use today.
  // repo: "owner/name" pulls live stars and last-update date from GitHub.
  products: [
    {
      id: "thinkhazard",
      name: "ThinkHazard!",
      role: "Data management & development",
      blurb: "Global screening tool that tells you, for any district on Earth, how likely 11 natural hazards are and what to do about them.",
      url: "https://thinkhazard.org",
      repo: "GFDRR/thinkhazard",
      docs: "https://gfdrr.github.io/thinkhazardmethods/",
      tags: ["Global", "Web app", "Python"],
      status: "active",
      view: { center: [20, 10], zoom: 1.3 }
    },
    {
      id: "ccdr",
      name: "CCDR tools",
      role: "Lead developer",
      blurb: "Open geoanalytics toolkit for climate and disaster risk screening, used for World Bank Country Climate and Development Reports.",
      url: "https://gfdrr.github.io/CCDR-tools/",
      repo: "GFDRR/CCDR-tools",
      tags: ["Python", "Notebooks", "Risk analytics"],
      status: "active",
      view: { center: [45, 5], zoom: 1.6 }
    },
    {
      id: "geoboard",
      name: "CCDR geoboard",
      role: "Author",
      blurb: "A static geo-dashboard to explore and share the outputs of CCDR analytics, no server needed.",
      url: "https://matamadio.github.io/CCDR-geoboard/",
      repo: "matamadio/CCDR-geoboard",
      tags: ["Dashboard", "JavaScript"],
      status: "active",
      view: { center: [45, 5], zoom: 1.6 }
    },
    {
      id: "rdls",
      name: "Risk Data Library Standard",
      role: "Technical lead",
      blurb: "An open metadata standard that describes hazard, exposure, vulnerability and loss data so they can be found and reused (FAIR).",
      url: "https://docs.riskdatalibrary.org/",
      repo: "GFDRR/rdl-standard",
      tags: ["Open standard", "JSON Schema", "FAIR"],
      status: "active",
      view: { center: [-77.04, 38.9], zoom: 3 }
    },
    {
      id: "rdl-catalog",
      name: "RDL Catalog",
      role: "Technical lead",
      blurb: "Searchable catalog of risk datasets described with RDLS, with a metadata editor behind it.",
      url: "https://catalog.riskdatalibrary.org/",
      repo: "GFDRR/rdl-jkan",
      tags: ["Data catalog", "Metadata"],
      status: "active",
      view: { center: [-77.04, 38.9], zoom: 3 }
    },
    {
      id: "rdl-site",
      name: "riskdatalibrary.org",
      role: "Technical lead",
      blurb: "Home of the Risk Data Library ecosystem: standard, catalog, tools and community.",
      url: "https://riskdatalibrary.org",
      repo: "GFDRR/rdl-website",
      tags: ["Website"],
      status: "active",
      view: { center: [-77.04, 38.9], zoom: 3 }
    },
    {
      id: "ufs",
      name: "urban_flood_sim",
      role: "Author",
      blurb: "A flood model that can be deployed on any urban area to simulate river, pluvial and coastal floods.",
      url: "https://github.com/matamadio/urban_flood_sim",
      repo: "matamadio/urban_flood_sim",
      tags: ["Python", "Flood model", "New"],
      status: "new",
      view: { center: [12.33, 45.44], zoom: 11, pitch: 50 }
    }
  ],


  // Journey: education and work, in time order. Drawn as a path on the map.
  // Dates: a year (2012) or a month ("2016-07"). A year alone means from January / to December.
  // within: id of the entry this one is part of; the timeline draws it inside that bar.
  journey: [
    {
      kind: "edu", from: "2006-10", to: "2009-09",
      title: "BSc Environmental Sciences",
      org: "Ca' Foscari University", place: "Venice", coords: [12.3266, 45.4343],
      text: "Multi-disciplinary bachelor in environmental sciences."
    },
    {
      kind: "edu", from: "2009-10", to: "2012-09",
      title: "MSc Sustainable Development (110/110)",
      org: "Ca' Foscari · Universiteit Utrecht", place: "Utrecht", coords: [5.1214, 52.0907],
      text: "Joint degree with six months at Utrecht's Department of Geography. Thesis on flood damage from the 1951 Polesine flood.",
      link: { label: "Thesis", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2362900" }
    },
    {
      id: "cmcc", kind: "work", from: 2012, to: 2020,
      title: "Researcher, Risk Assessment & Adaptation Strategies",
      org: "CMCC @ Ca' Foscari", place: "Venice", coords: [12.33, 45.44],
      text: "Eight years on EU and national projects on flood risk, climate adaptation and cost-benefit analysis, with Dr. Jaroslav Mysiak.",
      link: { label: "CMCC", url: "https://www.cmcc.it" }
    },
    {
      id: "phd", kind: "edu", from: "2015-09", to: "2018-12",
      title: "PhD Science & Management of Climate Change",
      org: "Ca' Foscari University", place: "Venice", coords: [12.3266, 45.4343],
      text: "Thesis: Integrated framework for flood risk assessment in Italy, four peer-reviewed papers.",
      link: { label: "Thesis", url: "http://dspace.unive.it/handle/10579/14965" }
    },
    {
      kind: "edu", within: "phd", from: "2016-07", to: "2016-12",
      title: "Visiting PhD, iCAM",
      org: "Australian National University", place: "Canberra", coords: [149.12, -35.2777],
      text: "One semester with Prof. Tony Jakeman at the Integrated Catchment Assessment and Management centre."
    },
    {
      kind: "edu", within: "phd", from: "2017-03", to: "2017-08",
      title: "Visiting PhD, IVM",
      org: "Vrije Universiteit Amsterdam", place: "Amsterdam", coords: [4.8655, 52.3343],
      text: "One semester with Prof. Philip Ward at the Institute for Environmental Studies."
    },
    {
      id: "gfdrr", kind: "work", from: 2018, to: null,
      title: "Climate & disaster risk consultant",
      org: "GFDRR · World Bank", place: "Washington DC (remote)", coords: [-77.0425, 38.899],
      text: "Hazard and risk analytics for 30+ countries, ThinkHazard!, GeoNode, CCDR tools and the Risk Data Library.",
      link: { label: "GFDRR Labs", url: "https://www.gfdrr.org/en/gfdrr-labs" }
    },
    {
      id: "adb", kind: "work", from: 2021, to: 2023,
      title: "Climate & disaster risk screening tool",
      org: "Asian Development Bank", place: "Manila (remote)", coords: [121.0577, 14.5866],
      text: "Development of a climate and disaster risk screening and assessment tool."
    },
    {
      id: "adelphi", kind: "work", from: 2025, to: 2026,
      title: "Collaboration",
      org: "adelphi", place: "Berlin", coords: [13.3403, 52.5249],
      text: "Climate and disaster risk collaboration.", // TODO describe
      link: { label: "adelphi", url: "https://adelphi.de" }
    },
    {
      id: "giscience", kind: "work", from: 2026, to: 2027,
      title: "Collaboration",
      org: "GIScience", place: "Fano (IT)", coords: [13.0172, 43.8345],
      text: "Geoinformatics collaboration.", // TODO describe
      link: { label: "GIScience", url: "http://www.giscience.it/it/index_it.html" }
    }
  ],

  // Projects, listed under the journey entry whose id matches "at".
  // With coords: a pin on the map, click flies there. With tool: click opens that tool's card.
  projects: [
    { at: "cmcc", name: "SAFERPLACES", fund: "Climate-KIC", coords: [12.57, 44.06], text: "Flash-flood hazard from extreme rain and risk mitigation in European cities.", url: "https://saferplaces.co" },
    { at: "cmcc", name: "SAVEMEDCOASTS", fund: "ECHO", coords: [12.45, 45.0], text: "Economic costs of sea level rise along Mediterranean coasts.", url: "http://www.savemedcoasts.eu" },
    { at: "cmcc", name: "CLARA", fund: "H2020", coords: [10.0, 48.0], text: "Climate forecast enabled knowledge services.", url: "http://www.clara-project.eu" },
    { at: "cmcc", name: "PNACC", fund: "MATTM", coords: [12.49, 41.89], text: "National Climate Change Adaptation Plan for Italy." },
    { at: "cmcc", name: "COST-ADAPT", fund: "Climate-KIC", coords: [11.34, 44.49], text: "Regional climate risk assessment service for Emilia-Romagna." },
    { at: "cmcc", name: "ENHANCE", fund: "FP7", coords: [4.35, 50.85], text: "Spatial analysis of flood impacts in Europe." },
    { at: "cmcc", name: "CHAKE OU", fund: "ECHO", coords: [-57.58, -25.28], text: "Flood risk mapping in Paraguay." },
    { at: "cmcc", name: "CASCADE", fund: "Climate-KIC", coords: [-60.98, 13.9], text: "Freshwater assessment in the Caribbean Windward Islands." },
    { at: "cmcc", name: "DRR Mauritius", fund: "Consultancy", coords: [57.55, -20.25], text: "Risk maps for the Government of Mauritius." },
    { at: "gfdrr", name: "ThinkHazard!", fund: "GFDRR", tool: "thinkhazard", text: "Global hazard screening tool." },
    { at: "gfdrr", name: "Risk Data Library", fund: "GFDRR", tool: "rdls", text: "Open standard, catalog and tools for risk data." },
    { at: "gfdrr", key: "ccdr", name: "CCDR risk screening", fund: "World Bank", text: "Country Climate and Development Reports: climate and disaster risk screening in 27 countries. Click to see them on the map." },
    { at: "gfdrr", name: "Building Resilience Index", fund: "IFC", text: "Global framework to assess the disaster and climate resilience of buildings.", url: "https://www.resilienceindex.org" },
    { at: "adb", name: "Risk Explorer", fund: "ADB", text: "Climate and disaster risk screening and assessment tool.", url: "https://riskexplorer.adb.org/?tab=explore" }
  ],

  // Country-scale work: dots on the map. "part" is the umbrella it belongs to in the panel:
  // a project key (e.g. "ccdr") or a journey id (e.g. "adelphi", "gfdrr").
  countries: [
    ...[
      ["Pakistan", 69.35, 30.38], ["Nepal", 84.12, 28.39], ["Bangladesh", 90.36, 23.68],
      ["Cambodia", 104.99, 12.57, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/KHM_RSK.pdf"],
      ["India", 78.96, 22.59], ["Thailand", 100.99, 15.87], ["Malaysia", 101.98, 4.21],
      ["Philippines", 121.77, 12.88], ["Mongolia", 103.85, 46.86],
      ["Ghana", -1.02, 7.95], ["Burkina Faso", -1.56, 12.24], ["Mali", -3.99, 17.57], ["Niger", 8.08, 17.61],
      ["Chad", 18.73, 15.45], ["Mauritania", -10.94, 21.01], ["Guinea-Bissau", -15.18, 11.8], ["Nigeria", 8.68, 9.08],
      ["Senegal", -14.45, 14.5, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/SEN_RSK.pdf"],
      ["Ethiopia", 40.49, 9.15], ["Dominican Republic", -70.16, 18.74],
      ["Antigua & Barbuda", -61.8, 17.06, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/OECS_RSK.pdf"],
      ["Dominica", -61.37, 15.41, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/OECS_RSK.pdf"],
      ["Saint Kitts & Nevis", -62.78, 17.36, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/OECS_RSK.pdf"],
      ["Saint Lucia", -60.98, 13.91, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/OECS_RSK.pdf"],
      ["Grenada", -61.68, 12.12, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/OECS_RSK.pdf"],
      ["Saint Vincent & Grenadines", -61.2, 13.25, "https://github.com/GFDRR/CCDR-tools/blob/main/reports/OECS_RSK.pdf"],
      ["Fiji", 178.07, -17.71]
    ].map(([name, lon, lat, url]) => ({ name, coords: [lon, lat], part: "ccdr", label: "Country risk screening (CCDR)", url })),
    { name: "Tanzania", coords: [34.89, -6.37], part: "adelphi", label: "Country risk screening" },
    { name: "Eswatini", coords: [31.47, -26.52], part: "gfdrr", label: "Nature-based solutions (World Bank)" },
    { name: "South Sudan", coords: [31.31, 6.88], part: "gfdrr", label: "Disasters, conflict and displacement", url: "https://www.gfdrr.org/en/publication/disasters-conflict-and-displacement-intersectional-risks-south-sudan" }
  ],

  publications: [
    { year: 2022, title: "Cost-benefit analysis of coastal flood defence measures in the North Adriatic Sea", venue: "Natural Hazards and Earth System Sciences", url: "https://doi.org/10.5194/nhess-22-265-2022" },
    { year: 2021, title: "Investment in Disaster Risk Management in Europe makes economic sense", venue: "World Bank · European Commission", url: "https://www.worldbank.org/en/news/feature/2021/06/04/economics-for-disaster-prevention-and-preparedness-in-europe" },
    { year: 2020, title: "Disasters, Conflict, and Displacement: Intersectional Risks in South Sudan", venue: "World Bank · GFDRR · IOM", url: "https://www.gfdrr.org/en/publication/disasters-conflict-and-displacement-intersectional-risks-south-sudan" },
    { year: 2019, title: "Testing empirical and synthetic flood damage models: the case of Italy", venue: "Natural Hazards and Earth System Sciences", url: "https://doi.org/10.5194/nhess-19-661-2019" },
    { year: 2019, title: "Mapping socioeconomic exposure for flood risk assessment in Italy", venue: "Risk Analysis", url: "https://doi.org/10.1111/risa.13212" },
    { year: 2018, title: "Climate risk index for Italy", venue: "Philosophical Transactions of the Royal Society A", url: "https://doi.org/10.1098/rsta.2017.0305" },
    { year: 2017, title: "Flood loss modelling with FLF-IT: a new flood loss function for Italian residential structures", venue: "Natural Hazards and Earth System Sciences", url: "https://doi.org/10.5194/nhess-17-1047-2017" },
    { year: 2016, title: "Improving flood damage assessment models in Italy", venue: "Natural Hazards", url: "https://doi.org/10.1007/s11069-016-2286-0" },
    { year: 2014, title: "Water security issue in the Caribbean Windward Islands", venue: "SSRN working paper", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2462148" },
    { year: 2013, title: "Looking forward from the past: assessing the potential flood hazard and damage in Polesine region by revisiting the 1950 flood event", venue: "SSRN working paper", url: "https://doi.org/10.2139/ssrn.2362900" }
  ],

  github: { user: "matamadio" }
};
