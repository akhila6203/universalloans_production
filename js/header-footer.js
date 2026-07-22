/* =========================================================
   UNIVERSAL LOANS
   SHARED HEADER AND FOOTER
========================================================= */

const HeaderFooter = (() => {
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  /* =========================================================
     COMPANY DETAILS
  ========================================================= */

  const companyDetails = {
    name: "UNIVERSAL LOANS",
    tagline: "Your Trusted Financial Partner",

    logo: "assets/logo2.png",

    phone: "+91 8886925554",
    phoneLink: "+918886925554",

    email: "universalloans.co.in@gmail.com",

    address: `
      Flat 122, Amrutha Ville,<br>
      Left Wing, 1st Floor,<br>
      Opp. Yashoda Hospital,<br>
      Rajbhavan Road,<br>
      Somajiguda, Hyderabad - 500082
    `,

    workingHours: "Monday - Saturday: 9:00 AM - 6:00 PM",

    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#"
  };

  /* =========================================================
     LOAN DROPDOWN ITEMS
  ========================================================= */

  const loanItems = [
    {
      label: "Personal Loans",
      url: "personal-loans.html",
      icon: "fa-solid fa-user"
    },
    {
      label: "Personal Loan Balance Transfer",
      url: "personal-loans-balance-transfer.html",
      icon: "fa-solid fa-arrow-right-arrow-left"
    },
    {
      label: "Business Loans",
      url: "business-loans.html",
      icon: "fa-solid fa-briefcase"
    },
    {
      label: "Home Loans",
      url: "home-loans.html",
      icon: "fa-solid fa-house"
    },
    {
      label: "Mortgage Loans",
      url: "mortgage-loans.html",
      icon: "fa-solid fa-building-columns"
    },
    {
      label: "Doctor Loans",
      url: "doctor-loans.html",
      icon: "fa-solid fa-user-doctor"
    }
  ];

  /* =========================================================
     HEADER NAVIGATION
  ========================================================= */

  const navigationItems = [
    {
      label: "Home",
      url: "index.html"
    },
    {
      label: "About",
      url: "about.html"
    },
    {
      label: "Loans",
      dropdown: loanItems
    },
    {
      label: "How it Works",
      url: "how-it-works.html"
    },
    {
      label: "Contact",
      url: "contact.html"
    }
  ];

  /* =========================================================
     ACTIVE PAGE CHECK
  ========================================================= */

  const isActivePage = url => currentPage === url;

  const isLoanPageActive = () =>
    currentPage === "loans.html" ||
    loanItems.some(item => item.url === currentPage);

  /* =========================================================
     HEADER NAVIGATION HTML
  ========================================================= */

  const createNavigationLinks = () => {
    return navigationItems
      .map(item => {
        if (item.dropdown) {
          const dropdownLinks = item.dropdown
            .map(
              loan => `
                <li class="loan-dropdown-item">
                  <a
                    href="${loan.url}"
                    class="loan-dropdown-link ${
                      isActivePage(loan.url) ? "active" : ""
                    }"
                  >
                    <span class="loan-dropdown-icon">
                      <i class="${loan.icon}" aria-hidden="true"></i>
                    </span>

                    <span class="loan-dropdown-content">
                      <strong>${loan.label}</strong>
                    </span>

                    <i
                      class="fa-solid fa-arrow-right loan-dropdown-arrow"
                      aria-hidden="true"
                    ></i>
                  </a>
                </li>
              `
            )
            .join("");

          return `
            <li
              class="nav-item nav-dropdown ${
                isLoanPageActive() ? "active" : ""
              }"
            >
              <div class="nav-dropdown-control">

  <a
    href="loans.html"
    class="nav-link loans-main-link"
  >
    <span>${item.label}</span>
  </a>

  <button
    type="button"
    class="dropdown-trigger"
    aria-label="Open Loans dropdown"
    aria-expanded="false"
    aria-haspopup="true"
  >
    <i
      class="fa-solid fa-angle-down dropdown-chevron"
      aria-hidden="true"
    ></i>
  </button>

</div>

              <div class="loans-dropdown-menu">
                <div class="loans-dropdown-header">
                  <span class="loans-dropdown-header-icon">
                    <i class="fa-solid fa-hand-holding-dollar"></i>
                  </span>

                  <div>
                    <strong>Loans We Offer</strong>
                    <small>Choose the loan that fits your requirement</small>
                  </div>
                </div>

                <ul class="loans-dropdown-grid">
                  ${dropdownLinks}
                </ul>
              </div>
            </li>
          `;
        }

        return `
          <li class="nav-item ${isActivePage(item.url) ? "active" : ""}">
            <a href="${item.url}" class="nav-link">
              <span>${item.label}</span>

              <i
                class="fa-solid fa-arrow-right mobile-nav-arrow"
                aria-hidden="true"
              ></i>
            </a>
          </li>
        `;
      })
      .join("");
  };

  /* =========================================================
     CREATE HEADER
  ========================================================= */

  const createHeader = () => {
    const header = document.querySelector(".shared-header");

    if (!header) return;

    header.innerHTML = `
      <div class="header-container">

        <a
          href="index.html"
          class="brand-logo"
          aria-label="${companyDetails.name} home"
        >
          <img
            src="${companyDetails.logo}"
            alt="${companyDetails.name} logo"
            class="logo-image"
          />
        </a>

        <nav
          class="main-navigation"
          id="mainNavigation"
          aria-label="Primary navigation"
        >
          <div class="mobile-drawer-header">

            <a
              href="index.html"
              class="mobile-drawer-brand"
              aria-label="${companyDetails.name} home"
            >
              <img
                src="${companyDetails.logo}"
                alt="${companyDetails.name} logo"
              />
            </a>

            <button
              type="button"
              class="mobile-drawer-close"
              aria-label="Close navigation"
            >
              <i class="fa-solid fa-xmark"></i>
            </button>

          </div>

          <ul class="nav-list">
            ${createNavigationLinks()}
          </ul>
        </nav>

        <div class="header-actions">

          <a
            href="tel:${companyDetails.phoneLink}"
            class="header-phone"
            aria-label="Call Universal Loans"
          >
            <span class="header-phone-icon">
              <i class="fa-solid fa-phone"></i>
            </span>

            <span class="header-phone-content">
              <small>Call Us</small>
              <strong>${companyDetails.phone}</strong>
            </span>
          </a>

          <button
            type="button"
            class="mobile-menu-toggle"
            aria-label="Open navigation"
            aria-controls="mainNavigation"
            aria-expanded="false"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>

      <div class="mobile-menu-overlay"></div>
    `;
  };

  /* =========================================================
     FOOTER QUICK LINKS
  ========================================================= */

  const footerQuickLinks = [
    {
      label: "Home",
      url: "index.html"
    },
    {
      label: "About",
      url: "about.html"
    },
    {
      label: "How it Works",
      url: "how-it-works.html"
    },
    {
      label: "Contact",
      url: "contact.html"
    }
  ];

  const createFooterQuickLinks = () => {
    return footerQuickLinks
      .map(
        item => `
          <li>
            <a href="${item.url}">
              <i class="fa-solid fa-angle-right"></i>
              ${item.label}
            </a>
          </li>
        `
      )
      .join("");
  };

  const createFooterLoanLinks = () => {
    return loanItems
      .map(
        item => `
          <li>
            <a href="${item.url}">
              <i class="fa-solid fa-angle-right"></i>
              ${item.label}
            </a>
          </li>
        `
      )
      .join("");
  };

  /* =========================================================
     CREATE FOOTER
  ========================================================= */

  const createFooter = () => {
    const footer = document.querySelector(".shared-footer");

    if (!footer) return;

    const currentYear = new Date().getFullYear();

    const whatsappNumber =
      companyDetails.phoneLink.replace(/\D/g, "");

    footer.innerHTML = `
      <div class="footer-main">
        <div class="footer-container">

          <!-- ABOUT COLUMN -->
          <div class="footer-column footer-about">

            <a
              href="index.html"
              class="footer-brand"
              aria-label="${companyDetails.name} home"
            >
              <img
                src="${companyDetails.logo}"
                alt="${companyDetails.name} logo"
                class="footer-logo-image"
              />
            </a>

            <p class="footer-description">
              Established in 2010, Universal Loans is a trusted financial
              advisory platform based in Hyderabad, Telangana. We connect
              eligible borrowers with reliable banks and NBFCs to provide
              suitable loan solutions for individuals and businesses across
              India at competitive interest rates.
            </p>

            <a href="about.html" class="footer-view-more">
              View More
              <i class="fa-solid fa-arrow-right"></i>
            </a>

            <div class="footer-social-links">

              <a
                href="${companyDetails.facebook}"
                aria-label="Facebook"
              >
                <i class="fa-brands fa-facebook-f"></i>
              </a>

              <a
                href="${companyDetails.twitter}"
                aria-label="Twitter"
              >
                <i class="fa-brands fa-x-twitter"></i>
              </a>

              <a
                href="${companyDetails.linkedin}"
                aria-label="LinkedIn"
              >
                <i class="fa-brands fa-linkedin-in"></i>
              </a>

              <a
                href="${companyDetails.instagram}"
                aria-label="Instagram"
              >
                <i class="fa-brands fa-instagram"></i>
              </a>

              <a
                href="https://wa.me/${whatsappNumber}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i class="fa-brands fa-whatsapp"></i>
              </a>

            </div>
          </div>

          <!-- QUICK LINKS COLUMN -->
          <div class="footer-column">

            <h3 class="footer-title">
              Quick Links
            </h3>

            <ul class="footer-links-list">
              ${createFooterQuickLinks()}
            </ul>

          </div>

          <!-- LOANS COLUMN -->
          <div class="footer-column">

            <h3 class="footer-title">
              Loans We Offer
            </h3>

            <ul class="footer-links-list">
              ${createFooterLoanLinks()}
            </ul>

          </div>

          <!-- CONTACT COLUMN -->
          <div class="footer-column">

            <h3 class="footer-title">
              Contact Info
            </h3>

            <div class="footer-contact-list">

              <div class="footer-contact-item">

                <span class="footer-contact-icon">
                  <i class="fa-solid fa-location-dot"></i>
                </span>

                <div>
                  <small>Office Address</small>

                  <p>
                    ${companyDetails.address}
                  </p>
                </div>

              </div>

              <div class="footer-contact-item">

                <span class="footer-contact-icon">
                  <i class="fa-solid fa-phone"></i>
                </span>

                <div>
                  <small>Phone Number</small>

                  <a href="tel:${companyDetails.phoneLink}">
                    ${companyDetails.phone}
                  </a>
                </div>

              </div>

              <div class="footer-contact-item">

                <span class="footer-contact-icon">
                  <i class="fa-solid fa-envelope"></i>
                </span>

                <div>
                  <small>Email Address</small>

                  <a href="mailto:${companyDetails.email}">
                    ${companyDetails.email}
                  </a>
                </div>

              </div>

              <div class="footer-contact-item">

                <span class="footer-contact-icon">
                  <i class="fa-solid fa-clock"></i>
                </span>

                <div>
                  <small>Working Hours</small>

                  <p>
                    ${companyDetails.workingHours}
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

      <div class="footer-bottom">

        <div class="footer-bottom-container">

          <p>
            © ${currentYear}
            <strong>${companyDetails.name}</strong>.
            All Rights Reserved.
          </p>

          <div class="footer-bottom-links">

            <a href="privacy-policy.html">
              Privacy Policy
            </a>

            <span></span>

            <a href="terms.html">
              Terms of Use
            </a>

          </div>

        </div>
      </div>
    `;
  };

  /* =========================================================
     CLOSE LOAN DROPDOWNS
  ========================================================= */

  const closeLoanDropdowns = () => {
    document
      .querySelectorAll(".nav-dropdown")
      .forEach(dropdown => {
        dropdown.classList.remove("dropdown-open");

        const trigger =
          dropdown.querySelector(".dropdown-trigger");

        trigger?.setAttribute(
          "aria-expanded",
          "false"
        );
      });
  };

  /* =========================================================
     LOAN DROPDOWN EVENTS
  ========================================================= */

  const setupLoanDropdown = () => {
    const dropdowns =
      document.querySelectorAll(".nav-dropdown");

    dropdowns.forEach(dropdown => {
      const trigger =
        dropdown.querySelector(".dropdown-trigger");

      if (!trigger) return;

      trigger.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();

        const isOpen =
          dropdown.classList.contains("dropdown-open");

        closeLoanDropdowns();

        dropdown.classList.toggle(
          "dropdown-open",
          !isOpen
        );

        trigger.setAttribute(
          "aria-expanded",
          String(!isOpen)
        );
      });
    });

    document.addEventListener("click", event => {
      if (!event.target.closest(".nav-dropdown")) {
        closeLoanDropdowns();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeLoanDropdowns();
      }
    });
  };

  /* =========================================================
     MOBILE MENU
  ========================================================= */

  const closeMobileMenu = () => {
    const header =
      document.querySelector(".shared-header");

    if (!header) return;

    const navigation =
      header.querySelector(".main-navigation");

    const toggle =
      header.querySelector(".mobile-menu-toggle");

    const overlay =
      header.querySelector(".mobile-menu-overlay");

    navigation?.classList.remove("menu-open");
    toggle?.classList.remove("active");
    overlay?.classList.remove("active");

    toggle?.setAttribute(
      "aria-expanded",
      "false"
    );

    document.body.classList.remove(
      "menu-scroll-lock"
    );

    closeLoanDropdowns();
  };

  const setupMobileMenu = () => {
    const header =
      document.querySelector(".shared-header");

    if (!header) return;

    const navigation =
      header.querySelector(".main-navigation");

    const toggle =
      header.querySelector(".mobile-menu-toggle");

    const drawerClose =
      header.querySelector(".mobile-drawer-close");

    const overlay =
      header.querySelector(".mobile-menu-overlay");

    toggle?.addEventListener("click", () => {
      const isOpen =
        navigation?.classList.contains("menu-open");

      navigation?.classList.toggle(
        "menu-open",
        !isOpen
      );

      toggle.classList.toggle(
        "active",
        !isOpen
      );

      overlay?.classList.toggle(
        "active",
        !isOpen
      );

      toggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      document.body.classList.toggle(
        "menu-scroll-lock",
        !isOpen
      );
    });

    drawerClose?.addEventListener(
      "click",
      closeMobileMenu
    );

    overlay?.addEventListener(
      "click",
      closeMobileMenu
    );

    header
      .querySelectorAll(
        ".nav-link:not(.dropdown-trigger), .loan-dropdown-link"
      )
      .forEach(link => {
        link.addEventListener(
          "click",
          closeMobileMenu
        );
      });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 992) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  };

  /* =========================================================
     STICKY WHATSAPP BUTTON
  ========================================================= */

  const createWhatsAppButton = () => {
    if (
      document.querySelector(".sticky-whatsapp")
    ) {
      return;
    }

    const whatsappNumber =
      companyDetails.phoneLink.replace(/\D/g, "");

    const message = encodeURIComponent(
      "Hello Universal Loans, I would like to know more about your loan services."
    );

    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <a
          href="https://wa.me/${whatsappNumber}?text=${message}"
          class="sticky-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Universal Loans on WhatsApp"
          title="Chat with Universal Loans on WhatsApp"
        >
          <span class="whatsapp-pulse"></span>

          <span class="whatsapp-icon">
            <i class="fa-brands fa-whatsapp"></i>
          </span>
        </a>
      `
    );
  };

  /* =========================================================
     HEADER SCROLL EFFECT
  ========================================================= */

  const setupHeaderScroll = () => {
    const updateHeader = () => {
      document.body.classList.toggle(
        "header-scrolled",
        window.scrollY > 20
      );
    };

    updateHeader();

    window.addEventListener(
      "scroll",
      updateHeader,
      {
        passive: true
      }
    );
  };

  /* =========================================================
     INITIALIZATION
  ========================================================= */

  const init = () => {
    createHeader();
    createFooter();

    setupMobileMenu();
    setupLoanDropdown();
    setupHeaderScroll();

    createWhatsAppButton();
  };

  return {
    init,
    closeMobileMenu
  };
})();

document.addEventListener(
  "DOMContentLoaded",
  HeaderFooter.init
);