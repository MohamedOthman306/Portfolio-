export interface KpiMetric {
  value: string;
  label: string;
  detail?: string;
}

export interface CaseStudyMedia {
  id: string;
  type: 'image' | 'video' | 'schema';
  src?: string;
  title: string;
  caption: string;
  alt?: string;
}

export interface StarSection {
  situationTask: string;
  action: string;
  result: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  metrics: KpiMetric[];
  star: StarSection;
  tradeOffs: string;
  decisionValue: string;
  media: CaseStudyMedia[];
  tools: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'corporacion-favorita',
    title: 'Corporación Favorita — Retail Demand Planning & Supply Chain Analytics',
    subtitle: 'End-to-end Microsoft Fabric pipeline, ABC × XYZ segmentation, and ontology-grounded Copilot walkthrough.',
    badge: 'Screenshots & Video Walkthrough (Fabric Trial Ended)',
    summary:
      'Multi-store grocery demand planning across 54 stores and 4,036 SKUs, separating true zero-demand days from structural cutoffs to guide perishable replenishment.',
    metrics: [
      { value: '125.5M+', label: 'Records', detail: 'Historical sales rows' },
      { value: '1.07B', label: 'Net Units', detail: 'Full period volume' },
      { value: '54', label: 'Stores', detail: 'Across store types A–E' },
      { value: '4,036', label: 'Active Items', detail: '31.9% perishable share' },
      { value: '52.4%', label: 'WAPE', detail: '-0.21% bias · 82.42% coverage' },
      { value: '443', label: 'A-Class Watchlist', detail: 'High-volume, variable demand' },
    ],
    star: {
      situationTask:
        'Balance stockouts against spoilage and overstock across 54 stores and 4,036 SKUs (31.9% perishable) while separating real zero-sales days from structural cutoffs such as store openings or assortment gaps.',
      action:
        'Built a Bronze–Silver–Gold Microsoft Fabric pipeline feeding a galaxy schema and the sm_favorita Direct Lake semantic model. Implemented ABC × XYZ segmentation, forecast error decomposition (WAPE, bias, and coverage), store-level profiling, and an ontology-grounded Copilot demo video powered by local FastAPI + Gemini + a 6-rule RDF ontology custom visual.',
      result:
        'Delivered differentiated replenishment guidance, prioritized 443 A-class variable-demand SKUs on an operational watchlist, and established clear data boundaries between true demand signals and structural reporting gaps.',
    },
    tradeOffs:
      'Keeping bias near zero (-0.21%) reduces systematic over- or under-ordering at aggregate scale, while SKU-level WAPE (52.4%) highlights where variability requires tighter human review on A-class items.',
    decisionValue:
      'Shifts planners from uniform safety-stock rules to tiered replenishment focus—protecting availability on high-velocity staples while curbing waste on volatile perishable SKUs.',
    media: [
      {
        id: 'fav-overview',
        type: 'image',
        src: '/projects/favorita/overview.png',
        title: 'Overview',
        caption: 'Executive summary tracking 1.07B net units, 52.4% WAPE, 31.9% perishable share, and 4,036 active items across store types and states.',
        alt: 'Corporación Favorita Power BI Overview dashboard showing net units, WAPE, perishable share, and active items',
      },
      {
        id: 'fav-demand',
        type: 'image',
        src: '/projects/favorita/demand-analysis.png',
        title: 'Demand Analysis',
        caption: 'Seasonality, weekday shopping peaks, promotional uplift by family, payday index (1.014), and the 2016 earthquake demand spike window.',
        alt: 'Corporación Favorita Demand Analysis dashboard showing seasonality, promotions, weekday index, and earthquake impact',
      },
      {
        id: 'fav-segmentation',
        type: 'image',
        src: '/projects/favorita/item-segmentation.png',
        title: 'Item Segmentation',
        caption: 'ABC × XYZ classification matrix isolating 443 A-class items with variable demand (Y/Z) on a priority watchlist.',
        alt: 'Corporación Favorita Item Segmentation dashboard with ABC x XYZ matrix and A-class priority watchlist',
      },
      {
        id: 'fav-store',
        type: 'image',
        src: '/projects/favorita/store-profile.png',
        title: 'Store Profile',
        caption: 'Store-level assortment depth, daily traffic, units per transaction, peak-to-average (p95) ratios, and perishable share by store type.',
        alt: 'Corporación Favorita Store Profile dashboard comparing assortment depth, traffic, and perishable share',
      },
      {
        id: 'fav-forecast',
        type: 'image',
        src: '/projects/favorita/forecast-analysis.png',
        title: 'Forecast Analysis',
        caption: 'WAPE (52.4%), bias (-0.21%), and forecast coverage (82.42%) decomposed by date, promo status, product family, and demand volatility.',
        alt: 'Corporación Favorita Forecast Analysis dashboard with WAPE and bias over time and promo breakdown',
      },
      {
        id: 'fav-network',
        type: 'image',
        src: '/projects/favorita/network-coverage.png',
        title: 'Network Coverage',
        caption: 'Numeric distribution (72.1%), family × store-type coverage matrix, and store reach separating 107 narrow-reach items from 2,098 full-reach SKUs.',
        alt: 'Corporación Favorita Network Coverage dashboard showing numeric distribution and items by store reach',
      },
      {
        id: 'fav-video',
        type: 'video',
        src: '/projects/favorita/agent-answering.mp4',
        title: 'Agent Answering (Video)',
        caption: 'Local walkthrough of the ontology-grounded Copilot custom visual powered by FastAPI, Gemini, and a 6-rule RDF ontology answering demand-planning questions.',
      },
    ],
    tools: [
      'Microsoft Fabric',
      'Direct Lake',
      'Galaxy Schema',
      'Power BI',
      'DAX',
      'ABC × XYZ',
      'FastAPI',
      'Gemini',
      'RDF Ontology',
    ],
  },
  {
    id: 'mta-ridership',
    title: 'MTA Subway Ridership Analysis & Demand Forecasting',
    subtitle: 'Lakehouse architecture, daily star schema, recovery tracking, and MLflow-registered 7-day forecasting.',
    badge: 'Architecture & Report Walkthrough',
    summary:
      'Unified transit demand view across 428 subway stations connecting multi-year COVID recovery, calendar seasonality, and spatial concentration to repeatable 7-day forecasts.',
    metrics: [
      { value: '224M+', label: 'Hourly Rows', detail: '~12.2B entries' },
      { value: '428', label: 'Stations', detail: 'Across 5 NYC boroughs' },
      { value: '4.67M', label: 'Pre-COVID Baseline', detail: '58.80% decline · 70.32% recovery' },
      { value: '6.2%', label: '7-Day WAPE (System)', detail: '8.8% station · 10.5% fine' },
    ],
    star: {
      situationTask:
        'Track multi-year transit demand, post-COVID recovery, seasonality, and station concentration across 428 stations while supporting repeatable 7-day forecasting.',
      action:
        'Engineered a Bronze–Silver–Gold Lakehouse transforming 224M+ hourly rows into a daily star schema (fact_ridership_daily joined to dim_date, dim_station, and dim_fare_class). Built recovery, calendar, and geographic report views and registered a Poisson gradient boosting forecast in MLflow across 5,136 series.',
      result:
        'Delivered a unified operational view linking historical recovery patterns and spatial demand concentration directly to a repeatable 7-day forecast across system, station, and fine-grained levels.',
    },
    tradeOffs:
      'Aggregating hourly entries to a daily star schema keeps reporting fast and interpretable across 428 stations while preserving the granularity needed to forecast 5,136 distinct series.',
    decisionValue:
      'Connects long-term recovery context (70.32% of pre-COVID baseline) with short-horizon accuracy (6.2% system WAPE) so transit teams can plan staffing and station operations from one source of truth.',
    media: [
      {
        id: 'mta-overview',
        type: 'image',
        src: '/projects/mta/overview.jpg',
        title: 'Overview',
        caption: 'High-level ridership dashboard showing monthly trends, borough distribution, fare-group mix, and YoY/YTD momentum.',
        alt: 'MTA Ridership Analysis Overview dashboard with monthly trends, borough bars, and fare group mix',
      },
      {
        id: 'mta-schema',
        type: 'schema',
        title: 'Star Schema (ERD)',
        caption: 'Daily star schema architecture modeling fact_ridership_daily with conformed dimensions: dim_date, dim_station, and dim_fare_class.',
      },
      {
        id: 'mta-covid',
        type: 'image',
        src: '/projects/mta/covid-analysis.jpg',
        title: 'Covid Analysis',
        caption: 'Pre-COVID baseline (4.67M avg daily), COVID decline (58.80%), recovery rate (70.32%), borough recovery comparison, and trend view.',
        alt: 'MTA Covid Impact dashboard showing pre-COVID baseline, decline percentage, and recovery by borough',
      },
      {
        id: 'mta-seasonal',
        type: 'image',
        src: '/projects/mta/seasonal-trend.jpg',
        title: 'Seasonal Trend',
        caption: 'Monthly seasonality index, weekday vs. weekend splits (54.62% weekend share of weekday), day-of-week profile, and holiday impact (-46.02%).',
        alt: 'MTA Seasonal Trends dashboard showing weekday vs weekend ridership, seasonality index, and holiday impact',
      },
      {
        id: 'mta-geo',
        type: 'image',
        src: '/projects/mta/geoanalysis.jpg',
        title: 'Geographic Analysis',
        caption: 'Station-level ridership share across 428 stations (~12.21B total entries), led by Manhattan with top 20 stations generating about 27% of total volume.',
        alt: 'MTA Geographic Analysis dashboard showing station concentration table and top 20 stations Pareto chart',
      },
    ],
    tools: [
      'Lakehouse (Bronze–Silver–Gold)',
      'Star Schema',
      'Power BI',
      'Poisson Gradient Boosting',
      'MLflow',
      'Time-Series Forecasting',
    ],
  },
];

