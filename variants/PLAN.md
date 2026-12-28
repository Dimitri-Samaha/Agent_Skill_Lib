# Specialised skills plan

Coverage plan for growing the catalog (DECISIONS: specialised skills + new big domains). Each run takes unchecked lines, writes them, builds, audits and ticks them here.

- `[ ]` to do, `[x]` done.
- `(P)` = a new broad skill (folder in `skills/<id>/`). Everything else is a specialised skill in `variants/<parent>.json`.
- Format: `id`: Name ← parent.

## Run 3 (2026-12-22): 8 new domains + specialised skills, one subagent per group (done: 202 skills, catalog 412 → 614)

### Agent 1: Transport & Logistics, Aviation & Maritime (new domains)
- [x] (P) `professional-driver`: Professional Driver (truck, van, bus)
- [x] `delivery-courier`: Delivery Driver & Courier ← professional-driver
- [x] `taxi-rideshare-driver`: Taxi & Rideshare Driver ← professional-driver
- [x] `bus-coach-driver`: Bus & Coach Driver ← professional-driver
- [x] (P) `transport-dispatcher`: Transport Planner & Dispatcher
- [x] `fleet-manager`: Fleet Manager ← transport-dispatcher
- [x] `freight-forwarder`: Freight Forwarder ← transport-dispatcher
- [x] `last-mile-delivery-manager`: Last-Mile Delivery Manager ← transport-dispatcher
- [x] `moving-company-owner`: Removals & Moving Company Owner ← transport-dispatcher
- [x] (P) `pilot`: Pilot (student to commercial)
- [x] `student-pilot`: Student Pilot ← pilot
- [x] `drone-pilot`: Drone Pilot ← pilot
- [x] `flight-attendant`: Flight Attendant & Cabin Crew ← pilot
- [x] `aircraft-maintenance-technician`: Aircraft Maintenance Technician ← pilot
- [x] (P) `seafarer-ship-officer`: Seafarer & Ship Officer
- [x] `marine-engineer-officer`: Marine Engineer Officer ← seafarer-ship-officer
- [x] `yacht-crew`: Superyacht & Yacht Crew ← seafarer-ship-officer
- [x] `port-operations`: Port & Harbour Operations ← seafarer-ship-officer

### Agent 2: Emergency Services & Safety, Manufacturing & Production (new domains)
- [x] (P) `firefighter`: Firefighter
- [x] `wildland-firefighter`: Wildland Firefighter ← firefighter
- [x] `volunteer-firefighter`: Volunteer & Retained Firefighter ← firefighter
- [x] `fire-safety-officer`: Fire Safety Officer & Inspector ← firefighter
- [x] (P) `paramedic-emt`: Paramedic & EMT
- [x] `emergency-dispatcher`: Emergency Call Dispatcher ← paramedic-emt
- [x] `lifeguard`: Lifeguard ← paramedic-emt
- [x] `first-aid-trainer`: First Aid Trainer ← paramedic-emt
- [x] (P) `security-officer`: Security Officer & Guard
- [x] `event-security-manager`: Event Security Manager ← security-officer
- [x] `police-officer`: Police Officer (reports, community, exams) ← security-officer
- [x] `emergency-planning-officer`: Emergency Planning Officer ← security-officer
- [x] (P) `production-supervisor`: Production Supervisor & Shift Leader
- [x] `plant-manager`: Plant Manager ← production-supervisor
- [x] `food-production-supervisor`: Food Production Supervisor ← production-supervisor
- [x] `maintenance-planner`: Maintenance Planner & Scheduler ← production-supervisor
- [x] (P) `machine-operator`: Machine & Production Line Operator
- [x] `cnc-machinist`: CNC Machinist & Programmer ← machine-operator
- [x] `quality-inspector`: Quality Inspector ← machine-operator
- [x] `packaging-line-lead`: Packaging Line Lead ← machine-operator

### Agent 3: Performing Arts, Libraries, Museums & Heritage (new domains)
- [x] (P) `actor`: Actor (stage and screen)
- [x] `voice-actor`: Voice Actor ← actor
- [x] `stand-up-comedian`: Stand-up Comedian ← actor
- [x] `singer-performer`: Singer & Vocal Performer ← actor
- [x] `magician-entertainer`: Magician & Children's Entertainer ← actor
- [x] (P) `dancer`: Dancer
- [x] `choreographer`: Choreographer ← dancer
- [x] `dance-studio-owner`: Dance Teacher & Studio Owner ← dancer
- [x] (P) `theatre-maker`: Theatre Director & Producer
- [x] `stage-manager`: Stage Manager ← theatre-maker
- [x] `drama-teacher`: Drama Teacher ← theatre-maker
- [x] `community-theatre-organizer`: Community & Amateur Theatre Organizer ← theatre-maker
- [x] (P) `librarian`: Librarian
- [x] `school-librarian`: School Librarian ← librarian
- [x] `archivist`: Archivist & Records Manager ← librarian
- [x] (P) `museum-curator`: Museum Curator
- [x] `museum-educator`: Museum Educator ← museum-curator
- [x] `gallery-owner`: Art Gallery Owner ← museum-curator
- [x] `heritage-site-manager`: Heritage Site Manager ← museum-curator

### Agent 4: Environment & Conservation, Faith & Spiritual Care (new domains)
- [x] (P) `environmental-consultant`: Environmental Consultant
- [x] `environmental-impact-assessor`: Environmental Impact Assessor ← environmental-consultant
- [x] `waste-recycling-manager`: Waste & Recycling Manager ← environmental-consultant
- [x] `environmental-compliance-officer`: Environmental Compliance Officer ← environmental-consultant
- [x] (P) `ecologist`: Ecologist & Field Biologist
- [x] `wildlife-biologist`: Wildlife Biologist ← ecologist
- [x] `arborist`: Arborist & Tree Surgeon ← ecologist
- [x] `forester`: Forester ← ecologist
- [x] `marine-conservationist`: Marine Conservationist ← ecologist
- [x] (P) `park-ranger`: Park Ranger
- [x] `environmental-educator`: Environmental Educator ← park-ranger
- [x] `conservation-volunteer-leader`: Conservation Volunteer Leader ← park-ranger
- [x] (P) `faith-leader`: Faith Leader (pastor, priest, imam, rabbi and others)
- [x] `youth-ministry-leader`: Youth Ministry Leader ← faith-leader
- [x] `faith-community-administrator`: Faith Community Administrator ← faith-leader
- [x] `religious-education-teacher`: Religious Education Teacher ← faith-leader
- [x] (P) `chaplain`: Chaplain
- [x] `hospital-chaplain`: Hospital & Hospice Chaplain ← chaplain
- [x] `bereavement-support-volunteer`: Bereavement Support Volunteer ← chaplain

### Agent 5: Health, Science, Education, Students
- [x] `icu-critical-care-nurse`: ICU & Critical Care Nurse ← nurse
- [x] `mental-health-nurse`: Mental Health Nurse ← nurse
- [x] `care-aide`: Care Aide & Nursing Assistant ← nurse
- [x] `clinical-dietitian`: Clinical Dietitian (hospital) ← dietitian
- [x] `group-fitness-instructor`: Group Fitness Instructor ← personal-trainer
- [x] `senior-fitness-trainer`: Senior Fitness Trainer ← personal-trainer
- [x] `online-fitness-coach`: Online Fitness Coach ← personal-trainer
- [x] `sports-physiotherapist`: Sports Physiotherapist ← physiotherapist
- [x] `chiropractor`: Chiropractor ← physiotherapist
- [x] `art-therapist`: Art Therapist ← psychologist-practitioner
- [x] `addiction-counselor`: Addiction Counselor ← psychologist-practitioner
- [x] `equine-veterinarian`: Equine Veterinarian ← veterinarian-practice
- [x] (P) `pharmacist`: Pharmacist (community and hospital)
- [x] `pharmacy-technician`: Pharmacy Technician ← pharmacist
- [x] (P) `dentist`: Dentist (practice)
- [x] `dental-hygienist`: Dental Hygienist ← dentist
- [x] `analytical-chemist`: Analytical Chemist ← lab-scientist
- [x] `systematic-review-researcher`: Systematic Review Researcher ← researcher-academic
- [x] `agronomist`: Agronomist & Crop Advisor ← farmer-agriculture
- [x] `circular-economy-consultant`: Circular Economy Consultant ← sustainability-consultant
- [x] `art-teacher`: Art Teacher ← teacher
- [x] `physical-education-teacher`: Physical Education Teacher ← teacher
- [x] `history-teacher`: History Teacher ← teacher
- [x] `graduate-teaching-assistant`: Graduate Teaching Assistant ← university-lecturer
- [x] `sales-trainer`: Sales Trainer ← corporate-trainer
- [x] `statistics-student`: Statistics Student ← math-student
- [x] `chemistry-student`: Chemistry Student ← physics-chemistry-student
- [x] `dental-student`: Dental Student ← medical-student
- [x] `political-science-student`: Political Science Student ← history-geography-student
- [x] `creative-writing-student`: Creative Writing Student ← literature-student
- [x] `accounting-student`: Accounting Student (and CPA/ACCA exams) ← economics-student
- [x] `architecture-student`: Architecture Student ← engineering-student
- [x] `middle-school-student`: Middle School Student ← kids-homework-helper
- [x] `italian-learner`: Learn Italian ← foreign-language-learner
- [x] `portuguese-learner`: Learn Portuguese ← foreign-language-learner

