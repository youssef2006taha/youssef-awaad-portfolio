
// Journey certificates
import depiCert1 from "../../assets/certificates/depi1.png";
import depiCert2 from "../../assets/certificates/depi2.png";
import odcCert from "../../assets/certificates/orange.png";
import ntiSummerCert from "../../assets/certificates/nti.png";
import tawarCert from "../../assets/certificates/keer.png";

// Project screenshots
import superStoreOverview from "../../assets/projects/Super Store/Super Store Overview.png";
import superStoreModeling from "../../assets/projects/Super Store/super store modeling.png";
import adventureSales from "../../assets/projects/Dashboard/Sales.jpg";
import adventureSales1 from "../../assets/projects/Dashboard/Sales1.jpg";
import adventureSales2 from "../../assets/projects/Dashboard/Sales2.jpg";
import adventureSales3 from "../../assets/projects/Dashboard/Sales3.jpg";
import adventureSales4 from "../../assets/projects/Dashboard/Sales4.jpg";
import adventureSales5 from "../../assets/projects/Dashboard/Sales5.jpg";
import adventureModeling from "../../assets/projects/Dashboard/adventure modling.png";
import electronicOverview from "../../assets/projects/Electronic Sales/Over view.png";
import electronicOrders from "../../assets/projects/Electronic Sales/Orders Analysis.png";
import electronicHome from "../../assets/projects/Electronic Sales/Home Page.png";
import electronicModeling from "../../assets/projects/Electronic Sales/Elctronic Sales Modeling.png";
import ecommercePivots from "../../assets/projects/Ecomerce Sales & profit/Ecommerce Pivots.png";
import ecommerce1 from "../../assets/projects/Ecomerce Sales & profit/Ecommerce1.jpg";
import ecommerce2 from "../../assets/projects/Ecomerce Sales & profit/Ecommerce2.jpg";
import instantDashboard from "../../assets/projects/Sales Dashboard Instant/Excel Dashboard.png";
import instantModeling from "../../assets/projects/Sales Dashboard Instant/Excel Modeling.png";
import instantPivots from "../../assets/projects/Sales Dashboard Instant/Excel Pivots.png";
import telco1 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM.jpeg";
import telco2 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM (1).jpeg";
import telco3 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM (2).jpeg";
import telco4 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.05.58 AM (3).jpeg";
import telco5 from "../../assets/projects/telco/WhatsApp Image 2026-12-01 at 12.11.57 AM.jpeg";
import starSchemaImage from "../../assets/projects/WhatsApp Image 2026-11-30 at 11.48.18 PM.jpeg";

