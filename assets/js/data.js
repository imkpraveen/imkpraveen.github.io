/* ============================================================================
   Praveenkumar — Single-Source-of-Truth Portfolio Data
   Update this file to keep every page in sync.
   All employers, dates, links, repositories, and certifications are verified
   from imkpraveen.github.io, imkpraveen/imkpraveen, and GitHub repositories.
   ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Praveenkumar",
    monogram: "PK",
    role: ".NET Full-Stack Software Engineer",
    positioning: ".NET Full-Stack Software Engineer · Backend · Cloud & Distributed Systems",
    location: "Mumbai, India",
    experienceSpan: "June 2019 — Present",
    experienceYears: "~7.5 Years",
    headline: "Building Scalable Software. Engineering Reliable Systems.",
    heroSummary:
      "I'm a .NET Full-Stack Software Engineer with approximately 7 years of experience building enterprise applications, backend APIs, and cloud-hosted solutions. I focus on clean architecture, maintainable services, and practical engineering that holds up in production.",
    email: "imailpraveen@gmail.com",
    resumeUrl: "assets/docs/Praveenkumar.pdf",
    github: "https://github.com/imkpraveen",
    linkedin: "https://www.linkedin.com/in/ikpraveen",
    codingProfiles: [
      { label: "LeetCode", url: "https://www.leetcode.com/praveenofficial", handle: "@praveenofficial" },
      { label: "HackerRank", url: "https://www.hackerrank.com/praveenkumar001", handle: "@praveenkumar001" },
      { label: "CodeChef", url: "https://www.codechef.com/users/praveenkumar00", handle: "@praveenkumar00" }
    ]
  },

  /* Skills separated truthfully between verified experience/projects/certs
     and areas of ongoing learning / target engineering focus. */
  skillCategories: [
    {
      title: "Backend Engineering",
      verified: [
        "C#",
        "ASP.NET Core",
        ".NET Core / .NET Framework",
        "ASP.NET Web API",
        "ASP.NET MVC 5",
        "Entity Framework",
        "LINQ & ADO.NET",
        "REST API Design",
        "N-Tier / Layered Architecture",
        "VB.NET"
      ],
      exploring: [
        ".NET 8",
        "Minimal APIs",
        "Entity Framework Core",
        "Clean Architecture",
        "SOLID & Design Patterns",
        "Microservices"
      ]
    },
    {
      title: "Frontend Engineering",
      verified: [
        "Angular (2+ / 8+)",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3 / SCSS",
        "Responsive Web Design",
        "React",
        "Vue.js"
      ],
      exploring: []
    },
    {
      title: "Cloud & DevOps",
      verified: [
        "Azure App Services & Web Apps",
        "Azure Functions",
        "Azure Key Vault",
        "Application Insights",
        "Azure DevOps (CI/CD, Repos, Boards)",
        "Git & GitHub",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "AWS (Foundational)",
        "Terraform & Ansible (Foundational)"
      ],
      exploring: [
        "Amazon EKS",
        "Amazon ECS / Fargate",
        "Amazon RDS & S3",
        "AWS Secrets Manager",
        "GitHub Actions",
        "Argo CD"
      ]
    },
    {
      title: "Databases & Data Access",
      verified: [
        "SQL Server (T-SQL)",
        "MySQL",
        "MongoDB (Basics)",
        "Oracle (Profile Listed)"
      ],
      exploring: [
        "PostgreSQL",
        "DynamoDB",
        "Redis",
        "Async Messaging & Queues"
      ]
    },
    {
      title: "Engineering Practices & Architecture",
      wide: true,
      verified: [
        "Agile / SCRUM (SFC Certified)",
        "Production Troubleshooting & RCA",
        "Code Reviews & Quality Standards",
        "Technical Documentation",
        "API Testing (Postman)",
        "Network Security Fundamentals (CNSS / NSE 1)"
      ],
      exploring: [
        "Distributed Systems",
        "System Design",
        "Payment Processing",
        "API Security & OAuth 2.0 / OIDC",
        "OpenTelemetry & Observability",
        "Resiliency Patterns"
      ]
    }
  ],

  /* Work experience strictly sourced from existing portfolio experience.js
     and GitHub profile README. No invented metrics or dates. */
  experience: [
    {
      id: "cognizant",
      company: "Cognizant",
      role: "Software Engineer - FSE",
      location: "Mumbai, India",
      period: "March 2022 — Present",
      logo: "assets/images/experience-page/cognizant.png",
      summary:
        "Full-stack engineering of enterprise .NET web applications, backend Web APIs, and Azure-hosted cloud services with end-to-end delivery through Azure DevOps.",
      groups: [
        {
          title: "Backend & Cloud Development",
          items: [
            "Design and develop enterprise web applications using C#, ASP.NET, .NET Core, and SQL Server.",
            "Build and maintain RESTful Web APIs enabling integration between distributed application components and services.",
            "Leverage Azure services including Azure Functions, App Services, Web Apps, Key Vault, and Application Insights for scalable, secure deployments."
          ]
        },
        {
          title: "Delivery, Reliability & Collaboration",
          items: [
            "Manage source control, work tracking, and CI/CD build/release pipelines with Azure DevOps, Azure Boards, and Azure Repos.",
            "Translate business requirements into technical implementations alongside cross-functional teams.",
            "Troubleshoot and debug application issues, participate in code reviews for quality and performance, and maintain technical documentation."
          ]
        }
      ],
      stack: ["C#", ".NET Core", "ASP.NET Web API", "SQL Server", "Azure Functions", "App Services", "Key Vault", "Application Insights", "Azure DevOps"]
    },
    {
      id: "capgemini",
      company: "Capgemini",
      role: "Senior Software Engineer",
      location: "Mumbai, India",
      period: "June 2019 — February 2022",
      logo: "assets/images/experience-page/capgemini.png",
      summary:
        "Full-stack development and production engineering across .NET Framework, ASP.NET MVC, Web API, Angular 8+, and relational databases within Agile/SCRUM delivery teams.",
      groups: [
        {
          title: "Application Engineering",
          items: [
            "Developed and maintained applications across C#.NET, ASP.NET MVC, Web API, Entity Framework, VB.NET, and Angular 8+.",
            "Worked across SQL Server and MySQL databases, supporting schema tasks, data access, and query debugging.",
            "Managed version control and delivery workflows using GitHub, Azure Repos, and Azure DevOps CI/CD."
          ]
        },
        {
          title: "Production Support & RCA",
          items: [
            "Owned troubleshooting and resolution of complex development and production defects across multiple environments.",
            "Performed structured root cause analysis (RCA) to isolate symptoms, define accurate defect scopes, and deliver durable fixes.",
            "Authored technical specifications from requirement analysis and collaborated in Agile/SCRUM ceremonies."
          ]
        }
      ],
      stack: ["C#", ".NET Framework", "ASP.NET MVC", "Web API", "Entity Framework", "VB.NET", "Angular 8+", "SQL Server", "MySQL", "Azure DevOps"]
    }
  ],

  /* Projects strictly verified from GitHub repositories + anonymized
     enterprise engineering summary from verified employer roles. */
  projects: [
    {
      id: "otbs",
      category: "fullstack",
      featured: true,
      index: "01",
      title: "Online Taxi Booking System (OTBS)",
      subtitle: "Role-based 3-tier booking, roster, and dispatch web application",
      status: "Public Repository · Verified",
      githubUrl: "https://github.com/imkpraveen/Online-Taxi-Booking-System",
      problem:
        "Daily transport coordination requires separate workflows for customers booking rides, employees managing availability and trip logs, and administrators handling weekly rosters and operational reporting.",
      role:
        "Designed and implemented across all three logical tiers — Angular SPA frontend, ASP.NET Web API service layer, and SQL Server relational database schema.",
      architecture: [
        "Angular 2+ SPA (TypeScript / SCSS)",
        "ASP.NET Web API (11 REST Controllers)",
        "Entity Framework & LINQ",
        "SQL Server (RDBMS)"
      ],
      solution:
        "Built a decoupled multi-role platform with dedicated Admin, Employee, and Customer portals. The Web API exposes structured endpoints across bookings, customer/employee registration, weekly rosters, availability toggles, locations, taxi details, authentication, and feedback.",
      decisions: [
        "Separated presentation, API business logic, and SQL Server persistence into distinct logical tiers to allow independent client evolution.",
        "Used Entity Framework (EDMX) alongside LINQ and ADO.NET for typed data access and predictable relational mapping across 9 core domain entities.",
        "Structured Web API controllers by domain resource (bookings, rosters, availability, locations, taxis, feedback) for clear contract boundaries."
      ],
      challenges: [
        "Coordinating role-specific state across Admin roster scheduling, Employee availability tracking, and Customer booking status without tightly coupling views.",
        "Modeling relational dependencies between bookings, drivers, taxis, locations, and rosters in SQL Server with fare calculation and history queries."
      ],
      stack: ["C# 7.0", "ASP.NET Web API", "Entity Framework", "LINQ / ADO.NET", "Angular 2+", "TypeScript", "SCSS", "SQL Server"]
    },
    {
      id: "fms",
      category: "backend",
      featured: true,
      index: "02",
      title: "Film Management System (FMS)",
      subtitle: "Multi-client layered .NET architecture with Console, WPF, and MVC 5 clients",
      status: "Public Repository · Capgemini Training",
      githubUrl: "https://github.com/imkpraveen/Film-Management-System",
      problem:
        "Managing film catalog and actor metadata across multiple interfaces (CLI, desktop, and web) leads to duplicated validation and tight database coupling unless business rules are cleanly isolated.",
      role:
        "Built the layered C# backend libraries and three presentation heads (Console, WPF desktop, and ASP.NET MVC 5) backed by SQL Server during Capgemini engineering training.",
      architecture: [
        "Console / WPF / ASP.NET MVC 5",
        "Business Logic Layer (FMSBL)",
        "Entity & Exception Layers",
        "DAL (FMSDAL) → SQL Server"
      ],
      solution:
        "Implemented full film lifecycle operations — creation with unique-title validation, multi-parameter search (title, release year, rating), editing of metadata/roles, and confirmation-gated deletion — reusing the same core entity, exception, business, and data-access libraries.",
      decisions: [
        "Isolated domain models (Entity Layer), custom errors (Exception Layer), business rules (BLL), and persistence (DAL) into separate Visual Studio class libraries.",
        "Supported three distinct UI heads against one shared business layer to demonstrate decoupling and maintainability across presentation technologies.",
        "Enforced explicit confirmation workflows and typed exception propagation before destructive delete operations."
      ],
      challenges: [
        "Designing flexible search across any combination of title, release year, and rating parameters while keeping query logic centralized in the data layer.",
        "Keeping validation and error messaging consistent across console, desktop, and web presentation layers."
      ],
      stack: ["C# 5.0", "ASP.NET MVC 5", "WPF", "Console App", "Layered Architecture", "SQL Server 2012"]
    },
    {
      id: "enterprise-delivery",
      category: "enterprise",
      featured: true,
      index: "03",
      title: "Enterprise .NET & Azure Delivery",
      subtitle: "Anonymized summary of production engineering across Cognizant & Capgemini",
      status: "Production Work · NDA Safe",
      githubUrl: "",
      problem:
        "Enterprise software teams rely on interconnected web applications and APIs that must remain secure, deployable, and maintainable across multi-environment release lifecycles.",
      role:
        "Full-stack software engineer contributing to backend API development, cloud service integration, CI/CD automation, code reviews, and production root cause analysis.",
      architecture: [
        "Angular / MVC Web UIs",
        "ASP.NET / .NET Core Web APIs",
        "Azure Functions & App Services",
        "SQL Server · Key Vault · App Insights"
      ],
      solution:
        "Delivered web applications and RESTful APIs on .NET Core / .NET Framework, integrated serverless workloads with Azure Functions, externalized secrets with Azure Key Vault, monitored runtime behavior via Application Insights, and automated builds/releases with Azure DevOps pipelines.",
      decisions: [
        "Kept secrets out of application configuration using Azure Key Vault for safer multi-environment deployments.",
        "Standardized source control, work-item traceability, and automated releases inside Azure DevOps (Repos, Boards, CI/CD).",
        "Documented technical designs, RCA findings, and support procedures to reduce recurring production incidents and onboarding friction."
      ],
      challenges: [
        "Isolating complex defects across development, staging, and production environments with minimal disruption to business workflows.",
        "Maintaining code quality and consistent API contracts while collaborating across distributed cross-functional Agile teams."
      ],
      stack: ["C#", ".NET Core", "ASP.NET Web API", "Angular 8+", "SQL Server", "Azure Functions", "App Services", "Key Vault", "Application Insights", "Azure DevOps"]
    }
  ],

  interests: [
    {
      idx: "01",
      title: "Distributed Systems",
      text: "Designing loosely coupled services that handle partial failure, retries, idempotency, and asynchronous workflows predictably."
    },
    {
      idx: "02",
      title: "System Design",
      text: "Translating ambiguous product requirements into clear boundaries, data models, scaling paths, and pragmatic trade-offs."
    },
    {
      idx: "03",
      title: "Cloud-Native Architecture",
      text: "Containerized workloads, managed cloud services, secrets management, and reproducible CI/CD deployment pipelines."
    },
    {
      idx: "04",
      title: "Backend Performance",
      text: "Profiling API latency, tightening SQL Server query patterns, and keeping data-access layers lean under production load."
    },
    {
      idx: "05",
      title: "API Security",
      text: "Building defensive REST contracts with strong auth boundaries, least-privilege secrets access, and input validation."
    },
    {
      idx: "06",
      title: "Software Architecture",
      text: "Applying clean separation of concerns so business logic stays testable, readable, and independent of UI or infrastructure churn."
    }
  ],

  education: [
    {
      period: "2016 — 2019",
      degree: "Bachelor of Science in Information Technology",
      institution: "University of Mumbai",
      highlight: true,
      notes: [
        "CGPI: 9.53 / 10",
        "Top 1% in the department",
        "All-semester batch topper"
      ]
    },
    {
      period: "2013 — 2015",
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Maharashtra State Board",
      highlight: false,
      notes: ["Science Stream", "Grade I"]
    },
    {
      period: "2012 — 2013",
      degree: "Secondary School Certificate (SSC)",
      institution: "Maharashtra State Board",
      highlight: false,
      notes: ["Grade I (First Class)"]
    }
  ],

  /* 34 unique verified certifications & accreditations deduplicated from
     the original education.js (duplicate F2762RHVALL9 removed). */
  certifications: [
    {
      title: "Azure Fundamentals",
      issuer: "Microsoft",
      category: "Cloud",
      featured: true,
      logo: "assets/images/education-page/microsoft.svg",
      url: "https://www.credly.com/badges/45d5bbb2-5f97-4364-a4db-774f132a4203?source=linked_in_profile"
    },
    {
      title: "Aviatrix Certified Engineer",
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
      title: "AWS Fundamentals: Going Cloud-Native",
      issuer: "Coursera",
      category: "Cloud",
      featured: true,
      logo: "assets/images/education-page/coursera2.svg",
      url: "https://www.coursera.org/account/accomplishments/certificate/8D2KR9U3ZJEU"
    },
    {
      title: "Scrum Fundamentals Certified",
      issuer: "SCRUMstudy",
      category: "Agile & Process",
      featured: true,
      logo: "assets/images/education-page/scrumstudy.svg",
      url: "https://www.scrumstudy.com/certification/verify?type=SFC&number=785553"
    },
    {
      title: "Introduction to Docker: The Basics",
      issuer: "Coursera",
      category: "DevOps",
      featured: true,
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
      category: "Development & Data",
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
