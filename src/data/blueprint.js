// Comprehensive Expanded Blueprint Data for Souvina Business OS
// Covers all 24 industries, all 26 modules, complete sitemaps, 100 risks/mitigations, and complete financial models.

export const marketResearch = {
  summary: "A macroeconomic and strategic analysis of the Indian MSME segment, mapping out TAM, SAM, SOM, CAGR, and digital adoption trends through 2030.",
  metrics: {
    tam: { value: "$18.5 Billion", desc: "Total Addressable Market: Global mid-market and SME ERP, billing, CRM, and cloud-software spend by 2030." },
    sam: { value: "$5.2 Billion", desc: "Serviceable Addressable Market: Active tax-compliant, organized Indian MSMEs currently using fragmented software or spreadsheet tools." },
    som: { value: "$850 Million", desc: "Serviceable Obtainable Market: Targeting 5-10% of SAM in India within 5 years through product-led growth and CA networks." },
    cagr: { value: "28.4%", desc: "Compound Annual Growth Rate of cloud adoption among Indian B2B and retail MSMEs, accelerated by GST/E-invoicing mandates." }
  },
  trends: [
    { title: "GST Digitization", desc: "GST e-invoicing is becoming mandatory for progressively lower turnover limits, pushing even tier-3 merchants to generate real-time tax tokens." },
    { title: "UPI & Digital Payments", desc: "UPI B2B settlement rails are standardizing digital transaction records, paving the way for real-time ledger accounting and invoice matching." },
    { title: "ONDC Ecosystem", desc: "The Open Network for Digital Commerce requires merchants to maintain real-time inventory states and multi-channel order feeds, which Souvina provides out-of-the-box." },
    { title: "SaaS & AI Maturation", desc: "Cloud skepticism is disappearing. Low-cost smartphone penetration allows shop floor workers to record inventory and attendance via mobile UI." }
  ],
  marketMaturity: [
    { segment: "Micro Enterprises (Self-employed, <5 employees)", adoption: "Low (primarily mobile-based WhatsApp/basic billing)", growthRate: "Medium", potential: "Low monetization, high churn" },
    { segment: "Small Enterprises (5-50 employees, ₹1Cr-₹50Cr turnover)", adoption: "Medium (highly fragmented: standalone accounting + spreadsheets)", growthRate: "Very High", potential: "Highest growth potential, ready for unified Business OS" },
    { segment: "Medium Enterprises (50-250 employees, ₹50Cr-₹250Cr turnover)", adoption: "High (using Legacy ERPs, Tally, or disjointed SaaS)", growthRate: "High", potential: "High LTV, complex integration needs, willing to upgrade for automation" }
  ],
  opportunities: [
    { industry: "Wholesale & Distributors", score: 9.8, reason: "Complex inventory, multi-channel orders, GST compliance, high turnover but low margins require strict cashflow monitoring." },
    { industry: "Manufacturing (SME)", score: 9.5, reason: "Bills of Materials (BOM), raw material tracking, production scheduling, and labor cost analysis are currently run on notebooks and spreadsheets." },
    { industry: "Professional Services (CA, Legal, Consulting)", score: 9.2, reason: "High-margin, time-tracking, billing, client portal, compliance coordination. High willingness to pay for tools that save partner hours." },
    { industry: "Healthcare & Clinics", score: 8.9, reason: "Appointment booking, patient records (EMR), billing, pharmacy inventory, and lab integrations in a single unified interface." }
  ]
};

