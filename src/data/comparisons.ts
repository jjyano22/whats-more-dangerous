import { Comparison } from "@/types";

export const comparisons: Comparison[] = [
  // ============================================================
  // TRANSPORTATION (15)
  // ============================================================
  {
    id: "subway-vs-citibike",
    category: "Transportation",
    headline: "NYC Subway vs. Citi Bike",
    verdict: "Citi Bike is about 7x more dangerous per trip than the subway.",
    visualization: "bar",
    activities: [
      { name: "NYC Subway", value: 0.2, unit: "deaths per 100M trips", context: "Including all causes on the system" },
      { name: "Citi Bike", value: 1.4, unit: "deaths per 100M trips", context: "Cyclists face traffic exposure" },
    ],
    sources: [
      { label: "NYC DOT Cycling Safety Report", url: "https://www.nyc.gov/html/dot/html/bicyclists/bikestats.shtml" },
      { label: "MTA Safety Data", url: "https://new.mta.info/transparency/safety" },
    ],
  },
  {
    id: "driving-to-airport-vs-flight",
    category: "Transportation",
    headline: "Driving to the Airport vs. the Flight Itself",
    verdict: "The drive to the airport is over 100x more dangerous than the flight.",
    visualization: "bubble",
    activities: [
      { name: "Driving to Airport", value: 7.3, unit: "deaths per billion passenger-miles" },
      { name: "Commercial Flight", value: 0.07, unit: "deaths per billion passenger-miles" },
    ],
    sources: [
      { label: "NHTSA Traffic Safety Facts", url: "https://www.nhtsa.gov/data/fatality-analysis-reporting-system" },
      { label: "Bureau of Transportation Statistics", url: "https://www.bts.gov/content/transportation-fatalities-mode" },
    ],
  },
  {
    id: "self-driving-vs-human-drivers",
    category: "Transportation",
    headline: "Self-Driving Cars vs. Human Drivers",
    verdict: "Autonomous vehicles have a significantly lower fatal crash rate than human drivers.",
    visualization: "bar",
    activities: [
      { name: "Human Drivers", value: 1.35, unit: "fatal crashes per 100M miles" },
      { name: "Self-Driving Cars (Waymo)", value: 0.2, unit: "fatal crashes per 100M miles", context: "Based on Waymo safety data" },
    ],
    sources: [
      { label: "NHTSA General Estimates System", url: "https://www.nhtsa.gov/data/national-automotive-sampling-system" },
      { label: "Waymo Safety Report", url: "https://waymo.com/safety/" },
    ],
  },
  {
    id: "texting-vs-drunk-driving",
    category: "Transportation",
    headline: "Texting While Driving vs. Drunk Driving",
    verdict: "Texting while driving is roughly 5x more dangerous than driving drunk.",
    visualization: "number",
    activities: [
      { name: "Texting While Driving", value: 23, unit: "x crash risk multiplier", context: "Eyes off road for ~5 seconds" },
      { name: "Drunk Driving (0.08 BAC)", value: 4.5, unit: "x crash risk multiplier" },
    ],
    sources: [
      { label: "Virginia Tech Transportation Institute", url: "https://www.vtti.vt.edu/utc/safe-d/index.php/projects/distracted-driving/" },
      { label: "NHTSA Impaired Driving Report", url: "https://www.nhtsa.gov/risky-driving/drunk-driving" },
    ],
  },
  {
    id: "motorcycle-vs-car",
    category: "Transportation",
    headline: "Motorcycle vs. Car",
    verdict: "Motorcycles are about 26x more deadly per mile than cars.",
    visualization: "bubble",
    activities: [
      { name: "Motorcycle", value: 29, unit: "deaths per 100M vehicle-miles" },
      { name: "Car", value: 1.1, unit: "deaths per 100M vehicle-miles" },
    ],
    sources: [
      { label: "NHTSA Motorcycle Safety", url: "https://www.nhtsa.gov/road-safety/motorcycles" },
      { label: "IIHS Fatality Statistics", url: "https://www.iihs.org/topics/fatality-statistics" },
    ],
  },
  {
    id: "walking-vs-driving",
    category: "Transportation",
    headline: "Walking vs. Driving",
    verdict: "Walking is about 5x more dangerous per mile than driving.",
    visualization: "bar",
    activities: [
      { name: "Walking", value: 36, unit: "deaths per billion miles" },
      { name: "Driving", value: 7.3, unit: "deaths per billion miles" },
    ],
    sources: [
      { label: "NHTSA Pedestrian Safety", url: "https://www.nhtsa.gov/road-safety/pedestrian-safety" },
      { label: "FHWA National Household Travel Survey", url: "https://nhts.ornl.gov/" },
    ],
  },
  {
    id: "amtrak-vs-greyhound",
    category: "Transportation",
    headline: "Amtrak vs. Greyhound Bus",
    verdict: "Buses are actually safer per mile than trains.",
    visualization: "bar",
    activities: [
      { name: "Amtrak", value: 0.43, unit: "deaths per billion passenger-miles" },
      { name: "Greyhound Bus", value: 0.11, unit: "deaths per billion passenger-miles" },
    ],
    sources: [
      { label: "Bureau of Transportation Statistics", url: "https://www.bts.gov/content/transportation-fatalities-mode" },
      { label: "Federal Railroad Administration", url: "https://safetydata.fra.dot.gov/OfficeofSafety/publicsite/query/AccidentByStateCountyQuery.aspx" },
    ],
  },
  {
    id: "cruise-ship-vs-commercial-flight",
    category: "Transportation",
    headline: "Cruise Ship vs. Commercial Flight",
    verdict: "Cruises kill roughly 20 passengers per year; major airlines average near zero.",
    visualization: "pictograph",
    activities: [
      { name: "Cruise Ship Passengers", value: 19, unit: "deaths per year", context: "Includes overboard, illness, and accidents" },
      { name: "Commercial Flight Passengers", value: 0.5, unit: "deaths per year", context: "Average for major carriers in recent years" },
    ],
    sources: [
      { label: "Cruise Junkie Incident Database", url: "https://www.cruisejunkie.com/events.html" },
      { label: "Aviation Safety Network", url: "https://aviation-safety.net/statistics/" },
    ],
  },
  {
    id: "electric-scooter-vs-bicycle",
    category: "Transportation",
    headline: "Electric Scooter vs. Bicycle",
    verdict: "E-scooters cause about 50% more injuries per trip than bicycles.",
    visualization: "bar",
    activities: [
      { name: "Electric Scooter", value: 115, unit: "injuries per million trips" },
      { name: "Bicycle", value: 75, unit: "injuries per million trips" },
    ],
    sources: [
      { label: "CDC E-Scooter Injury Study", url: "https://www.cdc.gov/mmwr/volumes/69/wr/mm6903a1.htm" },
      { label: "Consumer Product Safety Commission", url: "https://www.cpsc.gov/Research--Statistics/NEISS-Injury-Data" },
    ],
  },
  {
    id: "rideshare-vs-taxi",
    category: "Transportation",
    headline: "Uber/Lyft vs. Taxi",
    verdict: "Taxis have a slightly higher fatal incident rate than rideshares.",
    visualization: "bar",
    activities: [
      { name: "Uber/Lyft", value: 1.2, unit: "fatal incidents per billion miles" },
      { name: "Taxi", value: 1.8, unit: "fatal incidents per billion miles" },
    ],
    sources: [
      { label: "Uber US Safety Report", url: "https://www.uber.com/us/en/about/reports/us-safety-report/" },
      { label: "NYC Taxi & Limousine Commission", url: "https://www.nyc.gov/site/tlc/about/data-and-research.page" },
    ],
  },
  {
    id: "school-bus-vs-family-car",
    category: "Transportation",
    headline: "School Bus vs. Family Car (Student Transport)",
    verdict: "School buses are 40x safer per trip than driving kids in the family car.",
    visualization: "bubble",
    activities: [
      { name: "School Bus", value: 0.01, unit: "deaths per 100M student trips" },
      { name: "Family Car", value: 0.4, unit: "deaths per 100M student trips" },
    ],
    sources: [
      { label: "NHTSA School Bus Safety", url: "https://www.nhtsa.gov/road-safety/school-bus-safety" },
      { label: "National Safety Council", url: "https://injuryfacts.nsc.org/motor-vehicle/road-users/child-passengers/" },
    ],
  },
  {
    id: "commuter-rail-vs-driving",
    category: "Transportation",
    headline: "Commuter Rail vs. Driving to Work",
    verdict: "Commuting by rail is about 30x safer per mile than driving.",
    visualization: "bubble",
    activities: [
      { name: "Commuter Rail", value: 0.24, unit: "deaths per billion commuter-miles" },
      { name: "Driving to Work", value: 7.3, unit: "deaths per billion commuter-miles" },
    ],
    sources: [
      { label: "Federal Transit Administration", url: "https://www.transit.dot.gov/ntd/national-transit-database-ntd-glance" },
      { label: "NHTSA Fatality Data", url: "https://www.nhtsa.gov/data/fatality-analysis-reporting-system" },
    ],
  },
  {
    id: "ferry-vs-bridge-driving",
    category: "Transportation",
    headline: "Ferry vs. Driving Across a Bridge",
    verdict: "Ferries are slightly riskier per crossing than driving over a bridge.",
    visualization: "bar",
    activities: [
      { name: "Ferry", value: 1.2, unit: "deaths per million crossings" },
      { name: "Bridge Driving", value: 0.3, unit: "deaths per million crossings" },
    ],
    sources: [
      { label: "US Coast Guard Boating Safety", url: "https://www.uscgboating.org/statistics/accident_statistics.php" },
      { label: "FHWA Bridge Safety Data", url: "https://www.fhwa.dot.gov/bridge/nbi.cfm" },
    ],
  },
  {
    id: "helicopter-vs-small-plane",
    category: "Transportation",
    headline: "Helicopter vs. Small Plane",
    verdict: "Small planes are about 1.7x more dangerous per flight hour than helicopters.",
    visualization: "bar",
    activities: [
      { name: "Helicopter", value: 0.72, unit: "deaths per 100K flight hours" },
      { name: "Small Plane", value: 1.2, unit: "deaths per 100K flight hours" },
    ],
    sources: [
      { label: "FAA Accident & Incident Data", url: "https://www.faa.gov/data_research/accident_incident" },
      { label: "NTSB Aviation Statistics", url: "https://www.ntsb.gov/safety/data/Pages/AviationDataStats.aspx" },
    ],
  },
  {
    id: "freight-train-vs-semi-truck",
    category: "Transportation",
    headline: "Freight Train vs. Semi Truck (Hazmat)",
    verdict: "Hazmat-carrying trucks kill about 7x more people per year than trains.",
    visualization: "pictograph",
    activities: [
      { name: "Freight Train (hazmat)", value: 2, unit: "hazmat incident deaths per year" },
      { name: "Semi Truck (hazmat)", value: 15, unit: "hazmat incident deaths per year" },
    ],
    sources: [
      { label: "PHMSA Hazmat Incident Reports", url: "https://www.phmsa.dot.gov/hazmat-program-management-data-and-statistics/data-operations/incident-statistics" },
      { label: "Federal Railroad Administration Safety Data", url: "https://safetydata.fra.dot.gov/OfficeofSafety/publicsite/Query/HazmatDamageCostQuery.aspx" },
    ],
  },

  // ============================================================
  // ANIMALS & NATURE (12)
  // ============================================================
  {
    id: "shark-vs-vending-machine",
    category: "Animals & Nature",
    headline: "Shark Attack vs. Vending Machine",
    verdict: "Vending machines kill 2-3x more Americans per year than sharks.",
    visualization: "pictograph",
    activities: [
      { name: "Shark Attack", value: 1, unit: "US deaths per year" },
      { name: "Vending Machine", value: 2.5, unit: "US deaths per year", context: "Tipped machines crushing people" },
    ],
    sources: [
      { label: "International Shark Attack File (Florida Museum)", url: "https://www.floridamuseum.ufl.edu/shark-attacks/" },
      { label: "CPSC Vending Machine Tip-Over Data", url: "https://www.cpsc.gov/Research--Statistics" },
    ],
  },
  {
    id: "dog-attack-vs-lightning",
    category: "Animals & Nature",
    headline: "Dog Attack vs. Lightning Strike",
    verdict: "Dogs kill twice as many Americans per year as lightning.",
    visualization: "bar",
    activities: [
      { name: "Dog Attack", value: 40, unit: "US deaths per year" },
      { name: "Lightning Strike", value: 20, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC Dog Bite Fatalities", url: "https://www.cdc.gov/dog-bites/data-research/facts-stats/index.html" },
      { label: "NOAA Lightning Safety", url: "https://www.weather.gov/safety/lightning-fatalities" },
    ],
  },
  {
    id: "bee-stings-vs-snake-bites",
    category: "Animals & Nature",
    headline: "Bee Stings vs. Snake Bites",
    verdict: "Bees kill over 12x more Americans per year than snakes.",
    visualization: "number",
    activities: [
      { name: "Bee Stings", value: 62, unit: "US deaths per year", context: "Mostly anaphylactic reactions" },
      { name: "Snake Bites", value: 5, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC WONDER Mortality Database", url: "https://wonder.cdc.gov/" },
      { label: "NIH Venomous Snakebites", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7680042/" },
    ],
  },
  {
    id: "mosquitoes-vs-all-animals",
    category: "Animals & Nature",
    headline: "Mosquitoes vs. All Other Animals Combined",
    verdict: "Mosquitoes kill more people than every other animal on Earth combined.",
    visualization: "bubble",
    activities: [
      { name: "Mosquitoes", value: 700000, unit: "global deaths per year", context: "Primarily malaria transmission" },
      { name: "All Other Animals", value: 200000, unit: "global deaths per year", context: "Snakes, dogs, tsetse flies, etc." },
    ],
    sources: [
      { label: "WHO Malaria Report", url: "https://www.who.int/teams/global-malaria-programme/reports/world-malaria-report-2023" },
      { label: "Gates Foundation Animal Danger Infographic", url: "https://www.gatesnotes.com/Most-Lethal-Animal-Mosquito-Week" },
    ],
  },
  {
    id: "deer-collisions-vs-bear-attacks",
    category: "Animals & Nature",
    headline: "Deer Collisions vs. Bear Attacks",
    verdict: "Deer kill 200x more Americans per year than bears do.",
    visualization: "number",
    activities: [
      { name: "Deer Collisions", value: 200, unit: "US deaths per year", context: "Vehicle-deer collisions" },
      { name: "Bear Attacks", value: 1, unit: "US deaths per year" },
    ],
    sources: [
      { label: "State Farm Deer Collision Data", url: "https://www.statefarm.com/simple-insights/auto-and-vehicles/the-odds-of-an-animal-collision" },
      { label: "NPS Bear Safety", url: "https://www.nps.gov/subjects/bears/safety.htm" },
    ],
  },
  {
    id: "jellyfish-vs-crocodiles",
    category: "Animals & Nature",
    headline: "Jellyfish vs. Crocodiles",
    verdict: "Crocodiles kill 25x more people globally than jellyfish.",
    visualization: "bar",
    activities: [
      { name: "Jellyfish", value: 40, unit: "global deaths per year", context: "Box jellyfish are the deadliest" },
      { name: "Crocodiles", value: 1000, unit: "global deaths per year" },
    ],
    sources: [
      { label: "Australian Institute of Marine Science", url: "https://www.aims.gov.au/" },
      { label: "CrocBITE Database", url: "http://www.crocodile-attack.info/" },
    ],
  },
  {
    id: "cows-vs-wolves",
    category: "Animals & Nature",
    headline: "Cows vs. Wolves",
    verdict: "Cows kill about 20 Americans per year; wolves have killed zero in modern history.",
    visualization: "number",
    activities: [
      { name: "Cows", value: 20, unit: "US deaths per year", context: "Kicks, trampling, and goring" },
      { name: "Wolves", value: 0, unit: "US deaths per year", context: "No confirmed fatal wolf attacks in modern US history" },
    ],
    sources: [
      { label: "CDC Occupational Fatalities on Farms", url: "https://www.cdc.gov/niosh/topics/aginjury/" },
      { label: "USFWS Wolf Recovery", url: "https://www.fws.gov/species/gray-wolf-canis-lupus" },
    ],
  },
  {
    id: "ants-vs-sharks",
    category: "Animals & Nature",
    headline: "Ants vs. Sharks",
    verdict: "Ants kill 6x more people globally per year than sharks.",
    visualization: "pictograph",
    activities: [
      { name: "Ants", value: 30, unit: "global deaths per year", context: "Fire ant anaphylaxis is the primary cause" },
      { name: "Sharks", value: 5, unit: "global deaths per year" },
    ],
    sources: [
      { label: "Journal of Allergy and Clinical Immunology (Fire Ants)", url: "https://www.jacionline.org/" },
      { label: "International Shark Attack File", url: "https://www.floridamuseum.ufl.edu/shark-attacks/yearly-worldwide-summary/" },
    ],
  },
  {
    id: "hippos-vs-lions",
    category: "Animals & Nature",
    headline: "Hippos vs. Lions",
    verdict: "Hippos kill more than twice as many people in Africa as lions.",
    visualization: "bar",
    activities: [
      { name: "Hippos", value: 500, unit: "African deaths per year" },
      { name: "Lions", value: 200, unit: "African deaths per year" },
    ],
    sources: [
      { label: "African Wildlife Foundation", url: "https://www.awf.org/wildlife-conservation/hippopotamus" },
      { label: "Panthera Lion Research", url: "https://www.panthera.org/cat/lion" },
    ],
  },
  {
    id: "domestic-cats-vs-mountain-lions",
    category: "Animals & Nature",
    headline: "Domestic Cats (Toxoplasmosis) vs. Mountain Lions",
    verdict: "Mountain lions average about 1 kill per year; house cats cause zero direct deaths.",
    visualization: "pictograph",
    activities: [
      { name: "Domestic Cats (toxoplasmosis deaths)", value: 0, unit: "US deaths per year", context: "Toxoplasmosis rarely fatal in healthy individuals" },
      { name: "Mountain Lions", value: 1, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC Toxoplasmosis", url: "https://www.cdc.gov/toxoplasmosis/index.html" },
      { label: "California Dept. of Fish & Wildlife", url: "https://wildlife.ca.gov/Conservation/Mammals/Mountain-Lion/Attacks" },
    ],
  },
  {
    id: "falling-coconuts-vs-shark-attacks",
    category: "Animals & Nature",
    headline: "Falling Coconuts vs. Shark Attacks",
    verdict: "Falling coconuts kill 30x more people globally than sharks.",
    visualization: "number",
    activities: [
      { name: "Falling Coconuts", value: 150, unit: "global deaths per year" },
      { name: "Shark Attacks", value: 5, unit: "global deaths per year" },
    ],
    sources: [
      { label: "University of Florida ISAF", url: "https://www.floridamuseum.ufl.edu/shark-attacks/" },
      { label: "Barss P., 'Injuries Due to Falling Coconuts', Journal of Trauma", url: "https://pubmed.ncbi.nlm.nih.gov/6502774/" },
    ],
  },
  {
    id: "freshwater-amoeba-vs-ocean-sharks",
    category: "Animals & Nature",
    headline: "Freshwater Swimming (Amoeba) vs. Ocean Swimming (Sharks)",
    verdict: "Brain-eating amoeba kills about 3 people per year in the US; sharks kill about 1.",
    visualization: "pictograph",
    activities: [
      { name: "Freshwater (Naegleria fowleri)", value: 3, unit: "US deaths per year", context: "Brain-eating amoeba in warm freshwater" },
      { name: "Ocean (Shark Attacks)", value: 1, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC Naegleria fowleri", url: "https://www.cdc.gov/naegleria/index.html" },
      { label: "ISAF US Shark Attack Statistics", url: "https://www.floridamuseum.ufl.edu/shark-attacks/trends/location/usa/" },
    ],
  },

  // ============================================================
  // MEDICAL & HEALTH (15)
  // ============================================================
  {
    id: "medical-errors-vs-car-accidents",
    category: "Medical & Health",
    headline: "Medical Errors vs. Car Accidents",
    verdict: "Medical errors kill nearly 6x more Americans per year than car crashes.",
    visualization: "bar",
    activities: [
      { name: "Medical Errors", value: 250000, unit: "US deaths per year", context: "Third leading cause of death" },
      { name: "Car Accidents", value: 43000, unit: "US deaths per year" },
    ],
    sources: [
      { label: "Johns Hopkins Study (BMJ 2016)", url: "https://www.bmj.com/content/353/bmj.i2139" },
      { label: "NHTSA Traffic Fatalities", url: "https://www.nhtsa.gov/press-releases/traffic-crash-death-estimates-2022" },
    ],
  },
  {
    id: "prescription-opioids-vs-heroin",
    category: "Medical & Health",
    headline: "Prescription Opioids vs. Heroin",
    verdict: "Legal prescription opioids kill more Americans than heroin.",
    visualization: "bar",
    activities: [
      { name: "Prescription Opioids", value: 14000, unit: "US overdose deaths per year" },
      { name: "Heroin", value: 9000, unit: "US overdose deaths per year" },
    ],
    sources: [
      { label: "CDC Opioid Overdose Data", url: "https://www.cdc.gov/drugoverdose/deaths/index.html" },
      { label: "NIDA Drug Overdose Death Rates", url: "https://nida.nih.gov/research-topics/trends-statistics/overdose-death-rates" },
    ],
  },
  {
    id: "hospital-infections-vs-breast-cancer",
    category: "Medical & Health",
    headline: "Hospital Infections vs. Breast Cancer",
    verdict: "Hospital-acquired infections kill nearly twice as many Americans as breast cancer.",
    visualization: "bar",
    activities: [
      { name: "Hospital-Acquired Infections", value: 75000, unit: "US deaths per year" },
      { name: "Breast Cancer", value: 43000, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC HAI Data Portal", url: "https://www.cdc.gov/hai/data/portal/index.html" },
      { label: "American Cancer Society Breast Cancer Stats", url: "https://www.cancer.org/cancer/breast-cancer/about/how-common-is-breast-cancer.html" },
    ],
  },
  {
    id: "anesthesia-vs-skydiving",
    category: "Medical & Health",
    headline: "Going Under Anesthesia vs. Skydiving",
    verdict: "General anesthesia and skydiving have remarkably similar death rates per event.",
    visualization: "bar",
    activities: [
      { name: "General Anesthesia", value: 0.7, unit: "deaths per 100K procedures" },
      { name: "Skydiving", value: 0.4, unit: "deaths per 100K jumps" },
    ],
    sources: [
      { label: "Anesthesiology Journal", url: "https://pubs.asahq.org/anesthesiology" },
      { label: "USPA Skydiving Safety", url: "https://uspa.org/Find/FAQs/Safety" },
    ],
  },
  {
    id: "aspirin-vs-ibuprofen",
    category: "Medical & Health",
    headline: "Aspirin vs. Ibuprofen (GI Bleeding)",
    verdict: "Aspirin causes about 50% more GI bleeding deaths per year than ibuprofen.",
    visualization: "bar",
    activities: [
      { name: "Aspirin", value: 15, unit: "GI bleeding deaths per million users/year" },
      { name: "Ibuprofen", value: 10, unit: "GI bleeding deaths per million users/year" },
    ],
    sources: [
      { label: "NEJM NSAID Gastrointestinal Risk", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1515555" },
      { label: "FDA NSAID Safety Information", url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/nonsteroidal-anti-inflammatory-drugs-nsaids" },
    ],
  },
  {
    id: "childbirth-vs-marathon",
    category: "Medical & Health",
    headline: "Childbirth vs. Running a Marathon",
    verdict: "Childbirth is about 30x more dangerous than running a marathon.",
    visualization: "number",
    activities: [
      { name: "Childbirth", value: 23, unit: "deaths per 100K events", context: "US maternal mortality rate" },
      { name: "Marathon", value: 0.8, unit: "deaths per 100K events", context: "Sudden cardiac arrest is primary cause" },
    ],
    sources: [
      { label: "CDC Maternal Mortality", url: "https://www.cdc.gov/nchs/maternal-mortality/index.htm" },
      { label: "NEJM Cardiac Arrest in Marathon Runners", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1106468" },
    ],
  },
  {
    id: "c-section-vs-vaginal-delivery",
    category: "Medical & Health",
    headline: "C-Section vs. Vaginal Delivery",
    verdict: "C-sections carry about 3x the maternal mortality risk of vaginal delivery.",
    visualization: "bar",
    activities: [
      { name: "C-Section", value: 13, unit: "maternal deaths per 100K deliveries" },
      { name: "Vaginal Delivery", value: 4, unit: "maternal deaths per 100K deliveries" },
    ],
    sources: [
      { label: "ACOG Cesarean Delivery Guidelines", url: "https://www.acog.org/clinical/clinical-guidance/obstetric-care-consensus/articles/2014/03/safe-prevention-of-the-primary-cesarean-delivery" },
      { label: "Lancet C-Section Mortality Review", url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(18)32162-4/fulltext" },
    ],
  },
  {
    id: "colonoscopy-vs-undetected-colon-cancer",
    category: "Medical & Health",
    headline: "Colonoscopy Risk vs. Undetected Colon Cancer",
    verdict: "Skipping a colonoscopy is 700x more dangerous than getting one.",
    visualization: "bubble",
    activities: [
      { name: "Colonoscopy Complication Death", value: 3, unit: "deaths per 100K procedures" },
      { name: "Undetected Colon Cancer", value: 2100, unit: "deaths per 100K unscreened patients", context: "Lifetime risk if never screened" },
    ],
    sources: [
      { label: "ACS Colorectal Cancer Screening", url: "https://www.cancer.org/cancer/colon-rectal-cancer/detection-diagnosis-staging/screening-tests-used.html" },
      { label: "Annals of Internal Medicine Colonoscopy Safety", url: "https://www.acpjournals.org/doi/10.7326/M18-0846" },
    ],
  },
  {
    id: "flu-vs-covid",
    category: "Medical & Health",
    headline: "Flu vs. COVID-19",
    verdict: "COVID-19 has a case fatality rate 5-10x higher than the seasonal flu.",
    visualization: "bar",
    activities: [
      { name: "Seasonal Flu", value: 0.1, unit: "% case fatality rate" },
      { name: "COVID-19", value: 0.7, unit: "% case fatality rate", context: "Varies by variant and vaccination status" },
    ],
    sources: [
      { label: "CDC Flu Burden Estimates", url: "https://www.cdc.gov/flu/about/burden/index.html" },
      { label: "WHO COVID-19 Dashboard", url: "https://covid19.who.int/" },
    ],
  },
  {
    id: "appendectomy-vs-untreated-appendicitis",
    category: "Medical & Health",
    headline: "Appendectomy vs. Untreated Appendicitis",
    verdict: "Untreated appendicitis is 50x more deadly than the surgery to fix it.",
    visualization: "number",
    activities: [
      { name: "Appendectomy", value: 0.1, unit: "% mortality rate" },
      { name: "Untreated Appendicitis", value: 5, unit: "% mortality rate", context: "Rupture and peritonitis risk" },
    ],
    sources: [
      { label: "JAMA Surgery Appendectomy Outcomes", url: "https://jamanetwork.com/journals/jamasurgery" },
      { label: "NIH Appendicitis Review", url: "https://www.ncbi.nlm.nih.gov/books/NBK493193/" },
    ],
  },
  {
    id: "blood-transfusion-vs-surgery-without",
    category: "Medical & Health",
    headline: "Blood Transfusion Reaction vs. Surgery Without Blood",
    verdict: "Fatal transfusion reactions are extraordinarily rare at 0.6 per 100K.",
    visualization: "bar",
    activities: [
      { name: "Blood Transfusion Reaction", value: 0.6, unit: "fatal reactions per 100K transfusions" },
      { name: "Surgery Without Blood (when needed)", value: 30, unit: "excess deaths per 100K procedures", context: "For patients where transfusion was indicated" },
    ],
    sources: [
      { label: "FDA Blood Safety Surveillance", url: "https://www.fda.gov/vaccines-blood-biologics/report-problem-center-biologics-evaluation-research/transfusion-donation-fatalities" },
      { label: "Transfusion Journal", url: "https://onlinelibrary.wiley.com/journal/15372995" },
    ],
  },
  {
    id: "vaccine-side-effects-vs-disease",
    category: "Medical & Health",
    headline: "Vaccine Side Effects vs. the Disease",
    verdict: "Diseases are thousands of times more dangerous than their vaccines.",
    visualization: "bubble",
    activities: [
      { name: "Vaccine Serious Adverse Events", value: 1.5, unit: "events per million doses" },
      { name: "Disease (e.g. Measles)", value: 2000, unit: "deaths per million unvaccinated cases", context: "Measles kills 1-2 per 1000 cases" },
    ],
    sources: [
      { label: "CDC Vaccine Safety Monitoring", url: "https://www.cdc.gov/vaccinesafety/index.html" },
      { label: "WHO Measles Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/measles" },
    ],
  },
  {
    id: "dental-anesthesia-vs-choking",
    category: "Medical & Health",
    headline: "Dental Anesthesia vs. Choking on Food",
    verdict: "Choking on food kills over 1000x more Americans per year than dental anesthesia.",
    visualization: "number",
    activities: [
      { name: "Dental Anesthesia", value: 4, unit: "US deaths per year" },
      { name: "Choking on Food", value: 5000, unit: "US deaths per year" },
    ],
    sources: [
      { label: "JADA Dental Anesthesia Safety", url: "https://jada.ada.org/" },
      { label: "NSC Choking Prevention", url: "https://injuryfacts.nsc.org/home-and-community/safety-topics/choking-suffocation/" },
    ],
  },
  {
    id: "misdiagnosis-vs-delayed-diagnosis",
    category: "Medical & Health",
    headline: "Misdiagnosis vs. Delayed Correct Diagnosis",
    verdict: "Both are dangerous, but misdiagnosis leads to worse outcomes on average.",
    visualization: "bar",
    activities: [
      { name: "Misdiagnosis", value: 13, unit: "% worse patient outcomes", context: "Wrong treatment path" },
      { name: "Delayed Correct Diagnosis", value: 8, unit: "% worse patient outcomes", context: "Right diagnosis, late action" },
    ],
    sources: [
      { label: "BMJ Quality & Safety Diagnostic Error", url: "https://qualitysafety.bmj.com/" },
      { label: "Johns Hopkins Diagnostic Error Study", url: "https://www.hopkinsmedicine.org/news/media/releases/study_suggests_medical_errors_now_third_leading_cause_of_death_in_the_us" },
    ],
  },
  {
    id: "antibiotic-resistance-vs-car-accidents",
    category: "Medical & Health",
    headline: "Antibiotic Resistance vs. Car Accidents",
    verdict: "Antibiotic-resistant infections kill nearly as many Americans as car crashes.",
    visualization: "bar",
    activities: [
      { name: "Antibiotic Resistance (AMR)", value: 35000, unit: "US deaths per year" },
      { name: "Car Accidents", value: 43000, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC Antibiotic Resistance Threats Report", url: "https://www.cdc.gov/drugresistance/biggest-threats.html" },
      { label: "NHTSA Fatality Data", url: "https://www.nhtsa.gov/press-releases/traffic-crash-death-estimates-2022" },
    ],
  },

  // ============================================================
  // SPORTS & RECREATION (15)
  // ============================================================
  {
    id: "skydiving-vs-motorcycle",
    category: "Sports & Recreation",
    headline: "Skydiving vs. Motorcycle Riding",
    verdict: "Motorcycle riding is about 74x more deadly per participant than skydiving.",
    visualization: "bubble",
    activities: [
      { name: "Skydiving", value: 0.39, unit: "deaths per 100K participants" },
      { name: "Motorcycle Riding", value: 29, unit: "deaths per 100K participants" },
    ],
    sources: [
      { label: "USPA Skydiving Safety", url: "https://uspa.org/Find/FAQs/Safety" },
      { label: "NHTSA Motorcycle Safety", url: "https://www.nhtsa.gov/road-safety/motorcycles" },
    ],
  },
  {
    id: "base-jumping-vs-skydiving",
    category: "Sports & Recreation",
    headline: "BASE Jumping vs. Skydiving",
    verdict: "BASE jumping is 100x more dangerous per jump than skydiving.",
    visualization: "number",
    activities: [
      { name: "BASE Jumping", value: 0.04, unit: "deaths per 1,000 jumps" },
      { name: "Skydiving", value: 0.0004, unit: "deaths per 1,000 jumps" },
    ],
    sources: [
      { label: "BLiNC BASE Fatality List", url: "http://www.blincmagazine.com/forum/wiki/BASE_Fatality_List" },
      { label: "USPA Safety Data", url: "https://uspa.org/Find/FAQs/Safety" },
    ],
  },
  {
    id: "scuba-diving-vs-rock-climbing",
    category: "Sports & Recreation",
    headline: "Scuba Diving vs. Rock Climbing",
    verdict: "Scuba diving and rock climbing have nearly identical death rates.",
    visualization: "bar",
    activities: [
      { name: "Scuba Diving", value: 3.4, unit: "deaths per 100K participants" },
      { name: "Rock Climbing", value: 3.2, unit: "deaths per 100K participants" },
    ],
    sources: [
      { label: "DAN Diving Fatalities Report", url: "https://dan.org/research-reports/fatality-reporting/" },
      { label: "American Alpine Club Accident Reports", url: "https://americanalpineclub.org/annual-report" },
    ],
  },
  {
    id: "boxing-vs-horse-riding",
    category: "Sports & Recreation",
    headline: "Boxing vs. Horse Riding",
    verdict: "Boxing causes about 4.5x more injuries per hour than horseback riding.",
    visualization: "bar",
    activities: [
      { name: "Boxing", value: 17, unit: "injuries per 1,000 hours" },
      { name: "Horse Riding", value: 3.7, unit: "injuries per 1,000 hours" },
    ],
    sources: [
      { label: "British Journal of Sports Medicine", url: "https://bjsm.bmj.com/" },
      { label: "Equestrian Medical Safety Association", url: "https://www.emsaonline.net/" },
    ],
  },
  {
    id: "football-vs-rugby",
    category: "Sports & Recreation",
    headline: "Football vs. Rugby (Concussions)",
    verdict: "American football causes about 60% more concussions per hour than rugby.",
    visualization: "bar",
    activities: [
      { name: "American Football", value: 6.7, unit: "concussions per 1,000 player-hours" },
      { name: "Rugby", value: 4.2, unit: "concussions per 1,000 player-hours" },
    ],
    sources: [
      { label: "NCAA Injury Surveillance Program", url: "https://www.ncaa.org/sports/2013/11/20/ncaa-injury-surveillance-program.aspx" },
      { label: "World Rugby Injury Prevention", url: "https://www.world.rugby/the-game/player-welfare/medical/injury-prevention" },
    ],
  },
  {
    id: "skiing-vs-snowboarding",
    category: "Sports & Recreation",
    headline: "Skiing vs. Snowboarding",
    verdict: "Snowboarders get injured about 45% more often than skiers per visit.",
    visualization: "bar",
    activities: [
      { name: "Skiing", value: 2.6, unit: "injuries per 1,000 visits" },
      { name: "Snowboarding", value: 3.8, unit: "injuries per 1,000 visits" },
    ],
    sources: [
      { label: "NSAA Ski & Snowboard Safety", url: "https://www.nsaa.org/safety-programs" },
      { label: "Journal of Trauma and Acute Care Surgery", url: "https://journals.lww.com/jtrauma" },
    ],
  },
  {
    id: "surfing-vs-swimming",
    category: "Sports & Recreation",
    headline: "Surfing vs. Swimming (Drowning)",
    verdict: "Surfers drown at about twice the rate of recreational swimmers.",
    visualization: "bar",
    activities: [
      { name: "Surfing", value: 2.4, unit: "drowning deaths per 100K participants" },
      { name: "Swimming", value: 1.1, unit: "drowning deaths per 100K participants" },
    ],
    sources: [
      { label: "CDC Drowning Prevention", url: "https://www.cdc.gov/drowning/index.html" },
      { label: "Surf Life Saving Association", url: "https://www.surflifesaving.com.au/" },
    ],
  },
  {
    id: "marathon-vs-driving-26-miles",
    category: "Sports & Recreation",
    headline: "Running a Marathon vs. Driving 26 Miles",
    verdict: "Running a marathon is about 50x more dangerous than driving the same distance.",
    visualization: "number",
    activities: [
      { name: "Marathon (26.2 miles)", value: 1, unit: "death per 100K events" },
      { name: "Driving 26 Miles", value: 0.02, unit: "death per 100K trips", context: "Based on per-mile fatality rate" },
    ],
    sources: [
      { label: "NEJM Marathon Cardiac Arrest", url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1106468" },
      { label: "NHTSA Fatality Rate Per Mile", url: "https://www.nhtsa.gov/data/fatality-analysis-reporting-system" },
    ],
  },
  {
    id: "bungee-jumping-vs-skydiving",
    category: "Sports & Recreation",
    headline: "Bungee Jumping vs. Skydiving",
    verdict: "Bungee jumping is about 13x more dangerous per jump than skydiving.",
    visualization: "number",
    activities: [
      { name: "Bungee Jumping", value: 5, unit: "deaths per 100K jumps" },
      { name: "Skydiving", value: 0.39, unit: "deaths per 100K jumps" },
    ],
    sources: [
      { label: "Wilderness & Environmental Medicine", url: "https://www.wemjournal.org/" },
      { label: "USPA Safety Data", url: "https://uspa.org/Find/FAQs/Safety" },
    ],
  },
  {
    id: "cheerleading-vs-football",
    category: "Sports & Recreation",
    headline: "Cheerleading vs. Football (Catastrophic Injuries)",
    verdict: "Cheerleading causes more catastrophic injuries per capita than football.",
    visualization: "bar",
    activities: [
      { name: "Cheerleading", value: 2.68, unit: "catastrophic injuries per 100K participants" },
      { name: "Football", value: 1.96, unit: "catastrophic injuries per 100K participants" },
    ],
    sources: [
      { label: "National Center for Catastrophic Sport Injury Research", url: "https://nccsir.unc.edu/" },
      { label: "Journal of Athletic Training", url: "https://meridian.allenpress.com/jat" },
    ],
  },
  {
    id: "golf-lightning-vs-tennis-injuries",
    category: "Sports & Recreation",
    headline: "Golf (Lightning) vs. Tennis (Injuries)",
    verdict: "Tennis injuries are thousands of times more common than golf lightning strikes.",
    visualization: "bubble",
    activities: [
      { name: "Golf (Lightning Strike)", value: 0.001, unit: "injuries per 1,000 hours" },
      { name: "Tennis (Sports Injuries)", value: 3, unit: "injuries per 1,000 hours" },
    ],
    sources: [
      { label: "NOAA Lightning Safety for Golf", url: "https://www.weather.gov/safety/lightning-sports" },
      { label: "British Journal of Sports Medicine Tennis Injury", url: "https://bjsm.bmj.com/" },
    ],
  },
  {
    id: "trampoline-vs-playground",
    category: "Sports & Recreation",
    headline: "Trampoline vs. Playground",
    verdict: "Playgrounds send twice as many kids to the ER as trampolines.",
    visualization: "bar",
    activities: [
      { name: "Trampoline", value: 100000, unit: "US ER visits per year" },
      { name: "Playground", value: 200000, unit: "US ER visits per year" },
    ],
    sources: [
      { label: "CPSC Trampoline Safety", url: "https://www.cpsc.gov/Safety-Education/Safety-Guides/Sports-Fitness-and-Recreation-Trampolines/Trampolines" },
      { label: "CDC Playground Safety", url: "https://www.cdc.gov/safe-child/playground-safety/index.html" },
    ],
  },
  {
    id: "yoga-vs-weightlifting",
    category: "Sports & Recreation",
    headline: "Yoga vs. Weightlifting",
    verdict: "Weightlifting causes twice as many injuries per hour as yoga.",
    visualization: "bar",
    activities: [
      { name: "Yoga", value: 1.2, unit: "injuries per 1,000 hours" },
      { name: "Weightlifting", value: 2.4, unit: "injuries per 1,000 hours" },
    ],
    sources: [
      { label: "Orthopedic Journal of Sports Medicine", url: "https://journals.sagepub.com/home/ojs" },
      { label: "Journal of Strength and Conditioning Research", url: "https://journals.lww.com/nsca-jscr" },
    ],
  },
  {
    id: "mountain-biking-vs-road-cycling",
    category: "Sports & Recreation",
    headline: "Mountain Biking vs. Road Cycling",
    verdict: "Road cycling is about twice as dangerous per hour as mountain biking.",
    visualization: "bar",
    activities: [
      { name: "Mountain Biking", value: 1.5, unit: "injuries per 1,000 hours" },
      { name: "Road Cycling", value: 3.3, unit: "injuries per 1,000 hours", context: "Traffic exposure is the main factor" },
    ],
    sources: [
      { label: "Wilderness & Environmental Medicine", url: "https://www.wemjournal.org/" },
      { label: "CPSC Bicycle Injury Data", url: "https://www.cpsc.gov/Research--Statistics/NEISS-Injury-Data" },
    ],
  },
  {
    id: "ice-hockey-vs-lacrosse",
    category: "Sports & Recreation",
    headline: "Ice Hockey vs. Lacrosse (Concussions)",
    verdict: "Ice hockey causes about 3x more concussions per exposure than lacrosse.",
    visualization: "bar",
    activities: [
      { name: "Ice Hockey", value: 1.6, unit: "concussions per 1,000 exposures" },
      { name: "Lacrosse", value: 0.5, unit: "concussions per 1,000 exposures" },
    ],
    sources: [
      { label: "NCAA Injury Surveillance Program", url: "https://www.ncaa.org/sports/2013/11/20/ncaa-injury-surveillance-program.aspx" },
      { label: "Journal of Athletic Training Concussion Data", url: "https://meridian.allenpress.com/jat" },
    ],
  },

  // ============================================================
  // EVERYDAY LIFE (12)
  // ============================================================
  {
    id: "stairs-vs-ladders",
    category: "Everyday Life",
    headline: "Stairs vs. Ladders",
    verdict: "Stairs kill over 6x more Americans per year than ladders.",
    visualization: "bar",
    activities: [
      { name: "Stairs", value: 2000, unit: "US fall deaths per year" },
      { name: "Ladders", value: 300, unit: "US fall deaths per year" },
    ],
    sources: [
      { label: "CDC WISQARS Fall Data", url: "https://www.cdc.gov/injury/wisqars/index.html" },
      { label: "CPSC Ladder Safety", url: "https://www.cpsc.gov/Safety-Education/Safety-Guides/Home/Ladder-Safety" },
    ],
  },
  {
    id: "bathtub-drowning-vs-house-fire",
    category: "Everyday Life",
    headline: "Bathtub Drowning vs. House Fire",
    verdict: "House fires kill about 7x more Americans per year than bathtub drownings.",
    visualization: "bar",
    activities: [
      { name: "Bathtub Drowning", value: 340, unit: "US deaths per year" },
      { name: "House Fire", value: 2500, unit: "US deaths per year" },
    ],
    sources: [
      { label: "CDC Drowning Data", url: "https://www.cdc.gov/drowning/data-research/index.html" },
      { label: "NFPA Fire Death Statistics", url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports" },
    ],
  },
  {
    id: "choking-vs-airplane-crash",
    category: "Everyday Life",
    headline: "Choking on Food vs. Dying in a Plane Crash",
    verdict: "Choking on food kills roughly 5,000 Americans per year; plane crashes kill near zero.",
    visualization: "number",
    activities: [
      { name: "Choking on Food", value: 5000, unit: "US deaths per year" },
      { name: "Commercial Airplane Crash", value: 0.5, unit: "US deaths per year", context: "Average for major US carriers" },
    ],
    sources: [
      { label: "NSC Choking Statistics", url: "https://injuryfacts.nsc.org/home-and-community/safety-topics/choking-suffocation/" },
      { label: "NTSB Aviation Safety Data", url: "https://www.ntsb.gov/safety/data/Pages/AviationDataStats.aspx" },
    ],
  },
  {
    id: "left-handed-tool-injuries",
    category: "Everyday Life",
    headline: "Left-Handed Using Tools vs. Right-Handed",
    verdict: "Left-handed people are up to 5x more likely to be injured by tools designed for righties.",
    visualization: "number",
    activities: [
      { name: "Left-Handed Tool Users", value: 5, unit: "x relative injury rate", context: "With right-handed power tools" },
      { name: "Right-Handed Tool Users", value: 1, unit: "x relative injury rate (baseline)" },
    ],
    sources: [
      { label: "Journal of Epidemiology & Community Health", url: "https://jech.bmj.com/" },
      { label: "CPSC Power Tool Safety", url: "https://www.cpsc.gov/Safety-Education/Safety-Guides" },
    ],
  },
  {
    id: "selfie-deaths-vs-shark-attacks",
    category: "Everyday Life",
    headline: "Selfie Deaths vs. Shark Attacks",
    verdict: "Selfies kill nearly 9x more people globally than sharks.",
    visualization: "number",
    activities: [
      { name: "Selfie Deaths", value: 43, unit: "global deaths per year", context: "Falls from heights, drowning, vehicle strikes" },
      { name: "Shark Attacks", value: 5, unit: "global deaths per year" },
    ],
    sources: [
      { label: "Journal of Family Medicine and Primary Care (Selfie Deaths)", url: "https://journals.lww.com/jfmpc/" },
      { label: "International Shark Attack File", url: "https://www.floridamuseum.ufl.edu/shark-attacks/" },
    ],
  },
  {
    id: "furniture-tipover-vs-gun-accidents-children",
    category: "Everyday Life",
    headline: "Furniture Tip-Overs vs. Gun Accidents (Children)",
    verdict: "Gun accidents kill about twice as many US children per year as falling furniture.",
    visualization: "bar",
    activities: [
      { name: "Furniture Tip-Overs", value: 46, unit: "US child deaths per year" },
      { name: "Gun Accidents (children)", value: 100, unit: "US child deaths per year" },
    ],
    sources: [
      { label: "CPSC Furniture Tip-Over Report", url: "https://www.cpsc.gov/Safety-Education/Safety-Guides/Furniture/Furniture-Tip-Overs" },
      { label: "Everytown Gun Violence Archive", url: "https://everytownresearch.org/gun-violence-america/" },
    ],
  },
  {
    id: "texting-while-walking",
    category: "Everyday Life",
    headline: "Texting While Walking vs. General Distracted Walking",
    verdict: "Texting accounts for about 1 in 5 distracted walking ER visits.",
    visualization: "bar",
    activities: [
      { name: "Texting While Walking", value: 11000, unit: "US ER visits per year" },
      { name: "Distracted Walking (all causes)", value: 60000, unit: "US ER visits per year" },
    ],
    sources: [
      { label: "National Safety Council Distracted Walking", url: "https://www.nsc.org/community-safety/safety-topics/distracted-walking" },
      { label: "CPSC NEISS Data", url: "https://www.cpsc.gov/Research--Statistics/NEISS-Injury-Data" },
    ],
  },
  {
    id: "black-friday-vs-running-of-bulls",
    category: "Everyday Life",
    headline: "Black Friday vs. Running of the Bulls",
    verdict: "Black Friday shopping injures slightly more people per event than the Running of the Bulls.",
    visualization: "bar",
    activities: [
      { name: "Black Friday (US)", value: 120, unit: "injuries per event", context: "Crushes, fights, stampedes" },
      { name: "Running of the Bulls (Pamplona)", value: 75, unit: "injuries per event", context: "Gorings, falls, trampling" },
    ],
    sources: [
      { label: "BlackFridayDeathCount.com", url: "https://blackfridaydeathcount.com/" },
      { label: "Pamplona City Council Safety Report", url: "https://www.sanfermin.com/en/" },
    ],
  },
  {
    id: "candle-fires-vs-space-heater-fires",
    category: "Everyday Life",
    headline: "Candle Fires vs. Space Heater Fires",
    verdict: "Candles start 4x more fires per year than space heaters, but heater fires are deadlier.",
    visualization: "bar",
    activities: [
      { name: "Candle Fires", value: 7600, unit: "US fires per year" },
      { name: "Space Heater Fires", value: 1700, unit: "US fires per year" },
    ],
    sources: [
      { label: "NFPA Candle Fire Report", url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/candles" },
      { label: "NFPA Heating Equipment Fire Report", url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/heating-equipment" },
    ],
  },
  {
    id: "shower-slip-vs-car-accident",
    category: "Everyday Life",
    headline: "Slipping in the Shower vs. Car Accident (ER Visits)",
    verdict: "Car accidents send 19x more people to the ER, but shower falls are surprisingly common.",
    visualization: "bar",
    activities: [
      { name: "Shower/Bathtub Falls", value: 235000, unit: "US ER visits per year" },
      { name: "Car Accident Injuries", value: 4400000, unit: "US ER visits per year" },
    ],
    sources: [
      { label: "CDC Bathroom Injury Study", url: "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6022a1.htm" },
      { label: "NHTSA Crash Injury Data", url: "https://www.nhtsa.gov/data/fatality-analysis-reporting-system" },
    ],
  },
  {
    id: "garage-door-vs-lawnmower",
    category: "Everyday Life",
    headline: "Garage Door vs. Lawnmower",
    verdict: "Lawnmowers cause 4x more ER visits per year than garage doors.",
    visualization: "bar",
    activities: [
      { name: "Garage Door Injuries", value: 20000, unit: "US ER visits per year" },
      { name: "Lawnmower Injuries", value: 80000, unit: "US ER visits per year" },
    ],
    sources: [
      { label: "CPSC Garage Door Safety", url: "https://www.cpsc.gov/Safety-Education/Safety-Guides/Home/Garage-Door" },
      { label: "CPSC Lawnmower Injury Data", url: "https://www.cpsc.gov/Research--Statistics/NEISS-Injury-Data" },
    ],
  },
  {
    id: "champagne-corks-vs-fireworks",
    category: "Everyday Life",
    headline: "Champagne Corks vs. Fireworks",
    verdict: "Fireworks injure nearly 500x more people per year than champagne corks.",
    visualization: "bubble",
    activities: [
      { name: "Champagne Corks", value: 24, unit: "US injuries per year", context: "Eye injuries are most common" },
      { name: "Fireworks", value: 11000, unit: "US injuries per year" },
    ],
    sources: [
      { label: "American Academy of Ophthalmology", url: "https://www.aao.org/eye-health/tips-prevention/injuries-champagne-cork" },
      { label: "CPSC Fireworks Safety Report", url: "https://www.cpsc.gov/Safety-Education/Safety-Guides/Sports-Fitness-and-Recreation/Fireworks" },
    ],
  },

  // ============================================================
  // FOOD & DRINK (10)
  // ============================================================
  {
    id: "raw-oysters-vs-raw-chicken",
    category: "Food & Drink",
    headline: "Raw Oysters vs. Raw Chicken",
    verdict: "Raw oysters are about 12x more likely to make you sick per serving than raw chicken.",
    visualization: "number",
    activities: [
      { name: "Raw Oysters", value: 500, unit: "illness per million servings", context: "Vibrio and norovirus risk" },
      { name: "Raw Chicken", value: 40, unit: "illness per million servings", context: "Salmonella and campylobacter" },
    ],
    sources: [
      { label: "FDA Seafood Safety", url: "https://www.fda.gov/food/consumers/selecting-and-serving-fresh-and-frozen-seafood-safely" },
      { label: "CDC Foodborne Illness Estimates", url: "https://www.cdc.gov/foodborneburden/index.html" },
    ],
  },
  {
    id: "alcohol-vs-marijuana",
    category: "Food & Drink",
    headline: "Alcohol vs. Marijuana",
    verdict: "Alcohol directly kills about 95,000 Americans per year; marijuana direct deaths are essentially zero.",
    visualization: "number",
    activities: [
      { name: "Alcohol", value: 95000, unit: "US deaths per year", context: "Liver disease, accidents, overdose" },
      { name: "Marijuana", value: 0, unit: "US deaths per year", context: "No confirmed direct overdose deaths" },
    ],
    sources: [
      { label: "CDC Alcohol-Related Deaths", url: "https://www.cdc.gov/alcohol/features/excessive-drinking.html" },
      { label: "DEA Drug Fact Sheet - Marijuana", url: "https://www.dea.gov/factsheets/marijuana" },
    ],
  },
  {
    id: "energy-drinks-vs-coffee",
    category: "Food & Drink",
    headline: "Energy Drinks vs. Coffee",
    verdict: "Energy drinks cause over 20x more adverse events per serving than coffee.",
    visualization: "number",
    activities: [
      { name: "Energy Drinks", value: 4.5, unit: "adverse events per million servings" },
      { name: "Coffee", value: 0.2, unit: "adverse events per million servings" },
    ],
    sources: [
      { label: "FDA CFSAN Adverse Event Reports", url: "https://www.fda.gov/food/compliance-enforcement-food/cfsan-adverse-event-reporting-system-caers" },
      { label: "JAMA Energy Drink Safety Study", url: "https://jamanetwork.com/journals/jama" },
    ],
  },
  {
    id: "unpasteurized-vs-pasteurized-milk",
    category: "Food & Drink",
    headline: "Unpasteurized vs. Pasteurized Milk",
    verdict: "Raw milk is 1,400x more likely to cause illness than pasteurized milk.",
    visualization: "bubble",
    activities: [
      { name: "Unpasteurized (Raw) Milk", value: 840, unit: "illness per million servings" },
      { name: "Pasteurized Milk", value: 0.6, unit: "illness per million servings" },
    ],
    sources: [
      { label: "CDC Raw Milk Safety", url: "https://www.cdc.gov/food-safety/foods/raw-milk.html" },
      { label: "FDA Pasteurization", url: "https://www.fda.gov/food/buy-store-serve-safe-food/dangers-raw-milk-unpasteurized-milk-can-pose-serious-health-risk" },
    ],
  },
  {
    id: "fugu-vs-raw-shellfish",
    category: "Food & Drink",
    headline: "Fugu (Pufferfish) vs. Raw Shellfish",
    verdict: "Fugu is about 23x more deadly per serving than raw shellfish.",
    visualization: "number",
    activities: [
      { name: "Fugu (Pufferfish)", value: 7, unit: "deaths per million servings", context: "Tetrodotoxin poisoning" },
      { name: "Raw Shellfish", value: 0.3, unit: "deaths per million servings" },
    ],
    sources: [
      { label: "Japan Ministry of Health Fugu Report", url: "https://www.mhlw.go.jp/english/" },
      { label: "CDC Vibrio & Shellfish", url: "https://www.cdc.gov/vibrio/index.html" },
    ],
  },
  {
    id: "hot-dogs-vs-grapes-choking",
    category: "Food & Drink",
    headline: "Hot Dogs vs. Grapes (Child Choking)",
    verdict: "Hot dogs cause 2.5x more child choking ER visits per year than grapes.",
    visualization: "bar",
    activities: [
      { name: "Hot Dogs", value: 2000, unit: "child ER visits per year (US)", context: "Shape and texture are a perfect plug for small airways" },
      { name: "Grapes", value: 800, unit: "child ER visits per year (US)" },
    ],
    sources: [
      { label: "AAP Choking Prevention Policy", url: "https://publications.aap.org/pediatrics/article/125/3/601/72530/Prevention-of-Choking-Among-Children" },
      { label: "CPSC Choking Hazard Data", url: "https://www.cpsc.gov/Research--Statistics" },
    ],
  },
  {
    id: "ackee-fruit-vs-wild-mushrooms",
    category: "Food & Drink",
    headline: "Ackee Fruit vs. Wild Mushrooms",
    verdict: "Wild mushroom poisoning kills 3-5x more people per year than ackee fruit.",
    visualization: "bar",
    activities: [
      { name: "Ackee Fruit (unripe)", value: 25, unit: "poisoning deaths per year (global)", context: "Jamaican vomiting sickness from unripe ackee" },
      { name: "Wild Mushrooms", value: 100, unit: "poisoning deaths per year (global)" },
    ],
    sources: [
      { label: "Lancet Ackee Toxicity Study", url: "https://www.thelancet.com/" },
      { label: "North American Mycological Association", url: "https://namyco.org/poisoning_case_registry.php" },
    ],
  },
  {
    id: "alcohol-vs-fast-food-lifespan",
    category: "Food & Drink",
    headline: "Alcohol vs. Fast Food (Years of Life Lost)",
    verdict: "Heavy alcohol use costs more years of life than a regular fast food habit.",
    visualization: "bar",
    activities: [
      { name: "Heavy Alcohol Use", value: 0.5, unit: "years of life lost per user" },
      { name: "Regular Fast Food Diet", value: 0.3, unit: "years of life lost per user" },
    ],
    sources: [
      { label: "Lancet Global Burden of Disease (Alcohol)", url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(18)31310-2/fulltext" },
      { label: "BMJ Diet and Mortality Study", url: "https://www.bmj.com/content/364/bmj.l34" },
    ],
  },
  {
    id: "tap-water-vs-bottled-water",
    category: "Food & Drink",
    headline: "Tap Water vs. Bottled Water (Contamination)",
    verdict: "Tap water has about 17x more contamination incidents per unit than bottled water.",
    visualization: "bar",
    activities: [
      { name: "Tap Water", value: 50, unit: "contamination incidents per billion gallons" },
      { name: "Bottled Water", value: 3, unit: "contamination incidents per billion gallons" },
    ],
    sources: [
      { label: "EPA Safe Drinking Water Information", url: "https://www.epa.gov/ground-water-and-drinking-water" },
      { label: "FDA Bottled Water Regulations", url: "https://www.fda.gov/food/resources-you-food/bottled-water-everywhere-keeping-it-safe" },
    ],
  },
  {
    id: "street-food-vs-restaurant",
    category: "Food & Drink",
    headline: "Street Food vs. Restaurant Food",
    verdict: "Street food causes about 5x more foodborne illness per meal than restaurant food.",
    visualization: "bar",
    activities: [
      { name: "Street Food", value: 25, unit: "illness per 10K meals" },
      { name: "Restaurant Food", value: 5, unit: "illness per 10K meals" },
    ],
    sources: [
      { label: "WHO Foodborne Disease Estimates", url: "https://www.who.int/activities/estimating-the-burden-of-foodborne-diseases" },
      { label: "FAO Street Food Safety", url: "https://www.fao.org/food-safety/en/" },
    ],
  },

  // ============================================================
  // WEATHER & DISASTERS (10)
  // ============================================================
  {
    id: "tornado-vs-hurricane",
    category: "Weather & Disasters",
    headline: "Tornado vs. Hurricane",
    verdict: "Tornadoes kill about 50% more Americans per year on average than hurricanes.",
    visualization: "bar",
    activities: [
      { name: "Tornado", value: 70, unit: "US deaths per year (avg)" },
      { name: "Hurricane", value: 47, unit: "US deaths per year (avg)" },
    ],
    sources: [
      { label: "NOAA Storm Prediction Center", url: "https://www.spc.noaa.gov/climo/torn/fatalmap.php" },
      { label: "NOAA National Hurricane Center", url: "https://www.nhc.noaa.gov/data/" },
    ],
  },
  {
    id: "lightning-vs-flooding",
    category: "Weather & Disasters",
    headline: "Lightning vs. Flooding",
    verdict: "Flooding kills about 4x more Americans per year than lightning.",
    visualization: "bar",
    activities: [
      { name: "Lightning", value: 20, unit: "US deaths per year" },
      { name: "Flooding", value: 89, unit: "US deaths per year" },
    ],
    sources: [
      { label: "NOAA Lightning Fatalities", url: "https://www.weather.gov/safety/lightning-fatalities" },
      { label: "NOAA Flood Fatalities", url: "https://www.weather.gov/safety/flood-fatalities" },
    ],
  },
  {
    id: "earthquake-vs-heat-wave",
    category: "Weather & Disasters",
    headline: "Earthquake vs. Heat Wave",
    verdict: "Heat waves kill 350x more Americans per year than earthquakes.",
    visualization: "bubble",
    activities: [
      { name: "Earthquake", value: 2, unit: "US deaths per year (avg)" },
      { name: "Heat Wave", value: 702, unit: "US deaths per year (avg)", context: "Most underreported weather killer" },
    ],
    sources: [
      { label: "USGS Earthquake Hazards Program", url: "https://www.usgs.gov/programs/earthquake-hazards" },
      { label: "CDC Heat-Related Mortality", url: "https://www.cdc.gov/mmwr/volumes/69/wr/mm6924a1.htm" },
    ],
  },
  {
    id: "avalanche-vs-rip-current",
    category: "Weather & Disasters",
    headline: "Avalanche vs. Rip Current",
    verdict: "Rip currents kill 4x more Americans per year than avalanches.",
    visualization: "bar",
    activities: [
      { name: "Avalanche", value: 25, unit: "US deaths per year" },
      { name: "Rip Current", value: 100, unit: "US deaths per year" },
    ],
    sources: [
      { label: "Colorado Avalanche Information Center", url: "https://avalanche.state.co.us/" },
      { label: "NOAA Rip Current Safety", url: "https://www.weather.gov/safety/ripcurrent" },
    ],
  },
  {
    id: "wildfire-vs-volcanic-eruption",
    category: "Weather & Disasters",
    headline: "Wildfire vs. Volcanic Eruption",
    verdict: "Volcanic eruptions kill slightly more people globally per year than wildfires.",
    visualization: "bar",
    activities: [
      { name: "Wildfire", value: 340, unit: "global deaths per year" },
      { name: "Volcanic Eruption", value: 540, unit: "global deaths per year" },
    ],
    sources: [
      { label: "EM-DAT International Disaster Database", url: "https://www.emdat.be/" },
      { label: "Smithsonian Global Volcanism Program", url: "https://volcano.si.edu/" },
    ],
  },
  {
    id: "blizzard-vs-thunderstorm",
    category: "Weather & Disasters",
    headline: "Blizzard vs. Thunderstorm",
    verdict: "Thunderstorms kill nearly 3x more Americans per year than blizzards.",
    visualization: "bar",
    activities: [
      { name: "Blizzard", value: 15, unit: "US deaths per year" },
      { name: "Thunderstorm", value: 40, unit: "US deaths per year", context: "Wind, hail, and lightning combined" },
    ],
    sources: [
      { label: "NOAA Winter Storm Statistics", url: "https://www.weather.gov/safety/winter" },
      { label: "NOAA Thunderstorm Safety", url: "https://www.weather.gov/safety/thunderstorm" },
    ],
  },
  {
    id: "drought-vs-tsunami",
    category: "Weather & Disasters",
    headline: "Drought vs. Tsunami (Per Decade)",
    verdict: "Drought kills about twice as many people per decade as tsunamis worldwide.",
    visualization: "bar",
    activities: [
      { name: "Drought", value: 500000, unit: "global deaths per decade", context: "Famine and water scarcity" },
      { name: "Tsunami", value: 250000, unit: "global deaths per decade", context: "Highly variable; 2004 event dominates" },
    ],
    sources: [
      { label: "EM-DAT Disaster Database", url: "https://www.emdat.be/" },
      { label: "NOAA Tsunami Data", url: "https://www.ngdc.noaa.gov/hazard/tsu.shtml" },
    ],
  },
  {
    id: "hailstorm-vs-tornado",
    category: "Weather & Disasters",
    headline: "Hailstorm vs. Tornado (Injuries Per Storm)",
    verdict: "A single tornado injures 10x more people on average than a hailstorm.",
    visualization: "number",
    activities: [
      { name: "Hailstorm", value: 0.5, unit: "injuries per storm" },
      { name: "Tornado", value: 5, unit: "injuries per storm" },
    ],
    sources: [
      { label: "NOAA Storm Events Database", url: "https://www.ncdc.noaa.gov/stormevents/" },
      { label: "SPC Tornado Statistics", url: "https://www.spc.noaa.gov/climo/torn/STATBRKD.html" },
    ],
  },
  {
    id: "landslide-vs-sinkhole",
    category: "Weather & Disasters",
    headline: "Landslide vs. Sinkhole",
    verdict: "Landslides kill 25-50x more Americans per year than sinkholes.",
    visualization: "number",
    activities: [
      { name: "Landslide", value: 38, unit: "US deaths per year" },
      { name: "Sinkhole", value: 1, unit: "US deaths per year" },
    ],
    sources: [
      { label: "USGS Landslide Hazards", url: "https://www.usgs.gov/programs/landslide-hazards" },
      { label: "USGS Sinkhole Information", url: "https://www.usgs.gov/special-topics/water-science-school/science/sinkholes" },
    ],
  },
  {
    id: "flash-flood-vs-river-flood",
    category: "Weather & Disasters",
    headline: "Flash Flood vs. River Flood",
    verdict: "Flash floods kill about 3x more people per event than river floods.",
    visualization: "bar",
    activities: [
      { name: "Flash Flood", value: 3, unit: "deaths per event (avg)" },
      { name: "River Flood", value: 1, unit: "deaths per event (avg)" },
    ],
    sources: [
      { label: "NOAA Flood Safety", url: "https://www.weather.gov/safety/flood" },
      { label: "NWS Flood Fatality Data", url: "https://www.weather.gov/safety/flood-fatalities" },
    ],
  },

  // ============================================================
  // OCCUPATIONS (10)
  // ============================================================
  {
    id: "logging-vs-fishing",
    category: "Occupations",
    headline: "Logging vs. Commercial Fishing",
    verdict: "Logging and fishing are nearly equally deadly, with logging slightly higher.",
    visualization: "bar",
    activities: [
      { name: "Logging", value: 82, unit: "deaths per 100K workers" },
      { name: "Commercial Fishing", value: 77, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "BLS Census of Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "CDC/NIOSH Commercial Fishing Safety", url: "https://www.cdc.gov/niosh/topics/fishing/" },
    ],
  },
  {
    id: "roofing-vs-electrical-work",
    category: "Occupations",
    headline: "Roofing vs. Electrical Work",
    verdict: "Roofing is about 6x more deadly than electrical work.",
    visualization: "bar",
    activities: [
      { name: "Roofing", value: 54, unit: "deaths per 100K workers" },
      { name: "Electrical Work", value: 8.4, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "BLS Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "OSHA Fall Protection Standards", url: "https://www.osha.gov/fall-protection" },
    ],
  },
  {
    id: "police-officer-vs-taxi-driver",
    category: "Occupations",
    headline: "Police Officer vs. Taxi Driver",
    verdict: "Taxi driving is actually more dangerous than policing.",
    visualization: "bar",
    activities: [
      { name: "Police Officer", value: 14, unit: "deaths per 100K workers" },
      { name: "Taxi Driver", value: 18, unit: "deaths per 100K workers", context: "Robbery-related homicide is a leading cause" },
    ],
    sources: [
      { label: "BLS Census of Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "FBI Law Enforcement Officers Killed & Assaulted", url: "https://ucr.fbi.gov/leoka" },
    ],
  },
  {
    id: "construction-vs-agriculture",
    category: "Occupations",
    headline: "Construction vs. Agriculture",
    verdict: "Farming is nearly twice as deadly as construction work.",
    visualization: "bar",
    activities: [
      { name: "Construction", value: 10, unit: "deaths per 100K workers" },
      { name: "Agriculture", value: 18, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "BLS Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "CDC/NIOSH Agricultural Safety", url: "https://www.cdc.gov/niosh/topics/aginjury/" },
    ],
  },
  {
    id: "mining-vs-oil-gas",
    category: "Occupations",
    headline: "Mining vs. Oil & Gas Drilling",
    verdict: "Oil and gas extraction is about 1.7x more deadly than mining.",
    visualization: "bar",
    activities: [
      { name: "Mining", value: 15, unit: "deaths per 100K workers" },
      { name: "Oil & Gas Drilling", value: 25, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "BLS Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "MSHA Mine Safety Data", url: "https://www.msha.gov/data-and-reports" },
    ],
  },
  {
    id: "firefighting-vs-military-peacetime",
    category: "Occupations",
    headline: "Firefighting vs. Military (Peacetime)",
    verdict: "Firefighting is slightly more dangerous than peacetime military service.",
    visualization: "bar",
    activities: [
      { name: "Firefighting", value: 6, unit: "deaths per 100K personnel" },
      { name: "Military (Peacetime)", value: 4, unit: "deaths per 100K personnel" },
    ],
    sources: [
      { label: "NFPA Firefighter Fatalities Report", url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/firefighter-fatalities-in-the-united-states" },
      { label: "DoD Casualty Statistics", url: "https://dcas.dmdc.osd.mil/dcas/app/summaryData" },
    ],
  },
  {
    id: "pizza-delivery-vs-police",
    category: "Occupations",
    headline: "Pizza Delivery vs. Police Officer",
    verdict: "Pizza delivery is over twice as deadly as being a police officer.",
    visualization: "number",
    activities: [
      { name: "Pizza Delivery Driver", value: 30, unit: "deaths per 100K workers", context: "Traffic accidents and robbery" },
      { name: "Police Officer", value: 14, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "BLS Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "FBI LEOKA Data", url: "https://ucr.fbi.gov/leoka" },
    ],
  },
  {
    id: "astronaut-vs-deep-sea-fisher",
    category: "Occupations",
    headline: "Astronaut vs. Deep-Sea Fisher",
    verdict: "Astronauts have a 3% career fatality rate; deep-sea fishers about 1%.",
    visualization: "bar",
    activities: [
      { name: "Astronaut", value: 3, unit: "% career fatality rate", context: "18 of ~600 astronauts killed in service" },
      { name: "Deep-Sea Fisher", value: 1, unit: "% career fatality rate", context: "Over a typical 20-year career" },
    ],
    sources: [
      { label: "NASA Astronaut Biographies", url: "https://www.nasa.gov/astronauts/biographies" },
      { label: "CDC/NIOSH Fishing Safety", url: "https://www.cdc.gov/niosh/topics/fishing/" },
    ],
  },
  {
    id: "us-president-vs-average-american",
    category: "Occupations",
    headline: "US President vs. Average American (Homicide)",
    verdict: "US Presidents have been assassinated at a rate 1800x the average American homicide rate.",
    visualization: "bubble",
    activities: [
      { name: "US President (assassination)", value: 9, unit: "% killed in office historically", context: "4 of 45 presidents assassinated" },
      { name: "Average American (homicide/year)", value: 0.005, unit: "% annual homicide rate" },
    ],
    sources: [
      { label: "Secret Service Historical Data", url: "https://www.secretservice.gov/about/history" },
      { label: "FBI Uniform Crime Report", url: "https://ucr.fbi.gov/" },
    ],
  },
  {
    id: "crab-fishing-vs-logging",
    category: "Occupations",
    headline: "Crab Fishing vs. Logging",
    verdict: "Crab fishing is about 60% more deadly than logging, the next most dangerous job.",
    visualization: "bar",
    activities: [
      { name: "Crab Fishing", value: 130, unit: "deaths per 100K workers" },
      { name: "Logging", value: 82, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "CDC/NIOSH Alaska Fishing Safety", url: "https://www.cdc.gov/niosh/topics/fishing/" },
      { label: "BLS Census of Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
    ],
  },
  {
    id: "truck-driver-vs-office-worker",
    category: "Occupations",
    headline: "Truck Driver vs. Office Worker",
    verdict: "Truck driving is about 43x more deadly than office work.",
    visualization: "bubble",
    activities: [
      { name: "Truck Driver", value: 26, unit: "deaths per 100K workers" },
      { name: "Office Worker", value: 0.6, unit: "deaths per 100K workers" },
    ],
    sources: [
      { label: "BLS Fatal Occupational Injuries", url: "https://www.bls.gov/iif/oshcfoi1.htm" },
      { label: "OSHA Office Safety", url: "https://www.osha.gov/office-safety" },
    ],
  },

  // ============================================================
  // TECHNOLOGY & MODERN LIFE (8)
  // ============================================================
  {
    id: "social-media-vs-smoking",
    category: "Technology & Modern Life",
    headline: "Social Isolation (Social Media) vs. Smoking",
    verdict: "Social isolation raises mortality risk by 26%, compared to 50% for smoking.",
    visualization: "bar",
    activities: [
      { name: "Social Isolation / Heavy Social Media", value: 26, unit: "% increased mortality risk", context: "Loneliness and isolation linked to social media overuse" },
      { name: "Smoking", value: 50, unit: "% increased mortality risk" },
    ],
    sources: [
      { label: "Holt-Lunstad et al. Meta-Analysis (PLOS Medicine)", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316" },
      { label: "CDC Smoking & Tobacco Use", url: "https://www.cdc.gov/tobacco/data_statistics/fact_sheets/health_effects/effects_cig_smoking/index.htm" },
    ],
  },
  {
    id: "sedentary-vs-active-lifestyle",
    category: "Technology & Modern Life",
    headline: "Sedentary Lifestyle vs. Active Lifestyle",
    verdict: "A sedentary lifestyle increases all-cause mortality by about 30%.",
    visualization: "bar",
    activities: [
      { name: "Sedentary Lifestyle", value: 30, unit: "% increased all-cause mortality" },
      { name: "Physically Active Lifestyle", value: 0, unit: "% increased all-cause mortality (baseline)" },
    ],
    sources: [
      { label: "WHO Physical Activity Guidelines", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity" },
      { label: "Lancet Physical Activity Series", url: "https://www.thelancet.com/series/physical-activity" },
    ],
  },
  {
    id: "ai-car-vs-teenage-driver",
    category: "Technology & Modern Life",
    headline: "AI Self-Driving Car vs. Teenage Driver",
    verdict: "Teenage drivers crash about 40x more often per mile than AI-driven cars.",
    visualization: "bubble",
    activities: [
      { name: "AI Self-Driving Car", value: 0.2, unit: "accidents per million miles" },
      { name: "Teenage Driver", value: 8.3, unit: "accidents per million miles" },
    ],
    sources: [
      { label: "Waymo Safety Data", url: "https://waymo.com/safety/" },
      { label: "NHTSA Young Driver Safety", url: "https://www.nhtsa.gov/road-safety/teen-driving" },
    ],
  },
  {
    id: "nuclear-vs-coal-power",
    category: "Technology & Modern Life",
    headline: "Nuclear Power vs. Coal Power",
    verdict: "Coal power kills about 820x more people per unit of energy than nuclear.",
    visualization: "bubble",
    activities: [
      { name: "Nuclear Power", value: 0.03, unit: "deaths per TWh", context: "Including Chernobyl and Fukushima" },
      { name: "Coal Power", value: 24.6, unit: "deaths per TWh", context: "Air pollution and mining accidents" },
    ],
    sources: [
      { label: "Our World in Data - Energy Safety", url: "https://ourworldindata.org/safest-sources-of-energy" },
      { label: "Lancet Energy & Mortality Study", url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(07)61253-7/fulltext" },
    ],
  },
  {
    id: "5g-towers-vs-microwave-ovens",
    category: "Technology & Modern Life",
    headline: "5G Cell Towers vs. Microwave Ovens (Radiation)",
    verdict: "Your microwave oven leaks 5,000x more radiation than a nearby 5G tower.",
    visualization: "number",
    activities: [
      { name: "5G Cell Tower (at ground level)", value: 0.001, unit: "microwatts per cm²" },
      { name: "Microwave Oven (at 5 cm from door)", value: 5, unit: "microwatts per cm²", context: "FDA limit is 5,000 µW/cm²" },
    ],
    sources: [
      { label: "FCC RF Safety FAQ", url: "https://www.fcc.gov/consumers/guides/wireless-devices-and-health-concerns" },
      { label: "FDA Microwave Oven Radiation", url: "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-oven-radiation" },
    ],
  },
  {
    id: "ev-battery-fire-vs-gas-car-fire",
    category: "Technology & Modern Life",
    headline: "EV Battery Fire vs. Gas Car Fire",
    verdict: "Gas cars catch fire 60x more often per vehicle than electric vehicles.",
    visualization: "bubble",
    activities: [
      { name: "Electric Vehicle (lithium battery)", value: 25, unit: "fires per 100K vehicles" },
      { name: "Gas-Powered Car", value: 1500, unit: "fires per 100K vehicles" },
    ],
    sources: [
      { label: "AutoInsuranceEZ EV Fire Study", url: "https://www.autoinsuranceez.com/gas-vs-electric-car-fires/" },
      { label: "NFPA Vehicle Fire Report", url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/highway-vehicle-fires" },
    ],
  },
  {
    id: "robot-surgery-vs-traditional",
    category: "Technology & Modern Life",
    headline: "Robot-Assisted Surgery vs. Traditional Surgery",
    verdict: "Robot-assisted surgery has a lower complication rate than traditional open surgery.",
    visualization: "bar",
    activities: [
      { name: "Robot-Assisted Surgery", value: 5, unit: "% complication rate" },
      { name: "Traditional Open Surgery", value: 9, unit: "% complication rate" },
    ],
    sources: [
      { label: "JAMA Surgery Robotic vs Open", url: "https://jamanetwork.com/journals/jamasurgery" },
      { label: "Annals of Surgery Meta-Analysis", url: "https://journals.lww.com/annalsofsurgery" },
    ],
  },
  {
    id: "space-tourism-vs-commercial-aviation",
    category: "Technology & Modern Life",
    headline: "Space Tourism vs. Commercial Aviation",
    verdict: "Space tourism is roughly 110 million times more dangerous per flight than commercial aviation.",
    visualization: "number",
    activities: [
      { name: "Space Tourism", value: 1, unit: "death per 100 flights", context: "Based on early spaceflight fatality rates" },
      { name: "Commercial Aviation", value: 0.000009, unit: "death per 100 flights", context: "About 1 in 11 million flights" },
    ],
    sources: [
      { label: "MIT Technology Review Space Tourism Safety", url: "https://www.technologyreview.com/" },
      { label: "Aviation Safety Network", url: "https://aviation-safety.net/statistics/" },
    ],
  },
];
