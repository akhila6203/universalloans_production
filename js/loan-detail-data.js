const loanDetailData = {
  /* =========================================================
     PERSONAL LOAN
  ========================================================= */

  personalLoan: {
    title: "Personal Loans",

    shortTitle: "Personal Loan",

    kicker:
      "Flexible Finance for Every Personal Need",

    description:
      "Flexible financial support with simple documentation, quick processing and convenient repayment options.",

    image:
      "assets/loans/personal-loan.jpg",

    aboutTitle:
      "About Personal Loan",

    aboutDescription: [
      "A Personal Loan is an unsecured finance option that allows eligible customers to borrow without pledging property or another asset as collateral.",

      "It can support education, medical expenses, travel, weddings, home improvements, emergency requirements and other important personal needs."
    ],

    aboutPoints: [
      "No collateral for standard eligible applications",
      "Flexible loan amount based on income and eligibility",
      "Simple identity, address and income documentation",
      "Convenient monthly repayment plans"
    ],

    highlights: [
      {
        title: "Unsecured",
        subtitle: "Eligible Finance",
        icon: "fa-solid fa-shield-halved"
      },
      {
        title: "Flexible",
        subtitle: "Repayment Options",
        icon: "fa-solid fa-calendar-check"
      },
      {
        title: "Quick",
        subtitle: "Application Support",
        icon: "fa-solid fa-bolt"
      }
    ],

    loanOptionsTitle:
      "Personal Loan Products",

    loanOptionsDescription:
      "Select a financing option that matches your current personal requirement.",

    loanOptions: [
      {
        title:
          "Education Loan Support",

        description:
          "Financial support for course fees, skill development, certifications and related education expenses.",

        icon:
          "fa-solid fa-graduation-cap"
      },

      {
        title:
          "Travel Personal Loan",

        description:
          "Plan domestic or international travel expenses with a convenient personal finance option.",

        icon:
          "fa-solid fa-plane-departure"
      },

      {
        title:
          "Medical Expense Loan",

        description:
          "Access financial assistance for medical care, treatment and unexpected healthcare requirements.",

        icon:
          "fa-solid fa-heart-pulse"
      },

      {
        title:
          "Home Improvement Loan",

        description:
          "Finance renovation, furniture, repairs and other home improvement expenses.",

        icon:
          "fa-solid fa-house"
      }
    ],

    features: [
      {
        title:
          "No Standard Collateral",

        description:
          "Eligible applications generally do not require property security.",

        icon:
          "fa-solid fa-shield"
      },

      {
        title:
          "Flexible Loan Amount",

        description:
          "The amount is evaluated according to income and repayment capacity.",

        icon:
          "fa-solid fa-indian-rupee-sign"
      },

      {
        title:
          "Convenient Tenure",

        description:
          "Choose from repayment periods available for your profile.",

        icon:
          "fa-solid fa-calendar-days"
      },

      {
        title:
          "Clear Documentation",

        description:
          "Receive guidance on the documents needed for processing.",

        icon:
          "fa-solid fa-file-contract"
      }
    ],

    benefitsTitle:
      "Personal Loan for Every Important Moment",

    benefitsIntro:
      "Whether the expense is planned or unexpected, a personal loan can help manage important financial requirements without disturbing long-term savings.",

    benefits: [
      {
        title:
          "Emergency Requirements",

        description:
          "Manage urgent and unexpected personal expenses with quick financial assistance."
      },

      {
        title:
          "Education and Skills",

        description:
          "Support learning, professional certifications and career development expenses."
      },

      {
        title:
          "Wedding and Family Events",

        description:
          "Plan important family celebrations with a manageable repayment structure."
      },

      {
        title:
          "Home and Lifestyle",

        description:
          "Finance home repairs, essential purchases or other meaningful lifestyle requirements."
      }
    ],

    eligibility: [
      "Applicant should meet the lender age criteria",
      "Stable salaried, professional or business income",
      "Acceptable credit and repayment profile",
      "Valid identity, address and contact details",
      "Existing obligations should remain within lender limits"
    ],

    documents: [
      "PAN and Aadhaar or other accepted KYC proof",
      "Current address proof",
      "Recent salary slips or income proof",
      "Recent bank statements",
      "Employment or business proof where required"
    ],

    faqs: [
      {
        question:
          "Is collateral required for a Personal Loan?",

        answer:
          "Standard Personal Loans are generally unsecured. Final terms depend on the lender and applicant profile."
      },

      {
        question:
          "How is my eligible loan amount calculated?",

        answer:
          "It is assessed using income, existing EMIs, age, employment stability, credit score and lender policy."
      },

      {
        question:
          "How long does Personal Loan processing take?",

        answer:
          "Processing time depends on document completeness, verification and the lender internal approval process."
      },

      {
        question:
          "Can self-employed applicants apply?",

        answer:
          "Yes. Eligible self-employed professionals and business owners may apply with suitable income and business documents."
      },

      {
        question:
          "Can I prepay or foreclose the loan?",

        answer:
          "Prepayment or foreclosure may be available subject to the loan agreement, minimum holding period and applicable charges."
      },

      {
        question:
          "Does an enquiry guarantee approval?",

        answer:
          "No. Approval is subject to eligibility, credit checks, document verification and lender policy."
      }
    ],

    formTitle:
      "Apply for a Personal Loan",

    formIntro:
      "Enter your details and our loan support team will contact you to explain the next steps.",

    formBenefits: [
      {
        title:
          "Secure Information",

        description:
          "Your application details are handled carefully.",

        icon:
          "fa-solid fa-lock"
      },

      {
        title:
          "Dedicated Assistance",

        description:
          "Receive support throughout the application process.",

        icon:
          "fa-solid fa-headset"
      },

      {
        title:
          "Quick Follow-up",

        description:
          "Our team will contact you after reviewing your request.",

        icon:
          "fa-solid fa-message"
      }
    ],

    formFields: [
      {
        name:
          "employmentType",

        label:
          "Employment Type",

        type:
          "select",

        required:
          true,

        options: [
          "Salaried",
          "Self-Employed Professional",
          "Business Owner",
          "Other"
        ]
      },

      {
        name:
          "monthlyIncome",

        label:
          "Monthly Income",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter monthly income"
      },

      {
        name:
          "loanAmount",

        label:
          "Required Loan Amount",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter required loan amount",

        full:
          true
      },

      {
        name:
          "loanPurpose",

        label:
          "Loan Purpose",

        type:
          "textarea",

        required:
          false,

        placeholder:
          "Tell us briefly why you need the loan",

        full:
          true
      }
    ]
  },

  /* =========================================================
     PERSONAL LOAN BALANCE TRANSFER
  ========================================================= */

  balanceTransfer: {
    title:
      "Personal Loan Balance Transfer",

    shortTitle:
      "Balance Transfer",

    kicker:
      "Reduce Cost and Restructure Repayment",

    description:
      "Transfer an eligible existing Personal Loan to explore improved interest, EMI or tenure terms.",

    image:
      "assets/loans/balance-transfer.jpg",

    aboutTitle:
      "About Personal Loan Balance Transfer",

    aboutDescription: [
      "A Personal Loan Balance Transfer moves the outstanding balance of an existing Personal Loan from the current lender to another eligible lender.",

      "The decision should be based on net savings after considering the new interest rate, processing fee, foreclosure cost, remaining tenure and revised EMI."
    ],

    aboutPoints: [
      "Potential reduction in total interest outgo",
      "Opportunity to revise EMI or repayment tenure",
      "Top-up funding may be available for eligible profiles",
      "Support comparing transfer savings and charges"
    ],

    highlights: [
      {
        title:
          "Potential",

        subtitle:
          "Interest Savings",

        icon:
          "fa-solid fa-percent"
      },

      {
        title:
          "Revised",

        subtitle:
          "EMI Structure",

        icon:
          "fa-solid fa-chart-line"
      },

      {
        title:
          "Possible",

        subtitle:
          "Top-Up Option",

        icon:
          "fa-solid fa-circle-plus"
      }
    ],

    loanOptionsTitle:
      "Balance Transfer Options",

    loanOptionsDescription:
      "Choose the transfer objective that best matches your existing Personal Loan.",

    loanOptions: [
      {
        title:
          "Lower Interest Transfer",

        description:
          "Transfer the outstanding loan to explore a more competitive interest rate.",

        icon:
          "fa-solid fa-arrow-trend-down"
      },

      {
        title:
          "Lower EMI Plan",

        description:
          "Consider a revised tenure structure intended to reduce the monthly repayment burden.",

        icon:
          "fa-solid fa-wallet"
      },

      {
        title:
          "Shorter Tenure Plan",

        description:
          "Explore faster repayment where income and affordability permit.",

        icon:
          "fa-solid fa-calendar-minus"
      },

      {
        title:
          "Balance Transfer with Top-Up",

        description:
          "Eligible borrowers may combine the transfer with additional funds.",

        icon:
          "fa-solid fa-money-bill-transfer"
      }
    ],

    features: [
      {
        title:
          "Loan Cost Comparison",

        description:
          "Compare revised interest and charges before transferring.",

        icon:
          "fa-solid fa-scale-balanced"
      },

      {
        title:
          "EMI Restructuring",

        description:
          "Review a repayment plan aligned with affordability.",

        icon:
          "fa-solid fa-calculator"
      },

      {
        title:
          "Transfer Assistance",

        description:
          "Get support with statements and foreclosure documents.",

        icon:
          "fa-solid fa-file-arrow-up"
      },

      {
        title:
          "Top-Up Possibility",

        description:
          "Additional finance may be considered for eligible cases.",

        icon:
          "fa-solid fa-wallet"
      }
    ],

    benefitsTitle:
      "Make Your Existing Personal Loan Work Better",

    benefitsIntro:
      "A carefully evaluated transfer can improve repayment convenience and may reduce the remaining cost of borrowing.",

    benefits: [
      {
        title:
          "Interest Cost Review",

        description:
          "Compare the remaining cost under your present loan with the proposed transfer."
      },

      {
        title:
          "EMI Optimisation",

        description:
          "Explore a revised EMI based on the new rate and tenure."
      },

      {
        title:
          "Repayment Consolidation",

        description:
          "Move the outstanding balance into a new repayment arrangement."
      },

      {
        title:
          "Additional Funding",

        description:
          "Consider a top-up where lender policy and eligibility permit."
      }
    ],

    eligibility: [
      "Existing Personal Loan should meet transfer criteria",
      "Satisfactory EMI repayment track record",
      "Stable income and acceptable credit profile",
      "Required minimum outstanding balance and tenure",
      "Current lender statements should be available"
    ],

    documents: [
      "KYC and address proof",
      "Income proof and bank statements",
      "Existing loan account statement",
      "Foreclosure or outstanding balance letter",
      "Recent repayment track record"
    ],

    faqs: [
      {
        question:
          "When is a balance transfer beneficial?",

        answer:
          "It may be beneficial when total savings after processing and foreclosure charges are meaningful."
      },

      {
        question:
          "Will the current lender charge foreclosure fees?",

        answer:
          "Foreclosure or pre-closure charges may apply according to your existing loan agreement."
      },

      {
        question:
          "Can the EMI be reduced after transfer?",

        answer:
          "A lower rate or longer tenure may reduce EMI, but extending tenure can affect total interest."
      },

      {
        question:
          "Can I get a top-up with the transfer?",

        answer:
          "A top-up may be available based on income, credit profile and lender policy."
      },

      {
        question:
          "What repayment history is usually required?",

        answer:
          "Lenders commonly expect a satisfactory repayment record for a minimum number of months."
      },

      {
        question:
          "Does applying guarantee the transfer?",

        answer:
          "No. Approval remains subject to eligibility, verification and the new lender policy."
      }
    ],

    formTitle:
      "Apply for a Balance Transfer",

    formIntro:
      "Share your existing loan details so our team can help compare the available transfer options.",

    formBenefits: [
      {
        title:
          "Savings Review",

        description:
          "Compare potential savings after applicable charges.",

        icon:
          "fa-solid fa-calculator"
      },

      {
        title:
          "Document Support",

        description:
          "Get guidance on statements and foreclosure letters.",

        icon:
          "fa-solid fa-file-circle-check"
      },

      {
        title:
          "Transfer Assistance",

        description:
          "Receive support during the transfer process.",

        icon:
          "fa-solid fa-arrow-right-arrow-left"
      }
    ],

    formFields: [
      {
        name:
          "currentLender",

        label:
          "Current Lender",

        type:
          "text",

        required:
          true,

        placeholder:
          "Enter current lender name"
      },

      {
        name:
          "outstandingAmount",

        label:
          "Outstanding Loan Amount",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter outstanding amount"
      },

      {
        name:
          "currentEmi",

        label:
          "Current EMI",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter current EMI"
      },

      {
        name:
          "remainingTenure",

        label:
          "Remaining Tenure in Months",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter remaining months"
      },

      {
        name:
          "topUpRequired",

        label:
          "Top-Up Required?",

        type:
          "select",

        required:
          true,

        options: [
          "No",
          "Yes"
        ]
      },

      {
        name:
          "transferNote",

        label:
          "Additional Details",

        type:
          "textarea",

        required:
          false,

        placeholder:
          "Mention current interest rate or transfer expectation",

        full:
          true
      }
    ]
  },

  /* =========================================================
     BUSINESS LOAN
  ========================================================= */

  businessLoan: {
    title:
      "Business Loans",

    shortTitle:
      "Business Loan",

    kicker:
      "Finance for Business Growth",

    description:
      "Structured funding for working capital, expansion, inventory, equipment and other eligible business requirements.",

    image:
      "assets/loans/business-loan.jpg",

    aboutTitle:
      "About Business Loan",

    aboutDescription: [
      "A Business Loan can support enterprises, self-employed professionals and companies with working capital, expansion, inventory, machinery, technology and operating expenses.",

      "Eligibility is generally assessed from business vintage, turnover, profitability, banking conduct, credit profile and repayment capacity."
    ],

    aboutPoints: [
      "Working capital support for daily operations",
      "Finance for expansion, inventory and equipment",
      "Assessment based on business cash flow and profile",
      "Structured repayment according to lender terms"
    ],

    highlights: [
      {
        title:
          "Growth",

        subtitle:
          "Focused Funding",

        icon:
          "fa-solid fa-chart-line"
      },

      {
        title:
          "Working",

        subtitle:
          "Capital Support",

        icon:
          "fa-solid fa-wallet"
      },

      {
        title:
          "Business",

        subtitle:
          "Document Guidance",

        icon:
          "fa-solid fa-briefcase"
      }
    ],

    loanOptionsTitle:
      "Business Loan Options",

    loanOptionsDescription:
      "Select a business funding option based on your operational or growth objective.",

    loanOptions: [
      {
        title:
          "Working Capital Loan",

        description:
          "Manage inventory, receivables, supplier payments and daily operating expenses.",

        icon:
          "fa-solid fa-money-bill-trend-up"
      },

      {
        title:
          "Business Expansion Loan",

        description:
          "Finance a new branch, larger facility, additional staff or increased operating capacity.",

        icon:
          "fa-solid fa-building"
      },

      {
        title:
          "Machinery and Equipment Loan",

        description:
          "Purchase eligible machinery, tools, technology or commercial equipment.",

        icon:
          "fa-solid fa-gears"
      },

      {
        title:
          "Professional Business Loan",

        description:
          "Finance eligible requirements of consultants, professionals and service businesses.",

        icon:
          "fa-solid fa-user-tie"
      }
    ],

    features: [
      {
        title:
          "Multiple Business Uses",

        description:
          "Finance eligible operational and expansion needs.",

        icon:
          "fa-solid fa-layer-group"
      },

      {
        title:
          "Cash-Flow Assessment",

        description:
          "Eligibility is reviewed using banking and financial records.",

        icon:
          "fa-solid fa-chart-column"
      },

      {
        title:
          "Structured Repayment",

        description:
          "Choose from tenure options offered for the business profile.",

        icon:
          "fa-solid fa-calendar-check"
      },

      {
        title:
          "Documentation Support",

        description:
          "Receive guidance for business and financial proofs.",

        icon:
          "fa-solid fa-headset"
      }
    ],

    benefitsTitle:
      "Finance That Supports Business Momentum",

    benefitsIntro:
      "The right Business Loan can protect working capital while helping the enterprise invest in growth and productivity.",

    benefits: [
      {
        title:
          "Working Capital Stability",

        description:
          "Manage operating expenses without using all available cash reserves."
      },

      {
        title:
          "Expansion Funding",

        description:
          "Increase business capacity, add locations or enter new markets."
      },

      {
        title:
          "Equipment Investment",

        description:
          "Purchase productive assets while spreading repayment over time."
      },

      {
        title:
          "Inventory and Supplier Needs",

        description:
          "Finance seasonal stock or supplier obligations based on eligibility."
      }
    ],

    eligibility: [
      "Established business or professional activity",
      "Minimum business vintage as required by lender",
      "Satisfactory turnover and banking history",
      "Acceptable personal and business credit profile",
      "Demonstrated repayment capacity"
    ],

    documents: [
      "Applicant and business KYC",
      "Business registration or constitution proof",
      "Recent current-account bank statements",
      "Income-tax returns and financial statements",
      "GST returns or tax documents where applicable"
    ],

    faqs: [
      {
        question:
          "Can a newly started business apply?",

        answer:
          "Some lenders require a minimum business vintage, while others may consider collateral or a strong promoter profile."
      },

      {
        question:
          "Is collateral always required?",

        answer:
          "No. Availability depends on amount, business profile, cash flow and lender policy."
      },

      {
        question:
          "Can I use the loan for machinery?",

        answer:
          "Eligible Business Loans may finance machinery, equipment and technology purchases."
      },

      {
        question:
          "How is eligibility calculated?",

        answer:
          "Lenders evaluate turnover, profit, bank transactions, existing obligations, credit history and business stability."
      },

      {
        question:
          "Are GST returns compulsory?",

        answer:
          "They may be required where applicable, particularly for turnover and tax verification."
      },

      {
        question:
          "Can proprietorships and partnerships apply?",

        answer:
          "Eligible proprietorships, partnerships, LLPs, companies and professionals may apply under applicable programs."
      }
    ],

    formTitle:
      "Apply for a Business Loan",

    formIntro:
      "Share your business profile and funding requirement for an initial eligibility review.",

    formBenefits: [
      {
        title:
          "Business Assessment",

        description:
          "Review based on turnover, vintage and banking.",

        icon:
          "fa-solid fa-chart-column"
      },

      {
        title:
          "Document Guidance",

        description:
          "Know which business proofs are required.",

        icon:
          "fa-solid fa-folder-open"
      },

      {
        title:
          "Dedicated Support",

        description:
          "Receive assistance throughout processing.",

        icon:
          "fa-solid fa-headset"
      }
    ],

    formFields: [
      {
        name:
          "businessName",

        label:
          "Business Name",

        type:
          "text",

        required:
          true,

        placeholder:
          "Enter business name"
      },

      {
        name:
          "businessType",

        label:
          "Business Type",

        type:
          "select",

        required:
          true,

        options: [
          "Proprietorship",
          "Partnership",
          "LLP",
          "Private Limited Company",
          "Professional Practice",
          "Other"
        ]
      },

      {
        name:
          "businessVintage",

        label:
          "Business Vintage in Years",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter years in business"
      },

      {
        name:
          "annualTurnover",

        label:
          "Annual Turnover",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter annual turnover"
      },

      {
        name:
          "loanAmount",

        label:
          "Required Loan Amount",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter required loan amount"
      },

      {
        name:
          "loanPurpose",

        label:
          "Business Loan Purpose",

        type:
          "textarea",

        required:
          true,

        placeholder:
          "Working capital, expansion, equipment or inventory",

        full:
          true
      }
    ]
  },

  /* =========================================================
     HOME LOAN
  ========================================================= */

  homeLoan: {
    title:
      "Home Loans",

    shortTitle:
      "Home Loan",

    kicker:
      "Finance Your Dream Home",

    description:
      "Explore finance for buying, constructing, extending or renovating an eligible residential property.",

    image:
      "assets/loans/home-loan.jpg",

    aboutTitle:
      "About Home Loan",

    aboutDescription: [
      "A Home Loan provides long-term finance for purchasing, constructing, extending or renovating an eligible residential property.",

      "Approval depends on income, age, credit profile, property value, legal and technical verification, margin contribution and repayment tenure."
    ],

    aboutPoints: [
      "Longer repayment tenure for manageable EMIs",
      "Finance for purchase, construction or renovation",
      "Co-applicant income may improve eligibility",
      "Legal and technical property verification support"
    ],

    highlights: [
      {
        title:
          "Longer",

        subtitle:
          "Repayment Tenure",

        icon:
          "fa-solid fa-calendar-days"
      },

      {
        title:
          "Property",

        subtitle:
          "Based Finance",

        icon:
          "fa-solid fa-house"
      },

      {
        title:
          "Guided",

        subtitle:
          "Documentation",

        icon:
          "fa-solid fa-file-shield"
      }
    ],

    loanOptionsTitle:
      "Home Loan Options",

    loanOptionsDescription:
      "Choose the residential finance option that matches your property goal.",

    loanOptions: [
      {
        title:
          "Home Purchase Loan",

        description:
          "Finance an eligible ready-to-move, resale or under-construction residential property.",

        icon:
          "fa-solid fa-house-chimney"
      },

      {
        title:
          "Home Construction Loan",

        description:
          "Support construction of a residential house on eligible owned land.",

        icon:
          "fa-solid fa-person-digging"
      },

      {
        title:
          "Home Renovation Loan",

        description:
          "Finance repairs, renovation, improvement or eligible extension work.",

        icon:
          "fa-solid fa-hammer"
      },

      {
        title:
          "Home Loan Balance Transfer",

        description:
          "Transfer an eligible existing Home Loan to explore revised terms.",

        icon:
          "fa-solid fa-arrow-right-arrow-left"
      }
    ],

    features: [
      {
        title:
          "Higher Eligible Amount",

        description:
          "Finance is assessed against income and property value.",

        icon:
          "fa-solid fa-indian-rupee-sign"
      },

      {
        title:
          "Long Repayment Period",

        description:
          "Longer tenure may support manageable monthly instalments.",

        icon:
          "fa-solid fa-calendar"
      },

      {
        title:
          "Property Verification",

        description:
          "Legal and technical checks are completed before disbursement.",

        icon:
          "fa-solid fa-house-circle-check"
      },

      {
        title:
          "Co-Applicant Option",

        description:
          "Eligible co-applicants may strengthen affordability.",

        icon:
          "fa-solid fa-people-roof"
      }
    ],

    benefitsTitle:
      "A Home Loan for Every Residential Goal",

    benefitsIntro:
      "Structured property finance can help convert a home purchase or construction plan into a manageable long-term commitment.",

    benefits: [
      {
        title:
          "Purchase a New Home",

        description:
          "Finance an eligible new, resale or under-construction residential property."
      },

      {
        title:
          "Construct on Owned Land",

        description:
          "Receive stage-based finance for eligible residential construction."
      },

      {
        title:
          "Renovate or Extend",

        description:
          "Upgrade, repair or extend an eligible existing home."
      },

      {
        title:
          "Transfer an Existing Loan",

        description:
          "Explore revised terms for an eligible outstanding Home Loan."
      }
    ],

    eligibility: [
      "Applicant should meet lender age criteria",
      "Stable income and acceptable credit profile",
      "Adequate repayment capacity",
      "Property should meet legal and technical conditions",
      "Required margin contribution should be available"
    ],

    documents: [
      "Identity and address proof",
      "Income documents and bank statements",
      "Employment or business documents",
      "Property title and sale documents",
      "Approved plans and estimates where applicable"
    ],

    faqs: [
      {
        question:
          "How much Home Loan can I get?",

        answer:
          "Eligibility depends on income, obligations, age, credit profile, property value and lender policy."
      },

      {
        question:
          "Can I include a co-applicant?",

        answer:
          "Eligible family members may be included subject to lender rules and property ownership requirements."
      },

      {
        question:
          "What is margin or down payment?",

        answer:
          "It is the portion of the property cost paid by the borrower from their own funds."
      },

      {
        question:
          "Are legal and technical checks compulsory?",

        answer:
          "Yes. Lenders normally verify title, approvals, construction and property value before disbursement."
      },

      {
        question:
          "Can I get finance for renovation?",

        answer:
          "Eligible renovation, repair and extension work may be financed under applicable products."
      },

      {
        question:
          "When is the loan disbursed?",

        answer:
          "Disbursement occurs after approval, documentation and property conditions are completed. Construction loans may be released in stages."
      }
    ],

    formTitle:
      "Apply for a Home Loan",

    formIntro:
      "Tell us about your property plan, income and required finance so our team can guide you.",

    formBenefits: [
      {
        title:
          "Property Guidance",

        description:
          "Support for purchase, construction and renovation options.",

        icon:
          "fa-solid fa-house-circle-check"
      },

      {
        title:
          "Eligibility Review",

        description:
          "Assessment based on income and property details.",

        icon:
          "fa-solid fa-calculator"
      },

      {
        title:
          "Document Assistance",

        description:
          "Guidance for income and property documentation.",

        icon:
          "fa-solid fa-file-shield"
      }
    ],

    formFields: [
      {
        name:
          "propertyPurpose",

        label:
          "Property Purpose",

        type:
          "select",

        required:
          true,

        options: [
          "Purchase - New Property",
          "Purchase - Resale Property",
          "Construction",
          "Renovation / Extension",
          "Balance Transfer"
        ]
      },

      {
        name:
          "propertyCity",

        label:
          "Property City",

        type:
          "text",

        required:
          true,

        placeholder:
          "Enter property city"
      },

      {
        name:
          "propertyValue",

        label:
          "Estimated Property Value",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter estimated property value"
      },

      {
        name:
          "loanAmount",

        label:
          "Required Loan Amount",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter required loan amount"
      },

      {
        name:
          "employmentType",

        label:
          "Employment Type",

        type:
          "select",

        required:
          true,

        options: [
          "Salaried",
          "Self-Employed Professional",
          "Business Owner"
        ]
      },

      {
        name:
          "monthlyIncome",

        label:
          "Monthly Income",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter monthly income"
      }
    ]
  },

  /* =========================================================
     MORTGAGE LOAN
  ========================================================= */

  mortgageLoan: {
    title:
      "Mortgage Loans",

    shortTitle:
      "Mortgage Loan",

    kicker:
      "Unlock Value from Your Property",

    description:
      "Raise funds against an eligible residential or commercial property while retaining ownership.",

    image:
      "assets/loans/mortgage-loan.jpg",

    aboutTitle:
      "About Mortgage Loan",

    aboutDescription: [
      "A Mortgage Loan, commonly called a Loan Against Property, allows an eligible property owner to pledge residential or commercial property as security for larger funding requirements.",

      "The sanctioned amount depends on property value, legal title, income, repayment capacity, credit profile and the lender loan-to-value policy."
    ],

    aboutPoints: [
      "Property-backed funding for larger requirements",
      "Residential or commercial property may be considered",
      "Longer tenure than many unsecured products",
      "Funds may support eligible business or personal purposes"
    ],

    highlights: [
      {
        title:
          "Property",

        subtitle:
          "Backed Finance",

        icon:
          "fa-solid fa-building-columns"
      },

      {
        title:
          "Higher",

        subtitle:
          "Eligible Amount",

        icon:
          "fa-solid fa-indian-rupee-sign"
      },

      {
        title:
          "Flexible",

        subtitle:
          "Permitted Use",

        icon:
          "fa-solid fa-layer-group"
      }
    ],

    loanOptionsTitle:
      "Mortgage Loan Options",

    loanOptionsDescription:
      "Select the property-backed option that matches your funding requirement.",

    loanOptions: [
      {
        title:
          "Loan Against Residential Property",

        description:
          "Raise eligible funds against a self-occupied, rented or vacant residential property.",

        icon:
          "fa-solid fa-house"
      },

      {
        title:
          "Loan Against Commercial Property",

        description:
          "Use an eligible office, shop or other commercial property as collateral.",

        icon:
          "fa-solid fa-building"
      },

      {
        title:
          "Business Mortgage Loan",

        description:
          "Support expansion, working capital or other eligible business requirements.",

        icon:
          "fa-solid fa-briefcase"
      },

      {
        title:
          "Mortgage Balance Transfer",

        description:
          "Transfer an eligible existing property-backed loan to explore revised terms.",

        icon:
          "fa-solid fa-money-bill-transfer"
      }
    ],

    features: [
      {
        title:
          "Higher Funding Potential",

        description:
          "Loan amount is linked to property value and repayment capacity.",

        icon:
          "fa-solid fa-indian-rupee-sign"
      },

      {
        title:
          "Longer Tenure",

        description:
          "A longer repayment period may support EMI management.",

        icon:
          "fa-solid fa-calendar-days"
      },

      {
        title:
          "Property Ownership Retained",

        description:
          "Ownership remains with the borrower subject to mortgage terms.",

        icon:
          "fa-solid fa-key"
      },

      {
        title:
          "Multiple Eligible Uses",

        description:
          "Funds may be used for approved business or personal needs.",

        icon:
          "fa-solid fa-layer-group"
      }
    ],

    benefitsTitle:
      "Use Property Value to Meet Larger Financial Needs",

    benefitsIntro:
      "A Mortgage Loan can provide structured funding while allowing the owner to continue using the mortgaged property.",

    benefits: [
      {
        title:
          "Business Expansion",

        description:
          "Finance working capital, capacity expansion or other eligible enterprise needs."
      },

      {
        title:
          "Education and Major Expenses",

        description:
          "Support significant eligible personal or family requirements."
      },

      {
        title:
          "Debt Consolidation",

        description:
          "Consolidate eligible high-cost obligations under a property-backed facility."
      },

      {
        title:
          "Balance Transfer",

        description:
          "Review revised repayment terms for an existing Mortgage Loan."
      }
    ],

    eligibility: [
      "Applicant should own an eligible property",
      "Clear and marketable property title",
      "Stable income or business cash flow",
      "Acceptable credit and repayment profile",
      "Property and applicant should meet lender criteria"
    ],

    documents: [
      "KYC and address proof",
      "Income or business financial documents",
      "Recent bank statements",
      "Complete property title chain",
      "Tax receipts, approvals and property documents"
    ],

    faqs: [
      {
        question:
          "What property can be mortgaged?",

        answer:
          "Eligible residential and commercial properties with clear title may be considered, subject to lender policy."
      },

      {
        question:
          "How much loan can I receive?",

        answer:
          "The amount depends on property value, permitted loan-to-value ratio, income and repayment capacity."
      },

      {
        question:
          "Can I continue using the property?",

        answer:
          "Yes. Ownership and use generally remain with the borrower while the property is mortgaged."
      },

      {
        question:
          "Can the funds be used for business?",

        answer:
          "Eligible Mortgage Loans may support approved business and personal purposes."
      },

      {
        question:
          "How long does property verification take?",

        answer:
          "Timing depends on legal title checks, valuation, technical inspection and document completeness."
      },

      {
        question:
          "Can an existing Mortgage Loan be transferred?",

        answer:
          "Eligible outstanding loans may be transferred after comparing savings, charges and revised terms."
      }
    ],

    formTitle:
      "Apply for a Mortgage Loan",

    formIntro:
      "Provide your property and income details for an initial property-backed loan assessment.",

    formBenefits: [
      {
        title:
          "Property Assessment",

        description:
          "Initial review of property type and value.",

        icon:
          "fa-solid fa-building-circle-check"
      },

      {
        title:
          "Higher-Value Funding",

        description:
          "Explore finance linked to property and repayment capacity.",

        icon:
          "fa-solid fa-indian-rupee-sign"
      },

      {
        title:
          "Document Support",

        description:
          "Guidance for title and financial documents.",

        icon:
          "fa-solid fa-folder-open"
      }
    ],

    formFields: [
      {
        name:
          "propertyType",

        label:
          "Property Type",

        type:
          "select",

        required:
          true,

        options: [
          "Residential House",
          "Residential Flat",
          "Commercial Shop",
          "Commercial Office",
          "Other Eligible Property"
        ]
      },

      {
        name:
          "propertyOwnership",

        label:
          "Property Ownership",

        type:
          "select",

        required:
          true,

        options: [
          "Self-Owned",
          "Jointly Owned",
          "Family-Owned"
        ]
      },

      {
        name:
          "propertyCity",

        label:
          "Property City",

        type:
          "text",

        required:
          true,

        placeholder:
          "Enter property city"
      },

      {
        name:
          "propertyValue",

        label:
          "Estimated Property Value",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter estimated property value"
      },

      {
        name:
          "loanAmount",

        label:
          "Required Loan Amount",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter required loan amount"
      },

      {
        name:
          "fundPurpose",

        label:
          "Purpose of Funds",

        type:
          "textarea",

        required:
          true,

        placeholder:
          "Business, education, consolidation or another eligible purpose",

        full:
          true
      }
    ]
  },

  /* =========================================================
     DOCTOR LOAN
  ========================================================= */

  doctorLoan: {
    title:
      "Doctor Loans",

    shortTitle:
      "Doctor Loan",

    kicker:
      "Professional Finance for Medical Careers",

    description:
      "Specialised funding for eligible doctors to establish, equip, expand or manage a medical practice.",

    image:
      "assets/loans/doctor-loan.jpg",

    aboutTitle:
      "About Doctor Loan",

    aboutDescription: [
      "A Doctor Loan is designed for eligible medical professionals who need finance for clinic setup, equipment, expansion, working capital or approved personal requirements.",

      "Assessment generally considers qualification, registration, professional experience, practice income, banking profile and credit history."
    ],

    aboutPoints: [
      "Specialised assessment for medical professionals",
      "Finance for clinic setup and equipment",
      "Options for salaried and self-employed doctors",
      "Professional documentation support"
    ],

    highlights: [
      {
        title:
          "Medical",

        subtitle:
          "Professional Finance",

        icon:
          "fa-solid fa-user-doctor"
      },

      {
        title:
          "Clinic",

        subtitle:
          "Growth Support",

        icon:
          "fa-solid fa-house-medical"
      },

      {
        title:
          "Equipment",

        subtitle:
          "Funding Options",

        icon:
          "fa-solid fa-stethoscope"
      }
    ],

    loanOptionsTitle:
      "Doctor Loan Options",

    loanOptionsDescription:
      "Choose a professional finance option based on your medical practice requirement.",

    loanOptions: [
      {
        title:
          "Clinic Setup Loan",

        description:
          "Finance interiors, furniture, deposits and eligible setup expenses for a new clinic.",

        icon:
          "fa-solid fa-house-medical"
      },

      {
        title:
          "Medical Equipment Loan",

        description:
          "Purchase diagnostic, surgical, dental or other eligible medical equipment.",

        icon:
          "fa-solid fa-stethoscope"
      },

      {
        title:
          "Practice Expansion Loan",

        description:
          "Add consultation rooms, branches, staff or new medical services.",

        icon:
          "fa-solid fa-arrow-up-right-dots"
      },

      {
        title:
          "Personal Loan for Doctors",

        description:
          "Eligible doctors may access unsecured finance for approved personal requirements.",

        icon:
          "fa-solid fa-user-doctor"
      }
    ],

    features: [
      {
        title:
          "Professional Profile Review",

        description:
          "Assessment considers qualification and medical experience.",

        icon:
          "fa-solid fa-id-card"
      },

      {
        title:
          "Clinic and Equipment Use",

        description:
          "Finance may support eligible practice assets and setup.",

        icon:
          "fa-solid fa-stethoscope"
      },

      {
        title:
          "Flexible Repayment",

        description:
          "Tenure options are offered according to profile and product.",

        icon:
          "fa-solid fa-calendar-check"
      },

      {
        title:
          "Specialised Assistance",

        description:
          "Receive guidance on professional and income documents.",

        icon:
          "fa-solid fa-headset"
      }
    ],

    benefitsTitle:
      "Finance Designed Around a Medical Practice",

    benefitsIntro:
      "Purpose-specific funding can help medical professionals improve patient facilities and expand their practice without using all available reserves.",

    benefits: [
      {
        title:
          "Start a New Clinic",

        description:
          "Finance eligible setup, interiors, furniture and initial professional requirements."
      },

      {
        title:
          "Purchase Medical Equipment",

        description:
          "Acquire diagnostic, surgical, dental or other approved equipment."
      },

      {
        title:
          "Expand the Practice",

        description:
          "Add capacity, locations, staff or specialised services."
      },

      {
        title:
          "Manage Professional Cash Flow",

        description:
          "Support eligible operating and working-capital requirements."
      }
    ],

    eligibility: [
      "Recognised medical or dental qualification",
      "Valid professional registration where required",
      "Salaried employment or established practice income",
      "Acceptable credit and banking profile",
      "Required experience under lender policy"
    ],

    documents: [
      "KYC and address proof",
      "Medical qualification certificates",
      "Professional registration proof",
      "Salary slips or practice financials",
      "Bank statements and tax returns where applicable"
    ],

    faqs: [
      {
        question:
          "Who can apply for a Doctor Loan?",

        answer:
          "Eligible doctors, dentists and selected registered medical professionals may apply under applicable programs."
      },

      {
        question:
          "Can salaried doctors apply?",

        answer:
          "Yes. Salaried and self-employed doctors may be considered, subject to product criteria."
      },

      {
        question:
          "Can the loan finance medical equipment?",

        answer:
          "Eligible equipment may be financed after quotation, profile and repayment assessment."
      },

      {
        question:
          "Is collateral required?",

        answer:
          "It depends on the product, requested amount, professional profile and lender policy."
      },

      {
        question:
          "Can I finance a new clinic?",

        answer:
          "Eligible clinic setup expenses such as interiors, equipment and furniture may be considered."
      },

      {
        question:
          "What professional documents are required?",

        answer:
          "Qualification, registration, experience and income documents are commonly requested."
      }
    ],

    formTitle:
      "Apply for a Doctor Loan",

    formIntro:
      "Share your professional profile and funding purpose so our team can guide you on suitable options.",

    formBenefits: [
      {
        title:
          "Medical Profile Review",

        description:
          "Assessment based on qualification and practice.",

        icon:
          "fa-solid fa-user-doctor"
      },

      {
        title:
          "Purpose-Specific Guidance",

        description:
          "Support for clinic, equipment and expansion needs.",

        icon:
          "fa-solid fa-stethoscope"
      },

      {
        title:
          "Dedicated Assistance",

        description:
          "Help with professional and income documentation.",

        icon:
          "fa-solid fa-headset"
      }
    ],

    formFields: [
      {
        name:
          "medicalSpecialisation",

        label:
          "Medical Specialisation",

        type:
          "text",

        required:
          true,

        placeholder:
          "Example: General Medicine, Dental or Cardiology"
      },

      {
        name:
          "practiceType",

        label:
          "Practice Type",

        type:
          "select",

        required:
          true,

        options: [
          "Salaried Doctor",
          "Own Clinic",
          "Partner in Clinic or Hospital",
          "Consultant",
          "Other"
        ]
      },

      {
        name:
          "experienceYears",

        label:
          "Professional Experience in Years",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter years of experience"
      },

      {
        name:
          "monthlyIncome",

        label:
          "Monthly Professional Income",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter monthly income"
      },

      {
        name:
          "loanAmount",

        label:
          "Required Loan Amount",

        type:
          "number",

        required:
          true,

        placeholder:
          "Enter required loan amount"
      },

      {
        name:
          "loanPurpose",

        label:
          "Doctor Loan Purpose",

        type:
          "select",

        required:
          true,

        options: [
          "Clinic Setup",
          "Medical Equipment",
          "Practice Expansion",
          "Working Capital",
          "Personal Requirement"
        ]
      }
    ]
  }
};




