// Validate form
function validateForm(name, email, phone, source) {
  if (!name || !email || !phone || !source) {
    alert("All fields are required");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Invalid email");
    return false;
  }

  if (phone.length !== 10 || isNaN(phone)) {
    alert("Phone must be 10 digits");
    return false;
  }

  return true;
}

// Submit form
document.getElementById("leadForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const source = document.getElementById("source").value;

  if (!validateForm(name, email, phone, source)) return;

  const lead = { name, email, phone, source };

  try {
    await fetch("http://localhost:3000/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(lead)
    });

    alert("✅ Lead added successfully!");

    document.getElementById("leadForm").reset();

    fetchLeads();
  } catch (error) {
    alert("Error adding lead");
  }
});

// Fetch leads
async function fetchLeads() {
  const table = document.getElementById("leadTable");

  table.innerHTML = "<tr><td colspan='6'>Loading...</td></tr>";

  try {
    const res = await fetch("http://localhost:3000/leads");
    const data = await res.json();

    table.innerHTML = "";

    if (data.length === 0) {
      table.innerHTML = "<tr><td colspan='6'>No leads found</td></tr>";
      return;
    }

    data.forEach((lead, index) => {
      const row = `
        <tr>
          <td>${lead.name}</td>
          <td>${lead.email}</td>
          <td>${lead.phone}</td>
          <td>${lead.source}</td>
          <td>${lead.date}</td>
          <td>
            <button class="delete-btn" onclick="deleteLead(${index})">Delete</button>
          </td>
        </tr>
      `;
      table.innerHTML += row;
    });

  } catch (error) {
    table.innerHTML = "<tr><td colspan='6'>Error loading data</td></tr>";
  }
}

// Delete lead
async function deleteLead(index) {
  if (!confirm("Are you sure you want to delete this lead?")) return;

  await fetch(`http://localhost:3000/leads/${index}`, {
    method: "DELETE"
  });

  alert("Lead deleted!");

  fetchLeads();
}

// Load on start
fetchLeads();