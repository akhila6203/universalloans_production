document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     TEAM DATA
  ========================================================= */

  const teamMembers = [
    {
      name: "Binod Kumar Sahoo",
      role: "Business Head - Strategy",
      image: "assets/team/team4.jpg",
      text:
        "A management graduate and Certified Financial Planner with financial industry experience, Binod contributes to business strategy and the continued development of Universal Loans."
    },
    {
      name: "Nagaraju Muvva",
      role: "Head - Telesales and Operations",
      image: "assets/team/team5.jpg",
      text:
        "Nagaraju brings financial sector experience in sales and operations and supports the implementation of customer assistance and operational strategies."
    },
    {
      name: "Govinda Yakamb",
      role: "Head - Business Loan",
      image: "assets/team/team6.jpg",
      text:
        "Govinda leads the Business Loan function and assists with business finance requirements, customer coordination and sales development."
    },
    {
      name: "Niyaz Ahmed",
      role: "Head - Partner Distribution",
      image: "assets/team/team7.jpg",
      text:
        "Niyaz supports business development across Home Loans and Mortgage Loans while maintaining relationships between customers and financial service partners."
    },
    {
      name: "Mohd Yaseen",
      role: "Head - Project Finance",
      image: "assets/team/team8.jpg",
      text:
        "Mohd Yaseen brings banking and lending experience and supports project finance and eligible green-field project requirements."
    },
    {
      name: "Rajesh",
      role: "HR Manager",
      image: "assets/team/team9.jpg",
      text:
        "Rajesh supports people management, professional development and organisational coordination across the Universal Loans team."
    },
    {
      name: "Jaya K",
      role: "Strategic Advisor",
      image: "assets/team/team3.jpg",
      text:
        "Jaya is an experienced Chartered Accountant with knowledge across banking, project funding, taxation, debt syndication and financial advisory."
    },
    {
      name: "Nagalakshmi Talluri",
      role: "Branch Manager - Telesales",
      image: "assets/team/team2.jpg",
      text:
        "Nagalakshmi brings experience in team management, business development and client relationships and supports the telesales process."
    },
    {
      name: "Prashanthi",
      role: "Head - Operations",
      image: "assets/team/team1.jpg",
      text:
        "Prashanthi has experience in financial and insurance operations, underwriting, team handling and operational management."
    }
  ];

  /* =========================================================
     FINANCIAL PARTNER DATA
  ========================================================= */

  const financialPartners = [
    {
      name: "HDFC Bank",
      image: "assets/partners/hdfc.jpg"
    },
    {
      name: "ICICI Bank",
      image: "assets/partners/icici.jpg"
    },
    {
      name: "Axis Bank",
      image: "assets/partners/axis.jpg"
    },
    {
      name: "Standard Chartered Bank",
      image:
        "assets/partners/standard-chartered.jpg"
    },
    {
      name: "Kotak Mahindra Bank",
      image: "assets/partners/kotak.jpg"
    },
    {
      name: "IndusInd Bank",
      image: "assets/partners/indusind.jpg"
    },
    {
      name: "IDFC First Bank",
      image: "assets/partners/idfc-first.jpg"
    },
    {
      name: "Tata Capital",
      image: "assets/partners/tata-capital.jpg"
    },
    {
      name: "Bajaj Finserv",
      image: "assets/partners/bajaj-finserv.jpg"
    },
    {
      name: "Aditya Birla Capital",
      image: "assets/partners/aditya-birla.jpg"
    }
  ];

  /* =========================================================
     TEAM SLIDER ELEMENTS
  ========================================================= */

  const teamTrack =
    document.getElementById("teamTrack");

  const teamDots =
    document.getElementById("teamDots");

  const teamPrevious =
    document.getElementById("teamPrev");

  const teamNext =
    document.getElementById("teamNext");

  const teamSliderWrap =
    document.querySelector(
      ".about-team-slider-wrap"
    );

  let teamCardsPerView =
    getTeamCardsPerView();

  let teamCurrentIndex =
    teamCardsPerView;

  let teamAutoSlide = null;
  let teamTransitioning = false;

  /* =========================================================
     TEAM CARDS PER VIEW
  ========================================================= */

  function getTeamCardsPerView() {
    if (window.innerWidth <= 768) {
      return 1;
    }

    if (window.innerWidth <= 900) {
      return 2;
    }

    return 3;
  }

  /* =========================================================
     TEAM LOOP ITEMS
  ========================================================= */

  function getLoopTeamMembers() {
    const firstClones =
      teamMembers.slice(
        0,
        teamCardsPerView
      );

    const lastClones =
      teamMembers.slice(
        -teamCardsPerView
      );

    return [
      ...lastClones,
      ...teamMembers,
      ...firstClones
    ];
  }

  /* =========================================================
     CREATE TEAM CARD
  ========================================================= */

  function createTeamCard(member) {
    return `
      <article class="about-team-card">

        <div class="about-team-card-inner">

          <div class="about-team-photo-wrap">

            <img
              src="${member.image}"
              alt="${member.name}"
              class="about-team-photo"
              loading="lazy"
            />

          </div>

          <h3>
            ${member.name}
          </h3>

          <div class="about-team-role">
            ${member.role}
          </div>

          <p>
            ${member.text}
          </p>

        </div>

      </article>
    `;
  }

  /* =========================================================
     RENDER TEAM SLIDER
  ========================================================= */

  function renderTeamSlider() {
    if (!teamTrack || !teamDots) {
      return;
    }

    teamTrack.innerHTML =
      getLoopTeamMembers()
        .map(createTeamCard)
        .join("");

    renderTeamDots();
    updateTeamSlider(false);
  }

  /* =========================================================
     TEAM DOTS
  ========================================================= */

  function renderTeamDots() {
    if (!teamDots) {
      return;
    }

    teamDots.innerHTML = "";

    teamMembers.forEach(
      (_, index) => {
        const dot =
          document.createElement("button");

        dot.type = "button";

        dot.setAttribute(
          "aria-label",
          `Show team member ${index + 1}`
        );

        dot.addEventListener(
          "click",
          () => {
            if (teamTransitioning) {
              return;
            }

            teamCurrentIndex =
              index + teamCardsPerView;

            updateTeamSlider(true);
            restartTeamAutoSlide();
          }
        );

        teamDots.appendChild(dot);
      }
    );
  }

  function getRealTeamIndex() {
    let realIndex =
      (
        teamCurrentIndex -
        teamCardsPerView
      ) % teamMembers.length;

    if (realIndex < 0) {
      realIndex +=
        teamMembers.length;
    }

    return realIndex;
  }

  function updateTeamDots() {
    if (!teamDots) {
      return;
    }

    const realIndex =
      getRealTeamIndex();

    Array.from(
      teamDots.children
    ).forEach((dot, index) => {
      dot.classList.toggle(
        "active",
        index === realIndex
      );
    });
  }

  /* =========================================================
     UPDATE TEAM SLIDER
  ========================================================= */

  function updateTeamSlider(
    animate = true
  ) {
    if (!teamTrack) {
      return;
    }

    const cardWidth =
      100 / teamCardsPerView;

    teamTrack.style.transition =
      animate
        ? "transform 700ms ease-in-out"
        : "none";

    teamTrack.style.transform =
      `translateX(-${
        teamCurrentIndex * cardWidth
      }%)`;

    teamTransitioning = animate;

    updateTeamDots();
  }

  function showNextTeam() {
    if (teamTransitioning) {
      return;
    }

    teamCurrentIndex += 1;

    updateTeamSlider(true);
  }

  function showPreviousTeam() {
    if (teamTransitioning) {
      return;
    }

    teamCurrentIndex -= 1;

    updateTeamSlider(true);
  }

  /* =========================================================
     TEAM AUTO SLIDE
  ========================================================= */

  function stopTeamAutoSlide() {
    if (!teamAutoSlide) {
      return;
    }

    window.clearInterval(
      teamAutoSlide
    );

    teamAutoSlide = null;
  }

  function startTeamAutoSlide() {
    stopTeamAutoSlide();

    teamAutoSlide =
      window.setInterval(
        showNextTeam,
        4500
      );
  }

  function restartTeamAutoSlide() {
    startTeamAutoSlide();
  }

  /* =========================================================
     INITIALISE TEAM SLIDER
  ========================================================= */

  if (
    teamTrack &&
    teamDots &&
    teamPrevious &&
    teamNext
  ) {
    teamTrack.addEventListener(
      "transitionend",
      () => {
        teamTransitioning = false;

        if (
          teamCurrentIndex >=
          teamMembers.length +
          teamCardsPerView
        ) {
          teamCurrentIndex =
            teamCardsPerView;

          updateTeamSlider(false);
        }

        if (
          teamCurrentIndex <
          teamCardsPerView
        ) {
          teamCurrentIndex =
            teamMembers.length +
            teamCardsPerView -
            1;

          updateTeamSlider(false);
        }
      }
    );

    teamNext.addEventListener(
      "click",
      () => {
        showNextTeam();
        restartTeamAutoSlide();
      }
    );

    teamPrevious.addEventListener(
      "click",
      () => {
        showPreviousTeam();
        restartTeamAutoSlide();
      }
    );

    if (teamSliderWrap) {
      teamSliderWrap.addEventListener(
        "mouseenter",
        stopTeamAutoSlide
      );

      teamSliderWrap.addEventListener(
        "mouseleave",
        startTeamAutoSlide
      );

      teamSliderWrap.addEventListener(
        "focusin",
        stopTeamAutoSlide
      );

      teamSliderWrap.addEventListener(
        "focusout",
        startTeamAutoSlide
      );
    }

    renderTeamSlider();
    startTeamAutoSlide();
  }

 /* =========================================================
   PARTNER SLIDER ELEMENTS
========================================================= */