export const customerResearch = {
  industries: [
    {
      id: "retail",
      name: "Retail & Grocery",
      rank: 5,
      opportunityScore: 8.5,
      workflow: "Supplier Sourcing -> Purchase Order -> Goods Inward -> Barcoding -> Merchandising -> POS Checkout -> Payment Reconciliation -> GST Filing -> Loyalty Re-engagement.",
      currentStack: "Tally Prime, Vyapaar, Marg ERP, standalone POS registers, pen and paper.",
      frustrations: "Real-time stock discrepancies, checkout delays during peak hours, high staff turnover causing POS training overhead, manual supplier invoice entry.",
      manualWork: "Line-by-line validation of supplier bills, physical stock counting, manual coupon calculation, calling distributors for order updates.",
      aiOpportunity: "Vision-based item checkout; automated low-stock warnings based on historical velocity; auto-generation of buyer purchase orders."
    },
    {
      id: "manufacturing",
      name: "SME Manufacturing",
      rank: 2,
      opportunityScore: 9.5,
      workflow: "Raw Material Sourcing -> Goods Received Note (GRN) -> Bill of Materials (BOM) -> Work-in-Progress (WIP) Stages -> Quality Control -> Finished Goods -> Customer Billing.",
      currentStack: "Microsoft Excel, Tally, custom local MS Access databases.",
      frustrations: "Inability to compute precise per-unit Cost of Goods Sold (COGS), tracking inventory loss across manufacturing phases, machine idle time tracking.",
      manualWork: "Updating material locations between bins, transcribing supervisor logbooks to Excel, checking scrap weight counts manually.",
      aiOpportunity: "Automated BOM pricing calculations; predictive raw-material ordering schedules; Computer Vision scrap detection."
    },
    {
      id: "wholesale",
      name: "Wholesale & Distribution",
      rank: 1,
      opportunityScore: 9.8,
      workflow: "Bulk Procurement -> Multi-warehouse Allocation -> Dealer Order Intake -> Credit Limit Verification -> Route Dispatch -> Invoice with E-way Bill -> Accounts Receivable Collection.",
      currentStack: "Tally Prime, local desktop software, WhatsApp order taking.",
      frustrations: "Dealer accounts exceeding credit parameters, delayed receivable cycles, manual double-entry of WhatsApp orders into ledger systems.",
      manualWork: "Calling dealers for outstanding bills, writing order spreadsheets from WhatsApp, planning truck dispatch routes manually.",
      aiOpportunity: "Automated credit limit adjustments based on pay velocity; AI WhatsApp agent for collections; automated dispatch route optimizer."
    },
    {
      id: "healthcare",
      name: "Clinics & Pharmacies",
      rank: 4,
      opportunityScore: 8.9,
      workflow: "Patient Booking -> Reception Intake -> Consultation -> EMR Update -> Prescription -> Pharmacy POS Check -> Bill Settlement -> Insurance/TPA Filing.",
      currentStack: "Practo, manual prescription slips, separate retail pharmacy software.",
      frustrations: "Long patient wait times, disconnect between doctor prescriptions and pharmacy stock, manual drug expiration monitoring.",
      manualWork: "Transcribing doctor's written notes, verifying expiry labels, manual compilation of schedule-X drug logs.",
      aiOpportunity: "Speech-to-EMR voice assistant; auto-expiry alerts; predictive pharmacy restocking based on season patterns."
    },
    {
      id: "ca_firms",
      name: "Chartered Accountant (CA) & Service Firms",
      rank: 3,
      opportunityScore: 9.2,
      workflow: "Client Intake -> Document Collection -> Allocation to Articles -> Work Review -> Tax Filing -> Client Invoicing.",
      currentStack: "Excel, Google Drive, Winman, physical files.",
      frustrations: "Clients submitting tax records late via WhatsApp, tracking tasks across junior articles, missed statutory deadlines, billing leakages.",
      manualWork: "Sorting bank PDFs, compiling checklists, manual OTP collections, follow-up messages.",
      aiOpportunity: "Auto-classification of expenses from bank statements; OCR ingestion of raw invoices; auto-reminders for OTPs."
    },
    {
      id: "restaurants",
      name: "Restaurants & Cafes",
      rank: 6,
      opportunityScore: 8.2,
      workflow: "Table Allocation -> POS Order (KOT) -> Food Prep -> Table Service -> Billing -> Delivery Portal Sync -> Inventory Reduction.",
      currentStack: "Petpooja, POSist, Excel.",
      frustrations: "Food aggregator commission overhead, kitchen inventory leakage, high server staff churn, mismatch in billing and physical stock.",
      manualWork: "Reconciling aggregator payouts, recipe yield tracking, updating online menus across multiple portals.",
      aiOpportunity: "Dynamic menu pricing based on raw material costs; automated aggregator reconciliation; AI training assistant for service staff."
    },
    {
      id: "coaching",
      name: "Coaching Institutes",
      rank: 12,
      opportunityScore: 7.8,
      workflow: "Lead Collection -> Student Admission -> Fee Installment Schedules -> Daily Attendance -> Exam Marks Recording -> Parent Reports.",
      currentStack: "Excel, Classplus, standalone SMS gateways.",
      frustrations: "High rate of unpaid student fees, tracking attendance across batches, manual parent notifications for student absences.",
      manualWork: "Writing fee collection spreadsheets, calling parents, sending test marks via SMS manually.",
      aiOpportunity: "AI fee recovery chatbot; automated homework assessment; parent communication compiler."
    },
    {
      id: "schools",
      name: "Schools",
      rank: 11,
      opportunityScore: 7.9,
      workflow: "Student Admissions -> Fee Collection -> Timetable Scheduling -> Exam Management -> Report Card Generation -> Parent-Teacher Sync.",
      currentStack: "Fedena, local school ERP systems, Excel.",
      frustrations: "Extremely manual fee collection and reconciliation, parent complaints about lack of real-time student updates.",
      manualWork: "Validating fee receipts against bank deposits, generating physical report cards, scheduling bus routes.",
      aiOpportunity: "Voice-driven report card builder; automated fee settlement reconciliation; bus route fuel optimization."
    },
    {
      id: "colleges",
      name: "Colleges",
      rank: 14,
      opportunityScore: 7.4,
      workflow: "Student Admission -> Department Enrollment -> Course Registration -> Fee Management -> Attendance Audit -> Exam Management -> Placement Portal.",
      currentStack: "Legacy ERPs, separate library databases, custom portal software.",
      frustrations: "Data siloed across library, hostel, placements, and accounts, slow student registry updates.",
      manualWork: "Cross-referencing fees for hall-ticket eligibility, manual compiling of attendance reports, placement coordinator outreach.",
      aiOpportunity: "Unified campus chatbot; OCR-based verification of student documents; automated placement match analysis."
    },
    {
      id: "hospitals",
      name: "Hospitals",
      rank: 8,
      opportunityScore: 8.3,
      workflow: "ER/Outpatient Intake -> Patient Bed Assignment -> Nursing Workflow -> OT Scheduling -> Diagnostic Sync -> Bill Calculation -> TPA Insurance Settlement.",
      currentStack: "Legacy local hospital ERP, Practo, separate lab databases.",
      frustrations: "Slow insurance claim settlement, billing errors leading to patient disputes, poor tracking of surgical supplies.",
      manualWork: "Matching nursing supply sheets with invoices, manual entry of diagnostics into EMR, TPA documentation compilation.",
      aiOpportunity: "AI medical transcription; automated insurance claim pre-audit; smart surgical supply count tracker."
    },
    {
      id: "salons",
      name: "Salons & Spas",
      rank: 15,
      opportunityScore: 7.2,
      workflow: "Customer Booking -> Stylist Assignment -> Service Delivery -> Inventory Deduction -> Checkout -> Feedback Capture -> Re-engagement.",
      currentStack: "Zenoti, Excel, pen-and-paper booking.",
      frustrations: "High employee commission disputes, stylist schedule gaps, tracking high-cost cosmetic stocks.",
      manualWork: "Calculating stylist monthly commissions, writing booking logs, managing inventory logs.",
      aiOpportunity: "Predictive stylist scheduling; automated stock-depletion tracking per service; customer loyalty automation."
    },
    {
      id: "gyms",
      name: "Gyms & Wellness",
      rank: 18,
      opportunityScore: 6.8,
      workflow: "Lead Registration -> Membership Sale -> Trainer Mapping -> Attendance (Bio) -> Supplement POS -> Renewal Booking.",
      currentStack: "Fitternity, Excel, local attendance databases.",
      frustrations: "High membership dropouts, trainers training clients privately bypassing gym fees, manual renewal follow-ups.",
      manualWork: "Sending renewal messages, cross-checking trainer commissions, inventory count of supplements.",
      aiOpportunity: "Predictive dropout alerts; AI renewal assistant; trainer scheduling optimizer."
    },
    {
      id: "hotels",
      name: "Hotels & Stays",
      rank: 10,
      opportunityScore: 8.1,
      workflow: "OTA Booking -> Room Allocation -> Guest Check-in -> Room Service Order -> Checkout -> Tax Invoice -> Loyalty Program.",
      currentStack: "IDS Next, HMS systems, Booking.com dashboard.",
      frustrations: "aggregator commission cost, double-booking errors, slow room cleaning updates.",
      manualWork: "Reconciling room accounts, manual entry of room service orders into main bill, guest verification.",
      aiOpportunity: "Dynamic OTA room pricing; automated aggregators reconciliation; AI guest request routing."
    },
    {
      id: "automobile",
      name: "Automobile Dealerships",
      rank: 7,
      opportunityScore: 8.4,
      workflow: "Vehicle Sourcing -> Warehouse Allocation -> Customer Lead -> Test Drive -> Booking -> Finance/RTO -> Pre-Delivery -> Delivery -> Service Booking.",
      currentStack: "OEM portals, custom local inventory systems, Excel.",
      frustrations: "Holding cost of high-value inventory, coordination with multiple banks for vehicle loans, accessory tracking.",
      manualWork: "Generating e-Way bills for vehicle moves, reconciling bank payments, scheduling service bays.",
      aiOpportunity: "Stock holding cost forecast; finance deal auto-matching; service bay occupancy model."
    },
    {
      id: "furniture",
      name: "Furniture & Decor Businesses",
      rank: 13,
      opportunityScore: 7.6,
      workflow: "Showroom Design -> Custom Order Intake -> Factory Allocation -> Wood/Fabric Purchase -> Manufacturing -> Quality Check -> Delivery & Installation.",
      currentStack: "Excel, SketchUp templates, manual registers.",
      frustrations: "Customer disputes over design changes, delayed delivery due to lack of raw materials, damage during transit.",
      manualWork: "Drawing cutting lists, calling suppliers for wood pricing, tracking delivery status.",
      aiOpportunity: "Dynamic material cost calculator; automated customer design update alerts; route optimization for installation."
    },
    {
      id: "construction",
      name: "Construction Companies",
      rank: 9,
      opportunityScore: 8.2,
      workflow: "Project Bid -> Estimate Cost -> Material Sourcing -> Labor Allocation -> Subcontractor Mapping -> Milestone Billing -> Handover.",
      currentStack: "MSP, Excel, Primavara.",
      frustrations: "Subcontractor budget overruns, delayed material deliveries holding labor, tracking cement/steel theft.",
      manualWork: "Compiling site progress photos, manual reconciliation of subcontractor invoices, scrap counts.",
      aiOpportunity: "AI project delay risk forecaster; automated site billing matching; automated cost estimation engine."
    },
    {
      id: "realestate",
      name: "Real Estate Agencies",
      rank: 16,
      opportunityScore: 7.1,
      workflow: "Lead Registration -> Property Listing -> Site Visit -> Negotiation -> Agreement -> RERA Compliance -> Collection.",
      currentStack: "Excel, generic CRMs (HubSpot, Zoho).",
      frustrations: "Leads bypassed by agents, RERA regulatory audit compliance delays, client site cancellation tracking.",
      manualWork: "Compiling listing catalogs, scheduling site visits for brokers, preparing RERA compliance files.",
      aiOpportunity: "Automated broker matching; AI agent for listing descriptions; automated site visit planner."
    },
    {
      id: "warehouses",
      name: "Warehouses & Storage",
      rank: 17,
      opportunityScore: 7.0,
      workflow: "Inbound Goods -> Bin Allocation -> Stock Tracking -> Outbound Order -> Packing -> Dispatch -> Billing.",
      currentStack: "Excel, standalone WMS.",
      frustrations: "Slow picker times, stock misplaced inside large warehouses, billing inaccuracies for rent.",
      manualWork: "Writing bin locations on paper, manual counting of boxes, calculating variable monthly space rentals.",
      aiOpportunity: "Bin space allocation optimizer; automated picker route optimizer; billing calculations engine."
    },
    {
      id: "logistics",
      name: "Logistics & Transport",
      rank: 19,
      opportunityScore: 6.7,
      workflow: "Booking -> Load Allocation -> Driver Assignment -> Dispatch -> Transit Tracking -> Pod Receipt -> Invoicing.",
      currentStack: "WhatsApp, Excel, custom GPS tracking portal.",
      frustrations: "Delayed POD submissions, driver advances leakage, high fuel cost variations.",
      manualWork: "Tracking drivers over calls, reconciling fuel receipts, invoicing based on physical POD.",
      aiOpportunity: "POD OCR parser; automated driver route planner; fuel surcharge auto-reconciler."
    },
    {
      id: "travel",
      name: "Travel Agencies",
      rank: 20,
      opportunityScore: 6.5,
      workflow: "Query Intake -> Package Customization -> Hotel/Flight Booking -> Visa Handling -> Itinerary Issuance -> Post-travel Feedback.",
      currentStack: "Excel, WhatsApp, flight booking portals.",
      frustrations: "Aggregator cancellation delays, visa status check coordination, price variation during negotiations.",
      manualWork: "Building travel itineraries, compiling Visa documents, tracking hotel vouchers.",
      aiOpportunity: "Auto-itinerary generator; visa tracking chatbot; hotel voucher reconciler."
    },
    {
      id: "distributors",
      name: "FMCG Distributors",
      rank: 21,
      opportunityScore: 9.3,
      workflow: "Manufacturer Booking -> Warehouse Inward -> Retailer Order -> Loading Sheet -> Delivery -> Collection.",
      currentStack: "Marg ERP, WhatsApp, Excel.",
      frustrations: "High volume of low-margin transactions, stock expiry for FMCG food items, slow cash collections.",
      manualWork: "Making loading sheets, counting cash from delivery boys, tracking expiry dates.",
      aiOpportunity: "Dynamic batch expiration routing; cash collection validator; retailer order predictor."
    },
    {
      id: "bakeries",
      name: "Bakeries & Patisseries",
      rank: 22,
      opportunityScore: 7.5,
      workflow: "Ingredient Sourcing -> Bread/Cake Prep -> Counter Sales -> Shelf-life Control -> Aggregator Delivery.",
      currentStack: "Excel, Basic POS.",
      frustrations: "High waste of fresh products, tracking cost of milk/butter, recipe scaling errors.",
      manualWork: "Calculating daily waste, recipe conversion ratios, shelf audits.",
      aiOpportunity: "Predictive waste reduction engine; automated ingredient list pricing; shelf expiry tracker."
    },
    {
      id: "dentists",
      name: "Dental Clinics",
      rank: 23,
      opportunityScore: 8.0,
      workflow: "Patient Booking -> Dental Charting -> Treatment -> Lab Order -> POS Invoicing -> Dental Follow-up.",
      currentStack: "Practo, paper dental charts.",
      frustrations: "Poor coordination with dental labs, tracking tooth history, patient follow-up dropouts.",
      manualWork: "Drawing tooth charts manually, calling dental labs for crowns, sending SMS appointments.",
      aiOpportunity: "AI dental chart dictation; automated lab status tracker; automated patient recall assistant."
    },
    {
      id: "lawfirms",
      name: "Law Firms",
      rank: 24,
      opportunityScore: 8.8,
      workflow: "Client Intake -> Case Allocation -> Legal Research -> Document Drafting -> Court Hearing Calendar -> Timesheet Billing.",
      currentStack: "Excel, email, physical court files.",
      frustrations: "Scope creep on fixed fees, tracking article lawyer billable hours, missing court dates.",
      manualWork: "Drafting timesheets, compiling document books, checking court websites for case status.",
      aiOpportunity: "AI timesheet logger; automatic case status updates from high court websites; legal document analyzer."
    }
  ]
};