export const en = {
  header: {
    logo: "Yousef Awaad",
    navLinks: [
      { name: "Home", href: "#hero" },
      { name: "About", href: "#about" },
      { name: "Skills", href: "#skills" },
      { name: "Projects", href: "#projects" },
      { name: "My Journey", href: "#journey" },
      { name: "Education", href: "#education" },
      { name: "Contact", href: "#contact" },
    ],
    langBtn: "عربي",
  },

  hero: {
    isAvailable: true,
    availableText: "Available For Work & Freelance",
    notAvailableText: "Currently Busy",
    greeting: "Hi, I'm",
    name: "Yousef Awaad",
    title: "Data Analyst",
    description:
      "Transforming raw business data into accurate, decision-ready insights and interactive dashboards using Power BI, SQL, Python, and Excel—prioritizing data integrity and clear business logic.",
    contactBtnText: "Get in Touch",
    downloadCV: "Download CV",
    githubBtnText: "GitHub",
    linkedinBtnText: "LinkedIn",
  },

  about: {
    title: "About Me",
    subtitle: "Get to know me",
    bio: "Results-driven Data Analyst dedicated to helping small businesses, startups, and decision-makers make sense of their numbers. I execute end-to-end analytics workflows—from thorough data cleaning and dimensional modeling to KPI development and interactive dashboarding—ensuring every metric is reliable and actionable.",
    highlights: [
      {
        icon: "HiOutlineRocketLaunch",
        title: "Interactive Dashboards",
        desc: "Designing clean, executive-ready Power BI and Excel dashboards that surface key KPIs and business trends.",
      },
      {
        icon: "HiOutlineCpuChip",
        title: "Data Cleaning & Modeling",
        desc: "Building reliable data foundations using SQL, Power Query, and Star Schema modeling so numbers can be trusted.",
      },
      {
        icon: "HiOutlineSparkles",
        title: "EDA & Churn Analytics",
        desc: "Leveraging Python to uncover hidden patterns, diagnose customer churn drivers, and guide retention strategies.",
      },
    ],
    statsLabels: {
      yearsExperience: "Verified Certifications",
      projectsCompleted: "End-to-End Projects",
      technologiesUsed: "Analytics Tools",
    },
  },

  skills: {
    title: "Skills & Technologies",
    subtitle: "My data analytics toolkit",
    categories: [
      {
        name: "Data Analysis & Visualization",
        items: [
          "Microsoft Power BI",
          "DAX",
          "Power Query",
          "Data Modeling",
          "Microsoft Excel",
          "Pivot Tables & Slicers",
          "Exploratory Data Analysis (EDA)",
          "KPI Definition",
        ],
      },
      {
        name: "Databases & Data Modeling",
        items: [
          "SQL Server (T-SQL)",
          "Stored Procedures & Views",
          "Oracle SQL",
          "MySQL",
          "Star Schema Modeling",
          "Foundational ETL (Bronze/Silver/Gold)",
          "ERD Design",
        ],
      },
      {
        name: "Programming & Predictive Modeling",
        items: [
          "Python",
          "Pandas & NumPy",
          "Scikit-Learn",
          "Streamlit",
          "Statistical Imputation",
          "C++",
          "Java",
          "Git & GitHub",
        ],
      },
    ],
  },

  projects: {
    title: "Featured Projects",
    subtitle: "A showcase of my end-to-end data analysis projects and interactive dashboards",
    items: [
      {
        id: 1,
        filter: "power-bi",
        image: superStoreOverview,
        images: [superStoreOverview, superStoreModeling],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "Super Store Sales & Profit Dashboard",
        subDescription: "Power BI, DAX, Decomposition Tree, Multi-Year Sales & Profit Tracking (2023–2026)",
        role: "Data Analyst",
        date: "Nov 2026",
        description:
          "Designed an executive Power BI dashboard tracking $2.33M in total sales and $292.30K in net profit across 804 customers and 5.11K orders. Features interactive category/segment breakdowns, monthly revenue trends, and a dynamic decomposition tree.",
        tags: ["Power BI", "DAX", "Power Query", "KPIs"],
      },
      {
        id: 2,
        filter: "power-bi",
        image: adventureSales,
        images: [adventureSales, adventureSales1, adventureSales2, adventureSales3, adventureSales4, adventureSales5, adventureModeling],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "AdventureWorks Global Sales & Profit Report",
        subDescription: "Power BI, Star Schema, DAX, Multi-Page Regional, Product & Customer Analytics",
        role: "Data Analyst — DEPI Capstone",
        date: "Sep 2026",
        description:
          "Built a multi-page interactive Power BI solution analyzing $24.91M in revenue and $10.46M in profit across 25K orders and 17K active customers. Includes month-over-month growth tracking, subcategory cost-to-profit matrices, and global territory maps.",
        tags: ["Power BI", "DAX", "Star Schema", "SQL"],
      },
      {
        id: 3,
        filter: "power-bi",
        image: electronicOverview,
        images: [electronicHome, electronicOrders, electronicOverview, electronicModeling],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "Electronic Sales & Order Cancellation Analysis",
        subDescription: "Power BI, Decomposition Tree, Root-Cause Analysis on Cancellations & Payment Methods",
        role: "Data Analyst",
        date: "Oct 2026",
        description:
          "Developed a dark-themed Power BI report analyzing $43.47M in revenue across 20K orders. Diagnosed a 32.84% order cancellation rate ($21.38M lost revenue) across product types, payment methods, shipping tiers, and individual SKUs.",
        tags: ["Power BI", "Root-Cause Analysis", "DAX"],
      },
      {
        id: 4,
        filter: "excel",
        image: ecommercePivots,
        images: [ecommercePivots, ecommerce1, ecommerce2, instantDashboard, instantModeling, instantPivots],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "E-Commerce Sales & Profit Suite (Excel)",
        subDescription: "Microsoft Excel, Pivot Tables, Slicers, Interactive Dual-Page Sales & Profit Dashboards",
        role: "Data Analyst",
        date: "Nov 2026",
        description:
          "Executed an end-to-end Excel analytics project tracking $23.16M in sales and $2.61M in profit across 46.5K customers, pinpointing delivery bottlenecks and identifying top-margin categories and cities.",
        tags: ["Excel", "Pivot Tables", "Dashboards", "Data Cleaning"],
      },
      {
        id: 5,
        filter: "python-sql",
        image: telco1,
        images: [telco1, telco2, telco3, telco4, telco5],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "Telco Customer Churn Prediction Pipeline",
        subDescription: "Python, Pandas, Scikit-Learn, Streamlit, Interactive Retention Scoring App",
        role: "Data Analyst — NTI ML Track",
        date: "Nov 2026",
        description:
          "Executed end-to-end data preprocessing, feature engineering, and class-imbalance handling on telecom data. Tuned Gradient Boosting and Logistic Regression models and deployed the pipeline into an interactive Streamlit web app.",
        tags: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
      },
      {
        id: 6,
        filter: "python-sql",
        image: starSchemaImage,
        images: [starSchemaImage],
        link: "https://gamma.app/docs/Yousef-Awaad-94ph3hlqoxzwkud",
        github: "#",
        title: "Star Schema & Layered ETL Reporting Project",
        subDescription: "SQL Server (SSMS), T-SQL, Stored Procedures, Bronze/Silver/Gold Reporting Layers",
        role: "Data Analyst — NTI Training",
        date: "Nov 2026",
        description:
          "Designed a Star Schema model organizing corporate project data into Fact and Dimension tables, implementing a foundational three-layer ETL workflow (Bronze, Silver, Gold) using user-defined T-SQL stored procedures.",
        tags: ["SQL Server", "T-SQL", "Star Schema", "ETL"],
      },
    ],
  },

  journey: {
    title: "My Journey",
    subtitle: "Focused training milestones and professional certifications",
    items: [
      {
        id: "nti-ml",
        period: "Current",
        title: "Machine Learning for Data Analysis Track",
        subtitle: "National Telecommunication Institute (NTI) - Creativa Benha",
        description:
          "Intensive training covering data preparation, predictive modeling, and an end-to-end Telco Customer Churn project deployed as an interactive application.",
        type: "training",
        badge: "Certified Track",
        certificates: [],
      },
      {
        id: "depi-da",
        period: "Dec 2025 - Sep 2026",
        title: "Digital Egypt Pioneers Initiative (DEPI) - Data Analysis Track",
        subtitle: "Ministry of Communications and Information Technology",
        description:
          "Graduated from the Data Analysis Specialist track after completing Power BI, Excel, SQL, Python, and applied statistics, including an end-to-end capstone project.",
        type: "diploma",
        badge: "DEPI Graduate",
        certificates: [
          {
            id: "depi-cert-1",
            title: "DEPI Graduation Certificate - Data Analysis Specialist",
            image: depiCert1,
            studentId: "",
            link: "#",
          },
          {
            id: "depi-cert-2",
            title: "DEPI Graduation Certificate - Business English",
            image: depiCert2,
            studentId: "",
            link: "#",
          },
        ],
      },
      {
        id: "odc-ai",
        period: "Aug 2026",
        title: "Data Analysis Using AI Crash Course",
        subtitle: "Orange Digital Center (ODC) & Instant Software Solutions",
        description:
          "Completed the intensive data analysis program in Dokki with a 95% score, focusing on AI-assisted cleaning, insight discovery, and reporting.",
        type: "training",
        badge: "Score: 95%",
        certificates: [
          {
            id: "odc-cert",
            title: "Data Analysis Using AI Certificate",
            image: odcCert,
            studentId: "",
            link: "#",
          },
        ],
      },
      {
        id: "tawar-mcit",
        period: "Oct 2025",
        title: "Tawar w Ghayar Data Analysis & Power BI Scholarship",
        subtitle: "Microsoft Egypt & Ministry of Communications and Information Technology",
        description:
          "Hands-on training in interactive dashboards, DAX calculations, and data modeling with Microsoft Power BI.",
        type: "bootcamp",
        badge: "Scholarship",
        certificates: [
          {
            id: "tawar-cert",
            title: "Tawar w Ghayar Data Analysis Scholarship",
            image: tawarCert,
            studentId: "",
            link: "#",
          },
        ],
      },
      {
        id: "nti-summer",
        period: "Jun 2025 - Jul 2025",
        title: "Data Analytics Summer Training",
        subtitle: "National Telecommunication Institute (NTI) & ITIDA",
        description:
          "Completed 120 hours of training, including SQL databases, Python analysis with Pandas and NumPy, and Star Schema modeling, with an 84.5% grade.",
        type: "training",
        badge: "Score: 84.5%",
        certificates: [
          {
            id: "nti-summer-cert",
            title: "120-Hour Data Analytics Training Certificate",
            image: ntiSummerCert,
            studentId: "",
            link: "#",
          },
        ],
      },
    ],
  },

  education: {
    title: "Education & Certifications",
    subtitle: "Academic Background and Verified Training",
    degrees: [
      {
        title: "Bachelor of Science in Computer Science and Artificial Intelligence",
        institution: "Faculty of Computers and Artificial Intelligence, Benha University",
        date: "Computer Science & Artificial Intelligence",
        location: "Benha, Al Qalyubia, Egypt",
        description:
          "Focused on Database Design, Oracle SQL, Operations Research, Statistics, and Data Structures & Algorithms.",
      },
    ],
    courses: [
      {
        name: "Machine Learning for Data Analysis Track",
        provider: "National Telecommunication Institute (NTI)",
        date: "Nov 2026",
        location: "Benha, Egypt",
      },
      {
        name: "Data Analysis Specialist Track (Graduate)",
        provider: "Digital Egypt Pioneers Initiative (DEPI)",
        date: "Sep 2026",
        location: "Egypt",
      },
      {
        name: "Data Analysis using AI Crash Course (95%)",
        provider: "Orange Digital Center (ODC) & Instant",
        date: "Aug 2026",
        location: "Dokki, Giza",
      },
      {
        name: "Python & Data Manipulation Track Certifications",
        provider: "DataCamp (Flashat Scholarship)",
        date: "2025 - 2026",
        location: "Online",
      },
      {
        name: "Data Analytics Summer Training (120 Hours)",
        provider: "NTI Egypt & ITIDA",
        date: "Jul 2025",
        location: "Egypt",
      },
    ],
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "English", level: "Proficient (Upper-Intermediate / B2–C1)" },
    ],
  },

  contact: {
    title: "Contact Me",
    subtitle: "Open for Data Analysis projects and full-time opportunities",
    email: "y.awaad122@gmail.com",
    phone: "+201034947170",
    location: "Qalyubia, Egypt",
    form: {
      namePlaceholder: "Full Name",
      emailPlaceholder: "Email Address",
      phonePlaceholder: "Phone No.",
      messagePlaceholder: "Tell me about your project or inquiry...",
      submitBtn: "Send Message",
    },
  },

  footer: {
    rights: "All rights reserved © Yousef Awaad",
    backToTop: "Back to top",
  },
};