(() => {
  "use strict";

  /* ------------------------------------------------------------------
         1. Daylight / Twilight Theme Toggle (native data-bs-theme)
         ------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-bs-theme", theme);
    const isDark = theme === "dark";
    themeIcon.className = isDark ? "bi bi-sun" : "bi bi-moon-stars";
    themeLabel.textContent = isDark ? "Daylight" : "Twilight";
  }

  const savedTheme = localStorage.getItem("aurelia-theme") || "dark";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-bs-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("aurelia-theme", next);
    applyTheme(next);
  });

  /* ------------------------------------------------------------------
         2. Live Microclimate Telemetry & Scroll Reveal
         ------------------------------------------------------------------ */
  const liveTimestamp = document.getElementById("liveTimestamp");
  const metricTemp = document.getElementById("metricTemp");
  const metricHumidity = document.getElementById("metricHumidity");
  const metricMist = document.getElementById("metricMist");
  const metricLight = document.getElementById("metricLight");

  function updateTelemetry() {
    const now = new Date();
    if (liveTimestamp) {
      liveTimestamp.textContent = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (metricTemp)
      metricTemp.textContent = (21.1 + Math.random() * 0.8).toFixed(1) + "°";
    if (metricHumidity)
      metricHumidity.textContent = 66 + Math.floor(Math.random() * 5) + "%";
    if (metricMist)
      metricMist.textContent = 12 + Math.floor(Math.random() * 5) + "m";
    if (metricLight)
      metricLight.textContent = (4.5 + Math.random() * 0.7).toFixed(1) + " klx";
  }
  updateTelemetry();
  setInterval(updateTelemetry, 5000);

  // IntersectionObserver for smooth scroll reveals
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ------------------------------------------------------------------
         3. Pavilion Filter Tabs & Botanical Dossier Modal
         ------------------------------------------------------------------ */
  document
    .querySelectorAll("#pavilionFilterTabs [data-filter]")
    .forEach((tab) => {
      tab.addEventListener("click", () => {
        document
          .querySelectorAll("#pavilionFilterTabs .nav-link")
          .forEach((t) => {
            t.classList.remove("active");
            t.setAttribute("aria-selected", "false");
          });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const filter = tab.getAttribute("data-filter");
        document.querySelectorAll(".pavilion-col").forEach((col) => {
          const match =
            filter === "all" || col.getAttribute("data-category") === filter;
          col.classList.toggle("d-none", !match);
        });
      });
    });

  const dossiers = {
    cloud: {
      wing: "Wing I • Mist Microclimate",
      title: "Cloud Forest",
      desc: "A cool, suspended canopy replicating equatorial montane cloud belts with ultra-fine misting every 14 minutes and mossy basalt walkways.",
      temp: "18.5°C",
      humidity: "82%",
      light: "3.4 klx",
      species: [
        "Cyathea cooperi (Australian Tree Fern)",
        "Monstera obliqua (Cloud Vine)",
        "Masdevallia veitchiana (Highland Orchid)",
      ],
      tip: "Arrive during 07:30 Quiet Entry to watch morning mist drift across the upper steel truss.",
    },
    alpine: {
      wing: "Wing II • Mineral Microclimate",
      title: "Alpine Stone",
      desc: "Hand-laid limestone terraces cooled by subterranean air channels, showcasing slow-growing dwarf conifers and delicate cushion flora.",
      temp: "14.2°C",
      humidity: "44%",
      light: "6.2 klx",
      species: [
        "Pinus mugo (Dwarf Mountain Pine)",
        "Leontopodium alpinum (Edelweiss)",
        "Saxifraga oppositifolia (Purple Saxifrage)",
      ],
      tip: "Midday light brings out the crispest shadows across the mineral terrace.",
    },
    citrus: {
      wing: "Wing III • Warmth Microclimate",
      title: "Citrus Orangery",
      desc: "A sun-drenched southern hall lined with hand-thrown terracotta urns filled with fragrant bergamot, bitter orange, and climbing jasmine.",
      temp: "23.8°C",
      humidity: "58%",
      light: "7.1 klx",
      species: [
        "Citrus bergamia (Calabrian Bergamot)",
        "Citrus aurantium (Bitter Orange)",
        "Jasminum officinale (Poet’s Jasmine)",
      ],
      tip: "Fragrance peaks in late afternoon as the glass warms the canopy.",
    },
  };

  const dossierModalEl = document.getElementById("dossierModal");
  const dossierModal = dossierModalEl
    ? new bootstrap.Modal(dossierModalEl)
    : null;
  document.querySelectorAll("[data-dossier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = dossiers[btn.getAttribute("data-dossier")];
      if (!data || !dossierModal) return;
      document.getElementById("dossierWing").textContent = data.wing;
      document.getElementById("dossierModalLabel").textContent = data.title;
      document.getElementById("dossierDesc").textContent = data.desc;
      document.getElementById("dossierTemp").textContent = data.temp;
      document.getElementById("dossierHumidity").textContent = data.humidity;
      document.getElementById("dossierLight").textContent = data.light;
      document.getElementById("dossierTip").textContent = data.tip;
      const list = document.getElementById("dossierSpecies");
      list.innerHTML = data.species
        .map(
          (s) =>
            `<li class="small text-muted-aurelia mb-1"><i class="bi bi-flower1 me-2" style="color: var(--aurelia-accent);"></i>${s}</li>`,
        )
        .join("");
      dossierModal.show();
    });
  });

  /* ------------------------------------------------------------------
         4. Static General Admission Calculator & GitHub Redirect
         ------------------------------------------------------------------ */
  const state = {
    tierName: "General Admission",
    adultPrice: 24,
    studentPrice: 16,
    adults: 2,
    students: 0,
    children: 0,
    audio: false,
    slotBaseSpots: 14,
  };

  const visitDateInput = document.getElementById("visitDate");
  if (visitDateInput) {
    const tomorrow = new Date(Date.now() + 86400000)
      .toISOString()
      .split("T")[0];
    visitDateInput.value = tomorrow;
  }

  const els = {
    adultCount: document.getElementById("adultCount"),
    studentCount: document.getElementById("studentCount"),
    childCount: document.getElementById("childCount"),
    adultPriceLabel: document.getElementById("adultPriceLabel"),
    guestSummaryLabel: document.getElementById("guestSummaryLabel"),
    ticketSubtotal: document.getElementById("ticketSubtotal"),
    audioTotal: document.getElementById("audioTotal"),
    feeTotal: document.getElementById("feeTotal"),
    summaryTotal: document.getElementById("summaryTotal"),
    spotsRemaining: document.getElementById("spotsRemaining"),
    audioToggle: document.getElementById("audioTourToggle"),
  };

  function recalculate() {
    const totalGuests = state.adults + state.students + state.children;
    const ticketSum =
      state.adults * state.adultPrice + state.students * state.studentPrice;
    const audioSum = state.audio ? totalGuests * 6 : 0;
    const feeSum = state.adults * 2;
    const grandTotal = ticketSum + audioSum + feeSum;
    const spotsLeft = Math.max(0, state.slotBaseSpots - totalGuests);

    if (els.adultCount) els.adultCount.textContent = state.adults;
    if (els.studentCount) els.studentCount.textContent = state.students;
    if (els.childCount) els.childCount.textContent = state.children;
    if (els.adultPriceLabel)
      els.adultPriceLabel.textContent = `$${state.adultPrice} each • +$2 preservation fee`;
    if (els.guestSummaryLabel)
      els.guestSummaryLabel.textContent = `${totalGuests} ${totalGuests === 1 ? "guest" : "guests"} • Ticket subtotal`;
    if (els.ticketSubtotal) els.ticketSubtotal.textContent = `$${ticketSum}`;
    if (els.audioTotal) els.audioTotal.textContent = `$${audioSum}`;
    if (els.feeTotal) els.feeTotal.textContent = `$${feeSum}`;
    if (els.summaryTotal) els.summaryTotal.textContent = `$${grandTotal}`;
    if (els.spotsRemaining)
      els.spotsRemaining.textContent = `${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} remaining`;
  }

  function setActiveTier(tierName, price) {
    state.tierName = tierName;
    state.adultPrice = Number(price);
    document.querySelectorAll("#tierSelectGroup .slot-btn").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-tier") === tierName,
      );
    });
    recalculate();
  }

  // Drawer tier pills
  document.querySelectorAll("#tierSelectGroup .slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTier(
        btn.getAttribute("data-tier"),
        btn.getAttribute("data-tier-price"),
      );
    });
  });

  // Admission section cards pre-select tier
  document.querySelectorAll(".select-tier-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTier(
        btn.getAttribute("data-tier"),
        btn.getAttribute("data-tier-price"),
      );
    });
  });

  // Timed entry slots
  document.querySelectorAll("#timeSlotGroup .slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll("#timeSlotGroup .slot-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.slotBaseSpots = Number(btn.getAttribute("data-spots") || 14);
      recalculate();
    });
  });

  // Guest steppers
  document.getElementById("adultMinus")?.addEventListener("click", () => {
    state.adults = Math.max(1, state.adults - 1);
    recalculate();
  });
  document.getElementById("adultPlus")?.addEventListener("click", () => {
    state.adults = Math.min(12, state.adults + 1);
    recalculate();
  });
  document.getElementById("studentMinus")?.addEventListener("click", () => {
    state.students = Math.max(0, state.students - 1);
    recalculate();
  });
  document.getElementById("studentPlus")?.addEventListener("click", () => {
    state.students = Math.min(12, state.students + 1);
    recalculate();
  });
  document.getElementById("childMinus")?.addEventListener("click", () => {
    state.children = Math.max(0, state.children - 1);
    recalculate();
  });
  document.getElementById("childPlus")?.addEventListener("click", () => {
    state.children = Math.min(12, state.children + 1);
    recalculate();
  });
  els.audioToggle?.addEventListener("change", (e) => {
    state.audio = e.target.checked;
    recalculate();
  });

  recalculate();

  // Final Reserve Pass -> Toast + GitHub redirect
  const reservationForm = document.getElementById("reservationForm");
  const toastEl = document.getElementById("reservationToast");
  const toastMsg = document.getElementById("toastMessage");
  const reservationToast = toastEl
    ? new bootstrap.Toast(toastEl, { delay: 4000 })
    : null;

  reservationForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (toastMsg) {
      toastMsg.textContent = `Opening GitHub profile to complete your ${state.tierName} reservation…`;
    }
    reservationToast?.show();
    window.open("https://github.com/mrx12dev", "_blank", "noopener,noreferrer");
  });

  /* ------------------------------------------------------------------
         5. Newsletter & Back to Top
         ------------------------------------------------------------------ */
  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail");
    if (email && email.checkValidity()) {
      document.getElementById("newsletterConfirm")?.classList.remove("d-none");
      email.value = "";
    }
  });

  document.getElementById("backToTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