### Agent 6: Software & IT, Data, Business, Finance, Sales & Marketing, Legal, HR
- [x] `vue-angular-developer`: Vue & Angular Developer ← frontend-developer
- [x] `java-spring-developer`: Java & Spring Developer ← backend-developer
- [x] `dotnet-developer`: .NET & C# Developer ← backend-developer
- [x] `php-laravel-developer`: PHP & Laravel Developer ← backend-developer
- [x] `azure-cloud-engineer`: Azure Cloud Engineer ← devops-cloud-engineer
- [x] `privacy-gdpr-officer`: Privacy & GDPR Officer ← cybersecurity-analyst
- [x] `apple-device-admin`: Mac & Apple Device Admin ← it-support-technician
- [x] `android-kotlin-developer`: Android & Kotlin Developer ← mobile-app-developer
- [x] `react-native-developer`: React Native Developer ← mobile-app-developer
- [x] `godot-developer`: Godot Game Developer ← game-developer
- [x] `bubble-app-builder`: Bubble No-Code App Builder ← no-code-builder
- [x] `mobile-app-tester`: Mobile App Tester ← qa-tester
- [x] `data-engineer`: Data Engineer ← data-scientist
- [x] `tableau-developer`: Tableau Developer ← data-analyst
- [x] `financial-modeler`: Financial Modeling in Excel ← excel-power-user
- [x] `franchise-owner`: Franchise Owner ← entrepreneur-founder
- [x] `social-enterprise-founder`: Social Enterprise Founder ← entrepreneur-founder
- [x] `it-project-manager`: IT Project Manager ← project-manager
- [x] `ai-product-manager`: AI Product Manager ← product-manager
- [x] `remote-team-manager`: Remote Team Manager ← team-manager
- [x] `demand-planner`: Demand Planner ← supply-chain-planner
- [x] `startup-cfo`: Startup & Fractional CFO ← fpa-analyst
- [x] `saas-pricing-strategist`: SaaS Pricing Strategist ← pricing-strategist
- [x] `insurance-broker`: Insurance Broker ← insurance-agent
- [x] `fraud-analyst`: Fraud Analyst ← risk-analyst
- [x] `technical-writer`: Technical Writer ← copywriter
- [x] `content-marketing-manager`: Content Marketing Manager ← marketing-manager
- [x] `affiliate-marketer`: Affiliate Marketer ← marketing-manager
- [x] `technical-seo-specialist`: Technical SEO Specialist ← seo-specialist
- [x] `presales-solution-engineer`: Pre-sales Solution Engineer ← sales-representative
- [x] `customer-onboarding-specialist`: Customer Onboarding Specialist ← customer-success-manager
- [x] `corporate-paralegal`: Corporate Paralegal ← legal-assistant
- [x] `solo-practice-lawyer`: Solo & Small Firm Lawyer ← legal-assistant
- [x] `compensation-benefits-specialist`: Compensation & Benefits Specialist ← hr-generalist
- [x] `hr-business-partner`: HR Business Partner ← hr-generalist
- [x] `executive-search-consultant`: Executive Search Consultant ← recruiter

### Agent 7: Creative, Gaming, Hobbies, Sports, Personal, Seniors
- [x] `real-estate-photographer`: Real Estate Photographer ← photographer
- [x] `portrait-photographer`: Portrait & Family Photographer ← photographer
- [x] `wedding-videographer`: Wedding Videographer ← filmmaker-video-editor
- [x] `dj`: DJ ← musician-songwriter
- [x] `memoir-writer`: Memoir & Life Story Writer ← writer-author
- [x] `ghostwriter`: Ghostwriter ← writer-author
- [x] `motion-graphics-designer`: Motion Graphics Designer ← 3d-artist-animator
- [x] `fashion-brand-founder`: Fashion Brand Founder ← fashion-designer
- [x] `book-cover-designer`: Book Cover Designer ← graphic-designer
- [x] `vtuber`: VTuber ← game-streamer
- [x] `chess-coach`: Chess Coach ← chess-player
- [x] `esports-tournament-organizer`: Esports Tournament Organizer ← esports-team-manager
- [x] `grand-strategy-gamer`: Grand Strategy & 4X Gamer ← strategy-gamer
- [x] `bbq-grill-master`: BBQ & Grill Master ← home-cook
- [x] `meal-prep-cook`: Meal Prep Cook ← home-cook
- [x] `sewing-hobbyist`: Sewing at Home ← crafts-maker
- [x] `model-kit-builder`: Model Kit & Miniature Painter ← crafts-maker
- [x] `horse-owner`: Horse Owner & Rider ← pet-owner
- [x] `book-club-host`: Book Club Host ← book-lover-reader
- [x] `birdwatcher`: Birdwatcher ← outdoor-adventurer
- [x] `thru-hiker`: Long-Distance & Thru-Hiker ← outdoor-adventurer
- [x] `sports-referee`: Sports Referee & Official ← team-sports-coach
- [x] `international-student-abroad`: International Student Abroad ← newcomer-abroad
- [x] `expat-family`: Expat Family ← newcomer-abroad
- [x] `veteran-civilian-transition`: Veteran Moving to Civilian Work ← job-seeker
- [x] `return-to-work-parent`: Parent Returning to Work ← job-seeker
- [x] `single-parent`: Single Parent ← parent-helper
- [x] `foster-adoptive-parent`: Foster & Adoptive Parent ← parent-helper
- [x] `couple-finances`: Couple Money Planner ← personal-budget
- [x] `first-home-buyer`: First-Time Home Buyer ← personal-budget
- [x] `living-alone-senior`: Living Alone, Safely and Happily ← senior-daily-organizer
- [x] `long-distance-caregiver`: Long-Distance Caregiver ← family-caregiver

### Agent 8: Trades, Local Services, Hospitality, Public, Real Estate, Nonprofit, Administration, Communication
- [x] `landscaper`: Landscaper & Garden Maintenance ← tradesperson
- [x] `tiler`: Tiler ← tradesperson
- [x] `locksmith`: Locksmith ← tradesperson
- [x] `bricklayer-mason`: Bricklayer & Mason ← tradesperson
- [x] `appliance-repair-technician`: Appliance Repair Technician ← maintenance-technician
- [x] `hairdresser-stylist`: Hairdresser & Stylist ← beauty-salon-owner
- [x] `makeup-artist`: Makeup Artist ← beauty-salon-owner
- [x] `esthetician`: Esthetician & Skincare Therapist ← beauty-salon-owner
- [x] `house-cleaner`: House Cleaner (self-employed) ← cleaning-business-owner
- [x] `motorcycle-instructor`: Motorcycle Instructor ← driving-instructor
- [x] `daycare-owner`: Daycare Owner ← childcare-provider
- [x] `hotel-front-desk-agent`: Hotel Front Desk Agent ← hotel-host
- [x] `bed-and-breakfast-owner`: Bed & Breakfast Owner ← hotel-host
- [x] `sommelier`: Sommelier & Wine Service ← restaurant-manager
- [x] `private-chef`: Private Chef ← chef-kitchen
- [x] `festival-organizer`: Festival Organizer ← event-planner
- [x] `adventure-tour-operator`: Adventure Tour Operator ← tour-guide
- [x] `transport-planner`: Transport Planner (public sector) ← urban-planner
- [x] `hoa-community-manager`: HOA & Building Community Manager ← property-manager
- [x] `foundation-program-officer`: Foundation Program Officer ← grant-writer
- [x] `refugee-support-worker`: Refugee & Migrant Support Worker ← social-worker
- [x] `executive-assistant`: Executive Assistant ← receptionist
- [x] `speechwriter`: Speechwriter ← public-speaker

## Run 4 (2026-12-22): 6 new domains + specialised skills, one subagent per group (done: 195 skills, catalog 614 → 809)

### Agent 1: Utilities & Telecom, Mining & Energy (new domains)
- [x] (P) `power-lineworker`: Power Lineworker & Electrical Field Technician
- [x] `substation-technician`: Substation Technician ← power-lineworker
- [x] `smart-meter-installer`: Smart Meter Installer ← power-lineworker
- [x] (P) `telecom-field-technician`: Telecom Field Technician
- [x] `fiber-optic-technician`: Fiber Optic Splicer & Installer ← telecom-field-technician
- [x] `cell-tower-technician`: Cell Tower Technician ← telecom-field-technician
- [x] (P) `water-treatment-operator`: Water Treatment Operator
- [x] `wastewater-operator`: Wastewater Treatment Operator ← water-treatment-operator
- [x] (P) `mine-site-supervisor`: Mine & Quarry Site Supervisor
- [x] `quarry-manager`: Quarry Manager ← mine-site-supervisor
- [x] `mine-safety-officer`: Mine Safety Officer ← mine-site-supervisor
- [x] `mining-geologist`: Mining & Exploration Geologist ← mine-site-supervisor
- [x] (P) `renewable-energy-technician`: Renewable Energy Technician
- [x] `wind-turbine-technician`: Wind Turbine Technician ← renewable-energy-technician
- [x] `solar-farm-technician`: Solar Farm O&M Technician ← renewable-energy-technician
- [x] `battery-storage-technician`: Battery Storage Technician ← renewable-energy-technician
- [x] (P) `oil-gas-field-operator`: Oil & Gas Field Operator
- [x] `offshore-platform-worker`: Offshore Platform Worker ← oil-gas-field-operator

