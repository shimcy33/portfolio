export interface Certification {
  title: string;
}

export interface Project {
  title: string;
  category: string;
  role: string;
  architecture: string;
  description: string;
  tags: string[];
}

export interface WorkHistory {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface PortfolioProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedInUrl: string;
  linkedInUser: string;
  resumeUrl: string;
  aboutMe: string[];
  bio: string;
  skills: {
    frameworks: string[];
    ide: string[];
    stateManagementAndNaviagtion: string[];
    architecture: string[];
    dbAndCloud: string[];
    ApiManagementAndTools: string[];
    paymentGateways: string[];
    vcs: string[];
    googleServices: string[];
    agile: string[];
    designTools: string[];
  };
  projects: Project[];
  experience: WorkHistory[];
  certifications: Certification[];
}

export const portfolioData: PortfolioProfile = {
  name: "Shimcy K M",
  email: "kshimcy@gmail.com",
  phone: "+91 7306560713",
  linkedInUrl: "https://www.linkedin.com/in/shimcy-k-m-flutter-dev/",
  linkedInUser: "shimcy-k-m-flutter-dev",
  resumeUrl: "https://drive.google.com/file/d/108XLK2KoXHTBbobmxN1L8784GRePH2YC/view?usp=sharing",
  title: "Senior Mobile Engineer - Flutter Expert",
  aboutMe: [
    "With over 6 years in mobile development and 4+ years in Flutter, I've built scalable solutions, led mobile initiatives for global brands like IKEA, architected complex feature sets, and optimized performance at 60fps scale.",
    "Worked on applications used across UAE and India including enterprise integrations, shopping platforms, wellness trackers, attendance systems, matrimony, and survey management solutions."
  ],
  bio: "Building scalable, secure, and high-performance mobile architectures for global retail, enterprise ERP, GovTech, and high-transaction e-commerce",
  
  skills: {
    frameworks: ["Flutter", "Dart", "Native Android", "Next.js"],
    ide: ["Android Studio", "VS Code", "Xcode"],
    stateManagementAndNaviagtion: ["Riverpod", "Provider", "GoRouter"],
    architecture: ["Clean Architecture", "MVVM", "Repository Patterns", "Feature-Driven Modularization"],
    dbAndCloud: ["Firestore", "FCM", "Crashlytics", "MoEngage", "Google Authentication", "Hive", "Sqflite", "SharedPreferences", "OneSignal"],
    ApiManagementAndTools: ["REST API", "http", "GraphQL", "Dio", "Hive", "Sqflite", "SharedPreferences", "Flutter secure storage", "Postman", "Altair"],
    paymentGateways: ["Stripe", "Razorpay", "Mastercard"],
    vcs: ["Git", "GitHub", "GitLab"],
    googleServices: ["Google Maps", "Firebase", "Google Authentication"],
    agile: ["Slack", "Jira"],
    designTools: ["Figma", "Adobe XD"],
  },

  projects: [
    {
      title: "IKEA UAE - SFM Module",
      category: "Global Enterprise",
      role: "Lead Mobile Developer",
      architecture: "Provider / Feature-Driven Modularization",
      description: "Successfully embedded Flutter module into native enterprise applications, converting core retail flows into reusable modules integrated directly into the native IKEA UAE iOS and Android platforms.",
      tags: ["Module Embedding", "Enterprise Scale", "Performance Tuning"]
    },
    {
      title: "Nest Matrimony (Matchmaking App)",
      category: "Consumer Platforms",
      role: "Senior Flutter Developer",
      architecture: "Provider / Feature-Driven Modularization",
      description: "Architected modern authentication flows, complex match details sections, and gesture-based profile swipe feature animations using RepaintBoundaries to aggressively optimize rendering performance.",
      tags: ["Custom Animations", "RepaintBoundary", "Render Optimization"]
    },
    {
      title: "Joyalukkas EGP",
      category: "B2B Workforce Productivity",
      role: "Flutter Developer",
      architecture: "Clean Architecture / Repository Pattern",
      description: "Designed and deployed workforce productivity application for Joyalukkas group, role-based access controls, biometrics login, gold plans and secure offline data caching for retail staff operations.",
      tags: ["Workforce Automation", "Enterprise Sync", "Internal Security"]
    },
    {
      title: "Rina (Women's Fashion E-Commerce)",
      category: "High-Transaction Retail",
      role: "Flutter Developer",
      architecture: "MVVM / Provider",
      description: "Deployed a feature-isolated retail application serving the UAE market. Implemented fluid product filtering systems, dynamic deep-linking mechanics, and highly responsive user layouts.",
      tags: ["E-Commerce Engine", "Deep Linking", "UI/UX Flows"]
    },
    {
      title: "TRIKART - Shopping App",
      category: "Digital Retail",
      role: "Flutter Developer",
      architecture: "MVVM / Provider",
      description: "Translated complex Figma components into production-ready Flutter UI. Implemented full high-speed checkout flows and application routing architectures using GoRouter, including deep linking and silent token refresh logic at the routing level.",
      tags: ["Figma-to-Code", "GoRouter", "State Management"]
    },
    {
      title: "Limoverse - Wellness & Health Tracker",
      category: "Health-Tech & Wearables",
      role: "Senior Flutter Developer",
      architecture: "Clean Architecture / Provider",
      description: "Implemented health tracking dashboards with real-time biometric metrics, data sync loops, and highly responsive charting interfaces for personal wellness monitoring.",
      tags: ["Biometric Sync", "Health Metrics", "High-Performance UI"]
    },
    {
      title: "Alrawabi Group - Employers App",
      category: "Corporate Enterprise ERP",
      role: "Enterprise Consultant",
      architecture: "Clean Architecture / MVVM",
      description: "Designed a centralized enterprise app for workforce operations, attendance marking, points marking based on checkpoints, role-based login, and backend API integration.",
      tags: ["ERP Systems", "Role-Based Access", "Data Security"]
    },
    {
      title: "Local E-Commerce App (NDA - UAE Market)",
      category: "Digital Retail",
      role: "Enterprise Consultant",
      architecture: "Clean Architecture / Riverpod",
      description: "Architected a high-transaction retail application for the UAE market, implementing complex product filtering systems based on google location services, dynamic deep-linking mechanics, and highly responsive user layouts.",
      tags: ["ERP Systems", "Role-Based Access", "Data Security"]
    },
    {
      title: "AASA Attendance App",
      category: "Enterprise Infrastructure",
      role: "Junior Mobile Developer",
      architecture: "Repository Pattern",
      description: "Designed a lightweight, employee time tracking and check in architecture with ID card scanning for authorization, offline data caching, and secure API integration for attendance management.",
      tags: ["Access Control", "Offline Capabilities", "Reliability Engineering"]
    },
    {
      title: "TVM Corporation Waste Management Survey App",
      category: "GovTech & Municipal Logistics",
      role: "Junior Mobile Developer",
      architecture: "Offline-First Architecture",
      description: "Developed an offline-first field survey application incorporating structural geo-location data, offline form caching, for municipal infrastructure planning.",
      tags: ["Geo-Data Tracking", "Offline-First Caching", "Municipal Logistics"]
    },
    {
      title: "Migcall Dictionary App",
      category: "Telecom & Utility Tools",
      role: "Junior Mobile Developer",
      architecture: "MVVM",
      description: "Engineered a local dictionary application for language learning (Hindi and Arabic) with offline lookup capabilities, efficient data caching strategies, and a clean MVVM architecture for maintainable codebases.",
      tags: ["Local Lookup Engines", "Data Caching", "Utility"]
    }
  ],

  experience: [
    {
      role: "Independent Flutter Developer",
      company: "Self-Employed",
      location: "Thiruvananthapuram, India",
      period: "August 2025 - Present",
      highlights: [
        "Published 2 production ready apps for private clients in retail and ecommerce domains.",
        "Architecting production apps from scratch using Clean Architecture and Riverpod for compile-time safe, decoupled codebases.",
        "Centralizing navigation layouts using GoRouter, handling complex deep linking and silent token refresh logic at the routing level.",
        "Maintaining zero-crash production targets by actively tracking, isolating, and fixing exceptions flagged in Firebase Crashlytics."
      ]
    },
    {
      role: "Sr. Flutter Developer",
      company: "WebandCrafts",
      location: "Infopark, Thrissur, India",
      period: "January 2021 - April 2023",
      highlights: [
        "Been a key contributor to 7 production apps across retail, enterprise, and health-tech domains.",
        "Embedded Flutter into native enterprise codebases, converting core retail flows into modular sub-features for the IKEA UAE application.",
        "Optimized UI frame rendering to a locked 60fps by targeting memory leaks and tracking render objects.",
        "Delivered complex feature pipelines using Provider and GraphQL while integrating third-party tools like MoEngage and Hive local DBs."
      ]
    },
    {
      role: "Flutter & Native Android Developer",
      company: "Cocoalabs India Pvt Ltd",
      location: "Infopark, Thrissur, India",
      period: "November 2018 - December 2020",
      highlights: [
        "Pioneered the company's internal migration to Flutter by self-teaching the framework and developing production architectures.",
        "Built testable applications using MVVM, separating networking abstraction layers (Dio) cleanly from core business logic.",
        "Deployed 3 production applications in ecommerce field."
      ]
    },
    {
      role: "Android Developer",
      company: "RbizAsia",
      location: "Calicut, India",
      period: "November 2017 - November 2018",
      highlights: [
        "Designed and developed a native Android educational app supporting competitive exam preparation with custom interactive charts and UI features."
      ]
    }
  ],
  certifications: [
    {
      title: "Software intern - Android development, at Intelexa Academy"
    },
    {
      title: "Flutter SDK & Flutter Framework for building native iOS and Android apps - Udemy"
    }
  ]
};