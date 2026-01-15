const users=[
  {
    "id": 1,
    "name": "Amit Kumar",
    "email": "amit.kumar@example.com",
    "password": "$2a$10$abc123hashedpassword001",
    "users_type": "admin"
  },
  {
    "id": 2,
    "name": "Priya Sharma",
    "email": "priya.sharma@example.com",
    "password": "$2a$10$abc123hashedpassword002",
    "users_type": "user"
  },
  {
    "id": 3,
    "name": "Rohit Mehta",
    "email": "rohit.mehta@example.com",
    "password": "$2a$10$abc123hashedpassword003",
    "users_type": "user"
  },
  {
    "id": 4,
    "name": "Sneha Patel",
    "email": "sneha.patel@example.com",
    "password": "$2a$10$abc123hashedpassword004",
    "users_type": "manager"
  },
  {
    "id": 5,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "$2a$10$abc123hashedpassword005",
    "users_type": "user"
  }
]

const personClient = [
  {
    "id": 1,
    "name": "Amit Verma",
    "email1": "amit.verma@example.com",
    "email2": "amit.alt@example.com",
    "address": "B-102, Green Residency, Pune, MH",
    "pancard": "ABCDE1234F",
    "aadharcard": "567812341234",
    "dob": "1992-05-14",
    "voterId": "MH1234567",
    "samagraId": "SMG99887711",
    "general_documents": [
      { "type": "Address Proof", "file": "address_proof_amit.pdf" },
      { "type": "Identity Proof", "file": "id_proof_amit.pdf" },

    ],
   
  },
  {
    "id": 2,
    "name": "Priya Sharma",
    "email1": "priya.sharma@example.com",
    "email2": "priya.office@example.com",
    "address": "201, Silver Heights, Jaipur, RJ",
    "pancard": "PQRSX5678Z",
    "aadharcard": "987665432198",
    "dob": "1995-11-22",
    "voterId": "RJ7654321",
    "samagraId": "SMG11223344",
    "general_documents": [
      { "type": "Aadhar Copy", "file": "aadhar_priya.pdf" }
    ],
    "detail_documents": [
      { "title": "Rental Contract", "file": "rental_contract_priya.pdf" },
      { "title": "Bank Statement", "file": "bank_statement_priya.pdf" }
    ]
  },
  {
    "id": 3,
    "name": "Rahul Mehta",
    "email1": "rahul.mehta@example.com",
    "email2": "rahul.biz@example.com",
    "address": "Sector 21, Noida, UP",
    "pancard": "LMNOP3456T",
    "aadharcard": "123443219876",
    "dob": "1988-02-09",
    "voterId": "UP3344556",
    "samagraId": "SMG55667788",
    "general_documents": [
      { "type": "Electricity Bill", "file": "electricity_bill_rahul.pdf" }
    ],
    "detail_documents": [
      { "title": "Partnership Deed", "file": "partnership_deed_rahul.pdf" }
    ]
  }
]

const company=[
  {
    "id": 1,
    "company_name": "TechNova Solutions Pvt Ltd",
    "email1": "contact@technova.com",
    "email2": "support@technova.com",
    "address": "401, Innovation Tower, Bengaluru, KA",
    "gstNumber": "29ABCDE1234F1Z5",
    "cinNumber": "U72900KA2015PTC123456",
    "established_on": "2015-09-12",
    "general_documents": [
      {
        "type": "GST Certificate",
        "document_text": "GST registration legal certificate copy",
        "file": "docs/technova/gst_certificate.pdf"
      },
      {
        "type": "Company PAN",
        "document_text": "Permanent Account Number of company",
        "file": "docs/technova/company_pan.pdf"
      }
    ],
    "detail_documents": [
      {
        "title": "Vendor Agreement",
        "document_text": "3-year IT services agreement with vendor",
        "file": "docs/technova/vendor_agreement.pdf"
      },
      {
        "title": "Client Contract",
        "document_text": "Managed software services contract",
        "file": "docs/technova/client_contract.pdf"
      }
    ]
  },
  {
    "id": 2,
    "company_name": "GreenField Agro Industries Ltd",
    "email1": "info@greenfieldagro.com",
    "email2": "admin@greenfieldagro.com",
    "address": "Plot 28, Industrial Area, Indore, MP",
    "gstNumber": "23FGHIJ6789K1Z2",
    "cinNumber": "L01100MP2010PLC098765",
    "established_on": "2010-03-25",
    "general_documents": [
      {
        "type": "Incorporation Certificate",
        "document_text": "Company registration certificate",
        "file": "docs/greenfield/incorporation_certificate.pdf"
      }
    ],
    "detail_documents": [
      {
        "title": "Export License",
        "document_text": "Government export approval document",
        "file": "docs/greenfield/export_license.pdf"
      },
      {
        "title": "Shareholder Agreement",
        "document_text": "Share allocation and legal agreement",
        "file": "docs/greenfield/shareholder_agreement.pdf"
      }
    ]
  },
  {
    "id": 3,
    "company_name": "UrbanBuild Constructions LLP",
    "email1": "contact@urbanbuild.com",
    "email2": "projects@urbanbuild.com",
    "address": "Block A-5, City Business Park, Mumbai, MH",
    "gstNumber": "27ABCDE7777M1Z6",
    "cinNumber": "AAX1234",
    "established_on": "2018-07-10",
    "general_documents": [
      {
        "type": "MSME Registration",
        "document_text": "Registered under MSME Development Act",
        "file": "docs/urbanbuild/msme_registration.pdf"
      }
    ],
    "detail_documents": [
      {
        "title": "Construction Tender Contract",
        "document_text": "Government awarded infrastructure contract",
        "file": "docs/urbanbuild/tender_contract.pdf"
      }
    ]
  }
]


