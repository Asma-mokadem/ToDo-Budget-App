
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalExpenses = document.getElementById("totalExpenses");
const countExpenses = document.getElementById("countExpenses");
const filterButtons = document.querySelectorAll(".filters button");
let currentId = 1;

function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let description = document.getElementById("description").value;
  let amount = Number(document.getElementById("amount").value);
  let category = document.getElementById("category").value;
  let date = document.getElementById("date").value;

  let expense = {
    id: currentId++,
    description,
    amount,
    category,
    date
  };

  expenses.push(expense);
  updateUI();
  updateTotal();
  form.reset();
});

// supprimer
function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  updateUI();
  updateTotal();
}

// mise à jour UI (avec filtrage possible)
function updateUI(list = expenses) {
  expenseList.innerHTML = "";

  list.forEach(exp => {
    let element = document.createElement("tr");

    element.innerHTML = `
      <td>${exp.description}</td>
      <td>${exp.category}</td>
      <td>${exp.amount} TND</td>
      <td>${exp.date}</td>
      <td><button class="btn-delete" onclick="deleteExpense(${exp.id})">X</button></td>
    `;

    expenseList.appendChild(element);
  });

  countExpenses.textContent = list.length;
}

// total expenses
function updateTotal() {
  let total = expenses.reduce((t, exp) => t + exp.amount, 0);
  totalExpenses.textContent = total.toFixed(2);
}

// filtrage
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    if (filter === "all") {
      updateUI(expenses);
    } else {
      const filtered = expenses.filter(exp => exp.category === filter);
      updateUI(filtered);
    }
  });
});
