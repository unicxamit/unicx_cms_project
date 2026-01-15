export const category=[
  {
    "category_id": "1",
    "category_name": "IT & Software",
    "description": "Services related to software development, system integration, and IT solutions.",
    "status": "active"
  },
  {
    "category_id": "2",
    "category_name": "Marketing",
    "description": "Branding, advertising, SEO, and digital marketing services.",
    "status": "active"
  },
  {
    "category_id": "3",
    "category_name": "Consulting",
    "description": "Business strategy, financial, and management consulting services.",
    "status": "active"
  },
  {
    "category_id": "4",
    "category_name": "IT Infrastructure",
    "description": "Cloud hosting, networking, and system administration services.",
    "status": "active"
  },
  {
    "category_id": "5",
    "category_name": "Legal & Compliance",
    "description": "Legal advisory, company registration, and compliance support.",
    "status": "inactive"
  }
]

export const sub_category=[
  {
    sub_category_id: "1",
    category_id: "1",
    sub_category_name: "Frontend Development",
    description: "UI development using modern web frameworks like React, Vue, and Angular.",
    status: "active"
  },
  {
    sub_category_id: "2",
    category_id: "1",
    sub_category_name: "Backend Development",
    description: "API development, database design, and server-side applications.",
    status: "active"
  },
  {
    sub_category_id: "3",
    category_id: "1",
    sub_category_name: "Mobile App Development",
    description: "Android, iOS, and cross-platform mobile application development.",
    status: "active"
  },
  {
    sub_category_id: "4",
    category_id: "2",
    sub_category_name: "Search Engine Optimization",
    description: "Improve website ranking and organic reach on search engines.",
    status: "active"
  },
  {
    sub_category_id: "5",
    category_id: "2",
    sub_category_name: "Social Media Marketing",
    description: "Content creation, brand promotion and paid social campaigns.",
    status: "active"
  },
  {
    sub_category_id: "6",
    category_id: "3",
    sub_category_name: "Business Strategy Consulting",
    description: "Corporate growth planning and market expansion services.",
    status: "active"
  },
  {
    sub_category_id: "7",
    category_id: "3",
    sub_category_name: "Financial Advisory",
    description: "Budgeting, investment planning and financial restructuring.",
    status: "active"
  },
  {
    sub_category_id: "8",
    category_id: "4",
    sub_category_name: "Cloud Services",
    description: "Cloud hosting, migration and server management.",
    status: "active"
  },
  {
    sub_category_id: "9",
    category_id: "4",
    sub_category_name: "Network Solutions",
    description: "LAN/WAN setup, security and maintenance services.",
    status: "active"
  },
  {
    sub_category_id: "10",
    category_id: "5",
    sub_category_name: "Company Registration",
    description: "Business entity setup and compliance documentation.",
    status: "inactive"
  }
]

export const sub_sub_category=[
  {
    sub_sub_category_id: "1",
    sub_category_id: "1",
    category_id: "1",
    sub_sub_category_name: "React Development",
    description: "Single-page applications and dashboards using React.",
    status: "active"
  },
  {
    sub_sub_category_id: "2",
    sub_category_id: "1",
    category_id: "1",
    sub_sub_category_name: "Angular Development",
    description: "Enterprise front-end development using Angular.",
    status: "active"
  },
  {
    sub_sub_category_id: "SSC-003",
    sub_category_id: "SUB-002",
    category_id: "CAT-001",
    sub_sub_category_name: "REST API Development",
    description: "Backend RESTful API architecture and development.",
    status: "active"
  },
  {
    sub_sub_category_id: "4",
    sub_category_id: "2",
    category_id: "1",
    sub_sub_category_name: "Microservices",
    description: "Distributed backend architecture using microservices.",
    status: "active"
  },
  {
    sub_sub_category_id: "5",
    sub_category_id: "3",
    category_id: "1",
    sub_sub_category_name: "Android Development",
    description: "Native Android mobile app development.",
    status: "active"
  },
  {
    sub_sub_category_id: "6",
    sub_category_id: "3",
    category_id: "1",
    sub_sub_category_name: "iOS Development",
    description: "Native iOS app development.",
    status: "active"
  },
  {
    sub_sub_category_id: "7",
    sub_category_id: "4",
    category_id: "2",
    sub_sub_category_name: "On-Page SEO",
    description: "Content optimization, metadata, and structure.",
    status: "active"
  },
  {
    sub_sub_category_id: "8",
    sub_category_id: "4",
    category_id: "2",
    sub_sub_category_name: "Off-Page SEO",
    description: "Link-building and domain authority improvement.",
    status: "active"
  },
  {
    sub_sub_category_id: "9",
    sub_category_id: "5",
    category_id: "2",
    sub_sub_category_name: "Social Media Advertising",
    description: "Paid campaigns on Facebook, Instagram, LinkedIn, etc.",
    status: "active"
  },
  {
    sub_sub_category_id: "10",
    sub_category_id: "7",
    category_id: "3",
    sub_sub_category_name: "Investment Planning",
    description: "Portfolio planning and financial advisory.",
  status: "active"
  }
]


