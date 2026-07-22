/* =========================================================
   UNIVERSAL LOANS OVERVIEW PAGE
========================================================= */

const UniversalLoansPage = (() => {
  const loanTypes = [
    {
      title: "Personal Loans",

      description:
        "Unsecured finance for medical needs, education, travel, weddings, home improvement and other personal goals.",

      image: "assets/loans/personal-loan.jpg",

      icon: "fa-solid fa-user",

      benefits: [
        "No collateral for eligible cases",
        "Flexible repayment options",
        "Simple income documentation"
      ],

      url: "personal-loans.html"
    },

    {
      title: "Personal Loan Balance Transfer",

      description:
        "Transfer an eligible existing personal loan to explore improved repayment terms, lower cost or better EMI management.",

      image: "assets/loans/balance-transfer.jpg",

      icon: "fa-solid fa-arrow-right-arrow-left",

      benefits: [
        "Potential interest savings",
        "Possible EMI restructuring",
        "Top-up option for eligible cases"
      ],

      url: "personal-loans-balance-transfer.html"
    },

    {
      title: "Business Loans",

      description:
        "Funding support for working capital, expansion, equipment, inventory and other eligible business requirements.",

      image: "assets/loans/business-loan.jpg",

      icon: "fa-solid fa-briefcase",

      benefits: [
        "Working-capital support",
        "Business expansion finance",
        "Equipment and inventory funding"
      ],

      url: "business-loans.html"
    },

    {
      title: "Home Loans",

      description:
        "Finance for purchasing, constructing, extending or renovating an eligible residential property.",

      image: "assets/loans/home-loan.jpg",

      icon: "fa-solid fa-house",

      benefits: [
        "Purchase and construction finance",
        "Longer repayment tenure",
        "Renovation and balance transfer options"
      ],

      url: "home-loans.html"
    },

    {
      title: "Mortgage Loans",

      description:
        "Raise funds against an eligible residential or commercial property while retaining ownership.",

      image: "assets/loans/mortgage-loan.jpg",

      icon: "fa-solid fa-building-columns",

      benefits: [
        "Property-backed funding",
        "Higher eligible amounts",
        "Business or personal use"
      ],

      url: "mortgage-loans.html"
    },

    {
      title: "Doctor Loans",

      description:
        "Professional finance for doctors for clinic setup, medical equipment, expansion and eligible personal needs.",

      image: "assets/loans/doctor-loan.jpg",

      icon: "fa-solid fa-user-doctor",

      benefits: [
        "Clinic setup finance",
        "Medical equipment funding",
        "Practice expansion support"
      ],

      url: "doctor-loans.html"
    }
  ];

  const benefits = [
    {
      title: "Multiple Loan Options",

      description:
        "Personal, business, property-backed and professional finance options available under one platform.",

      icon: "fa-solid fa-layer-group"
    },

    {
      title: "Clear Eligibility Guidance",

      description:
        "Understand income, credit, business, professional or property requirements before applying.",

      icon: "fa-solid fa-user-check"
    },

    {
      title: "Documentation Assistance",

      description:
        "Receive guidance about the identity, income, business and property documents required.",

      icon: "fa-solid fa-file-circle-check"
    },

    {
      title: "Transparent Process",

      description:
        "Get clear information about application review, verification, processing and next steps.",

      icon: "fa-solid fa-shield-halved"
    }
  ];

  const process = [
    {
      number: "01",

      title: "Choose Your Loan",

      description:
        "Select the loan category that matches your personal, business, property or professional requirement.",

      icon: "fa-solid fa-list-check"
    },

    {
      number: "02",

      title: "Submit Your Details",

      description:
        "Provide contact, income, business, professional or property information based on the selected loan.",

      icon: "fa-solid fa-file-arrow-up"
    },

    {
      number: "03",

      title: "Eligibility Review",

      description:
        "Your profile and submitted information are reviewed according to applicable lender criteria.",

      icon: "fa-solid fa-clipboard-check"
    },

    {
      number: "04",

      title: "Loan Processing",

      description:
        "Eligible applications proceed to document verification, approval and further processing.",

      icon: "fa-solid fa-circle-check"
    }
  ];

  const faqs = [
    {
      question: "Which loan should I choose?",

      answer:
        "Choose according to your requirement. Personal Loans support unsecured personal needs, Business Loans support enterprise requirements, Home Loans support residential property goals, Mortgage Loans provide property-backed finance and Doctor Loans support eligible medical professionals."
    },

    {
      question: "Does submitting an enquiry guarantee approval?",

      answer:
        "No. Loan approval depends on lender policy, applicant eligibility, income, credit profile, submitted documents and verification."
    },

    {
      question: "What documents are commonly required?",

      answer:
        "Common documents include PAN, Aadhaar or other KYC proof, address proof, bank statements and income documents. Business, property or professional documents may also be required depending on the loan."
    },

    {
      question: "Can self-employed applicants apply?",

      answer:
        "Yes. Eligible self-employed professionals and business owners may apply with suitable income, banking, tax and business documents."
    },

    {
      question: "How is loan eligibility calculated?",

      answer:
        "Eligibility generally depends on age, income, employment or business stability, existing obligations, repayment capacity, credit history and the selected lender’s policy."
    },

    {
      question: "Can I apply for more than one loan category?",

      answer:
        "You may enquire about multiple loan categories, but eligibility and repayment capacity are assessed separately for every application."
    }
  ];

  const renderLoanCards = () => {
    const target = document.getElementById("loanTypeCards");

    if (!target) return;

    target.innerHTML = loanTypes
      .map(
        item => `
          <article class="loans-type-card">

            <div class="loans-type-image">

              <img
                src="${item.image}"
                alt="${item.title}"
              />

              <span>
                <i
                  class="${item.icon}"
                  aria-hidden="true"
                ></i>
              </span>

            </div>

            <div class="loans-type-content">

              <h3>
                ${item.title}
              </h3>

              <p>
                ${item.description}
              </p>

              <ul>
                ${item.benefits
                  .map(
                    benefit => `
                      <li>
                        ${benefit}
                      </li>
                    `
                  )
                  .join("")}
              </ul>

              <a
                href="${item.url}"
                class="loans-read-more"
              >
                View Details

                <i
                  class="fa-solid fa-arrow-right"
                  aria-hidden="true"
                ></i>
              </a>

            </div>

          </article>
        `
      )
      .join("");
  };

  const renderBenefits = () => {
    const target = document.getElementById("loanBenefits");

    if (!target) return;

    target.innerHTML = benefits
      .map(
        item => `
          <article>

            <span>
              <i
                class="${item.icon}"
                aria-hidden="true"
              ></i>
            </span>

            <div>
              <h3>
                ${item.title}
              </h3>

              <p>
                ${item.description}
              </p>
            </div>

          </article>
        `
      )
      .join("");
  };

  const renderProcess = () => {
    const target = document.getElementById("loanProcess");

    if (!target) return;

    target.innerHTML = process
      .map(
        item => `
          <article class="loans-process-card">

            <small>
              ${item.number}
            </small>

            <span>
              <i
                class="${item.icon}"
                aria-hidden="true"
              ></i>
            </span>

            <h3>
              ${item.title}
            </h3>

            <p>
              ${item.description}
            </p>

          </article>
        `
      )
      .join("");
  };

  const renderFaqs = () => {
    const target = document.getElementById("loanFaqList");

    if (!target) return;

    target.innerHTML = faqs
      .map(
        (item, index) => `
          <article class="loans-faq-item">

            <button
              type="button"
              class="loans-faq-question"
              aria-expanded="false"
              aria-controls="loan-faq-${index}"
            >
              <span>
                ${item.question}
              </span>

              <i
                class="fa-solid fa-plus"
                aria-hidden="true"
              ></i>
            </button>

            <div
              class="loans-faq-answer"
              id="loan-faq-${index}"
            >
              <p>
                ${item.answer}
              </p>
            </div>

          </article>
        `
      )
      .join("");

    document
      .querySelectorAll(".loans-faq-question")
      .forEach(button => {
        button.addEventListener("click", () => {
          const answer = document.getElementById(
            button.getAttribute("aria-controls")
          );

          const isOpen =
            button.getAttribute("aria-expanded") === "true";

          document
            .querySelectorAll(".loans-faq-question")
            .forEach(otherButton => {
              otherButton.setAttribute(
                "aria-expanded",
                "false"
              );

              const otherAnswer = document.getElementById(
                otherButton.getAttribute("aria-controls")
              );

              if (otherAnswer) {
                otherAnswer.style.maxHeight = null;
              }
            });

          if (!isOpen && answer) {
            button.setAttribute(
              "aria-expanded",
              "true"
            );

            answer.style.maxHeight =
              `${answer.scrollHeight}px`;
          }
        });
      });
  };

  const init = () => {
    renderLoanCards();
    renderBenefits();
    renderProcess();
    renderFaqs();
  };

  return {
    init
  };
})();

document.addEventListener(
  "DOMContentLoaded",
  UniversalLoansPage.init
);