const partnerTrack =
  document.getElementById("partnerTrack");

const partnerDots =
  document.getElementById("partnerDots");

const partnerPrevious =
  document.getElementById("partnerPrev");

const partnerNext =
  document.getElementById("partnerNext");

const partnerSliderCard =
  document.querySelector(
    ".about-partner-slider-card"
  );

let partnerCardsPerView =
  getPartnerCardsPerView();

let partnerCurrentIndex =
  partnerCardsPerView;

let partnerAutoSlide = null;
let partnerTransitioning = false;

/* =========================================================
   PARTNER CARDS PER VIEW
========================================================= */

function getPartnerCardsPerView() {
  if (window.innerWidth <= 520) {
    return 1;
  }

  if (window.innerWidth <= 768) {
    return 2;
  }

  if (window.innerWidth <= 1050) {
    return 4;
  }

  return 5;
}

/* =========================================================
   PARTNER LOOP ITEMS
========================================================= */

function getLoopFinancialPartners() {
  const firstClones =
    financialPartners.slice(
      0,
      partnerCardsPerView
    );

  const lastClones =
    financialPartners.slice(
      -partnerCardsPerView
    );

  return [
    ...lastClones,
    ...financialPartners,
    ...firstClones
  ];
}

/* =========================================================
   CREATE PARTNER ITEM
========================================================= */

