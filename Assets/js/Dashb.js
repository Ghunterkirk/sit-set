// Sample summary data for each card
  const summaries = {
    totalReservations: {
      title: "Total Reservations",
      body: [
        "Total reservations: 124",
        "Completed: 98",
        "Canceled: 12",
        "Today's reservations: 7"
      ]
    },
    pendingReservations: {
      title: "Pending Reservations",
      body: [
        "Pending reservations: 26",
        "Average waiting time: 15 minutes",
        "High-priority reservations: 3"
      ]
    },
    totalCustomers: {
      title: "Total Customers",
      body: [
        "Registered customers: 312",
        "New this week: 18",
        "Returning customers: 74%"
      ]
    },
    totalItems: {
      title: "Total Items",
      body: [
        "Menu items: 58",
        "Available today: 52",
        "Out of stock: 6"
      ]
    },
    revenueSummary: {
      title: "Revenue Summary",
      body: [
        "Today's revenue: pesos1,240",
        "This week: pesos8,560",
        "This month: pesos32,400",
        "Top category: Dinner"
      ]
    }
  };

  const cards = document.querySelectorAll(".card");
  const backdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");

  function openModal(key) {
    const data = summaries[key];
    if (!data) return;

    modalTitle.textContent = data.title;

    modalBody.innerHTML = "";
    data.body.forEach(text => {
      const p = document.createElement("p");
      p.textContent = text;
      modalBody.appendChild(p);
    });

    backdrop.classList.add("show");
  }

  function closeModal() {
    backdrop.classList.remove("show");
  }

  cards.forEach(card => {
    card.addEventListener("click", () => {
      // Add click animation
      card.classList.remove("clicked");
      void card.offsetWidth; // force reflow to restart animation
      card.classList.add("clicked");

      const key = card.getAttribute("data-key");
      openModal(key);
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalOkBtn.addEventListener("click", closeModal);

  // Close when clicking outside the modal
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeModal();
    }
  });