export interface CaseStudyData {
  overview?: string;
  businessProblem?: string;
  dataset?: {
    source?: string;
    size?: string;
    description: string;
    keyFields?: string[];
  };
  dataCleaning?: string[];
  eda?: {
    description: string;
    keyFindings?: string[];
  };
  analysis?: {
    methodology: string;
    steps?: string[];
    sqlQuerySnippet?: string;
  };
  featureEngineering?: string[];
  keyInsights?: string[];
  visualizations?: {
    description: string;
    charts?: { title: string; type: string; purpose: string }[];
  };
  recommendations?: string[];
  tools?: { name: string; role: string }[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  problem: string;
  dataset: string;
  analysis: string;
  process: string[];
  tools: string[];
  featured?: boolean;
  color: string;
  github?: string;
  liveUrl?: string;
  caseStudy?: CaseStudyData;
}

export const PROJECTS: Project[] = [
  {
    id: "customer-churn",
    title: "Customer Churn Prediction",
    category: "Predictive Analytics",
    problem:
      "Explore customer behavior and service patterns associated with churn.",
    dataset:
      "Customer usage, billing, support, and demographic data.",
    analysis:
      "Explore retention patterns with cohort segmentation, behavior comparisons, and correlation analysis.",
    process: [
      "Prepared customer usage, billing, support, and demographic data",
      "Performed EDA to identify distributions, outliers, and missing value patterns",
      "Compared retention patterns across customer groups",
      "Explored associations between customer behavior and churn",
      "Outlined a Power BI dashboard concept for reviewing retention patterns",
    ],
    tools: ["Python", "SQL", "Power BI", "Pandas", "Scikit-learn"],
    featured: true,
    color: "#3FC1C9",
  },
  {
    id: "sales-performance",
    title: "Sales Performance Dashboard",
    category: "Business Intelligence",
    problem:
      "Explore sales performance by time, product, and region to support clearer reporting.",
    dataset:
      "Order-level sales records with product, region, and CRM context.",
    analysis:
      "Structure sales measures and dashboard views for time, product, and regional comparisons.",
    process: [
      "Prepared sales and CRM data for analysis",
      "Designed star schema data model with fact and dimension tables",
      "Created DAX measures for growth, rolling averages, and forecast comparisons",
      "Designed views for regional and product-level exploration",
      "Planned report refresh and self-service access",
    ],
    tools: ["Power BI", "SQL Server", "DAX", "Excel", "Python"],
    color: "#364F6B",
  },
  {
    id: "supply-chain",
    title: "Supply Chain Optimization",
    category: "Operations Analytics",
    problem:
      "Explore inventory availability and demand patterns across products and suppliers.",
    dataset:
      "Inventory, purchase order, supplier lead-time, shipment, and demand data.",
    analysis:
      "Review demand patterns and inventory variability using time-series and ABC-XYZ analysis.",
    process: [
      "Prepared purchase order, inventory, and shipment data",
      "Performed time-series decomposition (trend, seasonality, residual)",
      "Built an ABC-XYZ classification matrix for inventory items",
      "Calculated dynamic safety stock levels using lead time variability",
      "Outlined a Tableau dashboard for inventory monitoring",
    ],
    tools: ["Python", "SQL", "Tableau", "Excel", "Statsmodels"],
    color: "#48688c",
  },
  {
    id: "marketing-attribution",
    title: "Marketing Attribution Analysis",
    category: "Marketing Analytics",
    problem:
      "Explore how marketing channels contribute to customer journeys and conversions.",
    dataset:
      "Marketing touchpoint, advertising spend, and conversion event data.",
    analysis:
      "Compare first-touch, last-touch, and data-driven attribution approaches across customer journeys.",
    process: [
      "Prepared touchpoint data across marketing channels",
      "Mapped customer journeys from first touch to conversion",
      "Built and compared first-touch, last-touch, and data-driven attribution models",
      "Performed ROI analysis by channel using each attribution model",
      "Outlined channel performance views for budget analysis",
    ],
    tools: ["Python", "Google Analytics", "SQL", "Pandas", "Matplotlib"],
    color: "#2fa1a8",
  },
];

export const SERVICES = [
  {
    id: "data-cleaning",
    title: "Data Cleaning & Preparation",
    description:
      "Transform raw, messy datasets into analysis-ready structures. Handle missing values, outliers, duplicates, and inconsistencies.",
    icon: "filter",
    tools: ["Python", "Pandas", "SQL", "Excel"],
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description:
      "Systematic exploration and statistical analysis to uncover hidden patterns, relationships, and anomalies in your data.",
    icon: "search",
    tools: ["Python", "SQL", "R", "Excel"],
  },
  {
    id: "sql-analysis",
    title: "SQL Analysis",
    description:
      "Design complex queries, optimize database performance, and extract meaningful insights from relational databases.",
    icon: "database",
    tools: ["PostgreSQL", "MySQL", "SQL Server", "BigQuery"],
  },
  {
    id: "dashboards",
    title: "Dashboard Development",
    description:
      "Build interactive, self-service dashboards that empower stakeholders to explore data and make informed decisions.",
    icon: "layout",
    tools: ["Power BI", "Tableau", "DAX", "Looker"],
  },
  {
    id: "powerbi-tableau",
    title: "Power BI / Tableau",
    description:
      "End-to-end BI solutions from data modeling to polished visual analytics and executive-level storytelling.",
    icon: "layers",
    tools: ["Power BI", "Tableau", "DAX", "Power Query"],
  },
  {
    id: "excel-analysis",
    title: "Excel Analysis",
    description:
      "Advanced Excel modeling with pivot tables, VLOOKUP, complex formulas, and automated reporting workflows.",
    icon: "table",
    tools: ["Excel", "VBA", "Power Query", "Power Pivot"],
  },
  {
    id: "reporting",
    title: "Business Reporting",
    description:
      "Create clear, actionable reports that translate complex data into business narratives stakeholders can act on.",
    icon: "bar-chart",
    tools: ["Power BI", "Excel", "Python", "Google Sheets"],
  },
];

export const BUSINESS_QUESTIONS = [
  {
    question: "Why are sales declining?",
    data: "Transaction logs, seasonal trends, competitor pricing, customer feedback",
    analysis:
      "Time-series decomposition, cohort analysis, price elasticity modeling",
    insight:
      "Sales declined 18% in Q3 due to a pricing mismatch in the mid-tier segment, not overall market contraction",
    action:
      "Introduce a competitive mid-tier bundle, projected to recover 72% of lost revenue",
  },
  {
    question: "Which customers create the most value?",
    data: "Customer lifetime value data, purchase history, engagement metrics",
    analysis: "RFM segmentation, CLV modeling, behavioral clustering",
    insight:
      "Top 8% of customers generate 41% of revenue, but 60% are at risk of churning within 6 months",
    action:
      "Launch a VIP retention program with personalized offers for high-value at-risk segments",
  },
  {
    question: "What drives retention?",
    data: "Churn data, product usage logs, support interactions, NPS scores",
    analysis:
      "Survival analysis, feature importance ranking, satisfaction correlation",
    insight:
      "Product adoption in the first 14 days is the strongest retention predictor — not pricing or support quality",
    action:
      "Redesign onboarding flow to ensure 3 key feature activations within the first week",
  },
  {
    question: "Where are opportunities being lost?",
    data: "Funnel data, lead scoring, conversion paths, sales cycle duration",
    analysis:
      "Funnel analysis, drop-off mapping, lead quality scoring, win/loss analysis",
    insight:
      "52% of qualified leads drop off between demo and proposal due to a 9-day response gap",
    action:
      "Automate proposal generation to reduce response time from 9 days to 2 days",
  },
  {
    question: "Which products are underperforming?",
    data: "Product sales data, margin analysis, customer reviews, market share",
    analysis:
      "BCG matrix analysis, margin contribution analysis, market basket analysis",
    insight:
      "3 products consume 25% of marketing budget but contribute only 4% of profit margin",
    action:
      "Sunset underperforming products and reallocate resources to high-margin growth items",
  },
];

// ======================================
// EXPERIENCE & EDUCATION DATA
// Edit this to add your own entries
// ======================================
export interface ExperienceItem {
  id: string;
  type: 'work' | 'education' | 'training' | 'internship';
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
  tools?: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "edu-1",
    type: "education",
    title: "Bachelor’s Degree in Information Technology and Computer Science",
    organization: "Sinai University",
    location: "Kantara East, Egypt",
    startDate: "Sep 2019",
    endDate: "Feb 2024",
    description:
      "Studied computer science, information technology, programming, databases, software engineering, data science, and statistics, building a strong foundation for working with data and solving technical problems.",
    highlights: [
      "**GPA:** 3.02 / 4.00 (Very Good)",
      "Relevant Coursework: Data Analysis · Statistics · Databases · Programming · Software Engineering",
      "Graduation Project: Road Anomalies Detection System using Mobile Crowdsourcing — a Flutter/Firebase application for collecting and analyzing geotagged road images.",
    ],
  },
  {
    id: "exp-1",
    type: "work",
    title: "Customer Service Representative — TUI UK Account",
    organization: "Teleperformance",
    location: "5th Settlement, Egypt",
    startDate: "Jan 2026",
    endDate: "May 2026",
    description:
      "Handled UK customer requests related to holiday reservations, cancellations, refunds, and booking modifications while maintaining accuracy and service quality.",
    highlights: [
      "Resolved customer issues by understanding their needs, investigating problems, and providing appropriate solutions.",
      "Worked with performance KPIs such as **Average Handling Time (AHT)** and **First Contact Resolution (FCR)**, and understood how they reflect operational performance and customer experience.",
      "Developed strong communication, problem-solving, attention to detail, and customer-focused decision-making skills in a fast-paced environment.",
    ],
  },
  {
    id: "training-1",
    type: "training",
    title: "Professional Data Analyst",
    organization: "Digital Egypt Pioneers Initiative (DEPI)",
    location: "Online",
    startDate: "July 2026",
    endDate: "Dec 2026",
    description:
      "Intensive practical training covering the end-to-end data analysis workflow, from data preparation and exploration to visualization and business insights.",
    highlights: [
      "Use Python for data cleaning, exploratory analysis, feature engineering, and feature scaling.",
      "Apply SQL for data extraction, transformation, joins, subqueries, CTEs, and analytical queries.",
      "Build dashboards and reports using Power BI, Tableau, Excel, and Power Query.",
      "Practice statistical analysis and translate data findings into clear business insights.",
    ],
  },
];
