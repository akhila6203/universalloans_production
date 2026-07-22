/* =========================================================
   UNIVERSAL LOANS
   REUSABLE LOAN DETAIL PAGE
========================================================= */

const UniversalLoanDetailPage = (() => {
  const pageKey =
    document.body.dataset.loanDetail;

  const pageData =
    typeof loanDetailData !== "undefined"
      ? loanDetailData[pageKey]
      : null;

  const main =
    document.getElementById(
      "loanDetailMain"
    );

  /* =========================================================
     SAFE TEXT
  ========================================================= */

  const escapeHtml = value => {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  };

  /* =========================================================
     DYNAMIC FORM FIELD
  ========================================================= */

  const renderFormField = field => {
    const requiredMark =
      field.required ? " *" : "";

    const requiredAttribute =
      field.required ? "required" : "";

    const fullWidthClass =
      field.full
        ? " ld-full-width"
        : "";

    const fieldName =
      escapeHtml(field.name);

    const fieldLabel =
      escapeHtml(field.label);

    const placeholder =
      escapeHtml(
        field.placeholder || ""
      );

    if (field.type === "select") {
      return `
        <label
          class="ld-form-group${fullWidthClass}"
        >
          <span>
            ${fieldLabel}${requiredMark}
          </span>

          <select
            name="${fieldName}"
            ${requiredAttribute}
          >
            <option value="">
              Select ${fieldLabel.toLowerCase()}
            </option>

            ${(field.options || [])
              .map(
                option => `
                  <option
                    value="${escapeHtml(option)}"
                  >
                    ${escapeHtml(option)}
                  </option>
                `
              )
              .join("")}
          </select>

          <small class="ld-error"></small>
        </label>
      `;
    }

    if (field.type === "textarea") {
      return `
        <label
          class="ld-form-group${fullWidthClass}"
        >
          <span>
            ${fieldLabel}${requiredMark}
          </span>

          <textarea
            name="${fieldName}"
            rows="4"
            placeholder="${placeholder}"
            ${requiredAttribute}
          ></textarea>

          <small class="ld-error"></small>
        </label>
      `;
    }

    return `
      <label
        class="ld-form-group${fullWidthClass}"
      >
        <span>
          ${fieldLabel}${requiredMark}
        </span>

        <input
          type="${escapeHtml(
            field.type || "text"
          )}"
          name="${fieldName}"
          placeholder="${placeholder}"
          ${
            field.type === "number"
              ? 'min="1"'
              : ""
          }
          ${requiredAttribute}
        />

        <small class="ld-error"></small>
      </label>
    `;
  };

  /* =========================================================
     ERROR PAGE
  ========================================================= */

  const renderErrorPage = message => {
    if (!main) return;

    main.innerHTML = `
      <section class="ld-section">
        <div class="ld-container">

          <div class="ld-section-heading">

            <span class="ld-kicker">
              Universal Loans
            </span>

            <h1>
              Loan details are not available
            </h1>

            <p>
              ${message}
            </p>

            <a
              href="loans.html"
              class="ld-primary-button"
            >
              View All Loans
            </a>

          </div>

        </div>
      </section>
    `;
  };

  /* =========================================================
     RENDER PAGE
  ========================================================= */

  const renderPage = () => {
    if (!main) {
      console.error(
        "loanDetailMain element not found."
      );

      return;
    }

    if (
      typeof loanDetailData ===
      "undefined"
    ) {
      console.error(
        "loan-detail-data.js is not loaded."
      );

      renderErrorPage(
        "Please check whether loan-detail-data.js is loaded before loan-detail.js."
      );

      return;
    }

    if (!pageKey) {
      console.error(
        "data-loan-detail is missing from body."
      );

      renderErrorPage(
        "Please add the correct data-loan-detail value to the body tag."
      );

      return;
    }

    if (!pageData) {
      console.error(
        `Loan detail data not found for key: ${pageKey}`
      );

      renderErrorPage(
        `No loan data was found for the key "${escapeHtml(
          pageKey
        )}".`
      );

      return;
    }

    main.innerHTML = `
      <!-- =====================================================
           HERO
      ====================================================== -->

      <section class="ld-hero">
        <div class="ld-container">

          <nav
            class="ld-breadcrumb"
            aria-label="Breadcrumb"
          >
            <a href="index.html">
              Home
            </a>

            <i
              class="fa-solid fa-chevron-right"
              aria-hidden="true"
            ></i>

            <a href="loans.html">
              Loans
            </a>

            <i
              class="fa-solid fa-chevron-right"
              aria-hidden="true"
            ></i>

            <span>
              ${pageData.shortTitle}
            </span>
          </nav>

          <div class="ld-hero-content">

            <span class="ld-kicker">
              ${pageData.kicker}
            </span>

            <h1>
              ${pageData.title}
            </h1>

            <p>
              ${pageData.description}
            </p>

            <div class="ld-hero-actions">

              <a
                href="#loanDetailForm"
                class="ld-primary-button"
              >
                Apply Now

                <i
                  class="fa-solid fa-arrow-right"
                  aria-hidden="true"
                ></i>
              </a>

              <a
                href="#loanDetailOverview"
                class="ld-secondary-button"
              >
                Learn More
              </a>

            </div>

          </div>
        </div>
      </section>

      <!-- =====================================================
           ABOUT
      ====================================================== -->

      <section
        class="ld-section ld-about-section"
        id="loanDetailOverview"
      >
        <div class="ld-container ld-about-grid">

          <div class="ld-about-content">

            <span class="ld-kicker">
              About ${pageData.shortTitle}
            </span>

            <h2>
              ${pageData.aboutTitle}
            </h2>

            ${(pageData.aboutDescription || [])
              .map(
                paragraph => `
                  <p>
                    ${paragraph}
                  </p>
                `
              )
              .join("")}

            ${
              Array.isArray(
                pageData.aboutPoints
              )
                ? `
                  <ul class="ld-about-points">

                    ${pageData.aboutPoints
                      .map(
                        point => `
                          <li>
                            ${point}
                          </li>
                        `
                      )
                      .join("")}

                  </ul>
                `
                : ""
            }

            <a
              href="#loanDetailForm"
              class="ld-primary-button"
            >
              Apply Now

              <i
                class="fa-solid fa-arrow-right"
                aria-hidden="true"
              ></i>
            </a>

          </div>

          <div class="ld-about-media">

            <img
              src="${pageData.image}"
              alt="${pageData.title}"
            />

          </div>

        </div>

        ${
          Array.isArray(
            pageData.highlights
          )
            ? `
              <div class="ld-container">

                <div class="ld-highlight-grid">

                  ${pageData.highlights
                    .map(
                      item => `
                        <article class="ld-highlight-card">

                          <span>
                            <i
                              class="${item.icon}"
                              aria-hidden="true"
                            ></i>
                          </span>

                          <div>
                            <strong>
                              ${item.title}
                            </strong>

                            <small>
                              ${item.subtitle}
                            </small>
                          </div>

                        </article>
                      `
                    )
                    .join("")}

                </div>

              </div>
            `
            : ""
        }
      </section>

      <!-- =====================================================
           LOAN OPTIONS
      ====================================================== -->

      <section class="ld-section ld-options-section">
        <div class="ld-container">

          <div class="ld-section-heading">

            <span class="ld-kicker">
              Loan Options
            </span>

            <h2>
              ${pageData.loanOptionsTitle}
            </h2>

            <p>
              ${pageData.loanOptionsDescription}
            </p>

          </div>

          <div class="ld-options-grid">

            ${(pageData.loanOptions || [])
              .map(
                item => `
                  <article class="ld-option-card">

                    <span class="ld-option-icon">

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

                    <a
                      href="#loanDetailForm"
                      class="ld-option-apply"
                    >
                      Apply Now

                      <i
                        class="fa-solid fa-arrow-right"
                        aria-hidden="true"
                      ></i>
                    </a>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>
      </section>

      <!-- =====================================================
           FEATURES
      ====================================================== -->

      <section class="ld-section ld-features-section">
        <div class="ld-container">

          <div class="ld-section-heading">

            <span class="ld-kicker">
              Loan Features
            </span>

            <h2>
              Features of ${pageData.title}
            </h2>

          </div>

          <div class="ld-features-grid">

            ${(pageData.features || [])
              .map(
                item => `
                  <article class="ld-feature-card">

                    <div>
                      <i
                        class="${item.icon}"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <h3>
                      ${item.title}
                    </h3>

                    <p>
                      ${item.description}
                    </p>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>
      </section>

      <!-- =====================================================
           WHY CHOOSE / BENEFITS
      ====================================================== -->

      <section class="ld-section ld-benefits-section">
        <div class="ld-container ld-benefits-grid">

          <div class="ld-benefits-heading">

            <span class="ld-kicker">
              Finance for Every Need
            </span>

            <h2>
              ${pageData.benefitsTitle}
            </h2>

            <p>
              ${pageData.benefitsIntro}
            </p>

          </div>

          <div class="ld-benefits-list">

            ${(pageData.benefits || [])
              .map(
                (benefit, index) => `
                  <article>

                    <span>
                      ${String(
                        index + 1
                      ).padStart(2, "0")}
                    </span>

                    <div>
                      <h3>
                        ${benefit.title}
                      </h3>

                      <p>
                        ${benefit.description}
                      </p>
                    </div>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>
      </section>

      <!-- =====================================================
           ELIGIBILITY AND DOCUMENTS
      ====================================================== -->

      <section class="ld-section ld-requirements-section">
        <div class="ld-container">

          <div class="ld-section-heading">

            <span class="ld-kicker">
              Application Requirements
            </span>

            <h2>
              Eligibility and Required Documents
            </h2>

          </div>

          <div class="ld-requirements-grid">

            <article class="ld-requirement-card">

              <div class="ld-requirement-title">

                <span>
                  <i
                    class="fa-solid fa-user-check"
                    aria-hidden="true"
                  ></i>
                </span>

                <div>
                  <small>
                    Applicant Criteria
                  </small>

                  <h3>
                    ${pageData.shortTitle} Eligibility
                  </h3>
                </div>

              </div>

              <ul>
                ${(pageData.eligibility || [])
                  .map(
                    item => `
                      <li>
                        ${item}
                      </li>
                    `
                  )
                  .join("")}
              </ul>

            </article>

            <article class="ld-requirement-card">

              <div class="ld-requirement-title">

                <span>
                  <i
                    class="fa-solid fa-folder-open"
                    aria-hidden="true"
                  ></i>
                </span>

                <div>
                  <small>
                    Application Proofs
                  </small>

                  <h3>
                    Required Documents
                  </h3>
                </div>

              </div>

              <ul>
                ${(pageData.documents || [])
                  .map(
                    item => `
                      <li>
                        ${item}
                      </li>
                    `
                  )
                  .join("")}
              </ul>

            </article>

          </div>

        </div>
      </section>

      <!-- =====================================================
           PROCESS
      ====================================================== -->

      <section class="ld-section ld-process-section">
        <div class="ld-container">

          <div class="ld-section-heading">

            <span class="ld-kicker">
              Application Process
            </span>

            <h2>
              Apply in Four Simple Steps
            </h2>

          </div>

          <div class="ld-process-grid">

            ${[
              {
                number: "01",

                title:
                  "Choose the Loan",

                description:
                  "Review the available option, purpose and required loan amount.",

                icon:
                  "fa-solid fa-list-check"
              },

              {
                number: "02",

                title:
                  "Submit Details",

                description:
                  "Provide your contact details and loan-specific information.",

                icon:
                  "fa-solid fa-file-arrow-up"
              },

              {
                number: "03",

                title:
                  "Eligibility Review",

                description:
                  "Your profile and documents are reviewed under lender criteria.",

                icon:
                  "fa-solid fa-clipboard-check"
              },

              {
                number: "04",

                title:
                  "Loan Processing",

                description:
                  "Eligible applications proceed to verification and approval.",

                icon:
                  "fa-solid fa-circle-check"
              }
            ]
              .map(
                item => `
                  <article>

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
              .join("")}

          </div>

        </div>
      </section>

      <!-- =====================================================
           FAQ
      ====================================================== -->

      <section class="ld-section ld-faq-section">
        <div class="ld-container">

          <div class="ld-section-heading">

            <span class="ld-kicker">
              Frequently Asked Questions
            </span>

            <h2>
              ${pageData.title} FAQs
            </h2>

          </div>

          <div class="ld-faq-list">

            ${(pageData.faqs || [])
              .map(
                (faq, index) => `
                  <article class="ld-faq-item">

                    <button
                      type="button"
                      class="ld-faq-question"
                      aria-expanded="false"
                      aria-controls="ld-faq-${index}"
                    >
                      <span>
                        ${faq.question}
                      </span>

                      <i
                        class="fa-solid fa-plus"
                        aria-hidden="true"
                      ></i>
                    </button>

                    <div
                      class="ld-faq-answer"
                      id="ld-faq-${index}"
                    >
                      <p>
                        ${faq.answer}
                      </p>
                    </div>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>
      </section>

      <!-- =====================================================
           APPLICATION FORM
      ====================================================== -->

      <section
        class="ld-section ld-form-section"
        id="loanDetailForm"
      >
        <div class="ld-container ld-form-layout">

          <div class="ld-form-content">

            <span class="ld-kicker">
              Start Your Application
            </span>

            <h2>
              ${pageData.formTitle}
            </h2>

            <p>
              ${pageData.formIntro}
            </p>

            <div class="ld-form-benefits">

              ${(pageData.formBenefits || [])
                .map(
                  item => `
                    <div>

                      <i
                        class="${item.icon}"
                        aria-hidden="true"
                      ></i>

                      <span>
                        <strong>
                          ${item.title}
                        </strong>

                        ${item.description}
                      </span>

                    </div>
                  `
                )
                .join("")}

            </div>

          </div>

          <div class="ld-form-card">

            <form
  id="loanDetailApplication"
action="submit-enquiry.php"
  method="POST"
  data-form-type="loan"
  novalidate
>
  <input
    type="hidden"
    name="formType"
    value="loan"
  />

  <input
    type="hidden"
    name="loanType"
    value="${escapeHtml(pageData.title)}"
  />
  <input
  type="text"
  name="website"
  tabindex="-1"
  autocomplete="off"
  aria-hidden="true"
  style="
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  "
/>
              <div class="ld-form-grid">

                <label class="ld-form-group">

                  <span>
                    Full Name *
                  </span>

                  <input
                    type="text"
                    name="fullName"
                    autocomplete="name"
                    placeholder="Enter your full name"
                    required
                  />

                  <small class="ld-error"></small>

                </label>

                <label class="ld-form-group">

                  <span>
                    Mobile Number *
                  </span>

                  <input
                    type="tel"
                    name="mobile"
                    maxlength="10"
                    inputmode="numeric"
                    autocomplete="tel"
                    placeholder="Enter 10-digit mobile number"
                    required
                  />

                  <small class="ld-error"></small>

                </label>

                <label class="ld-form-group">

                  <span>
                    Email Address *
                  </span>

                  <input
                    type="email"
                    name="email"
                    autocomplete="email"
                    placeholder="Enter your email address"
                    required
                  />

                  <small class="ld-error"></small>

                </label>

                <label class="ld-form-group">

                  <span>
                    City *
                  </span>

                  <input
                    type="text"
                    name="city"
                    autocomplete="address-level2"
                    placeholder="Enter your city"
                    required
                  />

                  <small class="ld-error"></small>

                </label>

                ${(pageData.formFields || [])
                  .map(renderFormField)
                  .join("")}

              </div>

              <label class="ld-consent">

                <input
  type="checkbox"
  id="ldConsent"
  name="contactPermission"
  value="Agreed"
  required
/>

                <span>
                  I agree to be contacted regarding my
                  ${pageData.shortTitle.toLowerCase()}
                  application and accept the Privacy Policy.
                </span>

              </label>

              <small
                class="ld-error"
                id="ldConsentError"
              ></small>

              <button
                type="submit"
                class="ld-form-submit"
              >
                Submit Application

                <i
                  class="fa-solid fa-arrow-right"
                  aria-hidden="true"
                ></i>
              </button>

              <p
  id="ldFormStatus"
  class="form-mail-status"
  role="status"
  aria-live="polite"
  hidden
></p>

<div
  class="ld-form-success"
  id="ldFormSuccess"
  hidden
>
                <i
                  class="fa-solid fa-circle-check"
                  aria-hidden="true"
                ></i>

                <div>
                  <strong>
                    Application submitted successfully.
                  </strong>

                  <span>
                    Our support team will contact you shortly.
                  </span>
                </div>
              </div>

            </form>

          </div>

        </div>
      </section>
    `;
  };

  /* =========================================================
     FAQ ACCORDION
  ========================================================= */

  const setupFaqAccordion = () => {
    const buttons =
      document.querySelectorAll(
        ".ld-faq-question"
      );

    buttons.forEach(button => {
      button.addEventListener(
        "click",
        () => {
          const answerId =
            button.getAttribute(
              "aria-controls"
            );

          const answer =
            document.getElementById(
              answerId
            );

          const isOpen =
            button.getAttribute(
              "aria-expanded"
            ) === "true";

          buttons.forEach(
            otherButton => {
              const otherAnswerId =
                otherButton.getAttribute(
                  "aria-controls"
                );

              const otherAnswer =
                document.getElementById(
                  otherAnswerId
                );

              otherButton.setAttribute(
                "aria-expanded",
                "false"
              );

              if (otherAnswer) {
                otherAnswer.style.maxHeight =
                  null;
              }
            }
          );

          if (
            !isOpen &&
            answer
          ) {
            button.setAttribute(
              "aria-expanded",
              "true"
            );

            answer.style.maxHeight =
              `${answer.scrollHeight}px`;
          }
        }
      );
    });
  };

  /* =========================================================
     SMOOTH SCROLL
  ========================================================= */

  const setupSmoothScroll = () => {
    document
      .querySelectorAll(
        'a[href^="#"]'
      )
      .forEach(link => {
        link.addEventListener(
          "click",
          event => {
            const targetSelector =
              link.getAttribute(
                "href"
              );

            if (
              !targetSelector ||
              targetSelector === "#"
            ) {
              return;
            }

            const target =
              document.querySelector(
                targetSelector
              );

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          }
        );
      });
  };

  /* =========================================================
     FIELD ERROR
  ========================================================= */

  const showFieldError = (
    field,
    message
  ) => {
    if (!field) return;

    field.classList.toggle(
      "ld-invalid",
      Boolean(message)
    );

    const group =
      field.closest(
        ".ld-form-group"
      );

    const errorElement =
      group?.querySelector(
        ".ld-error"
      );

    if (errorElement) {
      errorElement.textContent =
        message;
    }
  };

  const clearAllErrors = form => {
    form
      .querySelectorAll(
        ".ld-error"
      )
      .forEach(error => {
        error.textContent = "";
      });

    form
      .querySelectorAll(
        ".ld-invalid"
      )
      .forEach(field => {
        field.classList.remove(
          "ld-invalid"
        );
      });

    const consentError =
      document.getElementById(
        "ldConsentError"
      );

    if (consentError) {
      consentError.textContent = "";
    }
  };

  /* =========================================================
     FORM VALIDATION
  ========================================================= */

  const validateForm = form => {
    let isValid = true;

    const requiredFields =
      form.querySelectorAll(
        "[required]"
      );

    requiredFields.forEach(field => {
      const value =
        String(field.value || "")
          .trim();

      let message = "";

      if (!value) {
        message =
          "This field is required.";
      }

      if (
        field.name === "fullName" &&
        value &&
        value.length < 3
      ) {
        message =
          "Please enter your full name.";
      }

      if (
        field.name === "mobile" &&
        value &&
        !/^[6-9]\d{9}$/.test(value)
      ) {
        message =
          "Enter a valid 10-digit Indian mobile number.";
      }

      if (
        field.name === "email" &&
        value &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          value
        )
      ) {
        message =
          "Enter a valid email address.";
      }

      if (
        field.type === "number" &&
        value &&
        Number(value) <= 0
      ) {
        message =
          "Enter a valid amount or value.";
      }

      showFieldError(
        field,
        message
      );

      if (message) {
        isValid = false;
      }
    });

    const consent =
      document.getElementById(
        "ldConsent"
      );

    const consentError =
      document.getElementById(
        "ldConsentError"
      );

    if (!consent?.checked) {
      if (consentError) {
        consentError.textContent =
          "Please accept the consent option.";
      }

      isValid = false;
    }

    return isValid;
  };

  /* =========================================================
     FORM SUBMISSION
  ========================================================= */

  const setupApplicationForm = () => {
    const form =
      document.getElementById(
        "loanDetailApplication"
      );

    const successElement =
      document.getElementById(
        "ldFormSuccess"
      );

    if (!form) return;

    form.addEventListener(
      "submit",
      async event => {
        event.preventDefault();

        clearAllErrors(form);

        if (successElement) {
          successElement.hidden = true;
        }

        const isValid =
          validateForm(form);

        if (!isValid) {
          form
            .querySelector(
              ".ld-invalid"
            )
            ?.focus();

          return;
        }

        const submitButton =
          form.querySelector(
            'button[type="submit"]'
          );

        const formData =
          new FormData(form);

        const payload =
          Object.fromEntries(
            formData.entries()
          );

        try {
          if (
  typeof LoanMail !==
    "undefined" &&
  typeof LoanMail.submit ===
    "function"
) {
  await LoanMail.submit({
    form,
    loanType:
      pageData.title,
    formType:
      "loan",
    submitButton,
    successElement
  });
} else if (
  typeof window
    .submitLoanApplication ===
  "function"
) {
  await window
    .submitLoanApplication(
      payload
    );
} else {
  throw new Error(
    "Form submission service is not available. Please reload the page and try again."
  );
}

          form.reset();

          if (successElement) {
            successElement.hidden =
              false;

            successElement
              .scrollIntoView({
                behavior: "smooth",
                block: "nearest"
              });
          }
        } catch (error) {
          console.error(
            "Loan application error:",
            error
          );

          alert(
            error.message ||
              "Unable to submit your application. Please try again."
          );
        }
      }
    );

    form
      .querySelectorAll(
        "input, select, textarea"
      )
      .forEach(field => {
        const clearError = () => {
          showFieldError(
            field,
            ""
          );
        };

        field.addEventListener(
          "input",
          clearError
        );

        field.addEventListener(
          "change",
          clearError
        );
      });

    document
      .getElementById(
        "ldConsent"
      )
      ?.addEventListener(
        "change",
        () => {
          const consentError =
            document.getElementById(
              "ldConsentError"
            );

          if (consentError) {
            consentError.textContent =
              "";
          }
        }
      );
  };

  /* =========================================================
     IMAGE ERROR
  ========================================================= */

  const setupImageHandling = () => {
    const image =
      document.querySelector(
        ".ld-about-media img"
      );

    if (!image) return;

    image.addEventListener(
      "error",
      () => {
        console.error(
          `Loan image not found: ${image.src}`
        );

        image.style.display =
          "none";
      }
    );
  };

  /* =========================================================
     INIT
  ========================================================= */

  const init = () => {
    renderPage();

    setupFaqAccordion();
    setupSmoothScroll();
    setupApplicationForm();
    setupImageHandling();
  };

  return {
    init
  };
})();

document.addEventListener(
  "DOMContentLoaded",
  UniversalLoanDetailPage.init
);