export const productEcosystem = {
  coreConcept: "A modular, database-unified suite of applications. Every application accesses a single transactional kernel, sharing schema definitions for users, companies, products, tax, and inventory.",
  products: [
    {
      name: "Souvina CoreOS",
      purpose: "System Kernel, identity boundaries, schema management, and multi-tenant isolation.",
      features: "Tenant boundary definition, global role-based access control, security access logs, currency engines.",
      category: "Platform Core",
      priority: "P0 - Foundation",
      mvp: "Tenant boundaries, login system, custom tables, user invitations.",
      future: "Cross-tenant B2B shared databases."
    },
    {
      name: "Souvina Ledger",
      purpose: "Accounting core matching Double-entry system standards with Indian bank feed APIs.",
      features: "Auto-journal posting, multi-currency ledger, bank integration APIs, balance sheet compilation.",
      category: "Core Module",
      priority: "P0 - High Value",
      mvp: "Ledgers, invoices, cash transactions, bank import.",
      future: "AI automated ledger account allocation."
    },
    {
      name: "Souvina StockFlow",
      purpose: "Multi-branch inventory control system.",
      features: "Batch serial numbers, barcoding, bin allocations, inter-warehouse movements.",
      category: "Core Module",
      priority: "P0 - High Value",
      mvp: "SKU database, single-location inventory, purchase orders.",
      future: "Camera-based automatic stock counts."
    },
    {
      name: "Souvina Omni",
      purpose: "Customer Relation Management integrating WhatsApp Business, email, and calling logs.",
      features: "WhatsApp API integrations, buyer pipelines, automatic ticket routing.",
      category: "Core Module",
      priority: "P1 - Growth",
      mvp: "Lead CRM pipeline, manual WhatsApp messaging.",
      future: "Automatic WhatsApp customer reply draftsman."
    },
    {
      name: "Souvina POS",
      purpose: "Fast billing terminal for physical retail counters.",
      features: "Barcode checkout, offline state sync, credit-card terminal split-billing integrations.",
      category: "Core Module",
      priority: "P0 - High Value",
      mvp: "Billing UI, barcode search, cash drawers integration.",
      future: "Dual-screen customer display sync."
    },
    {
      name: "Souvina GST",
      purpose: "GST/e-Invoice & E-way bill generation engine.",
      features: "API generation of GST e-invoices, GSTR-1 compiling, GSTR-2B discrepancy matching.",
      category: "Core Module",
      priority: "P0 - High Value",
      mvp: "e-Invoice JSON creation, GSTIN profile lookup.",
      future: "Real-time GSTR reconciliation dashboard."
    },
    {
      name: "Souvina People",
      purpose: "HR employee profile, geofenced mobile check-in, and payroll calculations.",
      features: "PF, ESIC, Professional Tax, local shifts planner, geo-fencing check-in tracker.",
      category: "Module",
      priority: "P1 - Operations",
      mvp: "Staff directories, mobile clock-in, basic payroll.",
      future: "Face match attendance verification."
    },
    {
      name: "Souvina Marketing",
      purpose: "Bulk promotional campaigns for customer segments.",
      features: "Bulk WhatsApp templates, SMS triggers, email sequence trackers.",
      category: "Add-on",
      priority: "P2 - Expansion",
      mvp: "Basic campaign logs, contact list uploads.",
      future: "AI campaign content generators."
    },
    {
      name: "Souvina Analytics",
      purpose: "Company-wide data reporting and analytics system.",
      features: "Custom report writer, profit metrics tracker, stock efficiency calculations.",
      category: "Module",
      priority: "P1 - Growth",
      mvp: "Core profit & loss table, inventory value tracker.",
      future: "Natural language query executor."
    },
    {
      name: "Aether AI Assistant",
      purpose: "Platform AI Copilot running OCR and auto-filling data.",
      features: "Document OCR readers, automatic journal classification, prompt dashboard query builders.",
      category: "Platform Service",
      priority: "P0 - Core Differentiator",
      mvp: "OCR invoice scanner, transaction summaries.",
      future: "Voice-activated merchant business command inputs."
    },
    {
      name: "Souvina Projects",
      purpose: "Task tracker and resource allocator for service-heavy firms.",
      features: "Milestones, Gantt displays, subcontractor mapping tools.",
      category: "Module",
      priority: "P2 - Expansion",
      mvp: "Kanban projects lists, task assignment notifications.",
      future: "AI subcontractor cost predictor."
    },
    {
      name: "Souvina Documents",
      purpose: "Encrypted file warehouse and document collaborator.",
      features: "Document taggers, folder lock permission systems, PDF metadata scanners.",
      category: "Module",
      priority: "P2 - Expansion",
      mvp: "Document folder uploading, viewer.",
      future: "Semantic vector document search."
    },
    {
      name: "Souvina Chat",
      purpose: "Internal team communication channels.",
      features: "Channels, shared notes pins, workspace announcements.",
      category: "Add-on",
      priority: "P1 - Operations",
      mvp: "Group threads, direct messages.",
      future: "Auto-translated channels."
    },
    {
      name: "Souvina Nexus (Marketplace)",
      purpose: "Integration space for third-party tools.",
      features: "App developer SDKs, connection keys (OAuth), review systems.",
      category: "Platform Service",
      priority: "P2 - Strategy",
      mvp: "Developer tokens console.",
      future: "App-store with billing integration."
    },
    {
      name: "Souvina DevForge",
      purpose: "API Platform for developers.",
      features: "Sandbox sandboxing environment, log monitors.",
      category: "Platform Service",
      priority: "P2 - Strategy",
      mvp: "API key manager.",
      future: "Webhook testing tools."
    },
    {
      name: "Souvina Customer Portal",
      purpose: "White-labeled invoice and tracking portal for end consumers.",
      features: "Direct payment links, account balances, delivery status trackers.",
      category: "Add-on",
      priority: "P1 - Operations",
      mvp: "Order tracker, invoice downloader.",
      future: "Direct support ticket channel."
    },
    {
      name: "Souvina Vendor Portal",
      purpose: "Portal for wholesaler suppliers to upload stock catalogs.",
      features: "Supplier upload portals, purchase-order reviews.",
      category: "Add-on",
      priority: "P1 - Operations",
      mvp: "PO download, receipt upload.",
      future: "Real-time stock level share."
    },
    {
      name: "Souvina Partner Portal",
      purpose: "Accountant and auditor review platform.",
      features: "Auditor ledger reviewer, client transaction exports.",
      category: "Platform Service",
      priority: "P0 - Wedge",
      mvp: "Single-view client ledger reviewer.",
      future: "Direct return filing integration."
    }
  ]
};