### Agent 2: Military & Defence, Funeral & Ceremony Services (new domains)
- [x] (P) `service-member`: Military Service Member (careers, admin, exams)
- [x] `military-officer-candidate`: Military Officer Candidate ← service-member
- [x] `reservist`: Reservist & National Guard Member ← service-member
- [x] `military-spouse`: Military Spouse & Family ← service-member
- [x] (P) `defence-industry-professional`: Defence Industry Professional
- [x] `defence-contracts-manager`: Defence Contracts Manager ← defence-industry-professional
- [x] `export-control-officer`: Export Control & Trade Compliance Officer ← defence-industry-professional
- [x] (P) `funeral-director`: Funeral Director
- [x] `funeral-home-administrator`: Funeral Home Administrator ← funeral-director
- [x] `cemetery-crematorium-manager`: Cemetery & Crematorium Manager ← funeral-director
- [x] `family-funeral-planner`: Planning a Funeral for a Loved One ← funeral-director
- [x] (P) `celebrant`: Celebrant & Officiant
- [x] `wedding-officiant`: Wedding Officiant ← celebrant
- [x] `eulogy-writer`: Eulogy & Tribute Writer ← celebrant
- [x] `naming-ceremony-celebrant`: Naming & Life Event Celebrant ← celebrant

### Agent 3: Disability & Inclusion, Retail (new domains)
- [x] (P) `disability-support-worker`: Disability Support Worker
- [x] `autism-support-worker`: Autism Support Worker ← disability-support-worker
- [x] `learning-disability-support`: Learning Disability Support Worker ← disability-support-worker
- [x] `personal-care-assistant`: Personal Assistant to a Disabled Person ← disability-support-worker
- [x] (P) `living-with-disability`: Living with a Disability (daily life helper)
- [x] `accessible-travel-planner`: Accessible Travel Planner ← living-with-disability
- [x] `workplace-adjustments-helper`: Workplace Adjustments Helper ← living-with-disability
- [x] `blind-low-vision-tech`: Tech for Blind & Low Vision Users ← living-with-disability
- [x] (P) `sign-language-interpreter`: Sign Language Interpreter
- [x] (P) `store-manager`: Store Manager
- [x] `supermarket-manager`: Supermarket Manager ← store-manager
- [x] `visual-merchandiser`: Visual Merchandiser ← store-manager
- [x] `retail-district-manager`: Retail Area & District Manager ← store-manager
- [x] `stock-controller`: Retail Stock Controller ← store-manager
- [x] `convenience-store-owner`: Convenience Store Owner ← store-manager
- [x] (P) `retail-buyer`: Retail Buyer
- [x] `fashion-buyer`: Fashion Buyer ← retail-buyer
- [x] `merchandise-planner`: Merchandise Planner & Allocator ← retail-buyer

### Agent 4: Software & IT, Data, Engineering, Architecture
- [x] `rust-developer`: Rust Developer ← backend-developer
- [x] `go-developer`: Go Developer ← backend-developer
- [x] `ruby-rails-developer`: Ruby on Rails Developer ← backend-developer
- [x] `blockchain-developer`: Blockchain & Smart Contract Developer ← backend-developer
- [x] `salesforce-admin`: Salesforce Administrator ← no-code-builder
- [x] `servicenow-admin`: ServiceNow Administrator ← it-support-technician
- [x] `sap-consultant`: SAP Consultant ← business-consultant
- [x] `odoo-erp-implementer`: ERP Implementer (Odoo and others) ← business-consultant
- [x] `embedded-firmware-engineer`: Embedded Firmware Engineer ← electrical-engineer
- [x] `ar-vr-developer`: AR & VR Developer ← game-developer
- [x] `roblox-creator`: Roblox Game Creator ← game-developer
- [x] `cloud-finops-analyst`: Cloud FinOps Analyst ← devops-cloud-engineer
- [x] `analytics-engineer`: Analytics Engineer (dbt) ← data-analyst
- [x] `looker-developer`: Looker & Looker Studio Developer ← data-analyst
- [x] `sports-data-analyst`: Sports Data Analyst ← data-analyst
- [x] `survey-analyst`: Survey & Market Research Analyst ← data-scientist
- [x] `actuarial-analyst`: Actuarial Analyst ← risk-analyst
- [x] `aerospace-engineer`: Aerospace Engineer ← mechanical-engineer
- [x] `naval-architect`: Naval Architect ← mechanical-engineer
- [x] `acoustics-engineer`: Acoustics & Noise Engineer ← mechanical-engineer
- [x] `biomedical-engineer`: Biomedical & Medical Device Engineer ← mechanical-engineer
- [x] `mechatronics-engineer`: Mechatronics Engineer ← automation-plc-engineer
- [x] `railway-engineer`: Railway Engineer ← civil-structural-engineer
- [x] `land-surveyor`: Land Surveyor & Geomatics ← civil-structural-engineer
- [x] `rf-telecom-engineer`: RF & Telecom Engineer ← electrical-engineer
- [x] `passive-house-designer`: Passive House & Low-Energy Designer ← architect
- [x] `heritage-restoration-architect`: Heritage & Restoration Architect ← architect
- [x] `parametric-designer`: Parametric & Computational Designer ← architect
- [x] `lighting-designer`: Lighting Designer ← interior-designer
- [x] `construction-planner-scheduler`: Construction Planner & Scheduler ← construction-manager
- [x] `building-inspector`: Building Inspector & Surveyor ← construction-manager

### Agent 5: Health, Education, Students
- [x] (P) `radiographer`: Radiographer & Imaging Technologist
- [x] `sonographer`: Sonographer ← radiographer
- [x] `mri-technologist`: MRI Technologist ← radiographer
- [x] (P) `optometrist`: Optometrist
- [x] `dispensing-optician`: Dispensing Optician ← optometrist
- [x] `podiatrist`: Podiatrist ← physiotherapist
- [x] `audiologist`: Audiologist ← physiotherapist
- [x] `medical-coder`: Medical Coder & Billing Specialist ← medical-office-assistant
- [x] `hospital-administrator`: Hospital & Clinic Administrator ← medical-office-assistant
- [x] `public-health-nurse`: Public Health & Community Nurse ← nurse
- [x] `montessori-teacher`: Montessori Teacher ← teacher
- [x] `adult-education-teacher`: Adult Education Teacher ← teacher
- [x] `coding-teacher`: Coding & Computer Science Teacher ← teacher
- [x] `school-principal`: School Principal & Head Teacher ← teacher
- [x] `kids-english-teacher`: English Teacher for Kids ← language-teacher
- [x] `gre-gmat-candidate`: GRE & GMAT Candidate ← math-student
- [x] `lsat-candidate`: LSAT & Law School Admissions Candidate ← law-student
- [x] `mcat-candidate`: MCAT & Medical School Admissions Candidate ← biology-student
- [x] `usmle-candidate`: USMLE & Medical Licensing Exam Candidate ← medical-student
- [x] `hindi-learner`: Learn Hindi ← foreign-language-learner
- [x] `turkish-learner`: Learn Turkish ← foreign-language-learner
- [x] `russian-learner`: Learn Russian ← foreign-language-learner
- [x] `dutch-learner`: Learn Dutch ← foreign-language-learner
- [x] `swedish-learner`: Learn Swedish ← foreign-language-learner
- [x] `polish-learner`: Learn Polish ← foreign-language-learner
- [x] `greek-learner`: Learn Greek ← foreign-language-learner
- [x] `hebrew-learner`: Learn Hebrew ← foreign-language-learner
- [x] `vietnamese-learner`: Learn Vietnamese ← foreign-language-learner
- [x] `swahili-learner`: Learn Swahili ← foreign-language-learner

### Agent 6: Finance, Business, Sales & Marketing, Legal, HR, Communication, Administration
- [x] `bank-branch-advisor`: Bank Branch Advisor ← insurance-agent
- [x] `mortgage-broker`: Mortgage Broker ← insurance-agent
- [x] `accounts-payable-clerk`: Accounts Payable Clerk ← accountant-bookkeeper
- [x] `credit-controller`: Credit Controller & Accounts Receivable ← accountant-bookkeeper
- [x] `forensic-accountant`: Forensic Accountant ← accountant-bookkeeper
- [x] `crypto-tax-record-keeper`: Crypto Tax Records Helper ← accountant-bookkeeper
- [x] `business-analyst`: Business Analyst ← project-manager
- [x] `chief-of-staff`: Chief of Staff ← team-manager
- [x] `family-business-successor`: Family Business Successor ← entrepreneur-founder
- [x] `customer-experience-manager`: Customer Experience Manager ← customer-success-manager
- [x] `influencer-marketing-manager`: Influencer Marketing Manager ← marketing-manager
- [x] `product-marketing-manager`: Product Marketing Manager ← marketing-manager
- [x] `event-marketing-manager`: Event Marketing Manager ← marketing-manager
- [x] `conversion-rate-optimizer`: Conversion Rate Optimizer ← marketing-manager
- [x] `field-sales-rep`: Field Sales Representative ← sales-representative
- [x] `pharmaceutical-sales-rep`: Pharmaceutical & Medical Sales Rep ← sales-representative
- [x] `court-interpreter`: Court & Legal Interpreter ← translator-localizer
- [x] `medical-interpreter`: Medical Interpreter ← translator-localizer
- [x] `ip-paralegal`: Intellectual Property Paralegal ← legal-assistant
- [x] `small-claims-helper`: Small Claims & Consumer Dispute Helper ← contract-helper
- [x] `divorce-paperwork-organizer`: Divorce & Separation Paperwork Organizer ← contract-helper
- [x] `hr-assistant`: HR Assistant & Coordinator ← hr-generalist
- [x] `inclusion-diversity-lead`: Inclusion & Diversity Lead ← hr-generalist
- [x] `employer-branding-specialist`: Employer Branding Specialist ← recruiter
- [x] `school-office-administrator`: School Office Administrator ← receptionist

