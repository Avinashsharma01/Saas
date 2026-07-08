// Deep Technical Details for every Souvina Software Module
// This is parsed by the ProductDetails dynamic route page.

export const productDetailsData = {
  "Souvina-coreos": {
    name: "Souvina CoreOS",
    tagline: "The Security and Integration Kernel of the Business OS",
    description: "Souvina CoreOS is the foundational chassis upon which the entire system runs. It enforces multi-tenant row-level security isolation, scopes transaction keys by tenant_id, manages global sessions, and compiles role permissions.",
    personas: ["Chief Technology Officer", "IT Security Auditor", "Systems Architect"],
    metrics: "System Uptime (99.99%), Data isolation audit success, Global API Latency (<40ms)",
    schema: `CREATE TABLE tenants (
  tenant_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name VARCHAR(255) NOT NULL,
  domain_prefix VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation_policy ON tenants 
  USING (tenant_id = current_setting('app.current_tenant_id')::UUID);`,
    features: [
      "Automated Row-Level Security: Core query interceptors ensure no cross-tenant leakage at the DB level.",
      "Modular App Toggle Board: Admins can toggle modules on/off dynamically, freeing up client bundle size.",
      "Immutable Audit Logs: Non-repudiation log files that record user data modification events."
    ],
    techStack: "PostgreSQL, Row-Level-Security, Redis Session Stores, JSON Web Tokens (JWT)",
    roadmap: {
      mvp: "Workspace creator portals, basic email invite settings, and default Admin/Staff permission mapping.",
      future: "Federated login connections for corporate identities, B2B database linking nodes."
    }
  },
  "Souvina-ledger": {
    name: "Souvina Ledger",
    tagline: "Double-entry Accounting Core with Integrated Bank APIs",
    description: "Replaces traditional desktop accounting software with a real-time transactional double-entry ledger. Directly connects with bank statement APIs to auto-reconcile cash collections.",
    personas: ["Chief Financial Officer", "Chartered Accountant", "Cashier"],
    metrics: "Days Sales Outstanding (DSO), reconciliation velocity, audit preparation duration",
    schema: `CREATE TABLE ledger_entries (
  entry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  account_id UUID REFERENCES charts_of_accounts(account_id),
  debit DECIMAL(15, 2) DEFAULT 0.00,
  credit DECIMAL(15, 2) DEFAULT 0.00,
  posted_date TIMESTAMP NOT NULL
);`,
    features: [
      "Direct Bank Reconciliation APIs: Connects with open-banking nodes in India to match cash receipts.",
      "Dual Ledger Systems: Synchronous tracking of cash and accrual statements.",
      "Automated Trial Balances: Real-time balance sheets compiled instantly on transaction posting."
    ],
    techStack: "Node.js TS, Open Banking APIs, double-entry ledgers schemas, PostgreSQL partition tables.",
    roadmap: {
      mvp: "Invoice creation, debit/credit journal entries, bank CSV import tools.",
      future: "AI-suggested double-entry allocations based on transaction descriptors."
    }
  },
  "Souvina-stockflow": {
    name: "Souvina StockFlow",
    tagline: "Multi-branch Inventory and Supply Chain Controller",
    description: "Tracks physical product location, movement velocity, shelf-life, and cost adjustments across multiple warehouses and retail shelves.",
    personas: ["Warehouse Manager", "Procurement Head", "Logistics Controller"],
    metrics: "Inventory Turnover Ratio, stock shrinkage percentage, order picker speed",
    schema: `CREATE TABLE stock_items (
  item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  sku VARCHAR(100) NOT NULL,
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  quantity INT DEFAULT 0,
  batch_number VARCHAR(100)
);`,
    features: [
      "Multi-Branch Stock Allocation: Transfer inventory between warehouses with e-Way bill coordination.",
      "Batch Expiry Tracking: Alert pickers to pull FIFO inventory to mitigate waste.",
      "Barcode Integration: Supports hardware scanner SDKs directly in the web browser."
    ],
    techStack: "React WebUSB, IndexedDB local cache, FIFO sorting queues, flexsearch search indices.",
    roadmap: {
      mvp: "SKU directory, warehouse movement log sheets, low-stock threshold email warnings.",
      future: "Vision-enabled cameras that calculate pallet weight and counts automatically."
    }
  },
  "Souvina-omni": {
    name: "Souvina Omni",
    tagline: "Unified WhatsApp and Multi-Channel Customer Relations Manager",
    description: "Combines WhatsApp Business API threads, email communications, support tickets, and sales pipelines into a single timeline.",
    personas: ["Sales Executive", "Customer Support Lead", "Wholesale Agent"],
    metrics: "Lead response time, client message conversion, support ticket resolve duration",
    schema: `CREATE TABLE CRM_conversations (
  chat_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  channel VARCHAR(50) NOT NULL,
  external_user_phone VARCHAR(20) NOT NULL,
  messages JSONB DEFAULT '[]'::JSONB
);`,
    features: [
      "Native WhatsApp API: Message clients directly from CRM boards without context switches.",
      "Conversation Pipelines: Drag-and-drop board layouts to track dealer leads.",
      "Customer History Timeline: See invoice history, payments, and support logs in one feed."
    ],
    techStack: "WhatsApp Business API webhooks, Socket.io, Node.js queue workers, Redis pub/sub.",
    roadmap: {
      mvp: "Contact lists, manual WhatsApp messaging layouts, CRM stages kanban view.",
      future: "Automatic WhatsApp drafts composed by Aether AI based on payment terms."
    }
  },
  "Souvina-pos": {
    name: "Souvina POS",
    tagline: "Offline-First Fast Checkout Terminal for Counter Sales",
    description: "Fast-loading billing interface designed to work on low-spec Android devices and retain function even during broadband disconnects.",
    personas: ["Billing Cashier", "Retail Store Manager"],
    metrics: "Transactions per minute, terminal crash frequency, offline data sync latency",
    schema: `CREATE TABLE local_sales_queue (
  sale_id VARCHAR(100) PRIMARY KEY,
  tenant_id UUID NOT NULL,
  receipt_data JSONB NOT NULL,
  is_synced BOOLEAN DEFAULT FALSE
);`,
    features: [
      "IndexedDB Offline Mode: Run complete checkouts without active internet, syncing when online.",
      "Hardware Barcode Scanning: Direct connection to USB/Bluetooth scanner devices.",
      "Card Terminal Syncs: Wireless payment sync to PineLabs/Mswipe terminals."
    ],
    techStack: "IndexedDB API, React offline listeners, WebSerial, Tauri desktop wrapper.",
    roadmap: {
      mvp: "Fast billing grid search, barcode scanning, print receipt layout template.",
      future: "Dual-screen customer display sync with real-time video ad integration."
    }
  },
  "Souvina-gst": {
    name: "Souvina GST",
    tagline: "e-Invoicing, E-Way Bill and Tax Compliance Compiler",
    description: "Connects transactions to the Indian GST network, instantly generating IRN numbers, e-Way bills, and compiling tax audit drafts.",
    personas: ["Chartered Accountant", "Finance Executive", "Auditor"],
    metrics: "GST return preparation speed, e-invoice API error rate, compliance fine penalty rates",
    schema: `CREATE TABLE gst_einvoices (
  invoice_id UUID PRIMARY KEY REFERENCES ledger_entries(entry_id),
  irn VARCHAR(64) UNIQUE,
  signed_invoice_qr TEXT,
  gstn_status VARCHAR(50)
);`,
    features: [
      "One-Click IRN Token Generation: Send invoice payload to government portal, download signed QR.",
      "GSTR-1 Draft Compiler: Auto-group B2B and B2C sales figures into GSTR tables.",
      "GSTR-2B Recon Engine: Parse purchase records against client GST dashboard logs."
    ],
    techStack: "NIC GST APIs, XML schemas, crypto signing nodes, PostgreSQL JSON validation engines.",
    roadmap: {
      mvp: "e-Invoice JSON file generator, GSTIN validation checks.",
      future: "Direct return filing integration with automated OTP filing."
    }
  },
  "Souvina-people": {
    name: "Souvina People",
    tagline: "Employee Geofenced Attendance and Compliance Payroll System",
    description: "Integrates staff shift schedules, mobile geofenced check-ins, and Indian payroll regulations (PF, ESIC, Professional Tax) into one interface.",
    personas: ["HR Manager", "Payroll Auditor", "Field Employee"],
    metrics: "Payroll calculation speed, attendance error correction frequency, employee clock-in compliance",
    schema: `CREATE TABLE employee_shifts (
  shift_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  employee_id UUID NOT NULL,
  clock_in TIMESTAMP,
  clock_out TIMESTAMP,
  lat_lng_checkin POINT
);`,
    features: [
      "Geo-fenced Mobile Attendance: Employees check-in only when inside defined store boundaries.",
      "Indian Statutory Payroll: Auto-calculate PF, ESIC, and TDS deductions.",
      "Flexible Shifts Planner: Create rotas for dynamic retail or restaurant employees."
    ],
    techStack: "HTML5 Geolocation API, PDF calculation engines, shift rotas scheduling databases.",
    roadmap: {
      mvp: "Employee check-in via mobile UI, basic monthly salary sheets generation.",
      future: "Face match attendance check using client camera OCR."
    }
  },
  "Souvina-marketing": {
    name: "Souvina Marketing",
    tagline: "Automated Customer WhatsApp and SMS Promotion Manager",
    description: "Automate custom customer re-engagement campaigns based on purchase logs, letting merchants send promo coupon codes via WhatsApp.",
    personas: ["Marketing Head", "Store Owner"],
    metrics: "Promo coupon redemption rate, customer campaign click-through, promo acquisition cost",
    schema: `CREATE TABLE marketing_campaigns (
  campaign_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  channels VARCHAR(50)[] NOT NULL,
  receivers_count INT DEFAULT 0
);`,
    features: [
      "Segment Builder: Target customers who bought specific products but haven't returned in 30 days.",
      "Official WhatsApp Campaigns: Deploy template messages with custom variables.",
      "ROI Tracking Dashboards: Reconcile coupon use in Souvina POS against campaign cost logs."
    ],
    techStack: "WhatsApp marketing endpoints, PostgreSQL analytics queries, cron job trigger engines.",
    roadmap: {
      mvp: "Customer contact uploads, manual segment creator templates, campaign logs.",
      future: "Aether AI copy generator that tests variations of promotional templates."
    }
  },
  "Souvina-analytics": {
    name: "Souvina Analytics",
    tagline: "Cross-Module Business Intelligence and Operational Reporter",
    description: "Aggregates CRM activity, inventory velocity, and accounting ledger statements to compile dashboard reports.",
    personas: ["Business Owner", "CFO", "Regional Manager"],
    metrics: "Report load speed, custom dashboard configurations, operational metric accuracy",
    schema: `CREATE TABLE dashboard_widgets (
  widget_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  title VARCHAR(100),
  query_config JSONB NOT NULL
);`,
    features: [
      "Dynamic Widget Panels: Build custom dashboard widgets for key performance metrics.",
      "Custom Report Compiler: Export CSV/PDF files of any relational table.",
      "Consolidated multi-branch reporting: Track margin changes across all warehouses in one screen."
    ],
    techStack: "ClickHouse data exports, SQL views, Chart.js visual wrappers.",
    roadmap: {
      mvp: "Monthly profit table, core ledger visual chart, inventory valuation metrics.",
      future: "Natural language query box translating voice instructions into SQL graphs."
    }
  },
  "aether-ai-assistant": {
    name: "Aether AI Assistant",
    tagline: "Omnipresent Intelligence Engine Core",
    description: "Aether AI acts as the system brain, automating manual entries, verifying compliance tax details, and responding to natural voice queries.",
    personas: ["Store Cashier", "Inventory Manager", "CEO"],
    metrics: "OCR accuracy rate, automation time savings, voice conversion success",
    schema: `CREATE TABLE ai_inference_logs (
  inference_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  module VARCHAR(50) NOT NULL,
  confidence_score DECIMAL(5, 2)
);`,
    features: [
      "OCR Invoice Reader: Extract billing items from photo snaps to create stock ledger items.",
      "Conversational SQL: Voice input commands like 'Show me yesterday's sales' translated into graphs.",
      "Compliance Guard: Automatic scanning of accounts to spot tax calculation anomalies."
    ],
    techStack: "LayoutLM OCR engines, LLM tokenizers, vector databases, node classification agents.",
    roadmap: {
      mvp: "Document upload OCR extractor, simple dashboard Q&A prompt interface.",
      future: "Voice ledger dictation translating local language recordings into accounting entries."
    }
  },
  "Souvina-projects": {
    name: "Souvina Projects",
    tagline: "Task and Resource Allocator for Service Firms",
    description: "Manages project progress, staff assignments, timesheets, and customer milestones for professional service organizations.",
    personas: ["Project Director", "Account Manager", "Consultant"],
    metrics: "On-time project milestone delivery, staff billable utilization rate",
    schema: `CREATE TABLE project_tasks (
  task_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL,
  assigned_user UUID NOT NULL,
  status VARCHAR(50) DEFAULT 'open'
);`,
    features: [
      "Interactive Gantt Visualizers: Track milestones and check resource blocking.",
      "Timesheet Time Loggers: Employees log billable hours against specific task keys.",
      "Milestone Billing Sync: Trigger draft invoice creation in Souvina Ledger on milestone close."
    ],
    techStack: "D3 Gantt charts, timesheets controllers, client task logs.",
    roadmap: {
      mvp: "Kanban board views, task allocations settings, manual timesheet logs.",
      future: "AI resource planner forecasting delay probability based on historic logs."
    }
  },
  "Souvina-documents": {
    name: "Souvina Documents",
    tagline: "Secure PDF and Document Collaboration Vault",
    description: "Enforces enterprise-grade encryption and access controls over contract documents, receipts, and compliance files.",
    personas: ["Legal Auditor", "Accountant"],
    metrics: "Secure document share log audits, OCR indexing speed",
    schema: `CREATE TABLE company_documents (
  doc_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  file_url TEXT NOT NULL,
  encryption_key_hash VARCHAR(255)
);`,
    features: [
      "Access Permission Controls: Restrict access to payroll folders to HR roles only.",
      "PDF Viewer Annotations: Share comments on invoice PDFs directly inside the app.",
      "Semantic Search Indexing: Search across file names and inside the actual PDF text."
    ],
    techStack: "S3 encrypted buckets, PostgreSQL pgvector indexes, semantic text extraction tools.",
    roadmap: {
      mvp: "Folder layout upload settings, PDF viewer component, basic sharing controls.",
      future: "Automatic contract clause comparison AI model."
    }
  },
  "Souvina-chat": {
    name: "Souvina Chat",
    tagline: "Internal Team Threads and Shared Context Space",
    description: "Replaces external chat apps with contextual channels tied to business records like specific deals, customer profiles, or stock transactions.",
    personas: ["All Team Members"],
    metrics: "Daily active users, communication response time, app context switch reduction",
    schema: `CREATE TABLE channel_messages (
  message_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  channel_id UUID NOT NULL,
  author_id UUID NOT NULL,
  content TEXT NOT NULL
);`,
    features: [
      "Record-linked Chat: Open chat threads directly inside a specific Invoice or Lead profile.",
      "Team Channels: Organise threads by project, branch, or department.",
      "Shared Context Pins: Pin files, notes, and key metrics directly inside chats."
    ],
    techStack: "WebSocket client controllers, Redis state caching, real-time message relays.",
    roadmap: {
      mvp: "Direct messages, group channels, document share integrations.",
      future: "AI conversation summary logs compiling threads into action points."
    }
  },
  "Souvina-nexus": {
    name: "Souvina Nexus (Marketplace)",
    tagline: "Third-party Integration and App Marketplace Platform",
    description: "Allows external developers to build plugins that extend Souvina, creating a powerful platform ecosystem.",
    personas: ["App Developers", "Enterprise Integrators"],
    metrics: "Nexus third-party installs, developer API traffic volume",
    schema: `CREATE TABLE marketplace_apps (
  app_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  developer_name VARCHAR(100),
  webhook_url TEXT,
  scopes VARCHAR(50)[]
);`,
    features: [
      "App Sandbox Console: Developers register applications and manage OAuth client access scopes.",
      "Nexus Install Manager: Merchants install third-party plugins with one click.",
      "Unified App Billing: Third-party apps are billed directly through Souvina invoices."
    ],
    techStack: "OAuth2 authentication nodes, webhook event registers, app billing adapters.",
    roadmap: {
      mvp: "Developer tokens manager interface, connection keys panels.",
      future: "Live app store directory with merchant ratings and reviews."
    }
  },
  "Souvina-devforge": {
    name: "Souvina DevForge",
    tagline: "Developer API Platform and System Webhook Hub",
    description: "The API control console for internal IT departments and systems integrators to programmatically sync legacy databases with Souvina.",
    personas: ["Systems Integrators", "Software Engineers"],
    metrics: "API uptime logs, integration developer NPS",
    schema: `CREATE TABLE developer_tokens (
  token_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(tenant_id),
  api_key_hash VARCHAR(255) NOT NULL,
  rate_limit_per_min INT DEFAULT 120
);`,
    features: [
      "API Key Manager: Create, revoke, and monitor read/write access tokens.",
      "Live Gateway Log Monitors: View real-time webhook responses and HTTP request logs.",
      "Webhook Tester: Simulate events like invoice creation to test downstream client endpoints."
    ],
    techStack: "API gateways rate limiters, request log parsers, JWT scopes.",
    roadmap: {
      mvp: "Create tokens manager tab, basic request statistics logging.",
      future: "Dynamic local system emulator for offline integration tests."
    }
  },
  "Souvina-customer-portal": {
    name: "Souvina Customer Portal",
    tagline: "White-labeled Consumer Invoice and Order Tracker",
    description: "Self-service web page for end customers to check invoice statements, track dispatches, and process invoice payments.",
    personas: ["End Consumer", "Wholesale Buyer Client"],
    metrics: "Self-service payment rate, invoice download counts, portal logins count",
    schema: `CREATE TABLE client_sessions (
  session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL,
  last_activity TIMESTAMP WITH TIME ZONE
);`,
    features: [
      "Direct Payment Integrations: Direct links on bills to process payments via UPI/Card.",
      "Dispatch Shipping Locators: Real-time logistics tracking integrations.",
      "Multi-invoice statements downloader: B2B clients download annual statements for reconciliation."
    ],
    techStack: "Razorpay/Stripe API gateways, public client portal shells, PDF compiler engines.",
    roadmap: {
      mvp: "Simple invoice download page, payment gateway redirects.",
      future: "Interactive client dispute and service ticket manager interface."
    }
  },
  "Souvina-vendor-portal": {
    name: "Souvina Vendor Portal",
    tagline: "Supplier Inventory Catalog and Purchase Order Portal",
    description: "Gives supplier networks access to view purchase orders, upload stock pricing worksheets, and check warehouse reception statuses.",
    personas: ["Wholesale Supplier", "Distributor Partner"],
    metrics: "PO response time, stock sheet upload speed, delivery note accuracy",
    schema: `CREATE TABLE supplier_catalogs (
  catalog_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id UUID NOT NULL,
  sku VARCHAR(100) NOT NULL,
  unit_price DECIMAL(15, 2)
);`,
    features: [
      "Purchase Order Managers: Suppliers review, accept, or flag incoming buy orders.",
      "Stock Catalog Uploader: Excel parser to update raw material price catalog logs.",
      "GRN Inspection Reports: Verify quantity received vs invoice statements."
    ],
    techStack: "Excel upload parsers, PO database schemas, warehouse check components.",
    roadmap: {
      mvp: "PO download console, catalog update page.",
      future: "Automatic stock levels share trigger, prompting replenishment orders."
    }
  },
  "Souvina-partner-portal": {
    name: "Souvina Partner Portal",
    tagline: "Chartered Accountant and Compliance Review Platform",
    description: "Gives auditing partners secure read-only access to clients' Ledgers, GST sheets, and balance statements to ease tax filing operations.",
    personas: ["Chartered Accountant", "Tax Auditor"],
    metrics: "Auditor review duration, clients referred rate, compliance error rates",
    schema: `CREATE TABLE partner_client_access (
  mapping_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id UUID NOT NULL,
  client_tenant_id UUID REFERENCES tenants(tenant_id),
  access_granted_at TIMESTAMP WITH TIME ZONE
);`,
    features: [
      "Auditor Ledger Reviewer: Verify accounting transactions side-by-side with bank PDFs.",
      "Bulk Export Tool: Quick download of clients' data for filing returns.",
      "Direct Compliance File Uploads: Submit draft returns directly to tax engines."
    ],
    techStack: "Auditor workspace dashboard layouts, JSON exports generators, document review systems.",
    roadmap: {
      mvp: "Read-only client list console, accounting statement viewer dashboards.",
      future: "Real-time compliance dashboard tracking all client deadlines in one calendar."
    }
  }
};
export { productDetailsData as default };