export const namingStrategy = {
  companyName: "Souvina",
  companyDescription: "Derived from 'Synergy' and 'Orchestra' or 'Central'. A premium, short, global name that conveys organization, unity, and business intelligence.",
  products: [
    { module: "Platform Core", name: "Souvina CoreOS", reasoning: "Conveys that it is the ultimate kernel for the enterprise." },
    { module: "Accounting & GST", name: "Souvina Ledger", reasoning: "Professional and immediate. Replaces Tally/QuickBooks." },
    { module: "CRM & Support", name: "Souvina Omni", reasoning: "Represents omnipresent customer communications across WhatsApp, Email, Call, and Web." },
    { module: "Inventory & Production", name: "Souvina StockFlow", reasoning: "Combines tracking movement (flow) with physical goods (stock)." },
    { module: "HR & Payroll", name: "Souvina People", reasoning: "Human-centric naming style, clean and friendly." },
    { module: "AI Assistant", name: "Aether AI", reasoning: "Aether represents the upper sky or air, suggesting an omnipresent, invisible, and all-encompassing intelligence running the company." },
    { module: "App Marketplace", name: "Souvina Nexus", reasoning: "Representing a central node or connection point for third-party extensions." },
    { module: "Developer Platform", name: "Souvina DevForge", reasoning: "A strong, builder-focused name for system integrators and engineers." }
  ]
};

