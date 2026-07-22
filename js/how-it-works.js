/* =========================================================
   UNIVERSAL LOANS — HOW IT WORKS PAGE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     PROCESS STEPS DATA
  ======================================================= */

  const processSteps = [
    {
      number: "01",
      icon: "fa-regular fa-file-lines",
      title: "Fill the Application Form",
      description:
        "Check your qualifying criteria and, if eligible, submit a completed loan application form along with all the required details and documents."
    },
    {
      number: "02",
      icon: "fa-solid fa-scale-balanced",
      title: "Compare Your Options",
      description:
        "We will provide suitable quotes from available financiers based on your loan request so that you can compare the available options."
    },
    {
      number: "03",
      icon: "fa-solid fa-wallet",
      title: "Get Your Funds",
      description:
        "Once you choose a preferred loan option, the application is carried forward with the financier and approved funds may be processed to your bank account."
    }
  ];

  /* =======================================================
     WHY CHOOSE US DATA
  ======================================================= */

  const whyChooseItems = [
    {
      title: "User-friendly Services",
      image: "assets/why/how1.png"
    },
    {
      title: "Business Loans Up To 3 Crores*",
      image: "assets/why/how2.jpeg"
    },
    {
      title: "Quick Processing & Approvals",
      image: "assets/why/how3.jpeg"
    },
    {
      title: "Manageable Repayment Options",
      image: "assets/why/how4.png"
    },
    {
      title: "Safe & Secure",
      image: "assets/why/how5.jpeg"
    },
    {
      title: "Prominent Financiers",
      image: "assets/why/how6.png"
    },
    {
      title: "Considerable Interest Rates",
      image: "assets/why/how7.png"
    },
    {
      title: "Comparable Loan Options",
      image: "assets/why/how8.png"
    },
    {
      title: "Personal Loans Up To 75 Lakhs*",
      image: "assets/why/how10.png"
    },
    {
      title: "Doorstep Services",
      image: "assets/why/how11.svg"
    }
  ];

  /* =======================================================
     DOM ELEMENTS
  ======================================================= */

  const processStepsContainer =
    document.getElementById("hiwProcessSteps");

  const whyGrid =
    document.getElementById("hiwWhyGrid");

  /* =======================================================
     RENDER PROCESS STEPS
  ======================================================= */

  const renderProcessSteps = () => {
    if (!processStepsContainer) return;

    processStepsContainer.innerHTML = processSteps
      .map((step) => {
        return `
          <article class="hiw-process-step hiw-reveal">

            <span class="hiw-process-number">
              ${step.number}
            </span>

            <div class="hiw-process-step-content">

              <span class="hiw-process-step-icon">
                <i class="${step.icon}"></i>
              </span>

              <h3>
                ${step.title}
              </h3>

              <p>
                ${step.description}
              </p>

            </div>

          </article>
        `;
      })
      .join("");
  };

  /* =======================================================
     RENDER WHY CHOOSE ITEMS
  ======================================================= */

  const renderWhyChooseItems = () => {
    if (!whyGrid) return;

    whyGrid.innerHTML = whyChooseItems
      .map((item) => {
        return `
          <article class="hiw-why-card hiw-reveal">

            <div class="hiw-why-image">

              <img
                src="${item.image}"
                alt="${item.title}"
                loading="lazy"
              >

            </div>

            <h3>
              ${item.title}
            </h3>

          </article>
        `;
      })
      .join("");
  };

  /* =======================================================
     IMAGE ERROR HANDLING
  ======================================================= */

  const attachImageErrorHandling = () => {
    const pageImages = document.querySelectorAll(
      ".hiw-process-main-image img, .hiw-why-image img"
    );

    pageImages.forEach((image) => {
      image.addEventListener("error", () => {
        const imageContainer = image.parentElement;

        image.style.display = "none";

        if (imageContainer) {
          imageContainer.classList.add("hiw-image-missing");
        }

        console.error(
          `Image could not be loaded: ${image.getAttribute("src")}`
        );
      });
    });
  };

  /* =======================================================
     REVEAL ANIMATION
  ======================================================= */

  const initializeRevealAnimation = () => {
    const revealElements =
      document.querySelectorAll(".hiw-reveal");

    if (!revealElements.length) return;

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("hiw-visible");
      });

      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("hiw-visible");

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element, index) => {
      element.style.transitionDelay =
        `${Math.min(index % 5, 4) * 70}ms`;

      revealObserver.observe(element);
    });
  };

  /* =======================================================
     SMOOTH PAGE ANCHOR SCROLLING
  ======================================================= */

  const initializeSmoothScrolling = () => {
    const anchorLinks =
      document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement =
          document.querySelector(targetId);

        if (!targetElement) return;

        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    });
  };

  /* =======================================================
     INITIALIZE PAGE
  ======================================================= */

  renderProcessSteps();
  renderWhyChooseItems();

  attachImageErrorHandling();
  initializeRevealAnimation();
  initializeSmoothScrolling();

});