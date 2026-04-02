# 💰 Finance Dashboard UI

## 📌 Overview

This project is a simple and interactive **Finance Dashboard UI** built using HTML, CSS, and JavaScript.
It helps users track their financial activity, view transactions, and understand spending patterns through visual charts.

The project focuses on **clean UI design, data visualization, and state management**, along with a better user experience using dark mode.

---

## 🚀 Features

### 📊 Dashboard Overview

* Displays:

  * Total Balance
  * Total Income
  * Total Expenses
* Visualizations:

  * 🥧 Pie Chart → Spending by category
  * 📊 Bar Chart → Income vs Expense

---

### 📄 Transactions Section

* Shows transaction details:

  * Date
  * Amount
  * Category
  * Type (Income / Expense)

* Features:

  * 🔍 Search/filter transactions

---

### 👤 Role-Based UI

* **Viewer**

  * Can only view data

* **Admin**

  * Can add new transactions

* Role switching using dropdown (simulated RBAC)

---

### 📈 Insights

* Displays:

  * Highest spending category

---

### 🌙 Dark Mode

* Toggle between light and dark theme
* Improves user experience
* Theme preference saved using localStorage

---

### 💾 State Management

* Transactions stored in:

  * JavaScript arrays
  * Browser localStorage (data persistence)
* Also stores:

  * Dark mode preference

---

## 🛠️ Technologies Used

* HTML
* CSS
* JavaScript (Vanilla JS)
* Chart.js (for charts)

---

## 📂 Project Structure

```id="2l4qca"
finance-dashboard/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## ⚙️ Setup Instructions

1. Download or clone the repository
2. Open the project folder
3. Open `index.html` in your browser

OR

Use Live Server in VS Code

---

## 💡 Approach

* Designed a **simple and intuitive UI**
* Used **vanilla JavaScript** for easy understanding
* Implemented:

  * Dynamic UI rendering
  * Chart visualization using Chart.js
  * Role-based UI behavior
  * Dark mode toggle
* Managed state using:

  * Arrays
  * localStorage

---

## 📱 Responsiveness

* Works across different screen sizes
* Uses CSS media queries for layout adjustments

---

## ⚠️ Assumptions

* No backend is used (frontend only)
* Role-based access is simulated
* Data is stored locally in the browser

---

## ✨ Possible Improvements

* Add edit/delete transactions
* Add monthly trend (line chart)
* Add sorting options
* Connect to backend API
* Improve chart styling

---

## 📌 Conclusion

This project demonstrates:

* Frontend UI development
* Data visualization using charts
* State management
* Responsive design
* User experience improvements (dark mode)

---

## 👨‍💻 Author

HARI SAI SRI NIMMALA