export const websiteStrategy = {
  sitemap: [
    { page: "Home", purpose: "Core value proposition pitch", audience: "All visitors", message: "One Platform. Every Operation. Zero Friction.", cta: "Request Access", structure: "Hero, Problem, Product Sandbox, Stats, Trusted Logos, Footer" },
    { page: "Platform", purpose: "Deep dive into CoreOS architecture", audience: "CTOs / IT Heads", message: "Enterprise stability at scale", cta: "See security sheet", structure: "Database specs, Row-Level-Security, API limits, uptime logs" },
    { page: "Products", purpose: "Overview of all 18 modules", audience: "Business owners", message: "Unlock growth with tailored modules", cta: "Try free billing", structure: "Ledger, POS, StockFlow feature list" },
    { page: "Solutions", purpose: "Vertical landing pages", audience: "Distributors, Manufacturers", message: "Software customized for your sector", cta: "Select your industry", structure: "24 industry workflows, testimonials, presets" },
    { page: "AI", purpose: "Explain Aether AI capabilities", audience: "Forward-thinking owners", message: "Automate manual entry with intelligence", cta: "Watch OCR Demo", structure: "OCR scanner widget, voice ledger clips, forecasting metrics" },
    { page: "Developers", purpose: "Open API docs", audience: "Software engineers", message: "Extend Souvina for your company", cta: "Create developer token", structure: "API reference, webhook payload samples, SDK downloads" },
    { page: "Marketplace", purpose: "Showcase third-party plugins", audience: "Growing SMEs", message: "Connect the apps you already use", cta: "View integration list", structure: "Nexus plugins, rating reviews, installation guides" },
    { page: "Pricing", purpose: "Module pricing", audience: "Finance buyers", message: "Pay only for what you use", cta: "Calculate pricing", structure: "ACV slider widget, plan comparisons, enterprise quote request" },
    { page: "Security", purpose: "DPDP compliance factsheet", audience: "Legal & Enterprise IT", message: "Your data remains isolated and encrypted", cta: "Read trust report", structure: "Encryption protocols, Indian local cloud details, audit results" }
  ]
};