### Agent 7: Creative, Gaming, Hobbies, Sports, Personal, Seniors
- [x] `calligrapher`: Calligrapher & Hand Lettering Artist ← artist-illustrator
- [x] `concept-artist`: Concept Artist ← artist-illustrator
- [x] `childrens-book-illustrator`: Children's Book Illustrator ← artist-illustrator
- [x] `ceramicist`: Ceramicist & Potter ← artist-illustrator
- [x] `jewelry-designer`: Jewelry Designer & Maker ← fashion-designer
- [x] `2d-animator`: 2D Animator ← 3d-artist-animator
- [x] `game-artist`: Game Artist (2D and 3D assets) ← 3d-artist-animator
- [x] `sports-video-game-player`: Sports Video Game Player ← competitive-pvp-gamer
- [x] `gacha-game-player`: Gacha & Mobile RPG Player ← mmo-rpg-player
- [x] `go-player`: Go (Baduk, Weiqi) Player ← chess-player
- [x] `esports-coach`: Esports Coach & Analyst ← esports-team-manager
- [x] `larp-organizer`: LARP & Live Game Organizer ← tabletop-game-master
- [x] `home-brewer`: Home Brewer (beer, cider, kombucha) ← home-cook
- [x] `coffee-enthusiast`: Home Barista & Coffee Lover ← home-cook
- [x] `photography-hobbyist`: Photography Hobbyist ← photographer
- [x] `permaculture-gardener`: Permaculture & Wildlife Gardener ← home-gardener
- [x] `bonsai-grower`: Bonsai Grower ← home-gardener
- [x] (P) `golfer`: Golfer
- [x] (P) `martial-artist`: Martial Artist
- [x] `surfer`: Surfer ← outdoor-adventurer
- [x] `scuba-diver`: Scuba Diver ← outdoor-adventurer
- [x] `kayaker`: Kayaker & Canoeist ← outdoor-adventurer
- [x] `mountain-biker`: Mountain Biker ← endurance-athlete
- [x] `apartment-hunter`: Apartment Hunter ← home-organizer
- [x] `new-pet-adopter`: New Pet Adopter ← pet-owner
- [x] `first-car-buyer`: First Car Buyer ← personal-budget
- [x] `college-application-parent`: Parent of a College Applicant ← parent-helper
- [x] `after-losing-a-partner`: After Losing a Partner (admin and support) ← senior-daily-organizer
- [x] `senior-scam-protection`: Scam Protection for Seniors ← senior-tech-helper
- [x] `senior-downsizing`: Downsizing in Later Life ← home-organizer

### Agent 8: Trades, Local Services, Hospitality, Public, Real Estate, Nonprofit, Science
- [x] `handyman`: Handyman & Odd-Job Pro ← tradesperson
- [x] `pest-control-technician`: Pest Control Technician ← tradesperson
- [x] `glazier`: Glazier & Window Fitter ← tradesperson
- [x] `pool-technician`: Pool & Spa Technician ← maintenance-technician
- [x] `auto-body-repairer`: Auto Body & Paint Repairer ← maintenance-technician
- [x] `bicycle-mechanic`: Bicycle Mechanic & Bike Shop ← maintenance-technician
- [x] `florist`: Florist ← event-planner
- [x] `dog-groomer`: Dog Groomer ← beauty-salon-owner
- [x] `personal-stylist`: Personal Stylist & Shopper ← beauty-salon-owner
- [x] `pet-sitter`: Pet Sitter & Dog Walker ← childcare-provider
- [x] `dry-cleaner`: Laundry & Dry Cleaning Business ← cleaning-business-owner
- [x] `hostel-owner`: Hostel Owner ← hotel-host
- [x] `housekeeping-supervisor`: Hotel Housekeeping Supervisor ← hotel-host
- [x] `event-venue-manager`: Event Venue Manager ← event-planner
- [x] `restaurant-opener`: Opening a Restaurant ← restaurant-manager
- [x] `brewery-taproom-owner`: Brewery & Taproom Owner ← restaurant-manager
- [x] `school-board-member`: School Board Member & Governor ← local-elected-official
- [x] `municipal-clerk`: Municipal Clerk & Council Officer ← civil-servant-policy
- [x] `housing-officer`: Public Housing Officer ← civil-servant-policy
- [x] `economic-development-officer`: Economic Development Officer ← urban-planner
- [x] `property-developer`: Property Developer (small projects) ← real-estate-agent
- [x] `letting-agent`: Letting & Rental Agent ← property-manager
- [x] `home-inspector`: Home Inspector ← property-manager
- [x] `charity-trustee`: Charity Trustee & Board Member ← nonprofit-manager
- [x] `food-bank-coordinator`: Food Bank Coordinator ← nonprofit-manager
- [x] `child-protection-worker`: Child Protection Social Worker ← social-worker
- [x] `geologist`: Geologist ← researcher-academic
- [x] `meteorologist`: Meteorologist & Weather Forecaster ← researcher-academic
- [x] `food-scientist`: Food Scientist & Technologist ← lab-scientist

## Run 5 (2026-12-24): 6 new domains + specialised skills, one subagent per group (done: 215 skills, catalog 809 → 1,024)

### Agent 1: Automotive Industry, Food & Beverage Industry (new domains)
- [x] (P) `car-dealership-manager`: Car Dealership Manager
- [x] `used-car-dealer`: Used Car Dealer ← car-dealership-manager
- [x] `car-rental-branch-manager`: Car Rental Branch Manager ← car-dealership-manager
- [x] (P) `automotive-service-advisor`: Automotive Service Advisor
- [x] `car-detailer`: Car Detailer & Valeting ← automotive-service-advisor
- [x] `tyre-shop-owner`: Tyre & Quick-Fit Shop Owner ← automotive-service-advisor
- [x] `auto-parts-specialist`: Auto Parts Specialist ← automotive-service-advisor
- [x] (P) `ev-technician`: EV & Hybrid Vehicle Technician
- [x] `ev-charging-installer`: EV Charging Installer ← ev-technician
- [x] `fleet-electrification-advisor`: Fleet Electrification Advisor ← ev-technician
- [x] (P) `food-brand-founder`: Food & Drink Brand Founder
- [x] `cottage-food-seller`: Home & Cottage Food Seller ← food-brand-founder
- [x] `artisan-food-producer`: Artisan Food Producer (chocolate, sauces, preserves) ← food-brand-founder
- [x] `farmers-market-vendor`: Farmers' Market Vendor ← food-brand-founder
- [x] (P) `food-safety-manager`: Food Safety Manager
- [x] `haccp-coordinator`: HACCP Coordinator ← food-safety-manager
- [x] `food-labelling-specialist`: Food Labelling Specialist ← food-safety-manager
- [x] `food-product-developer`: Food Product Developer ← food-safety-manager

### Agent 2: Sports & Fitness Business, Media & Broadcasting (new domains)
- [x] (P) `sports-club-manager`: Sports Club Manager
- [x] `youth-league-administrator`: Youth League Administrator ← sports-club-manager
- [x] `golf-club-manager`: Golf Club Manager ← sports-club-manager
- [x] `sports-marketing-manager`: Sports Marketing & Sponsorship Manager ← sports-club-manager
- [x] `sports-agent`: Sports Agent ← sports-club-manager
- [x] (P) `gym-owner`: Gym Owner
- [x] `boutique-fitness-studio-owner`: Boutique Fitness Studio Owner ← gym-owner
- [x] `climbing-gym-owner`: Climbing Gym Owner ← gym-owner
- [x] (P) `radio-host-producer`: Radio Host & Producer
- [x] `radio-station-manager`: Radio Station Manager ← radio-host-producer
- [x] `sports-commentator`: Sports Commentator ← radio-host-producer
- [x] `news-presenter`: News Presenter & Anchor ← radio-host-producer
- [x] (P) `tv-producer`: TV Producer
- [x] `video-journalist`: Video Journalist ← tv-producer
- [x] `live-stream-producer`: Live Event & Stream Producer ← tv-producer
- [x] `broadcast-engineer`: Broadcast Engineer ← tv-producer

### Agent 3: Animal Care & Welfare, Pharma & Biotech Industry (new domains)
- [x] (P) `animal-shelter-manager`: Animal Shelter & Rescue Manager
- [x] `dog-daycare-owner`: Dog Daycare & Boarding Owner ← animal-shelter-manager
- [x] `wildlife-rehabilitator`: Wildlife Rehabilitator ← animal-shelter-manager
- [x] `animal-welfare-inspector`: Animal Welfare Inspector ← animal-shelter-manager
- [x] `responsible-breeder`: Responsible Dog & Cat Breeder ← animal-shelter-manager
- [x] (P) `zookeeper`: Zookeeper
- [x] `aquarist`: Public Aquarium Aquarist ← zookeeper
- [x] `farm-sanctuary-manager`: Farm Animal Sanctuary Manager ← zookeeper
- [x] (P) `regulatory-affairs-specialist`: Regulatory Affairs Specialist
- [x] `pharmacovigilance-officer`: Pharmacovigilance Officer ← regulatory-affairs-specialist
- [x] `market-access-specialist`: Market Access & HTA Specialist ← regulatory-affairs-specialist
- [x] `medical-device-regulatory-specialist`: Medical Device Regulatory Specialist ← regulatory-affairs-specialist
- [x] (P) `medical-writer`: Medical Writer
- [x] `scientific-publications-writer`: Scientific Publications Writer ← medical-writer
- [x] `patient-information-writer`: Patient Information Writer ← medical-writer
- [x] `medical-education-writer`: Medical Education Writer ← medical-writer

