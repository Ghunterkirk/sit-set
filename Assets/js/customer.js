  // Sample customer data – you can replace this with real data from your backend
  const customers = [
    {
      id: 1,
      name: "Juan Dela Cruz",
      contact: "0917-123-4567",
      email: "juan@example.com",
      totalBookings: 8,
      lastReservation: "2026-06-05 19:30",
      notes: "Prefers window seats."
    },
    {
      id: 2,
      name: "Maria Santos",
      contact: "0918-222-3333",
      email: "maria@example.com",
      totalBookings: 3,
      lastReservation: "2026-05-29 12:00",
      notes: "Allergic to peanuts."
    },
    {
      id: 3,
      name: "ABC Corp.",
      contact: "+63 2 555 1234",
      email: "events@abccorp.com",
      totalBookings: 15,
      lastReservation: "2026-06-01 18:00",
      notes: "Corporate client, usually large groups."
    },
    {
      id: 4,
      name: "Mark Reyes",
      contact: "0917-555-9999",
      email: "mark.reyes@example.com",
      totalBookings: 1,
      lastReservation: "2026-04-18 20:00",
      notes: ""
    }
  ];

  const tbody = document.getElementById("customerBody");
  const searchInput = document.getElementById("searchInput");

  function renderCustomers(list) {
    tbody.innerHTML = "";

    if (!list.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="5" class="muted">No customers found.</td>
      `;
      tbody.appendChild(tr);
      return;
    }

    list.forEach(c => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div>${c.name}</div>
          <div class="muted">${c.email || ""}</div>
        </td>
        <td>${c.contact}</td>
        <td><span class="badge">${c.totalBookings}</span></td>
        <td>${c.lastReservation}</td>
        <td>${c.notes || ""}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Basic search by name or contact (case-insensitive)
  function applySearch() {
    const term = searchInput.value.trim().toLowerCase();

    if (!term) {
      renderCustomers(customers);
      return;
    }

    const filtered = customers.filter(c => {
      return (
        c.name.toLowerCase().includes(term) ||
        (c.contact && c.contact.toLowerCase().includes(term)) ||
        (c.email && c.email.toLowerCase().includes(term))
      );
    });

    renderCustomers(filtered);
  }

  searchInput.addEventListener("input", applySearch);

  // Initial render
  renderCustomers(customers);