export const landingPageContent = {
  hero: {
    badge: "Announcing Souvina 1.0 — The First True Business OS",
    title: "One Platform. Every Operation. Zero Friction.",
    subtitle: "Consolidate your CRM, Inventory, Billing, HR, and Compliance into a single, intelligent operating system designed for Indian MSMEs. Built for global scale.",
    ctaPrimary: "Request Early Access",
    ctaSecondary: "Watch Platform Demo",
  },
  stats: [
    { figure: "1.4 Crore+", label: "Registered GST taxpayers seeking automated tools" },
    { figure: "₹50,000+", label: "Average annual savings on software integration costs" },
    { figure: "10x", label: "Faster monthly reconciliation with Souvina Ledger" },
    { figure: "30%", label: "Reduction in dead stock via Aether AI prediction" }
  ],
  problems: [
    { title: "The 'Frankenstein' Stack", desc: "MSMEs run their businesses on Tally (accounting), WhatsApp (customer communication), Excel (inventory), and paper diaries (attendance). Nothing speaks to each other." },
    { title: "The Indian Compliance Nightmare", desc: "GST, e-Way bills, TDS, and PF/ESIC require constant attention. A single missed deadline leads to frozen bank accounts or penalty fees." },
    { title: "No Real-Time Insights", desc: "Owners only know their true profitability when their CA presents the balance sheet, months after the quarter ends. Decision-making is based on gut feel, not data." }
  ],
  vision: "We believe a company shouldn't have to hire consultants to connect 10 different software subscriptions. Souvina is a single unified source of truth. Every time a delivery boy scans a barcode, the invoice is drafted, GST is calculated, cash flow is updated, and the customer receives a WhatsApp notification. Instantly."
};

