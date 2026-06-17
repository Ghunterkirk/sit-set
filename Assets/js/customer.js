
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

  