### Agent 4: Software & IT, Data, Engineering, Architecture, Manufacturing
- [x] `cobol-mainframe-developer`: COBOL & Mainframe Developer ← backend-developer
- [x] `cpp-developer`: C & C++ Developer ← backend-developer
- [x] `python-automation-developer`: Python Automation Developer ← backend-developer
- [x] `browser-extension-developer`: Browser Extension Developer ← frontend-developer
- [x] `devsecops-engineer`: DevSecOps Engineer ← devops-cloud-engineer
- [x] `network-security-engineer`: Network Security Engineer ← cybersecurity-analyst
- [x] `cloud-security-engineer`: Cloud Security Engineer ← cybersecurity-analyst
- [x] `incident-responder`: Incident Responder (defensive) ← cybersecurity-analyst
- [x] `helpdesk-manager`: IT Helpdesk Manager ← it-support-technician
- [x] `power-platform-developer`: Power Apps & Power Automate Developer ← no-code-builder
- [x] `data-governance-manager`: Data Governance Manager ← data-analyst
- [x] `bi-manager`: Business Intelligence Manager ← data-analyst
- [x] `statistician`: Statistician ← data-scientist
- [x] `nlp-engineer`: NLP & Language AI Engineer ← data-scientist
- [x] `computer-vision-engineer`: Computer Vision Engineer ← data-scientist
- [x] `bridge-engineer`: Bridge Engineer ← civil-structural-engineer
- [x] `structural-steel-detailer`: Structural Steel Detailer ← civil-structural-engineer
- [x] `fire-protection-engineer`: Fire Protection Engineer ← mechanical-engineer
- [x] `piping-engineer`: Piping Engineer ← process-engineer
- [x] `corrosion-engineer`: Corrosion & Materials Engineer ← process-engineer
- [x] `reliability-engineer`: Reliability Engineer ← quality-manufacturing-engineer
- [x] `metrology-technician`: Metrology & Calibration Technician ← quality-manufacturing-engineer
- [x] `hardware-test-engineer`: Hardware Test Engineer ← electrical-engineer
- [x] `archviz-artist`: Architectural Visualisation Artist ← architect
- [x] `urban-designer`: Urban Designer ← architect
- [x] `exhibition-designer`: Exhibition & Stand Designer ← interior-designer
- [x] `furniture-designer`: Furniture Designer ← interior-designer
- [x] `injection-molding-technician`: Injection Molding Technician ← machine-operator
- [x] `additive-manufacturing-engineer`: Additive Manufacturing Engineer ← machine-operator
- [x] `textile-production-manager`: Textile & Garment Production Manager ← production-supervisor

### Agent 5: Health, Science
- [x] `occupational-health-nurse`: Occupational Health Nurse ← nurse
- [x] `school-nurse`: School Nurse ← nurse
- [x] `palliative-care-nurse`: Hospice & Palliative Care Nurse ← nurse
- [x] `lactation-consultant`: Lactation Consultant ← nurse
- [x] `doula`: Birth & Postpartum Doula ← nurse
- [x] `respiratory-therapist`: Respiratory Therapist ← physiotherapist
- [x] `exercise-physiologist`: Exercise Physiologist ← personal-trainer
- [x] `nutrition-coach`: Nutrition Coach ← dietitian
- [x] `veterinary-practice-manager`: Veterinary Practice Manager ← veterinarian-practice
- [x] `clinical-pharmacist`: Clinical Pharmacist ← pharmacist
- [x] `orthodontist`: Orthodontist ← dentist
- [x] `dental-practice-manager`: Dental Practice Manager ← dentist
- [x] `mammography-technologist`: Mammography Technologist ← radiographer
- [x] `ct-technologist`: CT Technologist ← radiographer
- [x] `physicist-researcher`: Physics Researcher ← researcher-academic
- [x] `astronomer`: Astronomer & Astrophysicist ← researcher-academic
- [x] `neuroscientist`: Neuroscientist ← researcher-academic
- [x] `science-communicator`: Science Communicator ← researcher-academic
- [x] `lab-manager`: Lab Manager ← lab-scientist
- [x] `plant-scientist`: Plant Scientist ← lab-scientist
- [x] `soil-scientist`: Soil Scientist ← farmer-agriculture
- [x] `aquaculture-farmer`: Aquaculture & Fish Farmer ← farmer-agriculture
- [x] `precision-agriculture-specialist`: Precision Agriculture Specialist ← farmer-agriculture
- [x] `esg-analyst`: ESG Analyst ← sustainability-consultant

### Agent 6: Education, Students, Coaching
- [x] `dyslexia-specialist-tutor`: Dyslexia Specialist Tutor ← teacher
- [x] `teacher-mentor`: Teacher Mentor & Coach ← teacher
- [x] `exam-marker`: Exam Marker & Moderator ← teacher
- [x] `stem-club-leader`: STEM Club Leader ← teacher
- [x] `academic-advisor`: Academic Advisor ← university-lecturer
- [x] `admissions-officer`: University Admissions Officer ← university-lecturer
- [x] `leadership-trainer`: Leadership Trainer ← corporate-trainer
- [x] `business-english-trainer`: Business English Trainer ← language-teacher
- [x] `language-school-owner`: Language School Owner ← language-teacher
- [x] `ib-diploma-student`: IB Diploma Student ← study-helper
- [x] `ap-exams-student`: AP Exams Student ← study-helper
- [x] `gcse-student`: GCSE Student ← study-helper
- [x] `baccalaureate-student`: French Baccalauréat Student ← study-helper
- [x] `music-student`: Music Student (exams and conservatoire) ← study-helper
- [x] `art-portfolio-student`: Art & Design Portfolio Student ← study-helper
- [x] `indonesian-learner`: Learn Indonesian ← foreign-language-learner
- [x] `thai-learner`: Learn Thai ← foreign-language-learner
- [x] `persian-learner`: Learn Persian (Farsi) ← foreign-language-learner
- [x] `ukrainian-learner`: Learn Ukrainian ← foreign-language-learner
- [x] `tagalog-learner`: Learn Tagalog (Filipino) ← foreign-language-learner
- [x] `bengali-learner`: Learn Bengali ← foreign-language-learner
- [x] `parenting-coach`: Parenting Coach ← life-coach
- [x] `financial-wellbeing-coach`: Financial Wellbeing Coach ← life-coach
- [x] `small-business-coach`: Small Business Coach ← life-coach
- [x] `mindfulness-teacher`: Mindfulness Teacher ← self-improvement
- [x] `accountability-coach`: Accountability Coach ← productivity-coach

### Agent 7: Business, Finance, Sales & Marketing, Communication, Legal, HR, Administration, Public
- [x] `management-consultant`: Management Consultant ← business-consultant
- [x] `change-manager`: Change Manager ← business-consultant
- [x] `program-manager`: Program Manager ← project-manager
- [x] `pmo-manager`: PMO Manager ← project-manager
- [x] `multichannel-marketplace-seller`: Multichannel Marketplace Seller ← ecommerce-seller
- [x] `subscription-box-founder`: Subscription Box Founder ← ecommerce-seller
- [x] `category-manager`: Category Manager ← supply-chain-planner
- [x] `logistics-analyst`: Logistics Analyst ← supply-chain-planner
- [x] `investor-relations-manager`: Investor Relations Manager ← fpa-analyst
- [x] `public-budget-analyst`: Public Sector Budget Analyst ← fpa-analyst
- [x] `nonprofit-finance-manager`: Nonprofit Finance Manager ← accountant-bookkeeper
- [x] `loan-officer`: Loan Officer ← risk-analyst
- [x] `telesales-agent`: Telesales Agent ← sales-representative
- [x] `trade-show-exhibitor`: Trade Show Exhibitor ← marketing-manager
- [x] `corporate-communications-manager`: Corporate Communications Manager ← pr-communications
- [x] `literary-translator`: Literary Translator ← translator-localizer
- [x] `localization-project-manager`: Localization Project Manager ← translator-localizer
- [x] `legal-operations-manager`: Legal Operations Manager ← legal-assistant
- [x] `employment-law-paralegal`: Employment Law Paralegal ← legal-assistant
- [x] `court-clerk`: Court Clerk ← legal-assistant
- [x] `workplace-wellbeing-lead`: Workplace Wellbeing Lead ← hr-generalist
- [x] `union-representative`: Union & Employee Representative ← hr-generalist
- [x] `healthcare-recruiter`: Healthcare Recruiter ← recruiter
- [x] `legal-secretary`: Legal Secretary ← receptionist
- [x] `policy-analyst`: Policy Analyst ← civil-servant-policy
- [x] `parliamentary-assistant`: Parliamentary & Elected Member Assistant ← local-elected-official

