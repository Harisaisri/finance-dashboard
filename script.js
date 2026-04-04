let transactions = JSON.parse(localStorage.getItem("data")) || [
    {date: "2026-04-01", amount: 5000, category: "Salary", type: "income"},
    {date: "2026-04-02", amount: 1000, category: "Food", type: "expense"},
];

let role = "viewer";
let categoryChart;
let incomeExpenseChart;

/* STORAGE */
function save() {
    localStorage.setItem("data", JSON.stringify(transactions));
}

/* ROLE */
function changeRole() {
    role = document.getElementById("role").value;

    document.getElementById("adminPanel").style.display =
        role === "admin" ? "block" : "none";

    document.getElementById("actionContainer").style.display =
        role === "admin" ? "block" : "none";
}

/* ADD */
function addTransaction() {
    if (role !== "admin") return;

    let amt = document.getElementById("amount").value;
    let cat = document.getElementById("category").value;
    let type = document.getElementById("type").value;

    if (!amt || !cat) return alert("Fill all fields");

    transactions.push({
        date: new Date().toISOString().split("T")[0],
        amount: Number(amt) || 0,
        category: cat,
        type: type
    });

    save();
    render();
}

/* DELETE */
function deleteTransaction(index) {
    if (!confirm("Delete this transaction?")) return;
    transactions.splice(index, 1);
    save();
    render();
}

/* EDIT */
function editTransaction(index) {
    let t = transactions[index];

    let amt = prompt("Amount:", t.amount);
    let cat = prompt("Category:", t.category);
    let type = prompt("Type (income/expense):", t.type);

    if (!amt || !cat || !type) return;

    transactions[index] = {
        ...t,
        amount: Number(amt) || 0,
        category: cat,
        type: type.toLowerCase()
    };

    save();
    render();
}

/* ACTION HANDLER */
function handleAction(index) {
    if (role !== "admin") {
        alert("Only admin can perform actions");
        return;
    }

    let action = document.getElementById("actionSelect").value;

    if (!action) {
        alert("Select an action first");
        return;
    }

    if (action === "delete") deleteTransaction(index);
    if (action === "edit") editTransaction(index);
}

/* RENDER */
function render() {
    let search = document.getElementById("search").value.toLowerCase();

    let filtered = transactions
        .map((t, index) => ({ ...t, index }))
        .filter(t => t.category.toLowerCase().includes(search));

    let tbody = document.getElementById("transactions");
    tbody.innerHTML = "";

    let income = 0, expense = 0;

    filtered.forEach(t => {
        tbody.innerHTML += `
        <tr onclick="handleAction(${t.index})">
            <td>${t.date}</td>
            <td>${t.amount}</td>
            <td>${t.category}</td>
            <td>${t.type}</td>
        </tr>`;

        if (t.type === "income") income += t.amount;
        else expense += t.amount;
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;

    renderChart(filtered);
    showInsights(filtered);
}

/* CHART */
function renderChart(data) {
    let categoryMap = {};
    let income = 0, expense = 0;

    data.forEach(t => {
        if (t.type === "expense") {
            categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
            expense += t.amount;
        } else {
            income += t.amount;
        }
    });

    if (categoryChart) categoryChart.destroy();
    if (incomeExpenseChart) incomeExpenseChart.destroy();

    let labels = Object.keys(categoryMap);
    let values = Object.values(categoryMap);

    if (labels.length === 0) {
        labels = ["No Data"];
        values = [1];
    }

    categoryChart = new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                label: "Spending",
                data: values,
                backgroundColor: ["red","blue","green","orange","purple"]
            }]
        }
    });

    incomeExpenseChart = new Chart(document.getElementById("incomeExpenseChart"), {
        type: "bar",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                label: "Income",
                data: [income || 0, expense || 0],
                backgroundColor: ["green","red"]
            }]
        }
    });
}

/* INSIGHTS */
function showInsights(data) {
    let map = {};
    data.forEach(t => {
        if (t.type === "expense") {
            map[t.category] = (map[t.category] || 0) + t.amount;
        }
    });

    let maxCat = "";
    let maxVal = 0;

    for (let c in map) {
        if (map[c] > maxVal) {
            maxVal = map[c];
            maxCat = c;
        }
    }

    document.getElementById("topCategory").innerText =
        maxCat ? "Highest spending: " + maxCat : "No data";
}

/* DARK MODE */
function toggleDark() {
    document.body.classList.toggle("dark");
    localStorage.setItem("mode",
        document.body.classList.contains("dark") ? "dark" : "light");
}

function loadMode() {
    if (localStorage.getItem("mode") === "dark") {
        document.body.classList.add("dark");
    }
}

/* INIT */
changeRole();
loadMode();
render();