 // Sample reservation data
  let reservations = [
    {
      id: 1,
      name: "Juan Dela Cruz",
      contact: "0917-123-4567",
      datetime: "2026-06-10 18:30",
      guests: 4,
      notes: "Birthday dinner, window seat",
      status: "pending"
    },
    {
      id: 2,
      name: "Maria Santos",
      contact: "0918-222-3333",
      datetime: "2026-06-06 12:00",
      guests: 2,
      notes: "Allergic to peanuts",
      status: "completed"
    },
    {
      id: 3,
      name: "ABC Corp.",
      contact: "company@example.com",
      datetime: "2026-06-15 19:00",
      guests: 12,
      notes: "Company meeting, projector",
      status: "pending"
    },
    {
      id: 4,
      name: "Mark Reyes",
      contact: "0917-555-9999",
      datetime: "2026-06-05 20:00",
      guests: 3,
      notes: "Late arrival",
      status: "cancelled"
    }
  ];

  const tbody = document.getElementById("reservationBody");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let currentFilter = "all";

  function renderReservations() {
    tbody.innerHTML = "";

    const filtered = reservations.filter(r => {
      if (currentFilter === "all") return true;
      return r.status === currentFilter;
    });

    filtered.forEach(r => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${r.name}</td>
        <td>${r.contact}</td>
        <td>${r.datetime}</td>
        <td>${r.guests}</td>
        <td>${r.notes || ""}</td>
        <td>${renderStatusPill(r.status)}</td>
        <td class="actions">
          ${renderActions(r.status, r.id)}
        </td>
      `;

      tbody.appendChild(tr);
    });

    attachActionHandlers();
  }

  function renderStatusPill(status) {
    const cls = status === "pending" ? "status-pending"
              : status === "cancelled" ? "status-cancelled"
              : "status-completed";

    return `<span class="status-pill ${cls}">${status}</span>`;
  }

  function renderActions(status, id) {
    // Pending: Approve, Cancel, Reschedule
    // Cancelled: Reschedule
    // Completed: Reschedule
    let html = "";

    if (status === "pending") {
      html += `<button class="btn-approve" data-action="approve" data-id="${id}">Approve</button>`;
      html += `<button class="btn-cancel" data-action="cancel" data-id="${id}">Cancel</button>`;
      html += `<button class="btn-reschedule" data-action="resched" data-id="${id}">Reschedule</button>`;
      html += `<button class="btn-complete" data-action="complete" data-id="${id}">Mark Completed</button>`;
    } else if (status === "cancelled") {
      html += `<button class="btn-reschedule" data-action="resched" data-id="${id}">Reschedule</button>`;
    } else if (status === "completed") {
      html += `<button class="btn-reschedule" data-action="resched" data-id="${id}">Reschedule</button>`;
    }

    return html;
  }

  function setStatus(id, status) {
    reservations = reservations.map(r =>
      r.id === id ? { ...r, status } : r
    );
    renderReservations();
  }

  // Reschedule modal logic
  const backdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCancelBtn = document.getElementById("modalCancelBtn");
  const modalSaveBtn = document.getElementById("modalSaveBtn");
  const modalCustomer = document.getElementById("modalCustomer");
  const newDateInput = document.getElementById("newDate");
  const newTimeInput = document.getElementById("newTime");

  let rescheduleId = null;

  function openRescheduleModal(id) {
    const res = reservations.find(r => r.id === id);
    if (!res) return;

    rescheduleId = id;
    modalCustomer.textContent = `Customer: ${res.name}`;
    const [date, time] = res.datetime.split(" ");
    newDateInput.value = date;
    newTimeInput.value = time;

    backdrop.classList.add("show");
  }

  function closeRescheduleModal() {
    backdrop.classList.remove("show");
    rescheduleId = null;
  }

  modalCloseBtn.addEventListener("click", closeRescheduleModal);
  modalCancelBtn.addEventListener("click", closeRescheduleModal);
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) closeRescheduleModal();
  });

  modalSaveBtn.addEventListener("click", () => {
    if (!rescheduleId) return;
    const date = newDateInput.value;
    const time = newTimeInput.value;
    if (!date || !time) {
      alert("Please select both date and time.");
      return;
    }

    reservations = reservations.map(r =>
      r.id === rescheduleId ? { ...r, datetime: `${date} ${time}` } : r
    );

    closeRescheduleModal();
    renderReservations();
  });

  function attachActionHandlers() {
    document.querySelectorAll("[data-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"), 10);
        const action = btn.getAttribute("data-action");

        if (action === "approve") {
          // Here you could separate "approved" if needed;
          // for now we just mark as completed after approval or keep it pending.
          setStatus(id, "completed");
        } else if (action === "cancel") {
          setStatus(id, "cancelled");
        } else if (action === "complete") {
          setStatus(id, "completed");
        } else if (action === "resched") {
          openRescheduleModal(id);
        }
      });
    });
  }

  // Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderReservations();
    });
  });

  // Print completed list
  const printBtn = document.getElementById("printCompletedBtn");
  const printBody = document.getElementById("printBody");

  printBtn.addEventListener("click", () => {
    // fill print table with completed reservations
    printBody.innerHTML = "";
    const completed = reservations.filter(r => r.status === "completed");

    completed.forEach(r => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="border-bottom:1px solid #ccc; padding:6px 4px;">${r.name}</td>
        <td style="border-bottom:1px solid #ccc; padding:6px 4px;">${r.contact}</td>
        <td style="border-bottom:1px solid #ccc; padding:6px 4px;">${r.datetime}</td>
        <td style="border-bottom:1px solid #ccc; padding:6px 4px;">${r.guests}</td>
        <td style="border-bottom:1px solid #ccc; padding:6px 4px;">${r.notes || ""}</td>
      `;
      printBody.appendChild(tr);
    });

    // show print area only for printing
    document.getElementById("printArea").style.display = "block";
    window.print();
    document.getElementById("printArea").style.display = "none";
  });

  // Initial render
  renderReservations();