function createPartnerItem(partner) {
  return `
    <div class="about-partner-item">

      <div class="about-partner-item-inner">

        <img
          src="${partner.image}"
          alt="${partner.name}"
          loading="lazy"
        />

      </div>

    </div>
  `;
}

/* =========================================================
   RENDER PARTNERS
========================================================= */

function renderPartners() {
  if (!partnerTrack || !partnerDots) {
    return;
  }

  partnerTrack.innerHTML =
    getLoopFinancialPartners()
      .map(createPartnerItem)
      .join("");

  createPartnerDots();
  updatePartnerSlider(false);
}

/* =========================================================
   PARTNER DOTS
========================================================= */

function createPartnerDots() {
  if (!partnerDots) {
    return;
  }

  partnerDots.innerHTML = "";

  financialPartners.forEach(
    (_, index) => {
      const dot =
        document.createElement("button");

      dot.type = "button";

      dot.setAttribute(
        "aria-label",
        `Show financial partner ${
          index + 1
        }`
      );

      dot.addEventListener(
        "click",
        () => {
          if (partnerTransitioning) {
            return;
          }

          partnerCurrentIndex =
            index +
            partnerCardsPerView;

          updatePartnerSlider(true);
          restartPartnerAutoSlide();
        }
      );

      partnerDots.appendChild(dot);
    }
  );
}

function getRealPartnerIndex() {
  let realIndex =
    (
      partnerCurrentIndex -
      partnerCardsPerView
    ) % financialPartners.length;

  if (realIndex < 0) {
    realIndex +=
      financialPartners.length;
  }

  return realIndex;
}

function updatePartnerDots() {
  if (!partnerDots) {
    return;
  }

  const realIndex =
    getRealPartnerIndex();

  Array.from(
    partnerDots.children
  ).forEach((dot, index) => {
    dot.classList.toggle(
      "active",
      index === realIndex
    );
  });
}

/* =========================================================
   UPDATE PARTNER SLIDER
========================================================= */

function updatePartnerSlider(
  animate = true
) {
  if (!partnerTrack) {
    return;
  }

  const itemWidth =
    100 / partnerCardsPerView;

  partnerTrack.style.transition =
    animate
      ? "transform 650ms ease-in-out"
      : "none";

  partnerTrack.style.transform =
    `translateX(-${
      partnerCurrentIndex *
      itemWidth
    }%)`;

  partnerTransitioning = animate;

  updatePartnerDots();
}

/* =========================================================
   NEXT / PREVIOUS ONE ITEM
========================================================= */

function showNextPartners() {
  if (partnerTransitioning) {
    return;
  }

  partnerCurrentIndex += 1;

  updatePartnerSlider(true);
}

function showPreviousPartners() {
  if (partnerTransitioning) {
    return;
  }

  partnerCurrentIndex -= 1;

  updatePartnerSlider(true);
}

/* =========================================================
   PARTNER AUTO SLIDE
========================================================= */

function stopPartnerAutoSlide() {
  if (!partnerAutoSlide) {
    return;
  }

  window.clearInterval(
    partnerAutoSlide
  );

  partnerAutoSlide = null;
}

