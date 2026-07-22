/* =========================================================
   UNIVERSAL LOANS — HOME PAGE
   Hero slider, loan cards, percentage counters,
   EMI calculator, process, benefits and reviews
========================================================= */

const HomePage = (() => {
  "use strict";

  /* =========================================================
     LOAN SERVICES DATA
  ========================================================= */

  const serviceCards = [
    {
      title: "Personal Loan",
      description:
        "Get flexible financial assistance for medical expenses, education, travel, wedding, home renovation and other personal requirements.",
      icon: "fa-solid fa-hand-holding-dollar",
      benefits: [
        "Simple documentation",
        "Quick eligibility assistance",
        "Flexible repayment options"
      ],
      url: "personal-loans.html"
    },

    {
      title: "Personal Loan Balance Transfer",
      description:
        "Transfer your existing personal loan to explore a better interest rate, reduced EMI and comfortable repayment planning.",
      icon: "fa-solid fa-right-left",
      benefits: [
        "Reduced EMI possibilities",
        "Better interest rate assistance",
        "Top-up loan guidance"
      ],
      url: "personal-loans-balance-transfer.html"
    },

    {
      title: "Business Loan",
      description:
        "Get business finance assistance for working capital, business expansion, machinery, equipment and operational requirements.",
      icon: "fa-solid fa-briefcase",
      benefits: [
        "Working capital support",
        "Business expansion finance",
        "Flexible repayment plans"
      ],
      url: "business-loans.html"
    },

    {
      title: "Home Loan",
      description:
        "Plan your dream home with finance assistance for property purchase, construction, renovation or home loan balance transfer.",
      icon: "fa-solid fa-house-chimney",
      benefits: [
        "Purchase and construction loans",
        "Long repayment tenure",
        "Eligibility guidance"
      ],
      url: "home-loans.html"
    },

    {
      title: "Mortgage Loan",
      description:
        "Unlock financial support against an eligible residential or commercial property for personal and business requirements.",
      icon: "fa-solid fa-building-columns",
      benefits: [
        "Property-backed finance",
        "Higher loan possibilities",
        "Flexible end-use options"
      ],
      url: "mortgage-loans.html"
    },

    {
      title: "Doctor Loan",
      description:
        "Specialized finance assistance for doctors to establish, expand or upgrade clinics, hospitals and medical practices.",
      icon: "fa-solid fa-user-doctor",
      benefits: [
        "Clinic expansion support",
        "Medical equipment finance",
        "Professional loan guidance"
      ],
      url: "doctor-loans.html"
    }
  ];

  /* =========================================================
     IMAGE LOAN CARDS DATA
  ========================================================= */

  const relatedLoanCards = [
    {
      title: "Personal Loan",
      image: "assets/hero/personal-loan.jpg",
      icon: "fa-solid fa-hand-holding-dollar",
      url: "personal-loan.html"
    },

    {
      title: "Personal Loan Balance Transfer",
      image: "assets/hero/personal-loan-balance-transfer.jpg",
      icon: "fa-solid fa-right-left",
      url: "personal-loan-balance-transfer.html"
    },

    {
      title: "Business Loan",
      image: "assets/hero/business-loan.jpg",
      icon: "fa-solid fa-briefcase",
      url: "business-loan.html"
    },

    {
      title: "Home Loan",
      image: "assets/hero/home-loan.jpg",
      icon: "fa-solid fa-house-chimney",
      url: "home-loan.html"
    },

    {
      title: "Mortgage Loan",
      image: "assets/hero/mortgage-loan.jpg",
      icon: "fa-solid fa-building-columns",
      url: "mortgage-loan.html"
    },

    {
      title: "Doctor Loan",
      image: "assets/hero/doctor-loan.jpg",
      icon: "fa-solid fa-user-doctor",
      url: "doctor-loan.html"
    }
  ];

  /* =========================================================
     APPLICATION PROCESS DATA
  ========================================================= */

  const processSteps = [
    {
      number: "Step 01",
      title: "Choose Your Loan",
      description:
        "Select the loan solution that matches your personal, business, property or professional requirement.",
      icon: "fa-solid fa-list-check"
    },

    {
      number: "Step 02",
      title: "Submit Your Details",
      description:
        "Enter your contact information, income details and required loan amount.",
      icon: "fa-solid fa-file-pen"
    },

    {
      number: "Step 03",
      title: "Verification and Support",
      description:
        "Our team will guide you regarding eligibility, documentation and the next application steps.",
      icon: "fa-solid fa-circle-check"
    }
  ];

  /* =========================================================
     WHY CHOOSE US DATA
  ========================================================= */

  const whyBenefits = [
    {
      title: "Simple Documentation",
      description:
        "Receive clear information about the documents required for your selected loan.",
      icon: "fa-solid fa-file-circle-check"
    },

    {
      title: "Quick Customer Response",
      description:
        "Get timely communication and assistance after submitting your loan requirement.",
      icon: "fa-solid fa-bolt"
    },

    {
      title: "Multiple Loan Options",
      description:
        "Explore suitable finance options for personal, business, property and professional needs.",
      icon: "fa-solid fa-sliders"
    },

    {
      title: "Dedicated Assistance",
      description:
        "Receive customer support throughout your complete loan application journey.",
      icon: "fa-solid fa-headset"
    }
  ];

  /* =========================================================
     CUSTOMER REVIEWS DATA
  ========================================================= */

  const reviews = [
    {
      name: "Ravi Kumar",
      loanType: "Personal Loan",
      avatar: "RK",
      rating: 5,
      review:
        "The team clearly explained eligibility and documentation, making my personal loan application simple."
    },

    {
      name: "Priya Sharma",
      loanType: "Personal Loan Balance Transfer",
      avatar: "PS",
      rating: 5,
      review:
        "I received useful guidance on transferring my existing loan and planning a more comfortable EMI."
    },

    {
      name: "Arjun Reddy",
      loanType: "Business Loan",
      avatar: "AR",
      rating: 5,
      review:
        "The business loan process and required financial documents were explained professionally."
    },

    {
      name: "Meena Rao",
      loanType: "Home Loan",
      avatar: "MR",
      rating: 5,
      review:
        "Their support helped us understand the home loan process from eligibility through documentation."
    },

    {
      name: "Suresh Patel",
      loanType: "Mortgage Loan",
      avatar: "SP",
      rating: 4,
      review:
        "I received transparent assistance regarding property documents and mortgage loan options."
    },

    {
      name: "Dr. Anjali",
      loanType: "Doctor Loan",
      avatar: "DA",
      rating: 5,
      review:
        "The doctor loan guidance was helpful for planning equipment and clinic expansion finance."
    }
  ];

  /* =========================================================
     DOM REFERENCES
  ========================================================= */

  const heroSlider =
    document.getElementById("heroSlider");

  const heroDots =
    document.getElementById("heroDots");

  const serviceContainer =
    document.getElementById("homeServiceCards");

  const relatedContainer =
    document.getElementById("homeRelatedCards");

  const processContainer =
    document.getElementById("homeProcessCards");

  const whyContainer =
    document.getElementById("homeWhyBenefits");

  const reviewTrack =
    document.getElementById("homeReviewTrack");

  const reviewDots =
    document.getElementById("homeReviewDots");

  let heroIndex = 0;
  let heroTimer = null;

  let reviewPosition = 0;
  let reviewTimer = null;
  let reviewIsMoving = false;
  let reviewResizeTimer = null;

  /* =========================================================
     RENDER SERVICE CARDS
  ========================================================= */

  const renderServices = () => {
    if (!serviceContainer) return;

    serviceContainer.innerHTML = serviceCards
      .map(
        card => `
          <article class="home-service-card">

            <div class="home-service-icon">
              <i class="${card.icon}"></i>
            </div>

            <h3>${card.title}</h3>

            <p>${card.description}</p>

            <ul>
              ${card.benefits
                .map(
                  benefit => `
                    <li>${benefit}</li>
                  `
                )
                .join("")}
            </ul>

            <a
              href="${card.url}"
              class="home-read-more"
            >
              Read More
              <i class="fa-solid fa-arrow-right"></i>
            </a>

          </article>
        `
      )
      .join("");
  };

  /* =========================================================
     RENDER IMAGE LOAN CARDS
  ========================================================= */

  const renderRelatedLoans = () => {
    if (!relatedContainer) return;

    relatedContainer.innerHTML = relatedLoanCards
      .map(
        card => `
          <article class="home-related-card">

            <img
              src="${card.image}"
              alt="${card.title}"
            />

            <div class="home-related-overlay"></div>

            <div class="home-related-content">

              <span>
                <i class="${card.icon}"></i>
              </span>

              <h3>${card.title}</h3>

              <a href="${card.url}">
                View Details
                <i class="fa-solid fa-arrow-right"></i>
              </a>

            </div>

          </article>
        `
      )
      .join("");
  };

  /* =========================================================
     RENDER PROCESS STEPS
  ========================================================= */

  const renderProcess = () => {
    if (!processContainer) return;

    processContainer.innerHTML = processSteps
      .map(
        item => `
          <article class="home-process-card">

            <div class="home-process-icon">
              <i class="${item.icon}"></i>
            </div>

            <span>${item.number}</span>

            <h3>${item.title}</h3>

            <p>${item.description}</p>

          </article>
        `
      )
      .join("");
  };

  /* =========================================================
     RENDER WHY CHOOSE US BENEFITS
  ========================================================= */

  const renderWhyBenefits = () => {
    if (!whyContainer) return;

    whyContainer.innerHTML = whyBenefits
      .map(
        item => `
          <article class="home-why-item">

            <span>
              <i class="${item.icon}"></i>
            </span>

            <div>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
            </div>

          </article>
        `
      )
      .join("");
  };

  /* =========================================================
     HERO SLIDER
  ========================================================= */

  const getHeroSlides = () => {
    return document.querySelectorAll(
      ".home-hero-slide"
    );
  };

  const showHeroSlide = index => {
    const slides = getHeroSlides();

    const dots =
      document.querySelectorAll(
        ".home-hero-dot"
      );

    if (!slides.length) return;

    heroIndex =
      (index + slides.length) %
      slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive =
        slideIndex === heroIndex;

      slide.classList.toggle(
        "active",
        isActive
      );

      slide.setAttribute(
        "aria-hidden",
        String(!isActive)
      );
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle(
        "active",
        dotIndex === heroIndex
      );
    });
  };

  const nextHeroSlide = () => {
    showHeroSlide(heroIndex + 1);
  };

  const previousHeroSlide = () => {
    showHeroSlide(heroIndex - 1);
  };

  const stopHeroTimer = () => {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  };

  const startHeroTimer = () => {
    stopHeroTimer();

    heroTimer = setInterval(
      nextHeroSlide,
      5000
    );
  };

  const setupHeroSlider = () => {
    const slides = getHeroSlides();

    if (!slides.length || !heroDots) {
      return;
    }

    heroDots.innerHTML =
      Array.from(slides)
        .map(
          (_, index) => `
            <button
              type="button"
              class="home-hero-dot${
                index === 0 ? " active" : ""
              }"
              data-index="${index}"
              aria-label="Show slide ${index + 1}"
            ></button>
          `
        )
        .join("");

    heroDots
      .querySelectorAll(
        ".home-hero-dot"
      )
      .forEach(button => {
        button.addEventListener(
          "click",
          () => {
            showHeroSlide(
              Number(
                button.dataset.index
              )
            );

            startHeroTimer();
          }
        );
      });

    document
      .getElementById("heroNext")
      ?.addEventListener(
        "click",
        () => {
          nextHeroSlide();
          startHeroTimer();
        }
      );

    document
      .getElementById("heroPrevious")
      ?.addEventListener(
        "click",
        () => {
          previousHeroSlide();
          startHeroTimer();
        }
      );

    heroSlider?.addEventListener(
      "mouseenter",
      stopHeroTimer
    );

    heroSlider?.addEventListener(
      "mouseleave",
      startHeroTimer
    );

    heroSlider?.addEventListener(
      "touchstart",
      stopHeroTimer,
      {
        passive: true
      }
    );

    heroSlider?.addEventListener(
      "touchend",
      startHeroTimer,
      {
        passive: true
      }
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) {
          stopHeroTimer();
        } else {
          startHeroTimer();
        }
      }
    );

    showHeroSlide(0);
    startHeroTimer();
  };

  /* =========================================================
     LOAN PERCENTAGE COUNTER ANIMATION
  ========================================================= */

  const setupRateCounters = () => {
    const counters =
      document.querySelectorAll(
        ".home-rate-count"
      );

    if (!counters.length) return;

    const animateCounter = counter => {
      const target =
        Number(
          counter.dataset.target
        ) || 0;

      const decimals =
        Number(
          counter.dataset.decimals
        ) || 0;

      const duration = 1400;

      let startTime = null;

      const updateCounter = timestamp => {
        if (!startTime) {
          startTime = timestamp;
        }

        const elapsed =
          timestamp - startTime;

        const progress =
          Math.min(
            elapsed / duration,
            1
          );

        const easedProgress =
          1 -
          Math.pow(
            1 - progress,
            3
          );

        const currentValue =
          target * easedProgress;

        counter.textContent =
          `${currentValue.toFixed(
            decimals
          )}%`;

        if (progress < 1) {
          requestAnimationFrame(
            updateCounter
          );
        } else {
          counter.textContent =
            `${target.toFixed(
              decimals
            )}%`;
        }
      };

      requestAnimationFrame(
        updateCounter
      );
    };

    if (
      "IntersectionObserver" in window
    ) {
      const observer =
        new IntersectionObserver(
          entries => {
            entries.forEach(entry => {
              if (
                !entry.isIntersecting
              ) {
                return;
              }

              const counter =
                entry.target;

              if (
                counter.dataset
                  .counted === "true"
              ) {
                return;
              }

              counter.dataset.counted =
                "true";

              animateCounter(counter);

              observer.unobserve(
                counter
              );
            });
          },
          {
            threshold: 0.35
          }
        );

      counters.forEach(counter => {
        observer.observe(counter);
      });
    } else {
      counters.forEach(counter => {
        animateCounter(counter);
      });
    }
  };

  /* =========================================================
     EMI CALCULATOR
  ========================================================= */

  const formatIndianCurrency = amount => {
    const safeAmount =
      Number.isFinite(amount)
        ? amount
        : 0;

    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }
    ).format(safeAmount);
  };

  const updateRangeProgress = input => {
    if (!input) return;

    const min =
      Number(input.min);

    const max =
      Number(input.max);

    const value =
      Number(input.value);

    if (
      !Number.isFinite(min) ||
      !Number.isFinite(max) ||
      max <= min
    ) {
      return;
    }

    const progress =
      ((value - min) /
        (max - min)) *
      100;

    input.style.setProperty(
      "--range-progress",
      `${progress}%`
    );
  };

  const setTextContent = (
    elementId,
    value
  ) => {
    const element =
      document.getElementById(
        elementId
      );

    if (element) {
      element.textContent = value;
    }
  };

  const calculateLoan = () => {
    const amountInput =
      document.getElementById(
        "loanAmountRange"
      );

    const rateInput =
      document.getElementById(
        "interestRateRange"
      );

    const tenureInput =
      document.getElementById(
        "loanTenureRange"
      );

    if (
      !amountInput ||
      !rateInput ||
      !tenureInput
    ) {
      return;
    }

    updateRangeProgress(
      amountInput
    );

    updateRangeProgress(
      rateInput
    );

    updateRangeProgress(
      tenureInput
    );

    const principal =
      Number(
        amountInput.value
      );

    const annualRate =
      Number(
        rateInput.value
      );

    const months =
      Number(
        tenureInput.value
      );

    if (
      principal <= 0 ||
      months <= 0 ||
      annualRate < 0
    ) {
      return;
    }

    const monthlyRate =
      annualRate / 12 / 100;

    let monthlyEmi = 0;

    if (monthlyRate === 0) {
      monthlyEmi =
        principal / months;
    } else {
      const power =
        Math.pow(
          1 + monthlyRate,
          months
        );

      monthlyEmi =
        (
          principal *
          monthlyRate *
          power
        ) /
        (power - 1);
    }

    const totalPayment =
      monthlyEmi * months;

    const totalInterest =
      totalPayment - principal;

    setTextContent(
      "loanAmountDisplay",
      formatIndianCurrency(
        principal
      )
    );

    setTextContent(
      "interestRateDisplay",
      `${annualRate.toFixed(1)}%`
    );

    setTextContent(
      "loanTenureDisplay",
      `${months} Months`
    );

    setTextContent(
      "monthlyEmi",
      formatIndianCurrency(
        monthlyEmi
      )
    );

    setTextContent(
      "totalInterest",
      formatIndianCurrency(
        totalInterest
      )
    );

    setTextContent(
      "totalRepayment",
      formatIndianCurrency(
        totalPayment
      )
    );
  };

  const setupCalculator = () => {
    const rangeInputs = [
      document.getElementById(
        "loanAmountRange"
      ),

      document.getElementById(
        "interestRateRange"
      ),

      document.getElementById(
        "loanTenureRange"
      )
    ];

    rangeInputs.forEach(input => {
      if (!input) return;

      updateRangeProgress(input);

      input.addEventListener(
        "input",
        () => {
          updateRangeProgress(
            input
          );

          calculateLoan();
        }
      );

      input.addEventListener(
        "change",
        calculateLoan
      );
    });

    calculateLoan();
  };

  /* =========================================================
     CUSTOMER REVIEWS SLIDER
  ========================================================= */

  const getVisibleReviewCount = () => {
    if (
      window.innerWidth <= 768
    ) {
      return 1;
    }

    if (
      window.innerWidth <= 992
    ) {
      return 2;
    }

    return 3;
  };

  const createReviewCard =
    review => `
      <article class="home-review-card">

        <div class="home-review-top">

          <div class="home-review-avatar">
            ${review.avatar}
          </div>

          <div>
            <h3>${review.name}</h3>
            <small>${review.loanType}</small>
          </div>

        </div>

        <div
          class="home-review-rating"
          aria-label="${review.rating} out of 5 stars"
        >
          ${"★".repeat(
            review.rating
          )}

          ${"☆".repeat(
            5 - review.rating
          )}
        </div>

        <p>${review.review}</p>

      </article>
    `;

  const getReviewStep = () => {
    if (!reviewTrack) {
      return 0;
    }

    const card =
      reviewTrack.querySelector(
        ".home-review-card"
      );

    if (!card) {
      return 0;
    }

    const trackStyle =
      window.getComputedStyle(
        reviewTrack
      );

    const gap =
      parseFloat(
        trackStyle.gap
      ) ||
      parseFloat(
        trackStyle.columnGap
      ) ||
      20;

    return (
      card.getBoundingClientRect()
        .width + gap
    );
  };

  const updateReviewDots = () => {
    if (!reviewDots) return;

    const dots =
      reviewDots.querySelectorAll(
        ".home-review-dot"
      );

    const visibleCount =
      getVisibleReviewCount();

    const realIndex =
      (
        reviewPosition -
        visibleCount +
        reviews.length
      ) %
      reviews.length;

    dots.forEach(
      (dot, index) => {
        dot.classList.toggle(
          "active",
          index === realIndex
        );
      }
    );
  };

  const setReviewPosition =
    animate => {
      if (!reviewTrack) return;

      reviewTrack.style.transition =
        animate
          ? "transform 0.55s ease"
          : "none";

      const step =
        getReviewStep();

      reviewTrack.style.transform =
        `translateX(-${
          reviewPosition * step
        }px)`;

      updateReviewDots();
    };

  const renderReviews = () => {
    if (
      !reviewTrack ||
      !reviewDots
    ) {
      return;
    }

    const visibleCount =
      getVisibleReviewCount();

    const startClones =
      reviews.slice(
        reviews.length -
          visibleCount
      );

    const endClones =
      reviews.slice(
        0,
        visibleCount
      );

    const allReviews = [
      ...startClones,
      ...reviews,
      ...endClones
    ];

    reviewTrack.innerHTML =
      allReviews
        .map(createReviewCard)
        .join("");

    reviewDots.innerHTML =
      reviews
        .map(
          (_, index) => `
            <button
              type="button"
              class="home-review-dot${
                index === 0
                  ? " active"
                  : ""
              }"
              data-index="${index}"
              aria-label="Show review ${index + 1}"
            ></button>
          `
        )
        .join("");

    reviewPosition =
      visibleCount;

    requestAnimationFrame(
      () => {
        setReviewPosition(
          false
        );
      }
    );
  };

  const moveReview = direction => {
    if (
      reviewIsMoving ||
      !reviewTrack
    ) {
      return;
    }

    reviewIsMoving = true;

    reviewPosition +=
      direction;

    setReviewPosition(true);
  };

  const handleReviewTransitionEnd =
    () => {
      const visibleCount =
        getVisibleReviewCount();

      if (
        reviewPosition >=
        reviews.length +
          visibleCount
      ) {
        reviewPosition =
          visibleCount;

        setReviewPosition(
          false
        );
      }

      if (
        reviewPosition <
        visibleCount
      ) {
        reviewPosition =
          reviews.length +
          visibleCount -
          1;

        setReviewPosition(
          false
        );
      }

      reviewIsMoving = false;
    };

  const goToReview = index => {
    if (reviewIsMoving) {
      return;
    }

    reviewPosition =
      getVisibleReviewCount() +
      index;

    setReviewPosition(true);
  };

  const stopReviewTimer = () => {
    if (reviewTimer) {
      clearInterval(
        reviewTimer
      );

      reviewTimer = null;
    }
  };

  const startReviewTimer = () => {
    stopReviewTimer();

    reviewTimer =
      setInterval(
        () => {
          moveReview(1);
        },
        3500
      );
  };

  const setupReviews = () => {
    if (
      !reviewTrack ||
      !reviewDots
    ) {
      return;
    }

    renderReviews();

    reviewTrack.addEventListener(
      "transitionend",
      handleReviewTransitionEnd
    );

    document
      .getElementById(
        "reviewNext"
      )
      ?.addEventListener(
        "click",
        () => {
          moveReview(1);
          startReviewTimer();
        }
      );

    document
      .getElementById(
        "reviewPrevious"
      )
      ?.addEventListener(
        "click",
        () => {
          moveReview(-1);
          startReviewTimer();
        }
      );

    reviewDots.addEventListener(
      "click",
      event => {
        const dot =
          event.target.closest(
            ".home-review-dot"
          );

        if (!dot) return;

        goToReview(
          Number(
            dot.dataset.index
          )
        );

        startReviewTimer();
      }
    );

    reviewTrack.addEventListener(
      "mouseenter",
      stopReviewTimer
    );

    reviewTrack.addEventListener(
      "mouseleave",
      startReviewTimer
    );

    reviewTrack.addEventListener(
      "touchstart",
      stopReviewTimer,
      {
        passive: true
      }
    );

    reviewTrack.addEventListener(
      "touchend",
      startReviewTimer,
      {
        passive: true
      }
    );

    window.addEventListener(
      "resize",
      () => {
        clearTimeout(
          reviewResizeTimer
        );

        reviewResizeTimer =
          setTimeout(
            () => {
              reviewIsMoving =
                false;

              renderReviews();
            },
            180
          );
      }
    );

    startReviewTimer();
  };

  /* =========================================================
     APPLICATION MODAL BUTTONS
  ========================================================= */

  const openLoanModal =
    loanType => {
      if (
        typeof HeaderFooter !==
          "undefined" &&
        typeof HeaderFooter
          .openModal ===
          "function"
      ) {
        HeaderFooter.openModal(
          loanType
        );

        return;
      }

      const applicationModal =
        document.getElementById(
          "applicationModal"
        );

      if (applicationModal) {
        applicationModal.classList.add(
          "active"
        );

        applicationModal.setAttribute(
          "aria-hidden",
          "false"
        );
      }
    };

  const setupApplicationButtons =
    () => {
      document
        .querySelectorAll(
          "[data-loan]"
        )
        .forEach(button => {
          button.addEventListener(
            "click",
            event => {
              event.preventDefault();

              openLoanModal(
                button.dataset.loan ||
                  "Personal Loan"
              );
            }
          );
        });

      document
        .getElementById(
          "calculatorApplyButton"
        )
        ?.addEventListener(
          "click",
          () => {
            openLoanModal(
              "Personal Loan"
            );
          }
        );

      document
        .getElementById(
          "processApplyButton"
        )
        ?.addEventListener(
          "click",
          () => {
            openLoanModal(
              "Personal Loan"
            );
          }
        );

      document
        .getElementById(
          "finalApplyButton"
        )
        ?.addEventListener(
          "click",
          () => {
            openLoanModal(
              "Personal Loan"
            );
          }
        );
    };

  /* =========================================================
     KEYBOARD SUPPORT FOR HERO SLIDER
  ========================================================= */

  const setupKeyboardControls =
    () => {
      if (!heroSlider) return;

      heroSlider.addEventListener(
        "keydown",
        event => {
          if (
            event.key ===
            "ArrowLeft"
          ) {
            previousHeroSlide();
            startHeroTimer();
          }

          if (
            event.key ===
            "ArrowRight"
          ) {
            nextHeroSlide();
            startHeroTimer();
          }
        }
      );
    };

  /* =========================================================
     INITIALIZE HOME PAGE
  ========================================================= */

  const init = () => {
    renderServices();

    renderRelatedLoans();

    renderProcess();

    renderWhyBenefits();

    setupHeroSlider();

    setupRateCounters();

    setupCalculator();

    setupReviews();

    setupApplicationButtons();

    setupKeyboardControls();
  };

  if (
    document.readyState ===
    "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      init
    );
  } else {
    init();
  }

  /* =========================================================
     PUBLIC METHODS
  ========================================================= */

  return {
    init,
    calculateLoan,
    nextHeroSlide,
    previousHeroSlide,
    openLoanModal
  };
})();