(function () {
  "use strict";

  const STORAGE_KEY = "forma_tma_demo_state_v1";
  const MAX_STAMPS = 6;
  const TIME_SLOTS = ["10:00", "11:30", "13:00", "15:00", "17:30", "19:00"];
  const CATEGORIES = ["Все", "Стрижка", "Борода", "Комплекс", "Уход"];

  const SERVICES = [
    {
      id: "haircut-classic",
      category: "Стрижка",
      name: "Мужская стрижка",
      desc: "Мытьё головы, форма под тип лица, укладка матовой глиной.",
      price: 1800,
      duration: 45,
      tag: "Хит"
    },
    {
      id: "haircut-fade",
      category: "Стрижка",
      name: "Стрижка машинкой и фейд",
      desc: "Плавный переход с нуля, окантовка шейвером и стайлинг.",
      price: 1400,
      duration: 35,
      tag: ""
    },
    {
      id: "beard-trim",
      category: "Борода",
      name: "Моделирование бороды",
      desc: "Чёткий контур опасной бритвой, горячее полотенце и масло.",
      price: 1200,
      duration: 30,
      tag: ""
    },
    {
      id: "beard-royal",
      category: "Борода",
      name: "Королевское бритьё",
      desc: "Два компресса, мягкая пена, гладкое бритьё и успокаивающий бальзам.",
      price: 1500,
      duration: 40,
      tag: ""
    },
    {
      id: "combo-signature",
      category: "Комплекс",
      name: "Стрижка и борода",
      desc: "Полная работа над образом за один визит со скидкой комплекса.",
      price: 2700,
      duration: 75,
      tag: "Выгодно"
    },
    {
      id: "combo-refresh",
      category: "Комплекс",
      name: "Тонирование и стрижка",
      desc: "Мягкий камуфляж седины без эффекта краски плюс укладка.",
      price: 2900,
      duration: 65,
      tag: ""
    },
    {
      id: "care-scalp",
      category: "Уход",
      name: "Спа-уход для кожи головы",
      desc: "Пилинг, сыворотка против сухости и расслабляющий массаж.",
      price: 1100,
      duration: 25,
      tag: ""
    },
    {
      id: "care-wax",
      category: "Уход",
      name: "Воск и чёрная маска",
      desc: "Очищение пор и аккуратное удаление волос воском по зонам.",
      price: 900,
      duration: 20,
      tag: ""
    }
  ];

  const MASTERS = [
    {
      id: "artem",
      name: "Артём Соколов",
      role: "Классика и удлинённые формы",
      experience: "6 лет",
      initials: "АС",
      busyPattern: {
        0: ["11:30", "17:30"],
        1: ["10:00", "15:00"],
        2: ["13:00"],
        3: ["10:00", "19:00"],
        4: ["15:00"],
        5: ["11:30", "13:00"],
        6: ["17:30"]
      }
    },
    {
      id: "denis",
      name: "Денис Крылов",
      role: "Фейд, короткие формы и борода",
      experience: "4 года",
      initials: "ДК",
      busyPattern: {
        0: ["10:00", "15:00", "19:00"],
        1: ["11:30"],
        2: ["17:30"],
        3: ["13:00", "15:00"],
        4: ["10:00"],
        5: ["19:00"],
        6: ["11:30", "15:00"]
      }
    },
    {
      id: "timur",
      name: "Тимур Сафин",
      role: "Старший мастер, сложные стрижки",
      experience: "8 лет",
      initials: "ТС",
      busyPattern: {
        0: ["13:00", "15:00"],
        1: ["17:30", "19:00"],
        2: ["10:00", "11:30"],
        3: ["17:30"],
        4: ["11:30", "13:00"],
        5: ["10:00", "15:00"],
        6: ["13:00"]
      }
    }
  ];

  const DOW_SHORT = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  const MONTHS_SHORT = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

  function buildUpcomingDates() {
    const list = [];
    const base = new Date();
    base.setHours(12, 0, 0, 0);
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(base.getTime());
      d.setDate(base.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      list.push({
        index: i,
        iso,
        dow: i === 0 ? "Сег" : DOW_SHORT[d.getDay()],
        day: String(d.getDate()),
        month: MONTHS_SHORT[d.getMonth()],
        label: `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`
      });
    }
    return list;
  }

  const DATES = buildUpcomingDates();

  function formatRub(amount) {
    return `${amount.toLocaleString("ru-RU")} ₽`;
  }

  function pluralize(count, one, few, many) {
    const n = Math.abs(count) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  function createSeedState() {
    return {
      loyaltyStamps: 4,
      bookings: [
        {
          id: "demo-seed-1",
          serviceIds: ["haircut-classic"],
          serviceNames: ["Мужская стрижка"],
          masterId: "artem",
          masterName: "Артём Соколов",
          dateIso: DATES[1].iso,
          dateLabel: DATES[1].label,
          time: "15:00",
          totalPrice: 1800,
          totalDuration: 45,
          clientName: "Михаил",
          clientPhone: "+7 916 400-22-18",
          comment: "Демо-визит для примера переноса",
          isDemo: true,
          createdAt: new Date().toISOString()
        }
      ]
    };
  }

  function loadPersistedState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.bookings)) return createSeedState();
      return {
        loyaltyStamps: typeof parsed.loyaltyStamps === "number" ? parsed.loyaltyStamps : 4,
        bookings: parsed.bookings
      };
    } catch (err) {
      console.warn("Не удалось прочитать localStorage, используем демо-данные:", err);
      return createSeedState();
    }
  }

  function savePersistedState(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn("Не удалось сохранить состояние в localStorage:", err);
    }
  }

  const persisted = loadPersistedState();

  const uiState = {
    activeTab: "services",
    activeCategory: "Все",
    selectedServiceIds: ["haircut-classic"],
    selectedMasterId: "artem",
    selectedDateIso: DATES[0].iso,
    selectedTime: "",
    editingBookingId: null,
    pendingCancelId: null,
    lastSentPayload: null
  };

  /* DOM Cache */
  const els = {
    navButtons: Array.from(document.querySelectorAll(".tma-nav__btn")),
    panels: {
      services: document.getElementById("panel-services"),
      booking: document.getElementById("panel-booking"),
      account: document.getElementById("panel-account")
    },
    categoryStrip: document.getElementById("categoryStrip"),
    serviceList: document.getElementById("serviceList"),
    servicesCountLabel: document.getElementById("servicesCountLabel"),
    cartBar: document.getElementById("cartBar"),
    cartPrice: document.getElementById("cartPrice"),
    cartDetail: document.getElementById("cartDetail"),
    goToBookingBtn: document.getElementById("goToBookingBtn"),
    changeServicesBtn: document.getElementById("changeServicesBtn"),
    recapItems: document.getElementById("recapItems"),
    recapTotals: document.getElementById("recapTotals"),
    editBanner: document.getElementById("editBanner"),
    editBannerText: document.getElementById("editBannerText"),
    cancelEditBtn: document.getElementById("cancelEditBtn"),
    masterList: document.getElementById("masterList"),
    dateStrip: document.getElementById("dateStrip"),
    slotGrid: document.getElementById("slotGrid"),
    freeSlotsCount: document.getElementById("freeSlotsCount"),
    bookingForm: document.getElementById("bookingForm"),
    clientName: document.getElementById("clientName"),
    clientPhone: document.getElementById("clientPhone"),
    clientComment: document.getElementById("clientComment"),
    bookingError: document.getElementById("bookingError"),
    submitBookingBtn: document.getElementById("submitBookingBtn"),
    confirmCard: document.getElementById("confirmCard"),
    confirmTitle: document.getElementById("confirmTitle"),
    confirmText: document.getElementById("confirmText"),
    goToAccountBtn: document.getElementById("goToAccountBtn"),
    toggleMobileJsonBtn: document.getElementById("toggleMobileJsonBtn"),
    mobilePayloadBox: document.getElementById("mobilePayloadBox"),
    mobilePayloadPre: document.getElementById("mobilePayloadPre"),
    desktopPayloadPre: document.getElementById("desktopPayloadPre"),
    payloadStateLabel: document.getElementById("payloadStateLabel"),
    copyPayloadBtn: document.getElementById("copyPayloadBtn"),
    stampsGrid: document.getElementById("stampsGrid"),
    loyaltyHeadline: document.getElementById("loyaltyHeadline"),
    loyaltyBadge: document.getElementById("loyaltyBadge"),
    loyaltySubtext: document.getElementById("loyaltySubtext"),
    redeemBtn: document.getElementById("redeemBtn"),
    bookingList: document.getElementById("bookingList"),
    accountCountLabel: document.getElementById("accountCountLabel"),
    navAccountBadge: document.getElementById("navAccountBadge"),
    tmaViewport: document.getElementById("tmaViewport"),
    faqAccordion: document.getElementById("faqAccordion")
  };

  function getSelectedServices() {
    return SERVICES.filter((s) => uiState.selectedServiceIds.includes(s.id));
  }

  function getTotals() {
    const chosen = getSelectedServices();
    const price = chosen.reduce((sum, s) => sum + s.price, 0);
    const duration = chosen.reduce((sum, s) => sum + s.duration, 0);
    return { chosen, price, duration };
  }

  function getBusySlots(masterId, dateIso) {
    const master = MASTERS.find((m) => m.id === masterId) || MASTERS[0];
    const dateObj = DATES.find((d) => d.iso === dateIso) || DATES[0];
    const patternBusy = (master.busyPattern && master.busyPattern[dateObj.index]) || [];
    const bookedBusy = persisted.bookings
      .filter(
        (b) =>
          b.id !== uiState.editingBookingId &&
          b.masterId === master.id &&
          b.dateIso === dateObj.iso
      )
      .map((b) => b.time);
    return new Set([...patternBusy, ...bookedBusy]);
  }

  function buildPayload(sourceBooking) {
    if (sourceBooking) {
      return {
        event: uiState.editingBookingId ? "booking_rescheduled" : "booking_created",
        source: "telegram_mini_app",
        demo: true,
        booking_id: sourceBooking.id,
        master: { id: sourceBooking.masterId, name: sourceBooking.masterName },
        date: sourceBooking.dateIso,
        time: sourceBooking.time,
        services: sourceBooking.serviceNames,
        total_price_rub: sourceBooking.totalPrice,
        total_duration_min: sourceBooking.totalDuration,
        client: {
          name: sourceBooking.clientName,
          phone: sourceBooking.clientPhone,
          comment: sourceBooking.comment || null
        },
        loyalty_stamps: persisted.loyaltyStamps
      };
    }

    const { chosen, price, duration } = getTotals();
    const master = MASTERS.find((m) => m.id === uiState.selectedMasterId) || MASTERS[0];
    return {
      event: uiState.editingBookingId ? "booking_reschedule_draft" : "booking_draft",
      source: "telegram_mini_app",
      demo: true,
      master: { id: master.id, name: master.name },
      date: uiState.selectedDateIso,
      time: uiState.selectedTime || "не выбрано",
      services: chosen.map((s) => s.name),
      total_price_rub: price,
      total_duration_min: duration,
      client: {
        name: els.clientName.value.trim() || "—",
        phone: els.clientPhone.value.trim() || "—",
        comment: els.clientComment.value.trim() || null
      },
      loyalty_stamps: persisted.loyaltyStamps
    };
  }

  function updatePayloadPreview() {
    const payload = uiState.lastSentPayload || buildPayload(null);
    const formatted = JSON.stringify(payload, null, 2);
    els.desktopPayloadPre.textContent = formatted;
    els.mobilePayloadPre.textContent = formatted;
    els.payloadStateLabel.textContent = uiState.lastSentPayload ? "Отправлено в бот" : "Черновик";
  }

  function setActiveTab(tabName) {
    uiState.activeTab = tabName;
    els.navButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("tma-nav__btn--active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    Object.entries(els.panels).forEach(([key, panel]) => {
      panel.classList.toggle("tma-panel--active", key === tabName);
    });

    updateCartBarVisibility();
    if (window.innerWidth > 860 && els.tmaViewport) {
      els.tmaViewport.scrollTop = 0;
    } else if (window.innerWidth <= 860) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function updateCartBarVisibility() {
    const { chosen, price, duration } = getTotals();
    const shouldShow = uiState.activeTab === "services" && chosen.length > 0;
    els.cartBar.classList.toggle("cart-bar--hidden", !shouldShow);
    els.cartPrice.textContent = formatRub(price);
    els.cartDetail.textContent = `${chosen.length} ${pluralize(chosen.length, "услуга", "услуги", "услуг")} · ${duration} мин`;
  }

  function renderCategories() {
    els.categoryStrip.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `category-pill${uiState.activeCategory === cat ? " category-pill--active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(uiState.activeCategory === cat));
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        uiState.activeCategory = cat;
        renderCategories();
        renderServices();
      });
      els.categoryStrip.appendChild(btn);
    });
  }

  function renderServices() {
    const filtered =
      uiState.activeCategory === "Все"
        ? SERVICES
        : SERVICES.filter((s) => s.category === uiState.activeCategory);

    els.servicesCountLabel.textContent = `${filtered.length} ${pluralize(filtered.length, "позиция", "позиции", "позиций")}`;
    els.serviceList.innerHTML = "";

    filtered.forEach((service) => {
      const selected = uiState.selectedServiceIds.includes(service.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `service-card${selected ? " service-card--selected" : ""}`;
      card.setAttribute("aria-pressed", String(selected));

      const tagHtml = service.tag ? `<span class="service-card__tag">${service.tag}</span>` : "";
      card.innerHTML = `
        <span class="service-card__body">
          <span class="service-card__top">
            <span class="service-card__name">${service.name}</span>
            ${tagHtml}
          </span>
          <p class="service-card__desc">${service.desc}</p>
          <span class="service-card__foot">
            <span class="service-card__price">${formatRub(service.price)}</span>
            <span class="service-card__duration">${service.duration} мин</span>
          </span>
        </span>
        <span class="service-card__check" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </span>
      `;

      card.addEventListener("click", () => {
        if (uiState.selectedServiceIds.includes(service.id)) {
          uiState.selectedServiceIds = uiState.selectedServiceIds.filter((id) => id !== service.id);
        } else {
          uiState.selectedServiceIds = [...uiState.selectedServiceIds, service.id];
        }
        uiState.lastSentPayload = null;
        renderServices();
        renderRecap();
        updateCartBarVisibility();
        updatePayloadPreview();
      });

      els.serviceList.appendChild(card);
    });
  }

  function renderRecap() {
    const { chosen, price, duration } = getTotals();
    if (chosen.length === 0) {
      els.recapItems.textContent = "Выберите хотя бы одну услугу";
      els.recapTotals.textContent = "0 ₽ · 0 мин";
    } else {
      els.recapItems.textContent = chosen.map((s) => s.name).join(", ");
      els.recapTotals.textContent = `${formatRub(price)} · ${duration} мин`;
    }

    if (uiState.editingBookingId) {
      els.editBanner.classList.remove("edit-banner--hidden");
      els.editBannerText.textContent = "Режим переноса записи";
      els.submitBookingBtn.textContent = "Сохранить новое время";
    } else {
      els.editBanner.classList.add("edit-banner--hidden");
      els.submitBookingBtn.textContent = "Подтвердить запись";
    }
  }

  function renderMasters() {
    els.masterList.innerHTML = "";
    MASTERS.forEach((master) => {
      const selected = uiState.selectedMasterId === master.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `master-card${selected ? " master-card--selected" : ""}`;
      btn.setAttribute("aria-pressed", String(selected));
      btn.innerHTML = `
        <span class="master-card__avatar" aria-hidden="true">${master.initials}</span>
        <span class="master-card__info">
          <span class="master-card__name">${master.name}</span>
          <span class="master-card__role">${master.role}</span>
        </span>
        <span class="master-card__exp">${master.experience}</span>
      `;
      btn.addEventListener("click", () => {
        uiState.selectedMasterId = master.id;
        uiState.selectedTime = "";
        uiState.lastSentPayload = null;
        renderMasters();
        renderSlots();
        updatePayloadPreview();
      });
      els.masterList.appendChild(btn);
    });
  }

  function renderDates() {
    els.dateStrip.innerHTML = "";
    DATES.forEach((d) => {
      const selected = uiState.selectedDateIso === d.iso;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `date-chip${selected ? " date-chip--selected" : ""}`;
      btn.setAttribute("aria-pressed", String(selected));
      btn.innerHTML = `
        <span class="date-chip__dow">${d.dow}</span>
        <span class="date-chip__day">${d.day}</span>
        <span class="date-chip__mon">${d.month}</span>
      `;
      btn.addEventListener("click", () => {
        uiState.selectedDateIso = d.iso;
        uiState.selectedTime = "";
        uiState.lastSentPayload = null;
        renderDates();
        renderSlots();
        updatePayloadPreview();
      });
      els.dateStrip.appendChild(btn);
    });
  }

  function renderSlots() {
    const busy = getBusySlots(uiState.selectedMasterId, uiState.selectedDateIso);
    const freeSlots = TIME_SLOTS.filter((t) => !busy.has(t));
    els.freeSlotsCount.textContent = `${freeSlots.length} свободно`;

    if (uiState.selectedTime && busy.has(uiState.selectedTime)) {
      uiState.selectedTime = "";
    }

    els.slotGrid.innerHTML = "";
    TIME_SLOTS.forEach((time) => {
      const isBusy = busy.has(time);
      const isSelected = uiState.selectedTime === time && !isBusy;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `slot-btn${isSelected ? " slot-btn--selected" : ""}`;
      btn.disabled = isBusy;
      btn.textContent = time;
      btn.setAttribute("aria-label", isBusy ? `${time} занято` : `Выбрать ${time}`);
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.addEventListener("click", () => {
        uiState.selectedTime = time;
        uiState.lastSentPayload = null;
        hideError();
        renderSlots();
        updatePayloadPreview();
      });
      els.slotGrid.appendChild(btn);
    });
  }

  function showError(msg) {
    els.bookingError.textContent = msg;
    els.bookingError.classList.remove("form-error--hidden");
  }

  function hideError() {
    els.bookingError.textContent = "";
    els.bookingError.classList.add("form-error--hidden");
  }

  function renderLoyalty() {
    const filled = Math.min(persisted.loyaltyStamps, MAX_STAMPS);
    const remaining = Math.max(0, MAX_STAMPS - filled);

    els.loyaltyHeadline.textContent = `${filled} из ${MAX_STAMPS} визитов`;
    if (remaining === 0) {
      els.loyaltyBadge.textContent = "Подарок открыт";
      els.loyaltySubtext.textContent = "Бесплатная укладка готова";
      els.redeemBtn.hidden = false;
    } else {
      els.loyaltyBadge.textContent = `Осталось ${remaining}`;
      els.loyaltySubtext.textContent = "До бесплатной укладки";
      els.redeemBtn.hidden = true;
    }

    els.stampsGrid.innerHTML = "";
    for (let i = 1; i <= MAX_STAMPS; i += 1) {
      const stamp = document.createElement("div");
      const isFilled = i <= filled;
      stamp.className = `stamp${isFilled ? " stamp--filled" : ""}`;
      if (isFilled) {
        stamp.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
      } else {
        stamp.textContent = String(i);
      }
      els.stampsGrid.appendChild(stamp);
    }
  }

  function renderBookings() {
    const count = persisted.bookings.length;
    els.accountCountLabel.textContent = `${count} ${pluralize(count, "визит", "визита", "визитов")}`;
    els.navAccountBadge.textContent = String(count);
    els.navAccountBadge.classList.toggle("tma-nav__badge--hidden", count === 0);

    els.bookingList.innerHTML = "";
    if (count === 0) {
      els.bookingList.innerHTML = `
        <div class="empty-state">
          Пока нет активных записей. Выберите услуги и удобное окно во вкладке «Запись».
        </div>
      `;
      return;
    }

    persisted.bookings.forEach((booking) => {
      const card = document.createElement("article");
      card.className = "booking-card";
      const badgeClass = booking.isDemo ? "booking-card__badge booking-card__badge--demo" : "booking-card__badge";
      const badgeText = booking.isDemo ? "Демо-запись" : "Подтверждено";

      const isConfirmingCancel = uiState.pendingCancelId === booking.id;
      const cancelConfirmHtml = isConfirmingCancel
        ? `
          <div class="cancel-confirm">
            <span>Удалить запись?</span>
            <span class="booking-card__actions">
              <button type="button" class="mini-btn mini-btn--danger" data-action="confirm-cancel" data-id="${booking.id}">Да, отменить</button>
              <button type="button" class="mini-btn" data-action="abort-cancel" data-id="${booking.id}">Оставить</button>
            </span>
          </div>
        `
        : "";

      card.innerHTML = `
        <div class="booking-card__top">
          <span class="booking-card__datetime">${booking.dateLabel} · ${booking.time}</span>
          <span class="${badgeClass}">${badgeText}</span>
        </div>
        <p class="booking-card__services">${booking.serviceNames.join(", ")}</p>
        <p class="booking-card__meta">${booking.masterName} · ${formatRub(booking.totalPrice)} · ${booking.totalDuration} мин</p>
        <div class="booking-card__actions">
          <button type="button" class="mini-btn" data-action="reschedule" data-id="${booking.id}">Перенести</button>
          <button type="button" class="mini-btn mini-btn--danger" data-action="ask-cancel" data-id="${booking.id}">Отменить</button>
        </div>
        ${cancelConfirmHtml}
      `;

      els.bookingList.appendChild(card);
    });

    els.bookingList.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === "reschedule") {
          const target = persisted.bookings.find((b) => b.id === id);
          if (!target) return;
          uiState.editingBookingId = target.id;
          uiState.selectedServiceIds = [...target.serviceIds];
          uiState.selectedMasterId = target.masterId;
          uiState.selectedDateIso = target.dateIso;
          uiState.selectedTime = target.time;
          els.clientName.value = target.clientName || "";
          els.clientPhone.value = target.clientPhone || "";
          els.clientComment.value = target.comment || "";
          els.confirmCard.classList.add("confirm-card--hidden");
          hideError();
          renderServices();
          renderRecap();
          renderMasters();
          renderDates();
          renderSlots();
          updatePayloadPreview();
          setActiveTab("booking");
        } else if (action === "ask-cancel") {
          uiState.pendingCancelId = id;
          renderBookings();
        } else if (action === "abort-cancel") {
          uiState.pendingCancelId = null;
          renderBookings();
        } else if (action === "confirm-cancel") {
          persisted.bookings = persisted.bookings.filter((b) => b.id !== id);
          uiState.pendingCancelId = null;
          if (uiState.editingBookingId === id) {
            uiState.editingBookingId = null;
            renderRecap();
          }
          savePersistedState(persisted);
          renderBookings();
          renderSlots();
        }
      });
    });
  }

  function tryTelegramSendData(payload) {
    try {
      if (window.Telegram && window.Telegram.WebApp && typeof window.Telegram.WebApp.sendData === "function") {
        window.Telegram.WebApp.sendData(JSON.stringify(payload));
      }
    } catch (err) {
      console.warn("Telegram.WebApp.sendData() недоступен в браузерном демо:", err);
    }
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    hideError();

    const { chosen, price, duration } = getTotals();
    if (chosen.length === 0) {
      showError("Выберите хотя бы одну услугу во вкладке «Услуги».");
      return;
    }

    if (!uiState.selectedTime) {
      showError("Выберите свободное окно времени.");
      return;
    }

    const name = els.clientName.value.trim();
    const phone = els.clientPhone.value.trim();
    if (name.length < 2) {
      showError("Укажите имя (минимум 2 символа).");
      els.clientName.focus();
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      showError("Введите корректный номер телефона (минимум 10 цифр).");
      els.clientPhone.focus();
      return;
    }

    const master = MASTERS.find((m) => m.id === uiState.selectedMasterId) || MASTERS[0];
    const dateObj = DATES.find((d) => d.iso === uiState.selectedDateIso) || DATES[0];
    const isReschedule = Boolean(uiState.editingBookingId);

    const booking = {
      id: uiState.editingBookingId || `bk-${Date.now()}`,
      serviceIds: chosen.map((s) => s.id),
      serviceNames: chosen.map((s) => s.name),
      masterId: master.id,
      masterName: master.name,
      dateIso: dateObj.iso,
      dateLabel: dateObj.label,
      time: uiState.selectedTime,
      totalPrice: price,
      totalDuration: duration,
      clientName: name,
      clientPhone: phone,
      comment: els.clientComment.value.trim(),
      isDemo: false,
      createdAt: new Date().toISOString()
    };

    if (isReschedule) {
      persisted.bookings = persisted.bookings.map((b) => (b.id === booking.id ? booking : b));
    } else {
      persisted.bookings = [booking, ...persisted.bookings];
      if (persisted.loyaltyStamps < MAX_STAMPS) {
        persisted.loyaltyStamps += 1;
      }
    }

    savePersistedState(persisted);

    const payload = buildPayload(booking);
    uiState.lastSentPayload = payload;
    tryTelegramSendData(payload);

    els.confirmTitle.textContent = isReschedule ? "Время перенесено" : "Запись подтверждена";
    els.confirmText.textContent = `${dateObj.label} в ${booking.time}, ${master.name}. Сумма ${formatRub(price)}. JSON готов для бота.`;
    els.confirmCard.classList.remove("confirm-card--hidden");

    uiState.editingBookingId = null;
    uiState.selectedTime = "";

    renderRecap();
    renderSlots();
    renderLoyalty();
    renderBookings();
    updatePayloadPreview();
  }

  function initFaqAccordion() {
    if (!els.faqAccordion) return;
    const items = Array.from(els.faqAccordion.querySelectorAll(".accordion__item"));
    items.forEach((item) => {
      const trigger = item.querySelector(".accordion__trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("accordion__item--open");
        items.forEach((other) => {
          other.classList.remove("accordion__item--open");
          const otherBtn = other.querySelector(".accordion__trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("accordion__item--open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function initScrollAndReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealNodes = Array.from(document.querySelectorAll(".reveal-item"));

    if (prefersReduced) {
      revealNodes.forEach((el) => el.classList.add("reveal-item--shown"));
      return;
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-item--shown");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      revealNodes.forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
        observer.observe(el);
      });
    } else {
      revealNodes.forEach((el) => el.classList.add("reveal-item--shown"));
    }

    if (typeof window.Lenis === "function" && window.innerWidth > 860) {
      const lenis = new window.Lenis({
        duration: 1.05,
        smoothWheel: true
      });
      function raf(time) {
        lenis.raf(time);
        window.requestAnimationFrame(raf);
      }
      window.requestAnimationFrame(raf);
    }
  }

  function initTelegramThemeHint() {
    try {
      if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.ready();
        window.Telegram.WebApp.expand();
      }
    } catch (err) {
      console.warn("Telegram WebApp API не инициализирован:", err);
    }
  }

  function bindEvents() {
    els.navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveTab(btn.dataset.tab);
      });
    });

    els.goToBookingBtn.addEventListener("click", () => setActiveTab("booking"));
    els.changeServicesBtn.addEventListener("click", () => setActiveTab("services"));
    els.goToAccountBtn.addEventListener("click", () => setActiveTab("account"));

    els.cancelEditBtn.addEventListener("click", () => {
      uiState.editingBookingId = null;
      uiState.lastSentPayload = null;
      renderRecap();
      renderSlots();
      updatePayloadPreview();
    });

    els.toggleMobileJsonBtn.addEventListener("click", () => {
      const visible = els.mobilePayloadBox.classList.toggle("mobile-payload-box--visible");
      els.toggleMobileJsonBtn.textContent = visible ? "Скрыть JSON" : "Показать JSON";
    });

    els.copyPayloadBtn.addEventListener("click", async () => {
      const text = els.desktopPayloadPre.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        els.copyPayloadBtn.textContent = "Скопировано";
        setTimeout(() => {
          els.copyPayloadBtn.textContent = "Скопировать JSON";
        }, 1800);
      } catch (err) {
        console.warn("Не удалось скопировать в буфер обмена:", err);
        els.copyPayloadBtn.textContent = "Ошибка копирования";
      }
    });

    els.redeemBtn.addEventListener("click", () => {
      persisted.loyaltyStamps = 0;
      savePersistedState(persisted);
      renderLoyalty();
      updatePayloadPreview();
    });

    [els.clientName, els.clientPhone, els.clientComment].forEach((input) => {
      input.addEventListener("input", () => {
        uiState.lastSentPayload = null;
        hideError();
        updatePayloadPreview();
      });
    });

    els.bookingForm.addEventListener("submit", handleBookingSubmit);
  }

  function init() {
    initTelegramThemeHint();
    renderCategories();
    renderServices();
    renderRecap();
    renderMasters();
    renderDates();
    renderSlots();
    renderLoyalty();
    renderBookings();
    updateCartBarVisibility();
    updatePayloadPreview();
    bindEvents();
    initFaqAccordion();
    initScrollAndReveal();
  }

  init();
})();