### Agent 8: Creative, Gaming, Hobbies, Sports, Personal, Seniors
- [x] `muralist`: Muralist & Street Artist ← artist-illustrator
- [x] `food-photographer`: Food Photographer ← photographer
- [x] `pet-photographer`: Pet Photographer ← photographer
- [x] `corporate-video-producer`: Corporate Video Producer ← filmmaker-video-editor
- [x] `media-composer`: Composer for Film, Games & Media ← musician-songwriter
- [x] `choir-director`: Choir Director ← musician-songwriter
- [x] `travel-writer`: Travel Writer ← writer-author
- [x] `content-writer-blogger`: Content Writer & Blogger ← writer-author
- [x] `food-blogger`: Food Blogger & Recipe Creator ← content-creator
- [x] `infographic-designer`: Infographic & Data Visual Designer ← graphic-designer
- [x] `service-designer`: Service Designer ← ux-ui-designer
- [x] `minecraft-server-admin`: Minecraft Server Admin ← mmo-rpg-player
- [x] `rhythm-game-player`: Rhythm Game Player ← competitive-pvp-gamer
- [x] `retro-gaming-enthusiast`: Retro Gaming Enthusiast ← strategy-gamer
- [x] `fermentation-hobbyist`: Fermentation Hobbyist ← home-cook
- [x] `quilter`: Quilter ← crafts-maker
- [x] `candle-soap-maker`: Candle & Soap Maker ← crafts-maker
- [x] `coin-stamp-collector`: Coin & Stamp Collector ← book-lover-reader
- [x] `amateur-radio-operator`: Amateur Radio Operator ← diy-home-improver
- [x] `rower`: Rower (indoor and on water) ← endurance-athlete
- [x] `padel-player`: Padel Player ← team-sports-coach
- [x] `bjj-practitioner`: Brazilian Jiu-Jitsu Practitioner ← martial-artist
- [x] `boxing-fitness`: Boxing for Fitness ← martial-artist
- [x] `golf-coach`: Golf Coach ← golfer
- [x] `wedding-speech-writer`: Wedding Speech Helper ← public-speaker
- [x] `expecting-parent`: Expecting Parent (pregnancy planning) ← parent-helper
- [x] `grandparents-raising-grandchildren`: Grandparents Raising Grandchildren ← parent-helper
- [x] `senior-driver`: Senior Driver Safety ← senior-daily-organizer
- [x] `living-with-hearing-loss`: Living with Hearing Loss ← senior-healthy-living

### Agent 9: Trades, Local Services, Hospitality, Real Estate, Nonprofit, and the newer domains
- [x] `kitchen-fitter`: Kitchen Fitter ← tradesperson
- [x] `drywall-plasterer`: Drywall Installer & Plasterer ← tradesperson
- [x] `flooring-installer`: Flooring Installer ← tradesperson
- [x] `chimney-sweep`: Chimney Sweep ← tradesperson
- [x] `cobbler-key-cutter`: Shoe Repair & Key Cutting Shop ← maintenance-technician
- [x] `cruise-ship-crew`: Cruise Ship Crew ← hotel-host
- [x] `glamping-site-owner`: Campsite & Glamping Owner ← hotel-host
- [x] `ghost-kitchen-operator`: Delivery-Only Kitchen Operator ← restaurant-manager
- [x] `commercial-property-manager`: Commercial Property Manager ← property-manager
- [x] `humanitarian-aid-worker`: Humanitarian Aid Worker ← nonprofit-manager
- [x] `ngo-program-manager`: NGO Program Manager ← nonprofit-manager
- [x] `advocacy-campaigner`: Advocacy Campaigner ← nonprofit-manager
- [x] `homeless-outreach-worker`: Homeless Outreach Worker ← social-worker
- [x] `domestic-abuse-support-worker`: Domestic Abuse Support Worker ← social-worker
- [x] `search-and-rescue-volunteer`: Search & Rescue Volunteer ← paramedic-emt
- [x] `ski-patroller`: Ski Patroller ← paramedic-emt
- [x] `loss-prevention-officer`: Loss Prevention Officer ← security-officer
- [x] `train-driver`: Train Driver ← professional-driver
- [x] `tow-truck-operator`: Tow Truck & Recovery Operator ← professional-driver
- [x] `airport-ground-handler`: Airport Ground Handler ← pilot
- [x] `circus-performer`: Circus & Aerial Performer ← dancer
- [x] `puppeteer`: Puppeteer ← actor
- [x] `theatre-lighting-technician`: Theatre Lighting & Sound Technician ← theatre-maker
- [x] `conservator-restorer`: Conservator & Restorer ← museum-curator
- [x] `worship-music-leader`: Worship Music Leader ← faith-leader
- [x] `interfaith-coordinator`: Interfaith Coordinator ← faith-leader
- [x] `military-chaplain`: Military Chaplain ← chaplain
- [x] `bookshop-owner`: Independent Bookshop Owner ← store-manager
- [x] `garden-centre-manager`: Garden Centre Manager ← store-manager
- [x] `adaptive-sports-participant`: Adaptive Sports & Para-Sport Participant ← living-with-disability

## Run 6 (2026-12-24): 4 new domains + specialised skills, one subagent per group (done: 101 skills, catalog 1,024 → 1,125)

### Agent 1: Publishing & Books Industry, Music Industry (new domains)
- [x] (P) `book-publisher`: Book Publisher (small and independent press)
- [x] `acquisitions-editor`: Acquisitions Editor ← book-publisher
- [x] `production-editor`: Production Editor ← book-publisher
- [x] `book-publicist`: Book Marketing & Publicity Manager ← book-publisher
- [x] `audiobook-producer`: Audiobook Producer ← book-publisher
- [x] (P) `literary-agent`: Literary Agent
- [x] `rights-manager`: Rights & Licensing Manager ← literary-agent
- [x] (P) `artist-manager`: Music Artist Manager
- [x] `indie-label-owner`: Independent Record Label Owner ← artist-manager
- [x] `music-publisher-sync`: Music Publishing & Sync Manager ← artist-manager
- [x] (P) `music-promoter`: Concert & Music Promoter
- [x] `tour-manager`: Tour Manager ← music-promoter
- [x] `music-venue-manager`: Live Music Venue Manager ← music-promoter
- [x] `booking-agent`: Booking Agent ← music-promoter

### Agent 2: Beauty & Cosmetics Industry, Care Homes & Social Care (new domains)
- [x] (P) `beauty-brand-founder`: Beauty & Skincare Brand Founder
- [x] `beauty-brand-marketer`: Beauty Brand Marketer ← beauty-brand-founder
- [x] `beauty-ecommerce-seller`: Beauty E-commerce Seller ← beauty-brand-founder
- [x] `private-label-cosmetics`: Private Label Cosmetics Business ← beauty-brand-founder
- [x] (P) `cosmetic-formulator`: Cosmetic Formulator & Chemist
- [x] `cosmetics-regulatory-specialist`: Cosmetics Regulatory Specialist ← cosmetic-formulator
- [x] `fragrance-developer`: Fragrance Developer ← cosmetic-formulator
- [x] (P) `care-home-manager`: Care Home Manager
- [x] `activities-coordinator`: Care Home Activities Coordinator ← care-home-manager
- [x] `dementia-care-lead`: Dementia Care Lead ← care-home-manager
- [x] `care-quality-lead`: Care Quality & Compliance Lead ← care-home-manager
- [x] (P) `home-care-agency-manager`: Home Care Agency Manager
- [x] `care-coordinator-scheduler`: Home Care Coordinator & Scheduler ← home-care-agency-manager
- [x] `care-staff-trainer`: Care Staff Trainer ← home-care-agency-manager

### Agent 3: Software & IT, Data, Engineering, Architecture, Manufacturing, Utilities, Mining, Automotive
- [x] `graphql-api-developer`: GraphQL API Developer ← backend-developer
- [x] `accessibility-qa-tester`: Accessibility QA Tester ← qa-tester
- [x] `game-qa-tester`: Game QA Tester ← qa-tester
- [x] `saas-support-engineer`: SaaS Technical Support Engineer ← it-support-technician
- [x] `windows-server-admin`: Windows Server Administrator ← it-support-technician
- [x] `marketing-mix-modeler`: Marketing Mix Modeler ← data-scientist
- [x] `web-analytics-specialist`: Web Analytics Specialist (GA4) ← data-analyst
- [x] `excel-trainer`: Excel Trainer ← excel-power-user
- [x] `heat-pump-designer`: Heat Pump System Designer ← energy-engineer
- [x] `battery-engineer`: Battery Systems Engineer ← electrical-engineer
- [x] `hydrogen-engineer`: Hydrogen Systems Engineer ← process-engineer
- [x] `packaging-engineer`: Packaging Engineer ← mechanical-engineer
- [x] `healthcare-architect`: Healthcare Architect ← architect
- [x] `welding-supervisor`: Welding Supervisor & Inspector ← production-supervisor
- [x] `telecom-network-planner`: Telecom Network Planner ← telecom-field-technician
- [x] `drill-rig-operator`: Drill Rig Operator (exploration and water wells) ← mine-site-supervisor
- [x] `motorcycle-dealer`: Motorcycle Dealer ← car-dealership-manager
- [x] `car-wash-owner`: Car Wash Owner ← automotive-service-advisor

### Agent 4: Health, Education, Students, Coaching, Libraries, Disability
- [x] `community-health-worker`: Community Health Worker ← nurse
- [x] `phlebotomist`: Phlebotomist ← nurse
- [x] `sleep-technologist`: Sleep Technologist ← nurse
- [x] `dental-nurse`: Dental Nurse & Assistant ← dentist
- [x] `pediatric-dentist`: Pediatric Dentist ← dentist
- [x] `boarding-houseparent`: Boarding School Houseparent ← teacher
- [x] `university-career-advisor`: University Careers Advisor ← university-lecturer
- [x] `online-language-tutor`: Online Language Tutor ← language-teacher
- [x] `phd-applicant`: PhD Applicant ← thesis-writer-student
- [x] `exchange-student`: Exchange & Erasmus Student ← study-helper
- [x] `czech-learner`: Learn Czech ← foreign-language-learner
- [x] `romanian-learner`: Learn Romanian ← foreign-language-learner
- [x] `hungarian-learner`: Learn Hungarian ← foreign-language-learner
- [x] `finnish-learner`: Learn Finnish ← foreign-language-learner
- [x] `norwegian-learner`: Learn Norwegian ← foreign-language-learner
- [x] `mental-performance-coach`: Mental Performance Coach ← life-coach
- [x] `library-assistant`: Library Assistant ← librarian
- [x] `assistive-technology-specialist`: Assistive Technology Specialist ← disability-support-worker