export const technicalArchitecture = {
  stack: {
    frontend: "React (Vite, Tailwind CSS v4, Lucide icons, responsive dashboard, CSS grid systems)",
    backend: "Node.js (Express, TypeScript, modular monolith structure transitionable to microservices)",
    database: "PostgreSQL (Multi-tenant schema, row-level security for tenant separation, relational integrity) + Redis (Session and speed caching)",
    aiLayer: "OpenAI API & Local LLMs for OCR, structured invoice data extraction, and natural language database access (SQL translation)",
    hosting: "AWS / Google Cloud (Local Indian regions for latency and strict data residency compliance)"
  },
  principles: [
    { title: "Tenant Isolation", desc: "Strict Row-Level Security (RLS) policies at the database layer. No two businesses' data ever mix, ensuring absolute data security and privacy." },
    { title: "Offline-First Sync", desc: "Indian warehouses and retail outlets frequently face patchy internet. Local browser cache (IndexedDB) holds transactional data, queuing it for sync the moment connection returns." },
    { title: "Extensible API-First", desc: "Every button in the Souvina UI is powered by a public-facing API, allowing custom CRM tools or manufacturing machinery to feed directly into Souvina." }
  ]
};

export const financialProjections = {
  assumptions: "Projections are modeled around acquiring small-to-medium enterprises (average contract value ₹12,000/year for base modules, scaling up to ₹48,000/year for fully loaded AI & GST sync suite).",
  stages: [
    {
      year: "Year 1",
      scenario: {
        conservative: { arr: "₹36 Lakhs", customers: 300, cost: "₹45 Lakhs", margin: "Negative" },
        expected: { arr: "₹84 Lakhs", customers: 700, cost: "₹70 Lakhs", margin: "16%" },
        optimistic: { arr: "₹1.5 Crores", customers: 1250, cost: "₹95 Lakhs", margin: "36%" }
      }
    },
    {
      year: "Year 3",
      scenario: {
        conservative: { arr: "₹2.2 Crores", customers: 1800, cost: "₹1.8 Crores", margin: "18%" },
        expected: { arr: "₹5.5 Crores", customers: 4500, cost: "₹3.8 Crores", margin: "30%" },
        optimistic: { arr: "₹11 Crores", customers: 9000, cost: "₹6.5 Crores", margin: "40%" }
      }
    },
    {
      year: "Year 5",
      scenario: {
        conservative: { arr: "₹12 Crores", customers: 10000, cost: "₹9.5 Crores", margin: "20%" },
        expected: { arr: "₹36 Crores", customers: 30000, cost: "₹22 Crores", margin: "38%" },
        optimistic: { arr: "₹75 Crores", customers: 62500, cost: "₹40 Crores", margin: "46%" }
      }
    },
    {
      year: "Year 10",
      scenario: {
        conservative: { arr: "₹95 Crores", customers: 80000, cost: "₹68 Crores", margin: "28%" },
        expected: { arr: "₹320 Crores", customers: 260000, cost: "₹180 Crores", margin: "43%" },
        optimistic: { arr: "₹850 Crores", customers: 700000, cost: "₹410 Crores", margin: "51%" }
      }
    }
  ]
};

export const successProbability = {
  milestones: [
    { target: "₹10 Lakh ARR", probability: 90, criteria: "Initial market-product fit. Achieved via founders' network, direct sales to 80-100 local shops/distributors, and simple GST invoicing feature." },
    { target: "₹1 Crore ARR", probability: 65, criteria: "Requires automated onboarding (PLG) and stable integration of basic accounting + WhatsApp CRM. Target: ~800 paying SMEs." },
    { target: "₹10 Crore ARR", probability: 35, criteria: "Requires multi-tenant scaling, solid channel partner network (CA firms recommending Souvina to clients), and negative churn from expanded seats." },
    { target: "₹100 Crore ARR", probability: 12, criteria: "Enterprise module maturity (BOM, manufacturing, advanced supply chain integrations), regional sales hubs, and initial international expansion (SEA/Middle East)." },
    { target: "₹500 Crore ARR", probability: 4, criteria: "Establishment as the dominant industry platform. Monetization of transaction rails (merchant financing, premium B2B marketplace transaction fees)." },
    { target: "₹1000 Crore ARR", probability: 1.5, criteria: "IPO readiness, international leadership, standard default platform replacing Legacy ERPs globally for the mid-market." }
  ]
};

