/* ============================================================================
   Praveenkumar Karuppan — Single-Source-of-Truth Portfolio Data
   Verified against uploaded resume, LinkedIn PDF export, and public GitHub repos.
   Confidential client/internal codenames are intentionally anonymized.
   ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Praveenkumar Karuppan",
    shortName: "Praveenkumar",
    monogram: "PK",
    role: "Senior .NET Full-Stack Software Engineer",
    eyebrow: "SENIOR SOFTWARE ENGINEER · .NET, BACKEND & CLOUD MIGRATION",
    positioning: "Senior .NET Full-Stack Engineer · Backend Systems · Cloud Migration",
    location: "Mumbai, Maharashtra, India",
    experienceSpan: "June 2019 — Present",
    experienceYears: "7+ Years",
    headline: "Building Reliable Systems. Modernising Enterprise Applications.",
    heroSummary:
      "I'm Praveenkumar Karuppan, a Senior .NET Full-Stack Engineer with 7+ years of experience working on enterprise web applications, backend APIs, payment services, and cloud migrations using C#, .NET 8, ASP.NET Core, PostgreSQL, and AWS.",
    email: "writetopraveenforwork@gmail.com",
    resumeUrl: "assets/docs/Praveenkumar_Karuppan_Resume.pdf",
    resumeFilename: "Praveenkumar_Karuppan_Resume.pdf",
    headshot: "assets/images/praveenkumar-headshot.jpg",
    github: "https://github.com/imkpraveen",
    linkedin: "https://www.linkedin.com/in/thepraveenk",
    topmate: "https://topmate.io/praveenkumark",
    languages: "English · Hindi · Tamil",
    heroHighlights: [
      "C# & .NET 8",
      "ASP.NET Core",
      "Payment Lifecycle",
      "PostgreSQL & SQL Server",
      "AWS & Amazon EKS",
      "Jenkins & Argo CD"
    ],
    codingProfiles: [
      { label: "Topmate", url: "https://topmate.io/praveenkumark", handle: "@praveenkumark" },
      { label: "LeetCode", url: "https://www.leetcode.com/praveenofficial", handle: "@praveenofficial" },
      { label: "HackerRank", url: "https://www.hackerrank.com/praveenkumar001", handle: "@praveenkumar001" },
      { label: "CodeChef", url: "https://www.codechef.com/users/praveenkumar00", handle: "@praveenkumar00" }
    ]
  },

  /* Technical expertise organized into 6 categories with brief context,
     distinguishing production/project work from areas being explored. */
  skillCategories: [
    {
      title: "Backend Engineering",
      icon: "terminal",
      summary: "Primary day-to-day focus building REST APIs, payment workflows, and enterprise services in C# and .NET.",
      verified: [
        "C#",
        ".NET 8",
        "ASP.NET Core Minimal APIs",
        "ASP.NET Web API",
        "ASP.NET MVC",
        "Entity Framework Core 8",
        "Dapper",
        "LINQ & ADO.NET",
        "WCF / WPF (MVVM)",
        "Swagger / OpenAPI"
      ],
      exploring: []
    },
    {
      title: "Frontend Engineering",
      icon: "web",
      summary: "Building responsive internal tools, customer portals, and SPAs connected to .NET backends.",
      verified: [
        "Angular (2+ / 8+)",
        "React",
        "TypeScript",
        "JavaScript",
        "HTML5 & CSS3 / SCSS",
        "Responsive Web Design",
        "Bootstrap"
      ],
      exploring: []
    },
    {
      title: "Databases and Persistence",
      icon: "database",
      summary: "Working with relational and document databases, query tuning, schema migrations, and async queues.",
      verified: [
        "PostgreSQL",
        "SQL Server (T-SQL)",
        "Azure SQL",
        "MySQL",
        "MongoDB",
        "DynamoDB",
        "Liquibase",
        "AWS DMS",
        "RabbitMQ & Hangfire"
      ],
      exploring: [
        "Redis"
      ]
    },
    {
      title: "Cloud and Infrastructure",
      icon: "cloud_done",
      summary: "Running .NET workloads across AWS and Microsoft Azure with container builds and GitOps deployments.",
      verified: [
        "AWS (Amazon EKS, ECS, Fargate, S3, ALB, CloudFront)",
        "AWS Secrets Manager & IAM",
        "Microsoft Azure (App Services, Functions, Key Vault, Service Bus, Storage)",
        "Docker & Kubernetes",
        "Jenkins & Argo CD",
        "GitHub Actions & Azure DevOps",
        "Terraform"
      ],
      exploring: [
        "Multi-Region AWS Patterns"
      ]
    },
    {
      title: "Architecture and Engineering Practices",
      icon: "account_tree",
      summary: "Structuring maintainable services, payment lifecycles, and application modernisation efforts.",
      verified: [
        "Clean Architecture",
        "Distributed Systems",
        "Payment Lifecycle (Intent, Auth, Capture, Void, Refund)",
        "Idempotency & Provider Routing",
        "Circuit Breaker Resilience",
        "SOLID & Design Patterns",
        "xUnit / NUnit / MSTest",
        "Agile / Scrum (SFC)"
      ],
      exploring: [
        "Large-Scale System Design"
      ]
    },
    {
      title: "Observability and Monitoring",
      icon: "monitoring",
      summary: "Securing endpoints and tracking logs, metrics, and distributed traces across environments.",
      verified: [
        "OpenTelemetry",
        "Datadog (Monitoring & APM)",
        "AWS CloudWatch & X-Ray",
        "Azure App Insights",
        "Health Checks & Structured Logs",
        "OAuth 2.0, OIDC & JWT",
        "ASP.NET Identity & Azure AD",
        "New Relic & CyberArk",
        "SonarQube"
      ],
      exploring: []
    }
  ],

  /* Interactive Payment Architecture Showcase */
  architectureShowcase: {
    pipeline: [
      {
        id: "client",
        step: "01",
        title: "Client Application",
        sub: "Checkout & booking UI",
        icon: "web",
        eyebrow: "STAGE 01 · CLIENT EDGE",
        description:
          "Booking and web clients initiate payment requests with an idempotency key and transaction metadata, keeping external provider credentials off the client.",
        details: [
          "Sends payment intent, currency, channel, and order context over HTTPS.",
          "Attaches an idempotency key so retried requests do not trigger duplicate processing.",
          "Handles 3DS redirect or challenge flows when required."
        ]
      },
      {
        id: "gateway",
        step: "02",
        title: "API Gateway / Load Balancer",
        sub: "TLS & traffic routing",
        icon: "router",
        eyebrow: "STAGE 02 · INGRESS",
        description:
          "Terminates TLS and routes incoming requests to healthy API instances while forwarding trace headers to the application layer.",
        details: [
          "Distributes requests across containerized .NET service instances.",
          "Checks service health endpoints before routing traffic.",
          "Passes correlation headers for end-to-end request tracing."
        ]
      },
      {
        id: "api",
        step: "03",
        title: "ASP.NET Core Payment API",
        sub: ".NET 8 Minimal APIs",
        icon: "api",
        eyebrow: "STAGE 03 · API LAYER",
        description:
          "Lightweight .NET 8 Minimal API endpoints validate JWT claims, check request contracts, and pass commands into Clean Architecture application handlers.",
        details: [
          "Validates JWT bearer tokens and caller permissions.",
          "Checks the idempotency store before running state-changing operations.",
          "Maps domain outcomes into consistent HTTP responses."
        ]
      },
      {
        id: "orchestration",
        step: "04",
        title: "Application & Domain Core",
        sub: "Payment lifecycle logic",
        icon: "account_tree",
        eyebrow: "STAGE 04 · APPLICATION & DOMAIN",
        description:
          "Coordinates payment lifecycle operations — Payment Intent, Authorisation, Capture, Void, and Refund — and persists state transitions via EF Core.",
        details: [
          "Enforces valid state transitions across intent, auth, capture, void, and refund.",
          "Handles authorization timeouts and retry outcome checks.",
          "Persists payment records in PostgreSQL through Entity Framework Core 8."
        ]
      },
      {
        id: "routing",
        step: "05",
        title: "Provider Routing",
        sub: "Eligibility & health rules",
        icon: "alt_route",
        eyebrow: "STAGE 05 · ROUTING",
        description:
          "Evaluates configured routing rules — provider health, currency, channel, capability, and transaction eligibility — to select an external payment provider.",
        details: [
          "Selects eligible providers without hardcoding rules in API endpoints.",
          "Reads circuit-breaker status when an external gateway has errors.",
          "Calls providers through a shared IPaymentProvider interface."
        ]
      },
      {
        id: "provider",
        step: "06",
        title: "External Payment Providers",
        sub: "Gateway adapters",
        icon: "payments",
        eyebrow: "STAGE 06 · EXTERNAL PROVIDERS",
        description:
          "Provider adapters (HttpProviderBase) translate internal requests into each gateway's format, apply HTTP timeouts, and normalize responses.",
        details: [
          "Keeps provider-specific payloads and error codes out of domain logic.",
          "Applies configured HTTP timeouts and resilience policies.",
          "Returns normalized authorisation, 3DS, capture, or refund results."
        ]
      }
    ],
    supporting: [
      {
        id: "postgres",
        title: "PostgreSQL",
        icon: "database",
        eyebrow: "SUPPORTING · PERSISTENCE",
        description:
          "Primary relational database accessed through Entity Framework Core 8 for payment intents, state transitions, and provider configuration.",
        details: [
          "Stores payment lifecycle records with transactional consistency.",
          "Holds routing configuration and provider eligibility data."
        ]
      },
      {
        id: "idempotency",
        title: "Idempotency",
        icon: "fingerprint",
        eyebrow: "SUPPORTING · IDEMPOTENCY",
        description:
          "Helps prevent duplicate authorizations or captures when clients retry timed-out requests by returning the previous outcome for the same key.",
        details: [
          "Associates requests with an idempotency key and operation type.",
          "Reduces the risk of duplicate charges during transient network issues."
        ]
      },
      {
        id: "circuit-breaker",
        title: "Resilience",
        icon: "electric_bolt",
        eyebrow: "SUPPORTING · RESILIENCE",
        description:
          "Uses timeouts and circuit-breaker policies around external payment provider calls so failing gateways do not block the rest of the service.",
        details: [
          "Updates provider health signals used during routing.",
          "Fails fast when an external gateway repeatedly errors or times out."
        ]
      },
      {
        id: "otel",
        title: "OpenTelemetry",
        icon: "timeline",
        eyebrow: "SUPPORTING · OBSERVABILITY",
        description:
          "Captures distributed traces, structured logs, and metrics across API handlers, database queries, and outbound provider HTTP calls.",
        details: [
          "Links request traces across internal layers and external HTTP calls.",
          "Provides standard instrumentation across .NET 8 services."
        ]
      },
      {
        id: "cloudwatch",
        title: "CloudWatch / X-Ray",
        icon: "monitoring",
        eyebrow: "SUPPORTING · TELEMETRY",
        description:
          "Collects exported logs, metrics, and trace segments so engineers can inspect latency, provider errors, and health check status.",
        details: [
          "Helps trace slow downstream calls and failed requests.",
          "Supports root cause analysis during production troubleshooting."
        ]
      }
    ]
  },

  /* Professional experience timeline — preserved companies, titles, and dates
     with distinct, non-repetitive descriptions. */
  experience: [
    {
      id: "pwc-ac",
      company: "PwC Acceleration Center",
      role: "Senior Associate · Senior .NET Full Stack Developer",
      location: "Mumbai, Maharashtra, India",
      period: "April 2026 — Present",
      logo: "",
      logoText: "PwC AC",
      summary:
        "Working on backend .NET engineering and an ongoing enterprise application modernisation and AWS cloud migration initiative.",
      groups: [
        {
          title: "Application Modernisation & AWS Migration (Ongoing)",
          items: [
            "Reviewing existing application repositories, dependencies, and integrations to document current and target-state architectures for moving workloads from on-premises and OpenShift (OCP) to Amazon EKS.",
            "Upgrading application frameworks and libraries, preparing workloads for EKS, and migrating eligible databases toward PostgreSQL.",
            "Configuring Jenkins build pipelines, Argo CD deployments, AWS Secrets Manager integration, and Datadog monitoring/APM, and validating deployments across DEV, QA, and UAT."
          ]
        },
        {
          title: "Payment Execution & Routing Service",
          items: [
            "Developed and maintained payment APIs in C#, .NET 8, and ASP.NET Core Minimal APIs following Clean Architecture.",
            "Worked on payment lifecycle flows (Payment Intent, Authorisation, Capture, Void, and Refund), idempotency handling, 3DS flows, and provider routing rules.",
            "Persisted transaction data with EF Core 8 and PostgreSQL, and used OpenTelemetry with AWS CloudWatch and X-Ray for logging and tracing."
          ]
        }
      ],
      stack: ["C#", ".NET 8", "Minimal APIs", "EF Core 8", "PostgreSQL", "Amazon EKS", "Jenkins", "Argo CD", "AWS Secrets Manager", "Datadog", "OpenTelemetry"]
    },
    {
      id: "cognizant",
      company: "Cognizant",
      role: "Software Engineer - FSE",
      location: "Mumbai, Maharashtra, India",
      period: "March 2022 — March 2026 · 4 yrs 1 mo",
      logo: "assets/images/experience-page/cognizant.png",
      summary:
        "Developed and supported enterprise web applications, REST APIs, scheduled background jobs, and Azure-hosted services for banking and insurance clients.",
      groups: [
        {
          title: "Enterprise Web & API Development",
          items: [
            "Built ASP.NET MVC, .NET Core, and Web API modules integrated with Angular and React frontends, documented with Swagger and tested using Postman.",
            "Designed SQL Server tables, stored procedures, and Entity Framework / LINQ queries, and used MongoDB for semi-structured customer metadata.",
            "Implemented authentication and role-based access using ASP.NET Identity and Azure Active Directory."
          ]
        },
        {
          title: "Background Processing, Azure & Support",
          items: [
            "Moved scheduled policy renewals, reminders, and report generation into Hangfire background jobs, Azure WebJobs, and RabbitMQ.",
            "Deployed and monitored workloads using Azure App Services, Functions, Key Vault, Storage Accounts, and Application Insights.",
            "Maintained Azure DevOps CI/CD pipelines, reviewed SonarQube reports, and handled production defect debugging."
          ]
        }
      ],
      stack: ["C#", ".NET Core", "ASP.NET MVC", "Web API", "Angular", "React", "SQL Server", "MongoDB", "Hangfire", "RabbitMQ", "Azure AD", "Azure DevOps"]
    },
    {
      id: "capgemini",
      company: "Capgemini",
      role: "Senior Software Engineer (Associate → Senior)",
      location: "Mumbai, Maharashtra, India",
      period: "June 2019 — February 2022 · 2 yrs 9 mos",
      logo: "assets/images/experience-page/capgemini.png",
      summary:
        "Progressed through three roles over 2 years and 9 months, working on full-stack .NET applications, database maintenance, and production support.",
      subroles: [
        { title: "Senior Software Engineer", period: "Oct 2021 — Feb 2022" },
        { title: "Analyst / Software Engineer", period: "Jul 2020 — Sep 2021" },
        { title: "Software Associate", period: "Jun 2019 — Jul 2020" }
      ],
      groups: [
        {
          title: "Full-Stack Delivery & Legacy Refactoring",
          items: [
            "Built and updated 3-tier web and desktop features using C#, ASP.NET MVC/Core, Web API, VB.NET, Angular 8+, and WPF.",
            "Worked with SQL Server 2012+ and MySQL schemas, refactoring older code modules and tuning reporting queries.",
            "Participated in early cloud migration discovery calls with application owners to document infrastructure and migration options."
          ]
        },
        {
          title: "Incident Analysis & Releases",
          items: [
            "Investigated QA and production issues through root cause analysis (RCA) and tracked fixes in Azure Boards and ServiceNow.",
            "Supported build and release workflows using Jenkins, GitHub, and Azure DevOps.",
            "Received 3rd Rank / Certificate of Appreciation in Capgemini's .NET Full Stack Training Program."
          ]
        }
      ],
      stack: ["C#", ".NET Framework / Core", "ASP.NET MVC", "Entity Framework", "VB.NET", "Angular 8+", "WPF", "SQL Server", "MySQL", "Jenkins", "Git"]
    }
  ],

  /* Consolidated 5 Projects (eliminating overlap, preserving anonymisation,
     and following the 8-part case study structure). */
  projects: [
    {
      id: "app-modernisation-cloud-migration",
      category: "migration",
      featured: true,
      index: "01",
      title: "Application Modernisation & Cloud Migration",
      subtitle: "Moving enterprise applications from on-premises and OpenShift (OCP) to AWS and Amazon EKS",
      status: "Ongoing",
      githubUrl: "",
      overview:
        "Working on an enterprise modernisation initiative to move existing applications from on-premises and OpenShift environments to AWS, with Amazon EKS as the target platform.",
      whatItDoes:
        "The programme modernises legacy enterprise applications and their supporting databases so they can be built, deployed, monitored, and operated consistently on AWS instead of on-premises and OpenShift infrastructure.",
      involvement:
        "Contributing as a .NET full-stack engineer within the broader migration team — reviewing assigned repositories and dependencies, documenting current and target-state architectures, upgrading application frameworks and libraries, preparing workloads for EKS, configuring CI/CD and monitoring, and validating deployments across DEV, QA, and UAT.",
      implementation:
        "Application builds run through Jenkins pipelines, which update deployment manifests that Argo CD picks up and deploys to Amazon EKS. Secrets are managed through AWS Secrets Manager, and Datadog is configured for application monitoring and APM. Where applicable, application databases are migrated to PostgreSQL alongside supporting AWS services such as ALB, S3, CloudFront, Liquibase, and AWS DMS.",
      challenges:
        "Understanding undocumented dependencies and environment-specific configurations across legacy repositories, and keeping behaviour consistent across DEV, QA, and UAT while upgrading runtimes and moving to PostgreSQL and EKS.",
      stack: ["AWS", "Amazon EKS", "PostgreSQL", "Jenkins", "Argo CD", "AWS Secrets Manager", "Datadog", "Kubernetes", "ALB / S3 / CloudFront", "Liquibase", "AWS DMS"]
    },
    {
      id: "payment-execution-routing",
      category: "backend",
      featured: true,
      index: "02",
      title: "Payment Execution & Routing Service",
      subtitle: ".NET 8 Minimal APIs and PostgreSQL service for payment lifecycle operations and provider routing",
      status: "Completed",
      githubUrl: "",
      overview:
        "Worked on a payment execution service that manages payment operations such as Payment Intent, Authorisation, Capture, Void, and Refund for booking and checkout flows.",
      whatItDoes:
        "Provides REST APIs for checkout and booking clients to initiate and manage payments across multiple external payment providers without exposing gateway-specific details to callers.",
      involvement:
        "Contributed to API development, payment lifecycle handlers, provider abstractions, EF Core persistence, unit and integration tests, OpenTelemetry instrumentation, and CI/CD workflows.",
      implementation:
        "Built with C#, .NET 8, and ASP.NET Core Minimal APIs following Clean Architecture. Uses Entity Framework Core 8 and PostgreSQL for persistence, idempotency handling to help prevent duplicate processing on retried requests, configurable routing rules (provider health, currency, channel, capability, eligibility), and IPaymentProvider / HttpProviderBase abstractions with timeouts and circuit-breaker policies. Traces and logs are exported via OpenTelemetry to AWS CloudWatch and X-Ray.",
      challenges:
        "Handling ambiguous authorisation timeouts and 3DS verification steps safely during retries, and keeping provider-specific request/response formats isolated from core lifecycle logic.",
      stack: ["C#", ".NET 8", "ASP.NET Core Minimal APIs", "Clean Architecture", "EF Core 8", "PostgreSQL", "JWT", "OpenTelemetry", "CloudWatch & X-Ray", "Docker", "GitHub Actions"]
    },
    {
      id: "enterprise-banking-insurance",
      category: "enterprise",
      featured: true,
      index: "03",
      title: "Enterprise Banking & Insurance Applications",
      subtitle: "Full-stack .NET, Angular, React, SQL Server, and background job workflows",
      status: "Completed",
      githubUrl: "",
      overview:
        "Built, updated, and supported customer-facing portals, internal policy systems, and shared REST APIs across commercial insurance and financial services engagements.",
      whatItDoes:
        "Supports policy data management, premium calculations, renewal reminders, scheduled reporting, and customer account workflows across web, mobile, and partner integrations.",
      involvement:
        "Worked as a full-stack .NET engineer building Angular and React screens, ASP.NET MVC and Web API endpoints, SQL Server stored procedures, MongoDB schemas, Hangfire background jobs, and production bug fixes.",
      implementation:
        "Used C#, ASP.NET Core / MVC, and Web API with Repository and Unit of Work patterns backed by SQL Server and MongoDB (for flexible customer metadata). Secured access with ASP.NET Identity, Azure AD, and CyberArk-managed deployments, offloaded recurring renewals and reports to Hangfire and RabbitMQ, and deployed via Azure App Services and Azure DevOps.",
      challenges:
        "Tracing intermittent defects across scheduled Hangfire jobs, message queues, and SQL Server stored procedures while keeping existing API consumers backward-compatible.",
      stack: ["C#", ".NET Core", "ASP.NET MVC & Web API", "Angular", "React", "SQL Server", "MongoDB", "Hangfire", "RabbitMQ", "Azure AD", "Azure App Services", "Azure DevOps"]
    },
    {
      id: "otbs",
      category: "public",
      featured: false,
      index: "04",
      title: "Online Taxi Booking System (OTBS)",
      subtitle: "Role-based 3-tier booking, roster, and dispatch web application",
      status: "Personal",
      githubUrl: "https://github.com/imkpraveen/Online-Taxi-Booking-System",
      overview:
        "A 3-tier web application with separate portals for Customers, Employees, and Admins to manage ride bookings, weekly driver rosters, vehicle availability, and feedback.",
      whatItDoes:
        "Allows customers to book rides and submit feedback, employees to manage availability and trip logs, and administrators to coordinate weekly rosters and reporting.",
      involvement:
        "Designed and built the Angular frontend, ASP.NET Web API layer (11 controllers), and SQL Server database schema.",
      implementation:
        "Built with Angular 2+, TypeScript, and SCSS on the frontend, communicating with 11 domain-organized ASP.NET Web API controllers backed by Entity Framework, LINQ, and SQL Server.",
      challenges:
        "Keeping role-specific state cleanly separated across Admin, Employee, and Customer workflows.",
      stack: ["C# 7.0", "ASP.NET Web API", "Entity Framework", "LINQ / ADO.NET", "Angular 2+", "TypeScript", "SCSS", "SQL Server"]
    },
    {
      id: "fms",
      category: "public",
      featured: false,
      index: "05",
      title: "Film Management System (FMS)",
      subtitle: "Multi-client layered .NET application with Console, WPF, and MVC 5 interfaces",
      status: "Learning",
      githubUrl: "https://github.com/imkpraveen/Film-Management-System",
      overview:
        "A layered C# and SQL Server application built during Capgemini training to share one business logic and data access core across Console, desktop (WPF), and web (ASP.NET MVC 5) interfaces.",
      whatItDoes:
        "Provides film catalog and actor CRUD operations, unique-title validation, multi-parameter search (title, release year, rating), and confirmation-gated deletion.",
      involvement:
        "Built the layered C# class libraries (Entity, Exception, Business Logic, and Data Access) and all three presentation heads.",
      implementation:
        "Separated business rules (FMSBL) and database access (FMSDAL) into reusable class libraries consumed by Console, WPF, and ASP.NET MVC 5 clients connected to SQL Server.",
      challenges:
        "Supporting multi-parameter search while keeping validation and error handling centralized in the business layer.",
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
      detail: "Recognized by Capgemini Learning & Development for performance in the .NET Full Stack Training Program."
    }
  ],

  interests: [
    {
      idx: "01",
      title: "Cloud Migration & Modernisation",
      text: "Moving existing .NET workloads from on-premises and OpenShift to AWS and Amazon EKS with clear build and deployment pipelines."
    },
    {
      idx: "02",
      title: "Payment Systems",
      text: "Working on idempotent payment workflows, provider routing, timeouts, and predictable failure handling."
    },
    {
      idx: "03",
      title: "Backend Architecture",
      text: "Structuring .NET services with Clean Architecture, clear boundaries, and maintainable data access layers."
    },
    {
      idx: "04",
      title: "Observability & Performance",
      text: "Using OpenTelemetry, Datadog, CloudWatch, and SQL query tuning to understand how systems behave in production."
    },
    {
      idx: "05",
      title: "API Security",
      text: "OAuth 2.0, OpenID Connect, JWT validation, and keeping secrets out of code with AWS Secrets Manager and Azure Key Vault."
    },
    {
      idx: "06",
      title: "Practical AI Workflows",
      text: "Using spec-driven development and modern AI coding tools thoughtfully to speed up routine work while reviewing every change."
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