### Agent 5: Business, Finance, Sales & Marketing, Legal, HR, Communication, Public, Real Estate, Retail
- [x] `customer-support-team-lead`: Customer Support Team Lead ← customer-support-agent
- [x] `personal-tax-return-helper`: Personal Tax Return Helper ← accountant-bookkeeper
- [x] `fund-accountant`: Fund Accountant ← accountant-bookkeeper
- [x] `company-secretary`: Company Secretary ← legal-assistant
- [x] `personal-injury-paralegal`: Personal Injury Paralegal ← legal-assistant
- [x] `conveyancing-paralegal`: Conveyancing & Real Estate Paralegal ← legal-assistant
- [x] `account-executive`: Account Executive (B2B sales) ← sales-representative
- [x] `channel-partner-manager`: Channel & Partner Manager ← sales-representative
- [x] `app-store-optimization-specialist`: App Store Optimization Specialist ← seo-specialist
- [x] `customer-insights-manager`: Customer Insights Manager ← marketing-manager
- [x] `technical-translator`: Technical Translator ← translator-localizer
- [x] `legal-translator`: Legal Translator ← translator-localizer
- [x] `hris-administrator`: HRIS Administrator ← hr-generalist
- [x] `talent-sourcer`: Talent Sourcer ← recruiter
- [x] `council-grants-officer`: Council Grants Officer ← civil-servant-policy
- [x] `estate-agent-negotiator`: Estate Agent Negotiator ← real-estate-agent
- [x] `retail-team-trainer`: Retail Team Trainer ← store-manager
- [x] `franchise-development-manager`: Franchise Development Manager ← entrepreneur-founder

### Agent 6: Creative, Gaming, Hobbies, Sports, Personal, Seniors, Trades, Hospitality, Nonprofit and the newer domains
- [x] `podcast-editor`: Podcast Editor ← filmmaker-video-editor
- [x] `stock-photographer`: Stock Photographer ← photographer
- [x] `mobile-gaming-clan-leader`: Mobile Gaming Clan Leader ← mmo-rpg-player
- [x] `metal-detecting-hobbyist`: Metal Detecting Hobbyist ← outdoor-adventurer
- [x] `running-club-organizer`: Running Club Organizer ← endurance-athlete
- [x] `pickleball-player`: Pickleball Player ← team-sports-coach
- [x] `home-energy-saver`: Home Energy Saver ← home-organizer
- [x] `budget-wedding-planner`: Planning a Wedding on a Budget ← event-planner
- [x] `senior-traveler`: Senior Traveller ← active-retirement
- [x] `community-gardener`: Community Gardener ← home-gardener
- [x] `apprentice-tradesperson`: Trade Apprentice ← tradesperson
- [x] `hotel-revenue-manager`: Hotel Revenue Manager ← hotel-host
- [x] `food-beverage-manager`: Food & Beverage Manager ← restaurant-manager
- [x] `charity-shop-manager`: Charity Shop Manager ← nonprofit-manager
- [x] `coastguard-volunteer`: Coastguard & Lifeboat Volunteer ← paramedic-emt
- [x] `helicopter-pilot`: Helicopter Pilot ← pilot
- [x] `opera-singer`: Opera & Classical Singer ← actor
- [x] `busker`: Busker & Street Performer ← actor
- [x] `pet-funeral-service`: Pet Funeral & Memorial Service ← funeral-director

## Run 7 (2026-12-25): 6 new domains + specialised skills, one subagent per group (done: 150 skills, catalog 1,125 → 1,275)

### Agent 1: Gig & Platform Work, Printing & Packaging Industry (new domains)
- [x] (P) `gig-worker`: Gig Worker (delivery, rides and task apps)
- [x] `food-delivery-rider`: Food Delivery Rider ← gig-worker
- [x] `task-app-helper`: Task App Handyperson & Helper ← gig-worker
- [x] `gig-income-organizer`: Gig Income & Expenses Organizer ← gig-worker
- [x] (P) `online-marketplace-freelancer`: Online Freelancer (marketplace platforms)
- [x] `service-marketplace-seller`: Service Marketplace Seller (gigs and packages) ← online-marketplace-freelancer
- [x] `remote-testing-worker`: Remote Testing & Survey Worker ← online-marketplace-freelancer
- [x] `content-moderator`: Content Moderator ← online-marketplace-freelancer
- [x] (P) `print-shop-owner`: Print Shop Owner
- [x] `large-format-printer`: Large Format & Signage Printer ← print-shop-owner
- [x] `screen-printer`: Screen Printer & Garment Decorator ← print-shop-owner
- [x] `prepress-technician`: Prepress Technician ← print-shop-owner
- [x] (P) `packaging-plant-manager`: Packaging Plant Manager
- [x] `label-printing-specialist`: Label Printing Specialist ← packaging-plant-manager
- [x] `print-production-planner`: Print & Packaging Production Planner ← packaging-plant-manager
- [x] `carton-plant-supervisor`: Carton & Corrugated Plant Supervisor ← packaging-plant-manager

### Agent 2: Tourism & Destination Management, Real Estate Development (new domains)
- [x] (P) `destination-manager`: Destination Manager (tourism board)
- [x] `tourist-information-officer`: Tourist Information Officer ← destination-manager
- [x] `tourism-marketing-manager`: Tourism Marketing Manager ← destination-manager
- [x] `sustainable-tourism-coordinator`: Sustainable Tourism Coordinator ← destination-manager
- [x] (P) `tour-operator`: Tour Operator Owner
- [x] `incoming-dmc-manager`: Incoming Travel (DMC) Manager ← tour-operator
- [x] `group-travel-organizer`: Group Travel Organizer ← tour-operator
- [x] `school-trip-organizer`: School Trip Organizer ← tour-operator
- [x] (P) `real-estate-developer`: Real Estate Developer
- [x] `residential-scheme-developer`: Residential Scheme Developer ← real-estate-developer
- [x] `affordable-housing-developer`: Affordable Housing Developer ← real-estate-developer
- [x] `development-appraisal-analyst`: Development Appraisal Analyst ← real-estate-developer
- [x] (P) `planning-consultant`: Planning Consultant
- [x] `planning-application-agent`: Planning Application Agent ← planning-consultant
- [x] `community-engagement-consultant`: Community Engagement Consultant (development) ← planning-consultant

### Agent 3: Agriculture Technology, Space Industry (new domains)
- [x] (P) `agritech-founder`: Agritech Founder
- [x] `agri-data-analyst`: Agricultural Data Analyst ← agritech-founder
- [x] `agritech-sales-advisor`: Agritech Sales & Adoption Advisor ← agritech-founder
- [x] `farm-robotics-specialist`: Farm Robotics & Automation Specialist ← agritech-founder
- [x] (P) `controlled-environment-grower`: Greenhouse & Vertical Farm Manager
- [x] `hydroponics-grower`: Hydroponics Grower ← controlled-environment-grower
- [x] `vertical-farm-operator`: Vertical Farm Operator ← controlled-environment-grower
- [x] `greenhouse-climate-technician`: Greenhouse Climate Technician ← controlled-environment-grower
- [x] (P) `space-systems-engineer`: Space Systems Engineer
- [x] `satellite-operations-engineer`: Satellite Operations Engineer ← space-systems-engineer
- [x] `mission-operations-planner`: Mission Operations Planner ← space-systems-engineer
- [x] `cubesat-team-lead`: CubeSat & Student Satellite Team Lead ← space-systems-engineer
- [x] (P) `space-business-developer`: Space Business Developer
- [x] `earth-observation-analyst`: Earth Observation Data Analyst ← space-business-developer
- [x] `space-policy-analyst`: Space Policy & Regulation Analyst ← space-business-developer
- [x] `space-startup-founder`: Space Startup Founder ← space-business-developer

### Agent 4: Software & IT, Data, Engineering, Architecture, Manufacturing, Utilities, Mining, Automotive, Transport, Aviation
- [x] `dynamics-365-consultant`: Dynamics 365 Consultant ← business-consultant
- [x] `jira-confluence-admin`: Jira & Confluence Administrator ← it-support-technician
- [x] `performance-tester`: Performance & Load Tester ← qa-tester
- [x] `solutions-architect`: Solutions Architect ← devops-cloud-engineer
- [x] `magento-developer`: Magento & Adobe Commerce Developer ← backend-developer
- [x] `open-source-maintainer`: Open Source Maintainer ← backend-developer
- [x] `clinical-data-manager`: Clinical Data Manager ← data-analyst
- [x] `people-analytics-analyst`: People Analytics Analyst ← data-analyst
- [x] `data-annotation-lead`: Data Annotation & Labelling Lead ← data-scientist
- [x] `lift-engineer`: Lift & Escalator Engineer ← mechanical-engineer
- [x] `mep-coordinator`: MEP Coordinator ← construction-manager
- [x] `traffic-signal-engineer`: Traffic Signal Engineer ← civil-structural-engineer
- [x] `tunnel-engineer`: Tunnel Engineer ← civil-structural-engineer
- [x] `paint-shop-supervisor`: Paint Shop Supervisor ← production-supervisor
- [x] `toolmaker`: Toolmaker & Die Maker ← machine-operator
- [x] `assembly-line-lead`: Assembly Line Team Leader ← machine-operator
- [x] `grid-control-room-operator`: Grid Control Room Operator ← power-lineworker
- [x] `mineral-processing-operator`: Mineral Processing Operator ← mine-site-supervisor
- [x] `auto-electrician`: Auto Electrician ← ev-technician
- [x] `rail-operations-controller`: Rail Operations Controller ← transport-dispatcher
- [x] `aviation-safety-officer`: Aviation Safety Officer ← pilot