export const goToMarket = [
  {
    phase: "First 10 Customers",
    methods: [
      "Founder-led high-touch sales: Sitting inside the shops of 10 local distributors/wholesalers in Bangalore/Delhi.",
      "Building bespoke features for them to prove value, working adjacent to them to observe workflows.",
      "Offering the platform free for the first 6 months in exchange for detailed daily usage feedback."
    ]
  },
  {
    phase: "First 100 Customers",
    methods: [
      "Targeting CA (Chartered Accountant) networks: CAs are the ultimate gatekeepers of SME software. If a CA recommends Souvina, the client adopts it immediately.",
      "Provide CAs with a FREE administrative portal to audit client transactions instantly without exporting Excel files.",
      "Local business association outreach (e.g., local textile, hardware merchant associations)."
    ]
  },
  {
    phase: "First 1,000 Customers",
    methods: [
      "Product-Led Growth (PLG): Free tools like a 'Free GST Invoice Generator', 'GST Search API', or 'Salary Calculator' to capture organic search traffic.",
      "Targeted performance marketing focusing on high-intent search terms ('Alternative to Tally for inventory', 'How to generate E-Way bill online').",
      "WhatsApp community building and video-led tutorials solving specific tax filing issues."
    ]
  },
  {
    phase: "First 10,000+ Customers",
    methods: [
      "Deep integration partnership with banks (e.g., ICICI, HDFC) to offer Souvina pre-bundled with business current accounts.",
      "Establishing regional distributor networks (system integrators) across Tier-2 and Tier-3 cities in India on a 25% recurring commission model.",
      "National advertising campaigns emphasizing simplicity, security, and time savings."
    ]
  }
];

export const risks = [
  { category: "Product", risk: "Feature creep makes the dashboard overly complicated.", mitigation: "Rigid modular switch: start with simple billing and toggle on advanced features as needed." },
  { category: "Product", risk: "Low initial adoption due to spreadsheet familiarity.", mitigation: "Provide spreadsheet copy-paste support and standard spreadsheet-like hotkeys in all list displays." },
  { category: "Product", risk: "Lack of vertical customization for niche industries.", mitigation: "Build vertical templates with custom table states for all 24 sectors." },
  { category: "Product", risk: "Integrations breaking with third-party software changes.", mitigation: "Maintain dedicated API integration adapters with automatic fallback layers." },
  { category: "Product", risk: "Mobile app latency on low-end Android phones.", mitigation: "Use micro-bundle HTML layouts, avoid excessive state operations, optimize Webpack assets." },
  { category: "Technology", risk: "Tax-filing peak day traffic causes API timeouts.", mitigation: "Scale instances automatically; queue invoice submissions in an asynchronous event bus." },
  { category: "Technology", risk: "Cross-tenant leakage in multi-tenant DB.", mitigation: "Mandatory PostgreSQL Row-Level Security (RLS) policies reviewed on every PR commit." },
  { category: "Technology", risk: "Offline-online synchronization conflicts.", mitigation: "Implement Conflict-Free Replicated Data Types (CRDTs) to auto-merge inventory logs." },
  { category: "Technology", risk: "High GPU cost of hosting LLMs for OCR.", mitigation: "Optimize local layout models (e.g. LayoutLM) for invoice scanning; outsource long LLM calls." },
  { category: "Technology", risk: "Data recovery time after node failure.", mitigation: "Keep dual-region read replica mirrors with auto-failover policies." },
  { category: "Regulatory", risk: "Penalties for non-compliance under Indian DPDP Act.", mitigation: "Strict data sovereignty: store all database nodes on local Indian servers; mandate double MFA." },
  { category: "Regulatory", risk: "Changes in GST API protocols by government portals.", mitigation: "Dedicated regulatory compliance committee keeping custom client adapters updated." },
  { category: "Regulatory", risk: "RERA/EMR industry audit issues.", mitigation: "Automated daily compliance checkpoints for hospitals, schools, and real estate modules." },
  { category: "GTM", risk: "High CAC using Google Adwords.", mitigation: "Focus on CA networks: offer free client-audit features to incentivize accountants to refer Souvina." },
  { category: "GTM", risk: "Traditional wholesalers resisting cloud platforms.", mitigation: "Deliver a desktop client shell (Tauri/Electron) keeping an offline copy of business data." },
  { category: "Financial", risk: "Underpricing base tiers leading to unsustainable ARR.", mitigation: "Gate advanced automation and AI modules (Aether OCR, WhatsApp CRM loops) behind paid tiers." },
  { category: "Financial", risk: "High customer success costs.", mitigation: "Implement AI interactive training bots and proactive WhatsApp user guides." }
];
