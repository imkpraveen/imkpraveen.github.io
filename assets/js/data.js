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
    eyebrow: "SENIOR SOFTWARE ENGINEER · BACKEND & PAYMENT SYSTEMS",
    positioning: "Senior .NET Full-Stack Engineer · Backend · Payment Systems · Cloud & Distributed Systems",
    location: "Mumbai, Maharashtra, India",
    experienceSpan: "June 2019 — Present",
    experienceYears: "7+ Years",
    headline: "Building Reliable Systems. Engineering What Scales.",
    heroSummary:
      "I'm Praveenkumar Karuppan, a Senior .NET Full-Stack Engineer with 7+ years of experience building enterprise applications, payment systems, backend services, and cloud-ready solutions. Currently working on payment execution and routing services using .NET 8, ASP.NET Core, Clean Architecture, and PostgreSQL.",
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
      "Minimal APIs & Clean Arch",
      "Payment Routing",
      "PostgreSQL & SQL Server",
      "Azure & AWS",
      "OpenTelemetry"
    ],
    codingProfiles: [
      { label: "Topmate", url: "https://topmate.io/praveenkumark", handle: "@praveenkumark" },
      { label: "LeetCode", url: "https://www.leetcode.com/praveenofficial", handle: "@praveenofficial" },
      { label: "HackerRank", url: "https://www.hackerrank.com/praveenkumar001", handle: "@praveenkumar001" },
      { label: "CodeChef", url: "https://www.codechef.com/users/praveenkumar00", handle: "@praveenkumar00" }
    ]
  },

  /* Engineering capabilities organized into core domains, distinguishing
     verified production/project experience from technologies being explored. */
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
      summary: "Designing transactional schemas, tuning SQL queries, and handling async queues.",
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
      title: "Cloud and Infrastructure",
      icon: "cloud_done",
      summary: "Running containerized and PaaS .NET workloads with automated build and release pipelines.",
      verified: [
        "Microsoft Azure (App Services, Functions, Key Vault, Service Bus, Storage)",
        "AWS (ECS, Fargate, DynamoDB, S3, IAM)",
        "Docker",
        "Kubernetes",
        "GitHub Actions",
        "Azure DevOps CI/CD",
        "Jenkins",
        "Terraform"
      ],
      exploring: [
        "Amazon EKS",
        "Amazon RDS",
        "AWS Secrets Manager",
        "Argo CD"
      ]
    },
    {
      title: "Architecture and Engineering Practices",
      icon: "account_tree",
      summary: "Structuring maintainable services, payment lifecycles, and reliable testing workflows.",
      verified: [
        "Clean Architecture",
        "Distributed Systems",
        "Payment Lifecycle (Auth, Capture, Void, Refund)",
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
      summary: "Securing endpoints and keeping distributed traces, metrics, and logs clear in production.",
      verified: [
        "OpenTelemetry",
        "AWS CloudWatch",
        "AWS X-Ray",
        "Azure App Insights",
        "Health Checks & Structured Logs",
        "OAuth 2.0 & OIDC",
        "JWT Authentication",
        "ASP.NET Identity & Azure AD",
        "New Relic & CyberArk",
        "SonarQube"
      ],
      exploring: []
    }
  ],

  /* Interactive Payment Architecture Showcase (Phase 6) */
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
          "Web and booking clients initiate payment intents with a deterministic idempotency key and transaction metadata, keeping sensitive provider credentials off the client.",
        details: [
          "Sends payment intent, currency, channel, and order context over HTTPS.",
          "Attaches an idempotency key so network retries never create duplicate charges.",
          "Handles 3DS challenge redirects or step-up verification when required."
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
          "Terminates TLS, distributes incoming checkout traffic across healthy API instances, and enforces edge request limits before traffic hits the application tier.",
        details: [
          "Routes requests across containerized .NET service instances.",
          "Checks service health endpoints before forwarding live traffic.",
          "Propagates correlation headers for end-to-end trace visibility."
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
          "Lightweight .NET 8 Minimal API endpoints validate JWT claims, enforce request contracts, and pass commands into Clean Architecture application handlers.",
        details: [
          "Validates JWT bearer tokens and caller permissions.",
          "Checks the idempotency store before executing state-changing operations.",
          "Maps domain results into consistent HTTP responses and problem details."
        ]
      },
      {
        id: "orchestration",
        step: "04",
        title: "Payment Orchestration",
        sub: "Lifecycle state machine",
        icon: "account_tree",
        eyebrow: "STAGE 04 · DOMAIN CORE",
        description:
          "Coordinates the full payment lifecycle — Intent Creation, Authorization, Capture, Void, and Refund — while keeping state transitions consistent in PostgreSQL.",
        details: [
          "Guards valid state transitions (for example, preventing capture on voided intents).",
          "Manages ambiguous authorization timeouts and safe retry/outcome reconciliation.",
          "Records audit-friendly payment events via EF Core 8."
        ]
      },
      {
        id: "routing",
        step: "05",
        title: "Provider Routing",
        sub: "Health & eligibility rules",
        icon: "alt_route",
        eyebrow: "STAGE 05 · ROUTING ENGINE",
        description:
          "Evaluates configurable routing rules — provider health, currency, channel, capability, and transaction eligibility — to pick the right downstream gateway.",
        details: [
          "Filters eligible providers without hardcoding gateway rules in controllers.",
          "Respects circuit-breaker state when an upstream provider degrades.",
          "Delegates execution through a unified IPaymentProvider contract."
        ]
      },
      {
        id: "provider",
        step: "06",
        title: "Payment Provider",
        sub: "External gateway APIs",
        icon: "payments",
        eyebrow: "STAGE 06 · EXTERNAL INTEGRATION",
        description:
          "Typed HttpProviderBase adapters translate internal commands into each external provider's protocol, apply timeouts, and normalize responses back to the core domain.",
        details: [
          "Isolates provider-specific payloads, headers, and error codes.",
          "Applies strict HTTP timeouts and resilience policies.",
          "Returns normalized authorization, 3DS, capture, or refund outcomes."
        ]
      }
    ],
    supporting: [
      {
        id: "postgres",
        title: "PostgreSQL",
        icon: "database",
        eyebrow: "SUPPORTING · TRANSACTIONAL STORE",
        description:
          "Primary relational store accessed through EF Core 8 for payment intents, lifecycle state transitions, provider configurations, and transaction history.",
        details: [
          "Stores normalized payment records with strict transactional integrity.",
          "Backs routing configuration and provider eligibility lookups."
        ]
      },
      {
        id: "idempotency",
        title: "Idempotency Store",
        icon: "fingerprint",
        eyebrow: "SUPPORTING · CONSISTENCY",
        description:
          "Prevents duplicate authorizations or captures when clients retry timed-out requests by returning the stored outcome for repeated keys.",
        details: [
          "Keys requests against operation type and payload fingerprint.",
          "Protects checkout flows during transient network drops."
        ]
      },
      {
        id: "circuit-breaker",
        title: "Circuit Breaker",
        icon: "electric_bolt",
        eyebrow: "SUPPORTING · RESILIENCE",
        description:
          "Trips temporarily when an external payment provider experiences repeated timeouts or 5xx failures, failing fast instead of exhausting thread pools.",
        details: [
          "Feeds real-time provider health back into the routing engine.",
          "Allows controlled half-open probes before restoring normal traffic."
        ]
      },
      {
        id: "otel",
        title: "OpenTelemetry",
        icon: "timeline",
        eyebrow: "SUPPORTING · INSTRUMENTATION",
        description:
          "Captures distributed traces, structured logs, and operational metrics across API endpoints, database queries, and outbound provider HTTP calls.",
        details: [
          "Correlates every hop from API ingress to external provider call.",
          "Provides vendor-neutral instrumentation across .NET 8 services."
        ]
      },
      {
        id: "cloudwatch",
        title: "CloudWatch / X-Ray",
        icon: "monitoring",
        eyebrow: "SUPPORTING · AWS TELEMETRY",
        description:
          "Receives exported logs, metrics, and trace segments so engineers can inspect latency spikes, provider errors, and health check status in production.",
        details: [
          "Visualizes end-to-end service maps and slow downstream calls.",
          "Supports fast root cause analysis during incident triage."
        ]
      }
    ]
  },

  /* Full verified career history from uploaded Resume PDF & LinkedIn PDF. */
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
        "Working on a payment execution and routing service that connects airline booking and checkout flows to external payment providers using .NET 8, ASP.NET Core Minimal APIs, Clean Architecture, and PostgreSQL.",
      groups: [
        {
          title: "Payment APIs & Routing",
          items: [
            "Build and maintain payment REST APIs in C#, .NET 8, and ASP.NET Core Minimal APIs structured around Clean Architecture.",
            "Implement payment lifecycle flows — Intent Creation, Authorization, Capture, Void, and Refund — with request idempotency, 3DS handling, timeouts, and safe retry behavior.",
            "Develop configurable provider routing evaluated against provider health, currency, channel, capability, and transaction eligibility.",
            "Integrate external gateways behind IPaymentProvider and HttpProviderBase abstractions with circuit-breaker resilience."
          ]
        },
        {
          title: "Persistence, Observability & Delivery",
          items: [
            "Use EF Core 8 and PostgreSQL for transactional payment persistence alongside JWT authentication and dependency injection.",
            "Set up structured logging, health checks, metrics, and distributed tracing with OpenTelemetry exported to AWS CloudWatch and X-Ray.",
            "Write unit and integration tests, contribute to Docker and GitHub Actions CI/CD workflows, and work with AWS ECS, Fargate, DynamoDB, and S3."
          ]
        }
      ],
      stack: ["C#", ".NET 8", "Minimal APIs", "Clean Architecture", "EF Core 8", "PostgreSQL", "JWT", "OpenTelemetry", "CloudWatch & X-Ray", "Docker", "GitHub Actions", "ECS / Fargate"]
    },
    {
      id: "cognizant",
      company: "Cognizant",
      role: "Software Engineer - FSE",
      location: "Mumbai, Maharashtra, India",
      period: "March 2022 — March 2026 · 4 yrs 1 mo",
      logo: "assets/images/experience-page/cognizant.png",
      summary:
        "Spent four years building, integrating, and supporting enterprise web applications, REST APIs, background jobs, and Azure cloud workloads in production.",
      groups: [
        {
          title: "Application & API Engineering",
          items: [
            "Built and maintained enterprise web applications and RESTful APIs in C#, .NET Core, ASP.NET MVC, and Web API, documented with Swagger and tested in Postman.",
            "Designed and tuned SQL Server schemas, stored procedures, and Entity Framework / LINQ data access layers.",
            "Implemented application authentication and role-based access using ASP.NET Identity and Azure Active Directory.",
            "Contributed to desktop and service components using WPF, MVVM, and WCF where legacy integrations required them."
          ]
        },
        {
          title: "Cloud, Async Jobs & Engineering Quality",
          items: [
            "Worked with Azure App Services, Functions, Storage Accounts, Key Vault, and Application Insights for hosting, secrets, and runtime diagnostics.",
            "Offloaded scheduled renewals, notifications, and reporting to Hangfire background jobs and Azure WebJobs.",
            "Maintained CI/CD pipelines in Azure DevOps, tracked code quality with SonarQube, and handled production debugging and code reviews in Agile teams."
          ]
        }
      ],
      stack: ["C#", ".NET Core", "ASP.NET MVC", "Web API", "SQL Server", "Entity Framework", "Azure AD", "App Services", "Azure Functions", "Key Vault", "App Insights", "Hangfire", "Azure DevOps", "SonarQube"]
    },
    {
      id: "capgemini",
      company: "Capgemini",
      role: "Senior Software Engineer (Associate → Senior)",
      location: "Mumbai, Maharashtra, India",
      period: "June 2019 — February 2022 · 2 yrs 9 mos",
      logo: "assets/images/experience-page/capgemini.png",
      summary:
        "Progressed through three roles over 2 years and 9 months, delivering full-stack .NET and Angular applications, legacy refactoring, cloud migration discovery, and production support.",
      subroles: [
        { title: "Senior Software Engineer", period: "Oct 2021 — Feb 2022" },
        { title: "Analyst / Software Engineer", period: "Jul 2020 — Sep 2021" },
        { title: "Software Associate", period: "Jun 2019 — Jul 2020" }
      ],
      groups: [
        {
          title: "Full-Stack Development & Modernization",
          items: [
            "Built and shipped web and desktop features using C#, ASP.NET MVC/Core, Web API, Entity Framework, LINQ, VB.NET, Angular 8+, and WPF in 3-tier architectures.",
            "Maintained SQL Server 2012+ and MySQL schemas, refactored older modules for readability, and improved slow reporting queries.",
            "Joined early cloud migration discovery calls with application owners to assess target infrastructure and migration options."
          ]
        },
        {
          title: "Production Support & CI/CD",
          items: [
            "Investigated defects across dev, QA, and production environments using structured root cause analysis (RCA) to keep downtime low.",
            "Worked with Azure DevOps, GitHub, Jenkins, Azure Boards, and ServiceNow for release pipelines and incident tracking.",
            "Received 3rd Rank / Certificate of Appreciation in Capgemini's .NET Full Stack Training Program."
          ]
        }
      ],
      stack: ["C#", ".NET Framework / Core", "ASP.NET MVC", "Web API", "Entity Framework", "VB.NET", "Angular 8+", "WPF", "SQL Server", "MySQL", "Azure DevOps", "Jenkins", "Git"]
    }
  ],

  /* Projects: 6 core engineering domains (anonymized where enterprise NDA applies)
     + 2 verified public GitHub repositories. */
  projects: [
    {
      id: "payment-routing-service",
      category: "backend",
      featured: true,
      index: "01",
      title: "Payment Execution & Routing Platform",
      subtitle: "Idempotent .NET 8 payment orchestration and multi-provider routing service",
      status: "Current Role · Anonymized",
      githubUrl: "",
      overview:
        "A backend payment service handling checkout and booking transactions across multiple external payment providers. Built to keep payment states consistent even when upstream gateways time out or clients retry.",
      problem:
        "Booking and checkout flows need to work reliably across different payment providers, currencies, channels, and 3DS verification steps without risking duplicate charges when requests fail or time out.",
      role:
        "Senior .NET Full-Stack Developer working on API endpoints, lifecycle orchestration, provider abstractions, EF Core persistence, OpenTelemetry tracing, tests, and CI/CD pipelines.",
      architecture: [
        "Checkout Clients",
        ".NET 8 Minimal APIs",
        "Payment Orchestration & Routing",
        "IPaymentProvider Adapters",
        "PostgreSQL · OpenTelemetry"
      ],
      solution:
        "Built Clean Architecture APIs covering Intent Creation, Authorization, Capture, Void, and Refund. Added configurable routing rules based on provider health, currency, channel, capability, and eligibility, backed by EF Core 8 and PostgreSQL.",
      decisions: [
        "Wrapped external payment gateways behind IPaymentProvider and HttpProviderBase contracts so new providers can be added without changing core orchestration code.",
        "Used request idempotency keys, explicit timeouts, and circuit-breaker policies to handle ambiguous authorization outcomes safely.",
        "Added structured logs, health checks, metrics, and OpenTelemetry traces exported to AWS CloudWatch and X-Ray."
      ],
      challenges: [
        "Keeping payment state accurate during partial failures, 3DS redirects, and network timeouts.",
        "Isolating provider-specific request and response formats while keeping routing decisions deterministic."
      ],
      outcomes: [
        "Clean separation between domain lifecycle rules and external provider integrations.",
        "End-to-end trace visibility from API request to external gateway call for faster production debugging."
      ],
      stack: ["C#", ".NET 8", "ASP.NET Core Minimal APIs", "Clean Architecture", "EF Core 8", "PostgreSQL", "JWT", "OpenTelemetry", "CloudWatch & X-Ray", "Docker", "GitHub Actions"]
    },
    {
      id: "enterprise-modernization",
      category: "enterprise",
      featured: true,
      index: "02",
      title: "Enterprise Application Modernization",
      subtitle: "Refactoring legacy .NET modules, APIs, and SQL layers into maintainable services",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      overview:
        "Ongoing modernization work across enterprise web and desktop applications — moving tightly coupled legacy codebases toward cleaner .NET Core / Web API boundaries, modern Angular/React frontends, and automated pipelines.",
      problem:
        "Older 3-tier and monolithic applications had business logic mixed with data access and UI code, making small changes risky, slowing down releases, and complicating cloud migration planning.",
      role:
        "Full-stack .NET engineer involved in refactoring legacy C#/VB.NET modules, separating REST APIs, tuning SQL Server queries, and participating in cloud migration discovery.",
      architecture: [
        "Angular / React UI",
        "ASP.NET Core / Web API",
        "Repository & Unit of Work",
        "SQL Server · Azure DevOps"
      ],
      solution:
        "Separated UI views from backend business rules using RESTful Web APIs, Repository and Unit of Work patterns, and Entity Framework / LINQ, while participating in application discovery calls to plan target cloud infrastructure.",
      decisions: [
        "Introduced explicit interface boundaries and Repository abstractions incrementally instead of risky big-bang rewrites.",
        "Used ADO.NET selectively alongside Entity Framework where complex reporting queries needed tighter SQL control.",
        "Standardized build and release checks through Azure DevOps pipelines and SonarQube."
      ],
      challenges: [
        "Improving maintainability and SQL performance in live modules without breaking existing web, mobile, or partner consumers.",
        "Tracing undocumented legacy behavior during defect root cause analysis."
      ],
      outcomes: [
        "Cleaner separation of concerns across UI, API, and data layers.",
        "More predictable UAT and production releases through automated CI/CD checks."
      ],
      stack: ["C#", ".NET Core", "ASP.NET MVC", "Web API", "VB.NET", "Angular", "Entity Framework", "SQL Server", "Azure DevOps", "SonarQube"]
    },
    {
      id: "auth-identity-integration",
      category: "backend",
      featured: true,
      index: "03",
      title: "Authentication & Identity Integration",
      subtitle: "Securing enterprise APIs and web portals with ASP.NET Identity, Azure AD, OAuth 2.0, and JWT",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      overview:
        "Implemented authentication, authorization, and secret-management integrations across multiple enterprise portals and backend APIs so internal users and external consumers only access authorized resources.",
      problem:
        "Enterprise financial, insurance, and payment applications require consistent identity verification, role-based access control, and safe credential handling across local and cloud environments.",
      role:
        "Backend and full-stack developer responsible for configuring ASP.NET Identity, Azure Active Directory integration, JWT validation middleware, and Key Vault / CyberArk secret practices.",
      architecture: [
        "Web & Partner Clients",
        "Azure AD / OAuth 2.0 / OIDC",
        "ASP.NET Core JWT Middleware",
        "Role-Based Access & Key Vault"
      ],
      solution:
        "Integrated ASP.NET Identity and Azure AD for enterprise sign-in, enforced stateless JWT bearer validation on Web APIs and Minimal APIs, and kept runtime secrets in Azure Key Vault and CyberArk-managed environments.",
      decisions: [
        "Enforced token and role validation centrally in API middleware rather than duplicating checks inside individual controllers.",
        "Removed hardcoded environment credentials by pulling configuration from Azure Key Vault and secured deployment stores."
      ],
      challenges: [
        "Aligning token claims and role mappings across web portals, background services, and third-party API consumers.",
        "Troubleshooting environment-specific auth and IIS permission issues safely in production."
      ],
      outcomes: [
        "Consistent role- and token-based access enforcement across enterprise APIs.",
        "Safer credential management across QA, UAT, and production deployments."
      ],
      stack: ["C#", "ASP.NET Identity", "Azure AD", "OAuth 2.0", "OIDC", "JWT", "Azure Key Vault", "CyberArk", "Web API"]
    },
    {
      id: "cloud-native-deployment",
      category: "cloud",
      featured: true,
      index: "04",
      title: "Cloud-Native Deployment Architecture",
      subtitle: "Containerized .NET delivery across Azure PaaS, AWS services, Docker, and CI/CD",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      overview:
        "Supported and contributed to cloud-hosted .NET workloads across Microsoft Azure and AWS — combining containerized builds, automated CI/CD pipelines, managed secrets, and runtime telemetry.",
      problem:
        "Manual deployments and fragmented environment configuration slow down delivery and make production issues hard to diagnose across multi-environment enterprise teams.",
      role:
        "Full-stack and backend engineer contributing to Azure App Services/Functions deployments, Docker containerization, GitHub Actions and Azure DevOps pipelines, and observability setup.",
      architecture: [
        "GitHub / Azure Repos",
        "CI/CD & SonarQube Gates",
        "Docker · Azure App Services / AWS ECS",
        "Key Vault · App Insights / CloudWatch"
      ],
      solution:
        "Hosted web apps and serverless workflows on Azure App Services and Functions with Key Vault and App Insights, and contributed to Dockerized .NET 8 services with GitHub Actions pipelines and AWS telemetry.",
      decisions: [
        "Used Docker containers to keep local, CI, and cloud runtime behavior consistent.",
        "Automated build, test, and quality checks via GitHub Actions, Azure DevOps, and SonarQube before environment promotion.",
        "Configured health checks and centralized telemetry (Application Insights, CloudWatch, X-Ray) for faster triage."
      ],
      challenges: [
        "Coordinating environment-specific configuration and secrets across dev, UAT, and production safely.",
        "Maintaining reliable deployment pipelines across mixed Azure, IIS, and container targets."
      ],
      outcomes: [
        "Repeatable build and deployment workflows with automated test and quality gates.",
        "Clearer visibility into application health and runtime errors across environments."
      ],
      stack: ["Microsoft Azure", "App Services", "Azure Functions", "Key Vault", "App Insights", "AWS ECS / Fargate", "Docker", "GitHub Actions", "Azure DevOps", "Terraform"]
    },
    {
      id: "banking-insurance-apps",
      category: "enterprise",
      featured: true,
      index: "05",
      title: "Enterprise Banking & Insurance Applications",
      subtitle: "Full-stack policy, renewal, and financial service platforms built with .NET, Angular, React, and SQL",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      overview:
        "Delivered and supported customer-facing and internal portals for commercial insurance and banking/financial services, spanning policy workflows, premium calculations, and multi-client APIs.",
      problem:
        "Financial and insurance teams needed reliable web portals and shared APIs capable of handling complex policy rules, semi-structured customer metadata, and high-integrity relational data.",
      role:
        "Full-stack developer building React and Angular UI screens, ASP.NET MVC / Web API endpoints, MongoDB and SQL Server data layers, and production bug fixes.",
      architecture: [
        "Angular & React Clients",
        "ASP.NET MVC & Web API",
        "Entity Framework & Stored Procs",
        "SQL Server & MongoDB"
      ],
      solution:
        "Built responsive Angular and React interfaces (from Figma designs) backed by ASP.NET Web API services, tuned SQL Server stored procedures for policy and financial reporting, and used MongoDB where customer metadata varied.",
      decisions: [
        "Used relational SQL Server stored procedures for transactional financial/policy calculations and MongoDB for evolving semi-structured customer attributes.",
        "Kept API contracts backward-compatible across web, mobile, and external partner integrations."
      ],
      challenges: [
        "Optimizing slow multi-table SQL Server stored procedures without introducing regressions in live policy modules.",
        "Diagnosing intermittent production issues across web APIs, scheduled jobs, and database layers."
      ],
      outcomes: [
        "Stable production support across financial and commercial insurance workflows.",
        "Improved query responsiveness and cleaner frontend-to-API integration."
      ],
      stack: ["C#", "ASP.NET MVC", "ASP.NET Web API", "Angular", "React", "Entity Framework", "SQL Server", "MongoDB", "Azure Services"]
    },
    {
      id: "distributed-background-processing",
      category: "backend",
      featured: true,
      index: "06",
      title: "Distributed Background Processing",
      subtitle: "Asynchronous job execution and messaging with Hangfire, RabbitMQ, and Azure WebJobs",
      status: "Enterprise Work · Anonymized",
      githubUrl: "",
      overview:
        "Moved long-running and scheduled enterprise tasks — such as policy renewal reminders, report generation, and email notifications — out of synchronous HTTP request paths into reliable background workers.",
      problem:
        "Running heavy report generation, batch renewal checks, and external notifications inside synchronous Web API calls caused request timeouts and degraded responsiveness for interactive users.",
      role:
        "Backend engineer designing and maintaining recurring background jobs, message-driven handlers, and failure diagnostics across production environments.",
      architecture: [
        "ASP.NET Web API",
        "RabbitMQ / Azure Service Bus",
        "Hangfire & Azure WebJobs",
        "SQL Server · Structured Logs"
      ],
      solution:
        "Implemented recurring and queued jobs using Hangfire and Azure WebJobs paired with RabbitMQ messaging, keeping interactive API endpoints fast while handling retries and scheduled runs asynchronously.",
      decisions: [
        "Decoupled heavy reporting and notification workflows from user-facing HTTP requests using Hangfire queues and RabbitMQ.",
        "Added structured logging around job execution so failed or delayed runs could be traced and replayed safely."
      ],
      challenges: [
        "Tracking down intermittent failures spanning message triggers, background job retries, and database locks.",
        "Ensuring scheduled renewal reminders and reports ran reliably without duplicate sends."
      ],
      outcomes: [
        "Responsive interactive APIs even during peak reporting and renewal windows.",
        "Clearer operational visibility into queued and recurring background tasks."
      ],
      stack: ["C#", ".NET Core", "Hangfire", "RabbitMQ", "Azure WebJobs", "Azure Service Bus", "SQL Server", "Structured Logging"]
    },
    {
      id: "otbs",
      category: "fullstack",
      featured: false,
      index: "07",
      title: "Online Taxi Booking System (OTBS)",
      subtitle: "Role-based 3-tier booking, roster, and dispatch web application",
      status: "Public Repository · Verified",
      githubUrl: "https://github.com/imkpraveen/Online-Taxi-Booking-System",
      overview:
        "A 3-tier web application with separate portals for Customers, Employees, and Admins to manage ride bookings, weekly driver rosters, vehicle availability, and feedback.",
      problem:
        "Transport coordination requires distinct workflows for customers booking rides, employees managing availability and trip logs, and administrators handling weekly rosters and reporting.",
      role:
        "Designed and built across all three tiers — Angular SPA frontend, ASP.NET Web API service layer, and SQL Server relational schema.",
      architecture: [
        "Angular 2+ SPA",
        "ASP.NET Web API (11 Controllers)",
        "Entity Framework & LINQ",
        "SQL Server"
      ],
      solution:
        "Built a decoupled multi-role platform with dedicated Admin, Employee, and Customer views backed by 11 domain-focused REST controllers and SQL Server persistence.",
      decisions: [
        "Separated presentation, API business logic, and SQL Server persistence into distinct logical tiers.",
        "Organized 11 Web API controllers by domain resource for clean contract boundaries."
      ],
      challenges: [
        "Coordinating role-specific state across Admin rosters, Employee availability, and Customer bookings without coupling views."
      ],
      outcomes: [
        "Complete end-to-end 3-tier reference application published on GitHub."
      ],
      stack: ["C# 7.0", "ASP.NET Web API", "Entity Framework", "LINQ / ADO.NET", "Angular 2+", "TypeScript", "SCSS", "SQL Server"]
    },
    {
      id: "fms",
      category: "backend",
      featured: false,
      index: "08",
      title: "Film Management System (FMS)",
      subtitle: "Multi-client layered .NET architecture with Console, WPF, and MVC 5 clients",
      status: "Public Repository · Capgemini Training",
      githubUrl: "https://github.com/imkpraveen/Film-Management-System",
      overview:
        "A layered C# and SQL Server application demonstrating how one shared business logic and data access core can power Console, desktop (WPF), and web (ASP.NET MVC 5) interfaces.",
      problem:
        "Managing catalog data across CLI, desktop, and web interfaces leads to duplicated validation and tight database coupling unless business rules live in shared layers.",
      role:
        "Built the layered C# class libraries and all three presentation heads (Console, WPF, ASP.NET MVC 5) backed by SQL Server.",
      architecture: [
        "Console / WPF / ASP.NET MVC 5",
        "Business Logic Layer (FMSBL)",
        "Entity & Exception Layers",
        "DAL (FMSDAL) → SQL Server"
      ],
      solution:
        "Implemented full CRUD operations with unique-title validation, multi-parameter search (title, release year, rating), and confirmation-gated deletion reusing one shared set of class libraries.",
      decisions: [
        "Isolated Entity, Exception, Business Logic, and Data Access layers across separate class libraries.",
        "Delivered three UI heads against one shared business layer to keep validation consistent."
      ],
      challenges: [
        "Supporting flexible multi-parameter search while keeping query logic and error handling centralized."
      ],
      outcomes: [
        "Clean multi-head layered .NET reference project published on GitHub."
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
      detail: "Recognized by Capgemini Learning & Development for performance in the .NET Full Stack Training Program."
    }
  ],

  interests: [
    {
      idx: "01",
      title: "Payment Systems & Reliability",
      text: "Building idempotent financial workflows, provider routing, safe retries, circuit breakers, and clear failure recovery."
    },
    {
      idx: "02",
      title: "Distributed Systems",
      text: "Designing loosely coupled services with async messaging, clear boundaries, and predictable behavior under partial failure."
    },
    {
      idx: "03",
      title: "Cloud-Native Architecture",
      text: "Running containerized .NET workloads across Azure and AWS with managed secrets, infrastructure as code, and CI/CD."
    },
    {
      idx: "04",
      title: "Observability & Performance",
      text: "End-to-end distributed tracing with OpenTelemetry, structured logging, health checks, and SQL query tuning."
    },
    {
      idx: "05",
      title: "API Security",
      text: "OAuth 2.0, OpenID Connect, JWT validation, least-privilege IAM and Key Vault practices, and clean REST contracts."
    },
    {
      idx: "06",
      title: "Practical AI Workflows",
      text: "Using spec-driven development and modern AI coding tools thoughtfully to speed up routine work without sacrificing code quality."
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