### Agent 5: Health, Science, Pharma, Animal Care, Care Homes, Education
- [x] `cardiac-nurse`: Cardiac Nurse ← nurse
- [x] `oncology-nurse`: Oncology Nurse ← nurse
- [x] `neonatal-nurse`: Neonatal Nurse ← nurse
- [x] `physician-associate`: Physician Associate & Assistant ← nurse
- [x] `pharmacy-owner`: Independent Pharmacy Owner ← pharmacist
- [x] `medical-scribe`: Medical Scribe ← medical-office-assistant
- [x] `marine-biologist`: Marine Biologist ← researcher-academic
- [x] `archaeologist`: Archaeologist ← researcher-academic
- [x] `historian-researcher`: Historian ← researcher-academic
- [x] `materials-scientist`: Materials Scientist ← lab-scientist
- [x] `forensic-scientist`: Forensic Scientist ← lab-scientist
- [x] `clinical-trial-manager`: Clinical Trial Manager ← regulatory-affairs-specialist
- [x] `gxp-quality-auditor`: GxP Quality Auditor ← regulatory-affairs-specialist
- [x] `service-dog-trainer`: Assistance & Service Dog Trainer ← animal-shelter-manager
- [x] `animal-behaviourist`: Animal Behaviourist ← zookeeper
- [x] `live-in-carer`: Live-in Carer ← home-care-agency-manager
- [x] `supported-living-manager`: Supported Living Manager ← care-home-manager
- [x] `further-education-lecturer`: Further Education & College Lecturer ← university-lecturer
- [x] `school-business-manager`: School Business Manager ← teacher
- [x] `classroom-teaching-assistant`: Classroom Teaching Assistant ← teacher

### Agent 6: Students, Languages, Coaching, Personal, Seniors
- [x] `serbian-croatian-learner`: Learn Serbian & Croatian ← foreign-language-learner
- [x] `malay-learner`: Learn Malay ← foreign-language-learner
- [x] `tamil-learner`: Learn Tamil ← foreign-language-learner
- [x] `urdu-learner`: Learn Urdu ← foreign-language-learner
- [x] `amharic-learner`: Learn Amharic ← foreign-language-learner
- [x] `irish-learner`: Learn Irish (Gaeilge) ← foreign-language-learner
- [x] `welsh-learner`: Learn Welsh (Cymraeg) ← foreign-language-learner
- [x] `catalan-learner`: Learn Catalan ← foreign-language-learner
- [x] `ged-student`: GED & High School Equivalency Student ← study-helper
- [x] `adult-returner-student`: Adult Returning to Study ← study-helper
- [x] `online-degree-student`: Online Degree Student ← study-helper
- [x] `career-break-coach`: Career Break & Return Coach ← career-coach
- [x] `neurodivergent-adult-coach`: Coach for Neurodivergent Adults ← productivity-coach
- [x] `retiring-abroad`: Retiring Abroad ← newcomer-abroad
- [x] `solo-traveler`: Solo Traveller ← travel-planner
- [x] `new-dad`: New Dad ← parent-helper
- [x] `teen-first-job`: Teen Looking for a First Job ← job-seeker
- [x] `senior-online-learner`: Learning Online in Later Life ← senior-tech-helper
- [x] `senior-volunteer`: Senior Volunteer ← active-retirement
- [x] `choosing-a-care-home`: Choosing a Care Home for a Loved One ← family-caregiver

### Agent 7: Business, Finance, Sales & Marketing, Legal, HR, Administration, Public, Retail, Food Industry, Publishing, Music, Media
- [x] `wholesale-distributor-owner`: Wholesale Distributor Owner ← supply-chain-planner
- [x] `import-business-starter`: Starting an Import Business ← entrepreneur-founder
- [x] `ecommerce-operations-manager`: E-commerce Operations Manager ← ecommerce-seller
- [x] `pension-administrator`: Pension Administrator ← insurance-agent
- [x] `sales-operations-analyst`: Sales Operations Analyst ← sales-representative
- [x] `growth-marketer`: Growth Marketer ← marketing-manager
- [x] `seo-content-strategist`: SEO Content Strategist ← seo-specialist
- [x] `startup-pr-specialist`: Startup PR Specialist ← pr-communications
- [x] `immigration-paralegal`: Immigration Paralegal ← legal-assistant
- [x] `family-law-paralegal`: Family Law Paralegal ← legal-assistant
- [x] `criminal-defence-paralegal`: Criminal Defence Paralegal ← legal-assistant
- [x] `freelance-hr-consultant`: Freelance HR Consultant ← hr-generalist
- [x] `agency-recruiter`: Recruitment Agency Consultant ← recruiter
- [x] `medical-secretary`: Medical Secretary ← receptionist
- [x] `trading-standards-officer`: Trading Standards & Consumer Protection Officer ← civil-servant-policy
- [x] `pop-up-shop-organizer`: Pop-up Shop Organizer ← store-manager
- [x] `food-export-manager`: Food & Drink Export Manager ← food-brand-founder
- [x] `coffee-roaster`: Coffee Roaster ← food-brand-founder
- [x] `magazine-editor`: Magazine Editor ← book-publisher
- [x] `music-publicist`: Music Publicist ← artist-manager
- [x] `podcast-network-manager`: Podcast Network Manager ← radio-host-producer

### Agent 8: Creative, Gaming, Hobbies, Trades, Local Services, Hospitality, Nonprofit and the newer domains
- [x] `sign-maker`: Sign Maker ← graphic-designer
- [x] `textile-pattern-designer`: Textile & Surface Pattern Designer ← fashion-designer
- [x] `photo-retoucher`: Photo Retoucher ← photographer
- [x] `fan-fiction-writer`: Fan Fiction & Web Serial Writer ← writer-author
- [x] `esports-caster`: Esports Caster & Host ← esports-team-manager
- [x] `game-reviewer`: Game Reviewer & Critic ← game-streamer
- [x] `cosplayer`: Cosplayer ← crafts-maker
- [x] `lego-moc-builder`: LEGO & Brick Builder (MOCs) ← crafts-maker
- [x] `geocacher`: Geocacher ← outdoor-adventurer
- [x] `dog-agility-handler`: Dog Agility & Dog Sports Handler ← pet-owner
- [x] `gas-engineer`: Gas Engineer (domestic) ← tradesperson
- [x] `security-system-installer`: Security & Alarm System Installer ← tradesperson
- [x] `body-piercer`: Body Piercer ← beauty-salon-owner
- [x] `hotel-concierge`: Hotel Concierge ← hotel-host
- [x] `pub-landlord`: Pub Landlord & Licensee ← restaurant-manager
- [x] `charity-event-organizer`: Charity Fundraising Event Organizer ← nonprofit-manager
- [x] `workplace-fire-warden`: Workplace Fire Warden ← firefighter
- [x] `drag-performer`: Drag Performer ← actor
- [x] `tree-planting-coordinator`: Tree Planting Project Coordinator ← park-ranger
- [x] `swim-school-owner`: Swim School Owner ← gym-owner
- [x] `green-burial-provider`: Natural & Green Burial Provider ← funeral-director

## Backlog (next runs)

**Stopped (owner, 2026-12-28):** work on the library has ended (DECISIONS 8.4). Earlier, **paused (owner, 2026-12-25):** no new skills until the 20 featured skills are finished (DECISIONS 8.3). Only `competition-coach` may be added.

New big domains still to open: Higher education administration & student services, Weddings & celebrations industry, Peer support & mental health support work (non-clinical), Courts & justice administration, Elections administration, Cooperatives & social enterprises, Waste & recycling industry, Telecom & energy retail, Hair & beauty education, Esports & gaming industry business.

More specialised skills per existing domain:
- Software & IT: Rust, Go, Ruby on Rails, Salesforce admin, SAP consultant, ServiceNow, Odoo, ERP implementer, embedded Linux, blockchain developer, AR/VR developer, prompt engineer, MLOps, game server ops.
- Data: dbt analytics engineer, Looker developer, survey analyst, sports analyst, actuarial analyst.
- Finance: actuary, investment operations, bank branch advisor, credit union officer, crypto tax helper (no trading advice), mortgage broker, accounts payable clerk.
- Engineering: aerospace, naval architect, acoustics, biomedical engineer, mechatronics, railway, nuclear safety documentation, telecom RF, geomatics surveyor.
- Health: radiographer, optometrist, audiologist, midwife variants, home health aide, podiatrist, medical coder, hospital administrator, public health officer.
- Education: maths tutor online, Montessori teacher, adult education, ESL for kids, coding teacher, music school owner, school principal.
- Students: one skill per major exam (GRE, GMAT, LSAT, MCAT, USMLE, JEE, Gaokao prep notes, A-level subjects), more languages (Hindi, Turkish, Russian, Dutch, Swedish, Polish, Greek, Hebrew, Vietnamese, Thai, Indonesian, Swahili).
- Creative: tattoo apprentice, calligrapher, ceramicist, jewelry designer, florist, animator 2D, game artist, concept artist, typography designer.
- Gaming: Minecraft server admin, Roblox creator, Fortnite creative builder, rhythm games, puzzle game designer, retro collector.
- Hobbies & sports: golf, martial arts, yoga at home, cross-country skiing, surfing, kayaking, scuba diving, photography hobbyist, home brewing, coffee hobbyist, wine lover, magic tricks, puzzles, collecting.
- Personal & seniors: wedding guest speeches, divorce paperwork organizer, new pet adopter, apartment hunter, menopause wellbeing notes, dementia early stage self-help, widowhood support.