// blocks json list 
export const blogs = [
  {
    blog_id: "1",
    category_id: "1",
    title: "Top 10 React JS Best Practices",
    short_description: "Improve your React code quality using these tips.",
    content: "Full article content here...",
    img: "Admin",
    created_at: "2025-01-01",
    status: "active",
  },

  {
    blog_id:"2",
    category_id: "1",
    title: "Understanding REST API Integration",
    short_description: "Learn how to integrate REST APIs efficiently.",
    content: "Full article content here...",
    img: "Admin",
    created_at: "2025-01-10",
    status: "active",
  },

  {
    blog_id: "3",
   category_id: "2",
    title: "How CRM Helps Business Growth",
    short_description: "Benefits of CRM systems in business operations.",
    content: "Full article content here...",
    img: "Team",
    created_at: "2025-01-15",
    status: "active",
  },

  {
    blog_id: "4",
    category_id: "3",
    title: "Future of Online Learning Platforms",
    short_description: "E-learning is transforming education worldwide.",
    content: "Full article content here...",
    img: "Editor",
    created_at: "2025-01-20",
    status: "inactive",
  },

  {
    blog_id: "5",
    category_id: "4",
    title: "Healthy Lifestyle Tips for IT Professionals",
    short_description: "Stay fit while working long screen hours.",
    content: "Full article content here...",
    img: "Guest Writer",
    created_at: "2025-01-25",
    status: "active",
  }
];


export const case_studies = [
  {
    caseStudy_id: "1",
    title: "Digital Transformation for Logistics Company",
    slug: "digital-transformation-logistics",
    category_id: "1",
    client_name: "ABC Logistics Pvt Ltd",
    
    industry: "Transportation",
    Additional_Details: "Client was facing delays in shipment tracking and manual operations.",
    description: "We developed a centralized logistics dashboard with real-time tracking.",
    result: "Reduced operation delays by 45% and increased customer satisfaction.",
    technologies: ["React", "Node.js", "MongoDB"],
    status: "Published",
    featured: true,
    created_at: "2024-01-10",
    updated_at: "2024-02-05",
    image: "/images/case/logistics.jpg"
  },
  {
    caseStudy_id: "2",
    title: "CRM Automation for Financial Advisors",
    slug: "crm-automation-finance",
    category_id: "2",
    client_name: "WealthPro Advisors",
    industry: "Finance",
    Additional_Details: "Manual follow-ups and document handling caused productivity loss.",
    solution: "Built CRM with workflow automation and secure document management.",
    result: "Team productivity improved by 60% and error rate dropped significantly.",
    technologies: ["React", "Express", "MySQL"],
    status: "Draft",
    featured: false,
    created_at: "2024-03-14",
    updated_at: "2024-03-30",
    image: "/images/case/finance.jpg"
  },
  {
    caseStudy_id: "3",
    title: "Healthcare Appointment & Records Portal",
    slug: "healthcare-patient-portal",
    category_id: "3",
    client_name: "LifeCare Clinic",
    industry: "Healthcare",
   Additional_Details: "Patients couldn’t manage appointments easily and records were paper-based.",
    solution: "Created a secure online portal for appointments and digital records.",
    result: "Waiting time decreased by 30% and patient engagement increased.",
    technologies: ["Next.js", "Firebase"],
    status: "active",
    featured: true,
    created_at: "2024-04-22",
    updated_at: "2024-05-02",
    image: "/images/case/healthcare.jpg"
  },
  {
    caseStudy_id: "4",
    title: "E-commerce Performance Optimization",
    slug: "ecommerce-optimization",
    category_id: "2",
    client_name: "TrendyKart",
    industry: "Retail",
    Additional_Details: "Slow website loading impacted conversion and SEO ranking.",
    solution: "Improved caching, optimized queries and implemented CDN.",
    result: "Website speed improved by 70% and sales grew 25%.",
    technologies: ["React", "Node.js", "Redis"],
    status: "active",
    featured: false,
    created_at: "2024-02-18",
    updated_at: "2024-02-25",
    image: "/images/case/ecommerce.jpg"
  }
];


