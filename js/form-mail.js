/* =========================================================
   UNIVERSAL LOANS
   COMMON LOAN + CONTACT FORM SUBMISSION
========================================================= */

const UniversalFormMail = (() => {
  const endpoint = "submit-enquiry.php";

  /* =========================================================
     HELPERS
  ========================================================= */

  const getFormType = form => {
    if (!form) return "";

    if (
      form.id ===
      "loanDetailApplication"
    ) {
      return "loan";
    }

    if (form.id === "contactForm") {
      return "contact";
    }

    return (
      form.dataset.formType || ""
    );
  };

  const getLoanType = form => {
    if (!form) return "";

    const loanTypeField =
      form.querySelector(
        '[name="loanType"], [name="loan_type"]'
      );

    return String(
      loanTypeField?.value || ""
    ).trim();
  };

  const getSubmitButton = form => {
    return form?.querySelector(
      'button[type="submit"], input[type="submit"]'
    );
  };

  const getSuccessElement = form => {
    if (!form) return null;

    if (
      form.id ===
      "loanDetailApplication"
    ) {
      return document.getElementById(
        "ldFormSuccess"
      );
    }

    return document.getElementById(
      "contactFormSuccess"
    );
  };

  const getStatusElement = form => {
    if (!form) return null;

    if (
      form.id ===
      "loanDetailApplication"
    ) {
      return document.getElementById(
        "ldFormStatus"
      );
    }

    return document.getElementById(
      "contactFormStatus"
    );
  };

  const setStatus = (
    form,
    message,
    type = ""
  ) => {
    const statusElement =
      getStatusElement(form);

    if (!statusElement) return;

    statusElement.textContent =
      message || "";

    statusElement.hidden =
      !message;

    statusElement.classList.remove(
      "is-success",
      "is-error"
    );

    if (type) {
      statusElement.classList.add(
        type === "success"
          ? "is-success"
          : "is-error"
      );
    }
  };

  const setSuccessMessage = (
    form,
    message
  ) => {
    const successElement =
      getSuccessElement(form);

    if (!successElement) return;

    successElement.hidden = false;

    const textElement =
      successElement.querySelector(
        "p, span"
      );

    if (textElement && message) {
      textElement.textContent =
        message;
    }

    successElement.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  };

  const hideSuccessMessage = form => {
    const successElement =
      getSuccessElement(form);

    if (successElement) {
      successElement.hidden = true;
    }
  };

  const showButtonLoading = button => {
    if (!button) return "";

    const originalHtml =
      button.innerHTML;

    button.disabled = true;
    button.setAttribute(
      "aria-busy",
      "true"
    );

    button.innerHTML = `
      <i
        class="fa-solid fa-spinner fa-spin"
        aria-hidden="true"
      ></i>

      <span>Submitting...</span>
    `;

    return originalHtml;
  };

  const restoreButton = (
    button,
    originalHtml
  ) => {
    if (!button) return;

    button.disabled = false;
    button.removeAttribute(
      "aria-busy"
    );

    button.innerHTML =
      originalHtml;
  };

  /* =========================================================
     COMMON VALIDATION
  ========================================================= */

  const validateForm = form => {
    if (!form) return false;

    let valid = true;

    const requiredFields =
      form.querySelectorAll(
        "[required]"
      );

    requiredFields.forEach(field => {
      const fieldType =
        String(field.type || "")
          .toLowerCase();

      const value =
        String(field.value || "")
          .trim();

      let fieldValid = true;

      if (
        fieldType === "checkbox"
      ) {
        fieldValid = field.checked;
      } else {
        fieldValid = value !== "";
      }

      if (
        fieldValid &&
        field.name === "mobile"
      ) {
        fieldValid =
          /^[6-9]\d{9}$/.test(
            value.replace(/\D/g, "")
          );
      }

      if (
        fieldValid &&
        field.name === "email"
      ) {
        fieldValid =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            value
          );
      }

      if (
        fieldValid &&
        field.type === "number"
      ) {
        fieldValid =
          Number(value) > 0;
      }

      field.classList.toggle(
        "form-mail-invalid",
        !fieldValid
      );

      field.setAttribute(
        "aria-invalid",
        String(!fieldValid)
      );

      if (!fieldValid) {
        valid = false;
      }
    });

    if (!valid) {
      const firstInvalid =
        form.querySelector(
          ".form-mail-invalid"
        );

      firstInvalid?.focus();

      setStatus(
        form,
        "Please complete all required fields correctly.",
        "error"
      );
    }

    return valid;
  };

  const clearFieldState = field => {
    field.classList.remove(
      "form-mail-invalid"
    );

    field.removeAttribute(
      "aria-invalid"
    );
  };

  /* =========================================================
     CORE SUBMIT
  ========================================================= */

  const submit = async ({
    form,
    loanType = "",
    formType = "",
    submitButton = null,
    successElement = null
  }) => {
    if (!form) {
      throw new Error(
        "Form was not found."
      );
    }

    const detectedFormType =
      formType ||
      getFormType(form);

    if (!detectedFormType) {
      throw new Error(
        "Form type was not provided."
      );
    }

    const button =
      submitButton ||
      getSubmitButton(form);

    const formData =
      new FormData(form);

    formData.set(
      "formType",
      detectedFormType
    );

    if (
      detectedFormType === "loan"
    ) {
      const detectedLoanType =
        loanType ||
        getLoanType(form);

      if (!detectedLoanType) {
        throw new Error(
          "Loan type was not provided."
        );
      }

      formData.set(
        "loanType",
        detectedLoanType
      );
    }

    /*
     * Honeypot field.
     */
    if (!formData.has("website")) {
      formData.set(
        "website",
        ""
      );
    }

    const originalButtonHtml =
      showButtonLoading(button);

    hideSuccessMessage(form);

    if (successElement) {
      successElement.hidden = true;
    }

    setStatus(form, "");

    try {
      const response =
        await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: {
            "X-Requested-With":
              "XMLHttpRequest"
          }
        });

      const responseText =
        await response.text();

      let result;

      try {
        result = JSON.parse(
          responseText
        );
      } catch (error) {
        console.error(
          "Server response:",
          responseText
        );

        throw new Error(
          "Invalid response received from the server."
        );
      }

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
          "Unable to submit the form."
        );
      }

      setStatus(
        form,
        result.message,
        "success"
      );

      return result;
    } catch (error) {
      setStatus(
        form,
        error.message ||
          "Unable to submit the form.",
        "error"
      );

      throw error;
    } finally {
      restoreButton(
        button,
        originalButtonHtml
      );
    }
  };

  /* =========================================================
     CONTACT FORM
  ========================================================= */

  const setupContactForm = () => {
    const form =
      document.getElementById(
        "contactForm"
      );

    if (!form) return;

    form.addEventListener(
      "submit",
      async event => {
        event.preventDefault();

        hideSuccessMessage(form);
        setStatus(form, "");

        if (!validateForm(form)) {
          return;
        }

        try {
          const result =
            await submit({
              form,
              formType: "contact"
            });

          form.reset();

          setSuccessMessage(
            form,
            result.message
          );
        } catch (error) {
          console.error(
            "Contact form submission error:",
            error
          );
        }
      }
    );

    form
      .querySelectorAll(
        "input, select, textarea"
      )
      .forEach(field => {
        field.addEventListener(
          "input",
          () => {
            clearFieldState(field);
            setStatus(form, "");
          }
        );

        field.addEventListener(
          "change",
          () => {
            clearFieldState(field);
            setStatus(form, "");
          }
        );
      });
  };

  /* =========================================================
     INITIALIZATION
  ========================================================= */

  const init = () => {
    setupContactForm();
  };

  document.addEventListener(
    "DOMContentLoaded",
    init
  );

  return {
    submit,
    validateForm,
    setupContactForm
  };
})();

/*
 * Existing loan-detail.js compatibility.
 *
 * Mee current loan-detail.js lo LoanMail.submit()
 * call chesthundi kabatti ee alias required.
 */
const LoanMail =
  UniversalFormMail;