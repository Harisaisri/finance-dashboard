let transactions = JSON.parse(localStorage.getItem("data")) || [
    {date: "2026-04-01", amount: 5000, category: "Salary", type: "income"},
    {date: "2026-04-02", amount: 1000, category: "Food", type: "expense"},
];

let role = "viewer";

let categoryChart;
let incomeExpenseChart;

function save() {
    localStorage.setItem("data", JSON.stringify(transactions));
}

function changeRole() {
    role = document.getElementById("role").value;
    document.getElementById("adminPanel").style.display =
        role === "admin" ? "block" : "none";
}

function addTransaction() {
    if (role !== "admin") return;

    let amt = document.getElementById("amount").value;
    let cat = document.getElementById("category").value;
    let type = document.getElementById("type").value;

    if (!amt || !cat) {
        alert("Please fill all fields");
        return;
    }

    transactions.push({
        date: new Date().toISOString().split("T")[0],
        amount: Number(amt) || 0,   
        category: cat,
        type: type
    });

    save();
    render();
}

function render() {
    let search = document.getElementById("search").value.toLowerCase();

    let filtered = transactions.filter(t =>
        t.category.toLowerCase().includes(search)
    );

    let tbody = document.getElementById("transactions");
    tbody.innerHTML = "";

    let income = 0;
    let expense = 0;

    filtered.forEach(t => {
       let row = `<tr>
    <td>${t.date}</td>
    <td>${t.amount}</td>
    <td>${t.category}</td>
    <td>${t.type}</td>
</tr>`;
        tbody.innerHTML += row;

        if (t.type === "income") {
            income += Number(t.amount) || 0;   
        } else {
            expense += Number(t.amount) || 0;  
        }
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;

    renderChart(filtered);
    showInsights(filtered);
}

function renderChart(data) {

    let categoryMap = {};
    let income = 0;
    let expense = 0;

    data.forEach(t => {
        let amt = Number(t.amount) || 0;  

        if (t.type === "expense") {
            categoryMap[t.category] = (categoryMap[t.category] || 0) + amt;
            expense += amt;
        } else {
            income += amt;
        }
    });

    // Destroy old charts
    if (categoryChart) categoryChart.destroy();
    if (incomeExpenseChart) incomeExpenseChart.destroy();

    // FIX: Handle empty data
    let categoryLabels = Object.keys(categoryMap);
    let categoryValues = Object.values(categoryMap);

    if (categoryLabels.length === 0) {
        categoryLabels = ["No Data"];
        categoryValues = [1];
    }

    // PIE CHART
    categoryChart = new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
            labels: categoryLabels,
            datasets: [{
                data: categoryValues,
                backgroundColor: ["red", "blue", "green", "orange", "purple"]
            }]
        }
    });

    
    incomeExpenseChart = new Chart(document.getElementById("incomeExpenseChart"), {
    type: "bar",
    data: {
        labels: ["Income", "Expense"],
        datasets: [{
            label: "Income",   
            data: [
                Number(income) || 0,
                Number(expense) || 0
            ],
            backgroundColor: ["green", "red"]
        }]
    },
    options: {
        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ": ₹" + context.raw;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true   // better display
            }
        }
    }
});
}

function showInsights(data) {
    let map = {};

    data.forEach(t => {
        let amt = Number(t.amount) || 0;

        if (t.type === "expense") {
            map[t.category] = (map[t.category] || 0) + amt;
        }
    });

    let maxCat = "";
    let maxVal = 0;

    for (let cat in map) {
        if (map[cat] > maxVal) {
            maxVal = map[cat];
            maxCat = cat;
        }
    }

    document.getElementById("topCategory").innerText =
        maxCat ? "Highest spending: " + maxCat : "No data";
}
function toggleDark() {
    document.body.classList.toggle("dark");

    let mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("mode", mode);
}

function loadMode() {
    if (localStorage.getItem("mode") === "dark") {
        document.body.classList.add("dark");
    }
}

loadMode();


// INIT
changeRole();
render();