/* ============================================================================
   Praveenkumar Karuppan — Single-Source-of-Truth Portfolio Data
   Verified against uploaded resume (Praveenkumar_Karuppan_Resume.pdf),
   LinkedIn PDF export (Profile.pdf), and public GitHub repositories.
   Confidential client/internal codenames are intentionally anonymized.
   ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Praveenkumar Karuppan",
    shortName: "Praveenkumar",
    monogram: "PK",
    role: "Senior .NET Full-Stack Software Engineer",
    positioning: "Senior .NET Full-Stack Engineer · Backend · Payment Systems · Cloud & Distributed Systems",
    location: "Mumbai, Maharashtra, India",
    experienceSpan: "June 2019 — Present",
    experienceYears: "7+ Years",
    headline: "Building Scalable Software. Engineering Reliable Systems.",
    heroSummary:
      "I'm Praveenkumar Karuppan, a Senior .NET Full-Stack Developer with 7 years of experience across the full SDLC — from solution design and API engineering to cloud deployments and production support. I currently build payment execution and routing services at PwC AC using .NET 8, ASP.NET Core Minimal APIs, Clean Architecture, and PostgreSQL.",
    email: "writetopraveenforwork@gmail.com",
    resumeUrl: "assets/docs/Praveenkumar_Karuppan_Resume.pdf",
    resumeFilename: "Praveenkumar_Karuppan_Resume.pdf",
    headshot: "assets/images/praveenkumar-headshot.jpg",
    github: "https://github.com/imkpraveen",
    linkedin: "https://www.linkedin.com/in/thepraveenk",
    topmate: "https://topmate.io/praveenkumark",
    languages: "English · Hindi · Tamil",
    codingProfiles: [
      { label: "Topmate", url: "https://topmate.io/praveenkumark", handle: "@praveenkumark" },
      { label: "LeetCode", url: "https://www.leetcode.com/praveenofficial", handle: "@praveenofficial" },
      { label: "HackerRank", url: "https://www.hackerrank.com/praveenkumar001", handle: "@praveenkumar001" },
      { label: "CodeChef", url: "https://www.codechef.com/users/praveenkumar00", handle: "@praveenkumar00" }
    ]
  },

  /* Verified production / project / certification skills separated cleanly
     from technologies currently being deepened or explored. */
  skillCategories: [
    {
      title: "Backend Engineering",
      verified: [
        "C#",
        ".NET 8",
        ".NET Core / .NET Framework",
        "ASP.NET Core",
        "Minimal APIs",
        "ASP.NET Web API",
        "ASP.NET MVC",
        "Entity Framework Core 8",
        "Dapper",
        "LINQ & ADO.NET",
        "RESTful APIs",
        "Microservices",
        "Clean Architecture",
        "SOLID & Design Patterns",
        "WCF / WPF (MVVM)",
        "Swagger / OpenAPI",
        "Python"
      ],
      exploring: []
    },
    {
      title: "Frontend Engineering",
      verified: [
        "Angular (2+ / 8+)",
        "React",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3 / SCSS",
        "Responsive Web Design",
        "Bootstrap"
      ],
      exploring: []
    },
    {
      title: "Cloud & DevOps",
      verified: [
        "Azure App Services",
        "Azure Functions",
        "Azure Service Bus",
        "Azure Key Vault",
        "Azure Storage Accounts",
        "Azure Monitor & App Insights",
        "Azure Logic Apps",
        "Azure DevOps (CI/CD, Repos, Boards)",
        "Docker",
        "Kubernetes",
        "Terraform",
        "GitHub Actions",
        "Jenkins",
        "Git / TFS",
        "SonarQube",
        "AWS (ECS, Fargate, DynamoDB, S3, CloudWatch, X-Ray, IAM)"
      ],
      exploring: [
        "Amazon EKS",
        "Amazon RDS",
        "AWS Secrets Manager",
        "Argo CD"
      ]
    },
    {
      title: "Databases & Messaging",
      verified: [
        "PostgreSQL",
        "SQL Server (T-SQL)",
        "Azure SQL",
        "MySQL",
        "MongoDB",
        "DynamoDB",
        "RabbitMQ",
        "Hangfire",
        "Azure WebJobs"
      ],
      exploring: [
        "Redis",
        "Event-Driven Patterns"
      ]
    },
    {
      title: "Security, Observability & Testing",
      verified: [
        "OAuth 2.0",
        "OpenID Connect (OIDC)",
        "JWT Authentication",
        "ASP.NET Identity & Azure AD",
        "CyberArk",
        "OpenTelemetry",
        "Distributed Tracing & Metrics",
        "Health Checks",
        "Circuit Breaker & Idempotency",
        "xUnit / NUnit / MSTest",
        "Unit & Integration Testing",
        "Postman",
        "New Relic"
      ],
      exploring: []
    },
    {
      title: "Delivery & AI-Assisted Engineering",
      wide: true,
      verified: [
        "Agile / Scrum (SFC Certified)",
        "Kanban & ServiceNow",
        "Root Cause Analysis (RCA)",
        "Code Reviews & Technical Docs",
        "AI-Assisted Development (Claude Code, GitHub Copilot, Cursor, Gemini CLI / Enterprise)",
        "Spec-Driven Development (GitHub Spec Kit, Amazon Kiro)"
      ],
      exploring: [
        "Large-Scale System Design"
      ]
    }
  ],

  /* Full verified career history from uploaded Resume PDF & LinkedIn PDF. */
  experience: [
    {
      id: "pwc-ac",
      company: "PwC AC",
      role: "Senior Associate · Senior .NET Full Stack Developer",
      location: "Mumbai, Maharashtra, India",
      period: "April 2026 — Present",
      logo: "",
      logoText: "PwC AC",
      summary:
        "Engineering an enterprise payment execution and routing service integrating high-volume airline booking and checkout flows with external payment providers using .NET 8, ASP.NET Core Minimal APIs, Clean Architecture, and PostgreSQL.",
      groups: [
        {
          title: "Payment APIs & Resilience",
          items: [
            "Build and maintain payment APIs using C#, .NET 8, and ASP.NET Core Minimal APIs structured around Clean Architecture.",
            "Implement end-to-end payment lifecycles — Intent Creation, Authorization, Capture, Void, and Refund — with request idempotency, 3DS handling, timeouts, and safe authorization retry/outcome management.",
            "Develop configurable provider routing evaluated across health, currency, channel, capability, and transaction-level eligibility.",
            "Integrate external payment providers via IPaymentProvider / HttpProviderBase abstractions with circuit-breaker resilience patterns."
          ]
        },
        {
          title: "Persistence, Observability & Cloud Delivery",
          items: [
            "Use Entity Framework Core 8 and PostgreSQL for transactional payment persistence alongside JWT authentication and dependency injection.",
            "Implement structured logging, health checks, metrics, and distributed tracing with OpenTelemetry, monitored via AWS CloudWatch and X-Ray.",
            "Write unit and integration tests and contribute to Docker containerization and GitHub Actions CI/CD pipelines.",
            "Gain hands-on exposure to AWS services including ECS, Fargate, DynamoDB, and S3."
          ]
        }
      ],
      stack: ["C#", ".NET 8", "Minimal APIs", "Clean Architecture", "EF Core 8", "PostgreSQL", "JWT", "OpenTelemetry", "AWS CloudWatch & X-Ray", "Docker", "GitHub Actions", "ECS / Fargate", "DynamoDB", "S3"]
    },
    {
      id: "cognizant",
      company: "Cognizant",
      role: "Software Engineer - FSE",
      location: "Mumbai, Maharashtra, India",
      period: "March 2022 — March 2026 · 4 yrs 1 mo",
      logo: "assets/images/experience-page/cognizant.png",
      summary:
        "Architected, built, and supported enterprise web applications, REST APIs, and Azure cloud services across multi-environment production workloads for over 4 years.",
      groups: [
        {
          title: "Backend, APIs & Security",
          items: [
            "Developed scalable enterprise applications using C#, .NET Core, ASP.NET MVC, and RESTful Web APIs integrating internal and external systems.",
            "Designed and optimized SQL Server schemas, queries, and Entity Framework / LINQ data access layers for performance and consistency.",
            "Implemented authentication and authorization using ASP.NET Identity and Azure Active Directory.",
            "Built UI and service components using WPF, MVVM, and WCF while applying SOLID principles and established design patterns."
          ]
        },
        {
          title: "Cloud, Reliability & Engineering Quality",
          items: [
            "Leveraged Azure App Services, Functions, Storage Accounts, Key Vault, and Application Insights for secure hosting and runtime monitoring.",
            "Improved application reliability using async programming, Hangfire background jobs, and Azure WebJobs.",
            "Streamlined CI/CD pipelines in Azure DevOps (Boards, Repos, Pipelines), enforced code quality with SonarQube, and documented/tested APIs via Swagger and Postman.",
            "Collaborated across Agile teams on code reviews, unit testing, production debugging, refactoring, and onboarding documentation."
          ]
        }
      ],
      stack: ["C#", ".NET Core", "ASP.NET MVC", "Web API", "SQL Server", "Entity Framework", "Azure AD", "App Services", "Azure Functions", "Key Vault", "App Insights", "Hangfire", "Azure DevOps", "SonarQube", "Swagger"]
    },
    {
      id: "capgemini",
      company: "Capgemini",
      role: "Senior Software Engineer (Associate → Senior)",
      location: "Mumbai, Maharashtra, India",
      period: "June 2019 — February 2022 · 2 yrs 9 mos",
      logo: "assets/images/experience-page/capgemini.png",
      summary:
        "Promoted across three roles over 2.5+ years delivering full-stack .NET, Angular, and SQL Server applications, cloud migration assessments, and production support across client engagements.",
      subroles: [
        { title: "Senior Software Engineer", period: "Oct 2021 — Feb 2022" },
        { title: "Analyst / Software Engineer", period: "Jul 2020 — Sep 2021" },
        { title: "Software Associate", period: "Jun 2019 — Jul 2020" }
      ],
      groups: [
        {
          title: "Full-Stack Delivery & Cloud Migration",
          items: [
            "Built and shipped web applications using C#, ASP.NET MVC/Core, Web API, Entity Framework, LINQ, VB.NET, Angular 8+, and WPF in 3-tier architectures.",
            "Worked across SQL Server 2012+ and MySQL databases for schema design, implementation, and query optimization.",
            "Led initial enterprise cloud migration discovery and evaluation calls with application owners to assess target infrastructure and migration approaches."
          ]
        },
        {
          title: "Production Support & CI/CD",
          items: [
            "Resolved defects across development, QA, and production environments with structured root cause analysis (RCA) to minimize business impact.",
            "Supported CI/CD delivery and work tracking using Azure DevOps, GitHub, Jenkins, Azure Boards, and ServiceNow.",
            "Awarded 3rd Rank / Certificate of Appreciation for outstanding performance in Capgemini's .NET Full Stack Training Program."
          ]
        }
      ],
      stack: ["C#", ".NET Framework / Core", "ASP.NET MVC", "Web API", "Entity Framework", "VB.NET", "Angular 8+", "WPF", "SQL Server", "MySQL", "Azure DevOps", "Jenkins", "Git"]
    }
  ],

  /* Projects: Flagship & enterprise case studies (anonymized to protect client
     confidentiality) + verified public GitHub repositories. */
  projects: [
    {
      id: "payment-routing-service",
      category: "backend",
      featured: true,
      index: "01",
      title: "Enterprise Payment Execution & Routing Service",
      subtitle: "High-reliability .NET 8 payment orchestration service for airline booking & checkout flows",
      status: "Current Role · Anonymized Case Study",
      githubUrl: "",
      problem:
        "Airline booking and checkout flows require reliable execution across multiple payment providers, currencies, channels, and regulatory paths (such as 3DS) while preventing duplicate charges during retries or upstream timeouts.",
      role:
        "Senior .NET Full-Stack Developer contributing to API design, lifecycle orchestration, provider abstractions, persistence, observability, testing, and CI/CD pipelines at PwC AC.",
      architecture: [
        "Booking / Checkout Clients",
        ".NET 8 Minimal APIs (Clean Architecture)",
        "Routing Engine + Provider Abstractions",
        "EF Core 8 · PostgreSQL · OpenTelemetry"
      ],
      solution:
        "Built Clean Architecture payment APIs supporting Intent Creation, Authorization, Capture, Void, and Refund. Implemented configurable provider routing evaluated on health, currency, channel, capability, and transaction eligibility, backed by EF Core 8, PostgreSQL, JWT auth, and OpenTelemetry tracing.",
      decisions: [
        "Standardized external payment integrations behind IPaymentProvider / HttpProviderBase abstractions so new providers can be added without modifying orchestration logic.",
        "Implemented circuit-breaker resilience, request idempotency, timeout handling, and safe authorization retry/outcome semantics to safeguard financial consistency.",
        "Instrumented structured logging, health checks, metrics, and distributed tracing exported to AWS CloudWatch and X-Ray for rapid production diagnostics."
      ],
      challenges: [
        "Handling ambiguous authorization outcomes safely across retries, timeouts, and 3DS verification steps without risking double-charging.",
        "Keeping provider-specific payload differences isolated while preserving deterministic routing across health and capability rules."
      ],
      stack: ["C#", ".NET 8", "ASP.NET Core Minimal APIs", "Clean Architecture", "EF Core 8", "PostgreSQL", "JWT", "OpenTelemetry", "CloudWatch & X-Ray", "Docker", "GitHub Actions"]
    },
    {
      id: "commercial-insurance-platform",
      category: "enterprise",
      featured: true,
      index: "02",
      title: "Commercial Insurance Policy & Renewal Platform",
      subtitle: "RESTful policy workflows, background scheduling, and secure IIS deployments",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      problem:
        "Insurance policy management requires accurate premium calculation, timely renewal reminders, scheduled reporting, and strict access controls across internal teams and production infrastructure.",
      role:
        "Full-stack .NET engineer responsible for Web API modules, scheduled background processing, authentication, SQL performance tuning, and production diagnostics.",
      architecture: [
        "Angular Web UI",
        "ASP.NET Web API + Auth",
        "Hangfire & RabbitMQ Async Jobs",
        "SQL Server · Azure · CyberArk"
      ],
      solution:
        "Built RESTful services for policy data access, premium calculation, and workflow orchestration alongside Hangfire background jobs for renewals, reminders, and automated report/email generation. Secured deployments using CyberArk and enforced role- and token-based access.",
      decisions: [
        "Offloaded renewal checks, notifications, and report generation to Hangfire background jobs and RabbitMQ messaging to keep interactive API requests responsive.",
        "Applied structured log monitoring and targeted SQL Server stored procedure optimization to speed up reporting and defect isolation.",
        "Enforced CyberArk-managed deployment access for production IIS environments."
      ],
      challenges: [
        "Diagnosing intermittent production defects spanning scheduled background jobs, external triggers, and complex policy stored procedures.",
        "Balancing backward compatibility with performance improvements in live backend policy modules."
      ],
      stack: ["C#", "ASP.NET Web API", "Angular", "Hangfire", "RabbitMQ", "SQL Server", "Azure Services", "CyberArk"]
    },
    {
      id: "enterprise-bfs-platform",
      category: "enterprise",
      featured: true,
      index: "03",
      title: "Enterprise Banking & Financial Services Platform",
      subtitle: "Full-stack ASP.NET MVC/Core & Angular suite supporting web, mobile, and third-party APIs",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      problem:
        "Financial workflows needed a unified backend capable of serving Angular web clients, mobile apps, and external partner integrations while keeping business rules and SQL logic maintainable.",
      role:
        "Full-stack developer building web modules, REST APIs, database stored procedures, and Azure DevOps CI/CD pipelines through UAT and production releases.",
      architecture: [
        "Angular & Mobile Clients",
        "ASP.NET MVC / Core & Web API",
        "Repository & Unit of Work Layer",
        "SQL Server Stored Procedures"
      ],
      solution:
        "Implemented domain services using SOLID principles, Repository, and Unit of Work patterns, backed by optimized SQL Server stored procedures via Entity Framework and LINQ.",
      decisions: [
        "Used Repository and Unit of Work abstractions to keep transactional boundaries explicit and decouple business rules from EF queries.",
        "Standardized release promotion across environments via Azure DevOps CI/CD pipelines."
      ],
      challenges: [
        "Optimizing complex SQL Server stored procedures under multi-client integration traffic while preserving transactional accuracy.",
        "Supporting seamless API compatibility across web, mobile, and third-party consumers."
      ],
      stack: ["C#", ".NET Framework / Core", "ASP.NET MVC", "ASP.NET Web API", "Angular", "Entity Framework", "LINQ", "SQL Server", "Azure DevOps"]
    },
    {
      id: "consumer-bfs-portal",
      category: "fullstack",
      featured: false,
      index: "04",
      title: "Consumer Financial Services Web Portal",
      subtitle: "Responsive React frontend paired with ASP.NET Web API and MongoDB metadata storage",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      problem:
        "Customer-facing financial flows required accessible, responsive interfaces and flexible storage for evolving semi-structured customer metadata alongside core relational records.",
      role:
        "Full-stack developer implementing React UI screens from Figma specs and building ASP.NET Web API endpoints backed by MongoDB and SQL.",
      architecture: [
        "React.js (Figma → Responsive UI)",
        "ASP.NET Web API",
        "MongoDB + SQL Persistence",
        "Azure Services"
      ],
      solution:
        "Built pixel-accurate, accessible React.js screens integrated with ASP.NET Web API CRUD and business-logic services backed by MongoDB document schemas for semi-structured metadata.",
      decisions: [
        "Used MongoDB document storage specifically for variable customer metadata where rigid relational columns created unnecessary schema churn.",
        "Translated Figma specs into reusable responsive components with strong accessibility practices."
      ],
      challenges: [
        "Coordinating flexible document shapes in MongoDB with strongly typed .NET Web API contracts consumed by the React client."
      ],
      stack: ["C#", ".NET Framework", "ASP.NET Web API", "React", "MongoDB", "SQL", "Azure Services"]
    },
    {
      id: "online-learning-platform",
      category: "fullstack",
      featured: false,
      index: "05",
      title: "Online Learning & LMS Integration Platform",
      subtitle: "Course delivery, virtual class scheduling, and reporting APIs for educational workflows",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      problem:
        "Educational delivery required unified enrollment, course content management, virtual class scheduling, performance tracking, and third-party LMS integrations.",
      role:
        "Backend and web developer delivering ASP.NET MVC modules, RESTful Web APIs, responsive front-end views, and optimized SQL Server reporting queries.",
      architecture: [
        "HTML5 / CSS3 / Bootstrap UI",
        "ASP.NET MVC & Web API",
        "Entity Framework & ADO.NET",
        "SQL Server Reporting"
      ],
      solution:
        "Developed role-based student/course modules, virtual class scheduling, content uploads, and mobile/LMS-ready Web APIs backed by tuned SQL Server queries.",
      decisions: [
        "Paired Entity Framework for standard CRUD modules with ADO.NET where fine-grained query control benefited reporting performance."
      ],
      challenges: [
        "Tuning multi-table SQL Server reporting queries used to track student progress across courses and virtual sessions."
      ],
      stack: ["C#", "ASP.NET MVC", "ASP.NET Web API", "Entity Framework", "ADO.NET", "SQL Server", "HTML5 / CSS3"]
    },
    {
      id: "otbs",
      category: "fullstack",
      featured: true,
      index: "06",
      title: "Online Taxi Booking System (OTBS)",
      subtitle: "Role-based 3-tier booking, roster, and dispatch web application",
      status: "Public Repository · Verified",
      githubUrl: "https://github.com/imkpraveen/Online-Taxi-Booking-System",
      problem:
        "Daily transport coordination requires separate workflows for customers booking rides, employees managing availability and trip logs, and administrators handling weekly rosters and operational reporting.",
      role:
        "Designed and built across all three logical tiers — Angular SPA frontend, ASP.NET Web API service layer, and SQL Server relational schema.",
      architecture: [
        "Angular 2+ SPA (TypeScript / SCSS)",
        "ASP.NET Web API (11 REST Controllers)",
        "Entity Framework & LINQ",
        "SQL Server (RDBMS)"
      ],
      solution:
        "Built a decoupled multi-role platform with dedicated Admin, Employee, and Customer portals exposing REST endpoints for bookings, registration, weekly rosters, availability, locations, taxis, auth, and feedback.",
      decisions: [
        "Separated presentation, API business logic, and SQL Server persistence into distinct logical tiers for independent maintainability.",
        "Structured 11 Web API controllers by domain resource for clear contract boundaries."
      ],
      challenges: [
        "Coordinating role-specific state across Admin roster scheduling, Employee availability tracking, and Customer booking status without tightly coupling views."
      ],
      stack: ["C# 7.0", "ASP.NET Web API", "Entity Framework", "LINQ / ADO.NET", "Angular 2+", "TypeScript", "SCSS", "SQL Server"]
    },
    {
      id: "fms",
      category: "backend",
      featured: false,
      index: "07",
      title: "Film Management System (FMS)",
      subtitle: "Multi-client layered .NET architecture with Console, WPF, and MVC 5 clients",
      status: "Public Repository · Capgemini Training",
      githubUrl: "https://github.com/imkpraveen/Film-Management-System",
      problem:
        "Managing film catalog and actor metadata across CLI, desktop, and web interfaces leads to duplicated validation and tight database coupling unless business rules are isolated.",
      role:
        "Built the layered C# libraries and three presentation heads (Console, WPF, ASP.NET MVC 5) backed by SQL Server during Capgemini engineering training.",
      architecture: [
        "Console / WPF / ASP.NET MVC 5",
        "Business Logic Layer (FMSBL)",
        "Entity & Exception Layers",
        "DAL (FMSDAL) → SQL Server"
      ],
      solution:
        "Implemented full CRUD lifecycle operations with unique-title validation, multi-parameter search (title, release year, rating), and confirmation-gated deletion reusing one shared set of class libraries.",
      decisions: [
        "Isolated Entity, Exception, Business Logic, and Data Access layers across separate class libraries.",
        "Delivered three UI heads against one shared business layer to keep rules consistent."
      ],
      challenges: [
        "Supporting flexible multi-parameter search while keeping query logic and error handling centralized."
      ],
      stack: ["C# 5.0", "ASP.NET MVC 5", "WPF", "Console App", "Layered Architecture", "SQL Server 2012"]
    }
  ],

  achievements: [
    {
      title: "First Rank & Certificate of Merit — B.Sc. Information Technology",
      detail: "Achieved First Rank throughout the academic program at University of Mumbai (9.53 / 10.00 CGPI, Top 1% in department)."
    },
    {
      title: "3rd Rank & Certificate of Appreciation — Capgemini L&D",
      detail: "Recognized by Capgemini Learning & Development for outstanding performance in the .NET Full Stack Training Program."
    }
  ],

  interests: [
    {
      idx: "01",
      title: "Payment Systems & Reliability",
      text: "Designing idempotent financial workflows, provider routing, safe retries, circuit breakers, and clear failure recovery."
    },
    {
      idx: "02",
      title: "Distributed Systems",
      text: "Building loosely coupled services with async messaging, clear service boundaries, and predictable behavior under partial failure."
    },
    {
      idx: "03",
      title: "Cloud-Native Architecture",
      text: "Containerized .NET workloads across Azure and AWS, secrets management, infrastructure as code, and automated CI/CD."
    },
    {
      idx: "04",
      title: "Observability & Performance",
      text: "End-to-end distributed tracing with OpenTelemetry, structured logging, health checks, and SQL query optimization."
    },
    {
      idx: "05",
      title: "API Security",
      text: "OAuth 2.0, OpenID Connect, JWT validation, least-privilege IAM/Key Vault practices, and resilient REST contracts."
    },
    {
      idx: "06",
      title: "AI-Assisted Engineering",
      text: "Applying spec-driven development and modern AI coding agents thoughtfully to accelerate delivery without compromising quality."
    }
  ],

  education: [
    {
      period: "Jun 2016 — May 2019",
      degree: "Bachelor of Science in Information Technology",
      institution: "University of Mumbai",
      highlight: true,
      notes: [
        "CGPI: 9.53 / 10.00",
        "Certificate of Merit — First Rank throughout program",
        "Top 1% in the department"
      ]
    },
    {
      period: "Jun 2013 — May 2015",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Maharashtra State Board (MSBSHSE)",
      highlight: false,
      notes: ["Science Stream", "Grade I"]
    },
    {
      period: "2012 — 2013",
      degree: "Secondary School Certificate (SSC)",
      institution: "Maharashtra State Board (MSBSHSE)",
      highlight: false,
      notes: ["Grade I (First Class)"]
    }
  ],

  /* 38 unique certifications verified across original portfolio, resume PDF,
     and LinkedIn profile PDF. */
  certifications: [
    {
      title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      category: "Cloud",
      featured: true,
      logo: "assets/images/education-page/microsoft.svg",
      url: "https://www.credly.com/badges/45d5bbb2-5f97-4364-a4db-774f132a4203?source=linked_in_profile"
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
      issuer: "Microsoft",
      category: "AI & Agents",
      featured: true,
      logo: "assets/images/education-page/microsoft.svg",
      url: ""
    },
    {
      title: "Certified Partner Specialist: Gemini Enterprise Agent Development",
      issuer: "Google",
      category: "AI & Agents",
      featured: true,
      logo: "",
      logoText: "G",
      url: ""
    },
    {
      title: "Aviatrix Certified Engineer — Multi-Cloud Network Associate",
      issuer: "Aviatrix",
      category: "Cloud",
      featured: true,
      logo: "assets/images/education-page/logo-aviatrix.png",
      url: "https://www.credly.com/badges/b5609271-e68a-4cd0-b1fe-50b553635ed8?source=linked_in_profile"
    },
    {
      title: "ICSI | CNSS Certified Network Security Specialist",
      issuer: "ICSI",
      category: "Security",
      featured: true,
      logo: "assets/images/education-page/ICSI.jpg",
      url: "https://www.credential.net/8e911807-6eda-4880-b39e-7c1bcabaf6c0#gs.tzndfl"
    },
    {
      title: "Scrum Fundamentals Certified (SFC)",
      issuer: "SCRUMstudy",
      category: "Agile & Process",
      featured: true,
      logo: "assets/images/education-page/scrumstudy.svg",
      url: "https://www.scrumstudy.com/certification/verify?type=SFC&number=785553"
    },
    {
      title: "Deploy an Agent with Agent Development Kit (ADK)",
      issuer: "Google / LinkedIn",
      category: "AI & Agents",
      logo: "",
      logoText: "ADK",
      url: ""
    },
    {
      title: "Accelerate Development with Antigravity",
      issuer: "LinkedIn Listed",
      category: "AI & Agents",
      logo: "",
      logoText: "AGY",
      url: ""
    },
    {
      title: "AWS Fundamentals: Going Cloud-Native",
      issuer: "Coursera",
      category: "Cloud",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/certificate/8D2KR9U3ZJEU"
    },
    {
      title: "Introduction to Docker: The Basics",
      issuer: "Coursera",
      category: "DevOps",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/VQMAY2JMLN7L"
    },
    {
      title: "Introduction to Programming Using JavaScript",
      issuer: "Microsoft",
      category: "Development & Data",
      logo: "assets/images/education-page/microsoft.svg",
      url: "https://www.credly.com/badges/8c5c665f-6d87-4e27-a543-5fbc5ac07d24/linked_in_profile"
    },
    {
      title: "Jenkins: Automating Your Delivery Pipeline",
      issuer: "Coursera",
      category: "DevOps",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/FGS799M975WB"
    },
    {
      title: "Terraform for Absolute Beginners",
      issuer: "Coursera",
      category: "DevOps",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/E6V4MU39CT8G"
    },
    {
      title: "Introduction to Ansible: The Fundamentals",
      issuer: "Coursera",
      category: "DevOps",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/87JJK6EFJN6X"
    },
    {
      title: "Implement CI/CD in Azure Data Factory using Azure DevOps",
      issuer: "Coursera",
      category: "DevOps",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/LXCAESV3LSDJ"
    },
    {
      title: "Getting Started with Azure DevOps Boards",
      issuer: "Coursera",
      category: "DevOps",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/C6DWNDC5KQKA"
    },
    {
      title: "Getting Started with Azure",
      issuer: "Coursera",
      category: "Cloud",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/certificate/JUMY5JDATQZU"
    },
    {
      title: "Azure: Create a Virtual Machine and Deploy a Web Server",
      issuer: "Coursera",
      category: "Cloud",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/36L87CL9KWHH"
    },
    {
      title: "Cloud Core",
      issuer: "IBM",
      category: "Cloud",
      logo: "assets/images/education-page/ibm.svg",
      url: "https://www.credly.com/badges/c96d9df4-c96f-420b-ae17-b43aa15b19dc?source=linked_in_profile"
    },
    {
      title: "Alibaba Cloud Network Solution",
      issuer: "Alibaba Cloud",
      category: "Cloud",
      logo: "assets/images/education-page/alibabacloud.svg",
      url: "https://xuecdn2.aliyunedu.net/img_e82a6aa7f2f43eb221e04407607c49e7.png"
    },
    {
      title: "VMware Workspace ONE Advanced Integration and Design Specialist Exam Prep 2019",
      issuer: "VMware",
      category: "Cloud",
      logo: "assets/images/education-page/vmware.svg",
      url: "https://drive.google.com/file/d/1Gx4jKTliat_LQnCr9syml8ZAN5cRQvCy/view?usp=share_link"
    },
    {
      title: "Start Your API Testing Journey With Postman Tool",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/RRFSXQRZXYGA"
    },
    {
      title: "Server-side Development with NodeJS, Express and MongoDB",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/HGTCDF8A5YUC"
    },
    {
      title: "M001: MongoDB Basics",
      issuer: "MongoDB University",
      category: "Development & Data",
      logo: "assets/images/education-page/mongodb.svg",
      url: "https://drive.google.com/file/d/1Gxcc7NG5kV8ORGu57aAYkjXgFnQbEs7u/view?usp=share_link"
    },
    {
      title: "NSE 1 Network Security Associate",
      issuer: "Fortinet",
      category: "Security",
      logo: "assets/images/education-page/fortinet.svg",
      url: "https://drive.google.com/file/d/1gpKsImreDPrU6unNZ4jClYvDVW7ZnV9z/view?usp=share_link"
    },
    {
      title: "Penetration Testing, Incident Response and Forensics",
      issuer: "Coursera",
      category: "Security",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/GD6BPKCMUULB"
    },
    {
      title: "IT Fundamentals for Cybersecurity",
      issuer: "Coursera",
      category: "Security",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/7PZLVD9YZ274"
    },
    {
      title: "Agile Software Development",
      issuer: "Coursera",
      category: "Agile & Process",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/certificate/S84EM267E224"
    },
    {
      title: "Software Processes and Agile Practices",
      issuer: "Coursera",
      category: "Agile & Process",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/certificate/F2762RHVALL9"
    },
    {
      title: "Six Sigma Yellow Belt",
      issuer: "SCRUMstudy / 6sigmastudy",
      category: "Agile & Process",
      logo: "assets/images/education-page/scrumstudy.svg",
      url: "https://drive.google.com/drive/u/0/folders/1fjuIhqpvj0XrKrN78Ejr-JQ80nErmPnF"
    },
    {
      title: "Negotiation Associate",
      issuer: "SCRUMstudy / NCstudy",
      category: "Agile & Process",
      logo: "assets/images/education-page/scrumstudy.svg",
      url: "https://drive.google.com/drive/u/0/folders/1fjuIhqpvj0XrKrN78Ejr-JQ80nErmPnF"
    },
    {
      title: "Hadoop Foundations - Level 1",
      issuer: "IBM",
      category: "Development & Data",
      logo: "assets/images/education-page/ibm.svg",
      url: "https://www.credly.com/badges/17efa056-3edb-4581-95b7-f20d11fad77d?source=linked_in_profile"
    },
    {
      title: "Python Programming: A Concise Introduction",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/certificate/HEDEFZMHFJZW"
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/KD9UJ8N9284N"
    },
    {
      title: "Data Analysis with Python",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/6PMLV3D53T4A"
    },
    {
      title: "Machine Learning With Big Data",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/7P7XJ6KTY2VS"
    },
    {
      title: "AI Foundations for Everyone",
      issuer: "Coursera",
      category: "AI & Agents",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/HMPLGAQ5NFWU"
    },
    {
      title: "Introduction to Data Science",
      issuer: "Coursera",
      category: "Development & Data",
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/verify/P3359DSBWP7L"
    }
  ]
};