function startPartnerAutoSlide() {
  stopPartnerAutoSlide();

  partnerAutoSlide =
    window.setInterval(
      showNextPartners,
      4000
    );
}

function restartPartnerAutoSlide() {
  startPartnerAutoSlide();
}

/* =========================================================
   INITIALISE PARTNER SLIDER
========================================================= */

if (
  partnerTrack &&
  partnerDots &&
  partnerPrevious &&
  partnerNext
) {
  partnerTrack.addEventListener(
    "transitionend",
    () => {
      partnerTransitioning = false;

      if (
        partnerCurrentIndex >=
        financialPartners.length +
        partnerCardsPerView
      ) {
        partnerCurrentIndex =
          partnerCardsPerView;

        updatePartnerSlider(false);
      }

      if (
        partnerCurrentIndex <
        partnerCardsPerView
      ) {
        partnerCurrentIndex =
          financialPartners.length +
          partnerCardsPerView -
          1;

        updatePartnerSlider(false);
      }
    }
  );

  partnerNext.addEventListener(
    "click",
    () => {
      showNextPartners();
      restartPartnerAutoSlide();
    }
  );

  partnerPrevious.addEventListener(
    "click",
    () => {
      showPreviousPartners();
      restartPartnerAutoSlide();
    }
  );

  if (partnerSliderCard) {
    partnerSliderCard.addEventListener(
      "mouseenter",
      stopPartnerAutoSlide
    );

    partnerSliderCard.addEventListener(
      "mouseleave",
      startPartnerAutoSlide
    );

    partnerSliderCard.addEventListener(
      "focusin",
      stopPartnerAutoSlide
    );

    partnerSliderCard.addEventListener(
      "focusout",
      startPartnerAutoSlide
    );
  }

  renderPartners();
  startPartnerAutoSlide();
}
  /* =========================================================
     REVEAL ANIMATION
  ========================================================= */

  const revealElements =
    document.querySelectorAll(
      ".about-reveal"
    );

  if (
    "IntersectionObserver" in window
  ) {
    const revealObserver =
      new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add(
              "about-visible"
            );

            revealObserver.unobserve(
              entry.target
            );
          });
        },
        {
          threshold: 0.13
        }
      );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add(
        "about-visible"
      );
    });
  }

  /* =========================================================
     STAT COUNTER
  ========================================================= */

  const statValues =
    document.querySelectorAll(
      ".about-stat-value"
    );

  let countersStarted = false;

  function startCounters() {
    if (countersStarted) {
      return;
    }

    countersStarted = true;

    statValues.forEach(counter => {
      const target =
        Number(
          counter.dataset.target || 0
        );

      const suffix =
        counter.dataset.suffix || "";

      const duration = 1500;

      const startTime =
        performance.now();

      function updateCounter(
        currentTime
      ) {
        const elapsed =
          currentTime - startTime;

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
          Math.floor(
            target * easedProgress
          );

        counter.textContent =
          `${currentValue}${suffix}`;

        if (progress < 1) {
          window.requestAnimationFrame(
            updateCounter
          );
        } else {
          counter.textContent =
            `${target}${suffix}`;
        }
      }

      window.requestAnimationFrame(
        updateCounter
      );
    });
  }

  const statsSection =
    document.querySelector(
      ".about-stats-section"
    );

  if (
    statsSection &&
    "IntersectionObserver" in window
  ) {
    const statsObserver =
      new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) {
              return;
            }

            startCounters();

            statsObserver.unobserve(
              entry.target
            );
          });
        },
        {
          threshold: 0.25
        }
      );

    statsObserver.observe(statsSection);
  } else {
    startCounters();
  }

  /* =========================================================
     RESPONSIVE SLIDER UPDATE
  ========================================================= */

  let resizeTimer;

  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(
        resizeTimer
      );

      resizeTimer =
        window.setTimeout(
          () => {
            const newTeamCardsPerView =
              getTeamCardsPerView();

            if (
              newTeamCardsPerView !==
              teamCardsPerView
            ) {
              teamCardsPerView =
                newTeamCardsPerView;

              teamCurrentIndex =
                teamCardsPerView;

              teamTransitioning =
                false;

              renderTeamSlider();
              restartTeamAutoSlide();
            }

            const newPartnerCardsPerView =
              getPartnerCardsPerView();

            if (
              newPartnerCardsPerView !==
              partnerCardsPerView
            ) {
              partnerCardsPerView =
                newPartnerCardsPerView;

              partnerCurrentIndex = 0;

              renderPartners();
              restartPartnerAutoSlide();
            }
          },
          180
        );
    }
  );

  /* =========================================================
     STOP SLIDERS WHEN TAB IS HIDDEN
  ========================================================= */

  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        stopTeamAutoSlide();
        stopPartnerAutoSlide();
      } else {
        startTeamAutoSlide();
        startPartnerAutoSlide();
      }
    }
  );
});