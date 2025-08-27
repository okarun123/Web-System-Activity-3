document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const birthdateInput = document.getElementById("birthdate");
  const ageInput = document.getElementById("age");
  const searchInput = document.getElementById("search");
  const userTableBody = document.querySelector("#userTable tbody");

  const fullnameInput = document.getElementById("fullname");
  const emailInput = document.getElementById("email");

  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const suggestPassword = document.getElementById("suggestPassword");
  const useSuggestedPassword = document.getElementById("useSuggestedPassword");
  const showPassword = document.getElementById("showPassword");

  let users = [];
  let suggestedPassword = "";

  // Auto-calculate age
  birthdateInput.addEventListener("change", () => {
    const birthdate = new Date(birthdateInput.value);
    if (!isNaN(birthdate)) {
      const today = new Date();
      let age = today.getFullYear() - birthdate.getFullYear();
      const m = today.getMonth() - birthdate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthdate.getDate())) {
        age--;
      }
      ageInput.value = age;
    }
  });

  // Suggest password from name
  suggestPassword.addEventListener("change", () => {
    if (suggestPassword.checked && fullnameInput.value.trim() !== "") {
      const base = fullnameInput.value.trim().replace(/\s+/g, "").toLowerCase();
      suggestedPassword = base + "@123A!";
      alert("Suggested password: " + suggestedPassword);
    }
  });

  // Use suggested password
  useSuggestedPassword.addEventListener("change", () => {
    if (useSuggestedPassword.checked && suggestedPassword !== "") {
      passwordInput.value = suggestedPassword;
      confirmPasswordInput.value = suggestedPassword;
    }
  });

  // Show / hide password
  showPassword.addEventListener("change", () => {
    const type = showPassword.checked ? "text" : "password";
    passwordInput.type = type;
    confirmPasswordInput.type = type;
  });

  // Register user
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = fullnameInput.value;
    const email = emailInput.value;
    const street = document.getElementById("street").value;
    const city = document.getElementById("city").value;
    const barangay = document.getElementById("barangay").value;
    const birthdate = birthdateInput.value;
    const age = ageInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const user = { name, email, street, city, barangay, birthdate, age };
    users.push(user);
    renderTable(users);
    form.reset();
    ageInput.value = "";
  });

  // Search filter
  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filtered = users.filter(user =>
      Object.values(user).some(value =>
        String(value).toLowerCase().includes(searchTerm)
      )
    );
    renderTable(filtered);
  });

  // Render table
  function renderTable(data) {
    userTableBody.innerHTML = "";
    data.forEach((user, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.street}</td>
        <td>${user.city}</td>
        <td>${user.barangay}</td>
        <td>${user.birthdate}</td>
        <td>${user.age}</td>
        <td>
          <button onclick="editUser(${index})">Edit</button>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      `;
      userTableBody.appendChild(row);
    });
  }

  // Edit / Delete functions
  window.editUser = (index) => {
    const user = users[index];
    alert("Editing user: " + user.name);
  };

  window.deleteUser = (index) => {
    if (confirm("Are you sure you want to delete this user?")) {
      users.splice(index, 1);
      renderTable(users);
    }
  };
});

const cityBarangayData = {
  "Quezon City": [
    "Commonwealth",
    "Batasan Hills",
    "Novaliches",
    "Cubao"
  ],
  "Manila": [
    "Tondo",
    "Ermita",
    "Binondo",
    "Malate"
  ],
  "Caloocan": [
    "Bagong Silang",
    "Grace Park",
    "Maypajo"
  ]
};


const cityInput = document.getElementById("city");
const barangayInput = document.getElementById("barangay");

cityInput.addEventListener("input", () => {
  const city = cityInput.value.trim();
  const barangays = cityBarangayData[city];

  if (barangays) {
    let listId = "barangayList";
    let datalist = document.getElementById(listId);

    if (!datalist) {
      datalist = document.createElement("datalist");
      datalist.id = listId;
      document.body.appendChild(datalist);
      barangayInput.setAttribute("list", listId);
    }

    datalist.innerHTML = "";
    barangays.forEach(brgy => {
      let option = document.createElement("option");
      option.value = brgy;
      datalist.appendChild(option);
    });
  }
});

cityInput.addEventListener("focus", () => {
  let listId = "cityList";
  let datalist = document.getElementById(listId);

  if (!datalist) {
    datalist = document.createElement("datalist");
    datalist.id = listId;
    document.body.appendChild(datalist);
    cityInput.setAttribute("list", listId);
  }

  datalist.innerHTML = "";
  Object.keys(cityBarangayData).forEach(city => {
    let option = document.createElement("option");
    option.value = city;
    datalist.appendChild(option);
  });
});

const birthdateInput = document.getElementById("birthdate");
const ageInput = document.getElementById("age");

birthdateInput.addEventListener("change", () => {
  const birthdate = new Date(birthdateInput.value);
  if (!isNaN(birthdate)) {
    const diff = Date.now() - birthdate.getTime();
    const age = new Date(diff).getUTCFullYear() - 1970;
    ageInput.value = age;
  }
});