export const category = [
  {
    category_id: "1",
    category_name: "Digital Marketing",
    order_index: 0
  },
  {
    category_id: "2",
    category_name: "Web Development",
    order_index: 1
  },
  {
    category_id: "3",
    category_name: "Graphic Designing",
    order_index: 2
  },
  {
    category_id: "4",
    category_name: "Mobile App Development",
    order_index: 3
  },
  {
    category_id: "5",
    category_name: "IT Support & Maintenance",
    order_index: 4
  }
];

export const sub_category = [
  // CAT-001
  {
    sub_category_id: "1",
    sub_category_name: "SEO Services",
    category_id: "1",
    status: "active",
    order_index: 0
  },
  {
    sub_category_id: "2",
    sub_category_name: "Social Media Management",
    category_id: "1",
    status: "active",
    order_index: 1
  },

  // CAT-002
  {
    sub_category_id: "3",
    sub_category_name: "Frontend Development",
    category_id: "2",
    status: "active",
    order_index: 0
  },
  {
    sub_category_id: "4",
    sub_category_name: "Backend Systems",
    category_id: "2",
    status: "inactive",
    order_index: 1
  },

  // CAT-003
  {
    sub_category_id: "5",
    sub_category_name: "Logo & Branding",
    category_id: "3",
    status: "active",
    order_index: 0
  },

  // CAT-004
  {
    sub_category_id: "6",
    sub_category_name: "Android Apps",
    category_id: "4",
    status: "active",
    order_index: 0
  },

  // CAT-005
  {
    sub_category_id: "7",
    sub_category_name: "Server Maintenance",
    category_id: "5",
    status: "active",
    order_index: 0
  }
];
export const sub_sub_category = [
  // SUB-001
  {
    service_id: "1",
    service_name: "Keyword Research",
    sub_category_id: "1",
    price: "$200",
    status: "active",
    order_index: 0
  },
  {
    service_id: "2",
    service_name: "On-Page SEO Audit",
    sub_category_id: "1",
    price: "$350",
    status: "active",
    order_index: 1
  },

  // SUB-002
  {
    service_id: "SER-003",
    service_name: "Content Calendar Creation",
    sub_category_id: "SUB-002",
    price: "$150",
    status: "active",
    order_index: 0
  },

  // SUB-003
  {
    service_id: "4",
    service_name: "React JS Development",
    sub_category_id: "3",
    price: "$1200",
    status: "active",
    order_index: 0
  },
  {
    service_id: "5",
    service_name: "UI/UX Prototyping",
    sub_category_id: "3",
    price: "$600",
    status: "active",
    order_index: 1
  },

  // SUB-004
  {
    service_id: "6",
    service_name: "Node.js API Integration",
    sub_category_id: "4",
    price: "$800",
    status: "active",
    order_index: 0
  },

  // SUB-005
  {
    service_id: "7",
    service_name: "Logo Design",
    sub_category_id: "5",
    price: "$250",
    status: "active",
    order_index: 0
  },

  // SUB-006
  {
    service_id: "8",
    service_name: "Android UI Development",
    sub_category_id: "6",
    price: "$900",
    status: "active",
    order_index: 0
  },

  // SUB-007
  {
    service_id: "9",
    service_name: "Server Health Monitoring",
    sub_category_id: "7",
    price: "$500",
    status: "active",
    order_index: 0
  }
];