export const faqs = [
  {
    faq_id: "1",
    category_id: "1",
    question: "What services are included in Logistics Management?",
    answer:
      "Logistics Management includes shipment tracking, warehouse control, delivery optimization, and reporting dashboards.",
    status: "active"
  },
  {
    faq_id: "2",
    category_id: "1",
    question: "Can I track my shipment in real time?",
    answer:
      "Yes, you can track live shipment locations and receive automated delivery status updates.",
    status: "active"
  },
  {
    faq_id: "3",
    category_id: "2",
    question: "What are the benefits of CRM Automation?",
    answer:
      "CRM Automation helps reduce manual work, improves customer communication, and centralizes client records.",
    status: "active"
  },
  {
    faq_id: "4",
    category_id: "2",
    question: "Is CRM data secure?",
    answer:
      "Yes, all CRM data is encrypted and stored securely with user-role based access control.",
    status: "inactive"
  },
  {
    faq_id: "5",
    category_id: "3",
    question: "Can patients access medical reports online?",
    answer:
      "Yes, patients can securely log in and download medical reports anytime.",
    status: "active"
  },
  {
    faq_id: "6",
    category_id: "4",
    question: "How does eCommerce optimization help sales?",
    answer:
      "Website performance optimization improves loading speed, user experience, and search engine rankings.",
    status: "active"
  }
];

export const service_details = [
  {
    service_detail_id: "1",
    service_id: "SERV-001",
    category_id: "CAT-002",
   sub_sub_category_id: "5",
    
    name: "GST Registration Service",
    title: "GST Registration for Businesses in India",
    description: "Register your business under GST to stay compliant with government tax regulations.",
    
    metaKeyword: "GST registration, GST number, business tax India",
    metaDescription: "Affordable GST registration services for Indian businesses with complete documentation support.",
    
    tags: ["gst", "registration", "tax", "india"],
    banner_image: "/images/services/gst.jpg",
    status: "active",

    content: [
      {
        section_title: "Overview",
        section_description:
          "GST registration is mandatory once your turnover exceeds the prescribed limit. We help you register quickly with our expert tax consultant team.",
        section_image: "/images/sections/gst-overview.jpg"
      },
      {
        section_title: "Documents Required",
        section_description:
          "You need PAN, Aadhaar, address proof, and bank statement to apply for GST registration.",
        section_image: "/images/sections/gst-documents.jpg"
      },
      {
        section_title: "Why Choose Us?",
        section_description:
          "We provide expert guidance, error-free filing and complete support until GST approval.",
        section_image: "/images/sections/gst-benefits.jpg"
      }
    ]
  },

  {
    service_detail_id: "2",
    service_id: "SERV-002",
    category_id: "CAT-002",
    sub_sub_category_id: "6",

    name: "Income Tax Filing",
    title: "Income Tax Return Filing Services",
    description: "Professional ITR filing for salaried employees, freelancers, and businesses.",
    
    metaKeyword: "ITR filing, income tax return, tax consultant",
    metaDescription: "File your Income Tax Return accurately and on-time with expert assistance.",
    
    tags: ["ITR", "income tax", "filing"],
    banner_image: "/images/services/itr.jpg",
    status: "active",

    content: [
      {
        section_title: "What is ITR Filing?",
        section_description:
          "Income Tax Return filing is mandatory for individuals and businesses earning above the income threshold.",
        section_image: "/images/sections/itr-overview.jpg"
      },
      {
        section_title: "Who Should File?",
        section_description:
          "Salaried, self-employed professionals, freelancers and companies must file ITR every year.",
        section_image: "/images/sections/itr-users.jpg"
      },
      {
        section_title: "Benefits of Filing",
        section_description:
          "Avoid penalties, get tax refunds, and maintain financial records.",
        section_image: "/images/sections/itr-benefits.jpg"
      }
    ]
  },

  {
    service_detail_id: "3",
    service_id: "SERV-003",
    category_id: "CAT-001",
    sub_sub_category_id: "2",

    name: "Private Limited Company Registration",
    title: "Register a Private Limited Company in India",
    description: "Start your business legally with Private Limited Company registration.",
    
    metaKeyword: "company registration, private limited, startup India",
    metaDescription: "Register your Private Limited company with documentation, name approval & incorporation certificate.",

    tags: ["startup", "business", "company registration"],
    banner_image: "/images/services/company.jpg",
    status: "active",

    content: [
      {
        section_title: "Why Register a Private Limited Company?",
        section_description:
          "It offers limited liability protection and better credibility.",
        section_image: "/images/sections/company-benefits.jpg"
      },
      {
        section_title: "Our Process",
        section_description:
          "We handle DSC, name approval, documentation & ROC filing.",
        section_image: "/images/sections/company-process.jpg"
      }
    ]
  }
];

