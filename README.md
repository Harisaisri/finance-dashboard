# 💰 Finance Dashboard UI

## 📌 Overview

This project is a simple and interactive **Finance Dashboard UI** built using HTML, CSS, and JavaScript.
It allows users to track financial activity, visualize spending patterns, and manage transactions with role-based access.

The project focuses on **clean UI design, frontend logic, and user experience**.

---

## 🚀 Features

### 📊 Dashboard Overview

* Displays:

  * Total Balance
  * Total Income
  * Total Expenses
* Charts:

  * 🥧 Pie Chart → Spending by category
  * 📊 Bar Chart → Income vs Expense

---

### 📄 Transactions Section

* Displays:

  * Date
  * Amount
  * Category
  * Type (Income / Expense)

* Features:

  * 🔍 Search/filter transactions
  * Row-based interaction

---

### ⚙️ Action-Based Edit/Delete (Admin Only)

* Select action:

  * Edit ✏️
  * Delete 🗑️
* Click a row to perform the action
* Cleaner UI (no buttons in table)

---

### 👤 Role-Based UI

* **Viewer**

  * Can only view data
  * Cannot edit/delete
  * Action dropdown hidden

* **Admin**

  * Can add transactions
  * Can edit/delete transactions
  * Full access to features

---

### 🌙 Dark Mode

* Toggle between light and dark themes
* User preference saved using localStorage

---

### 📈 Insights

* Shows:

  * Highest spending category

---

### 💾 State Management

* Data stored using:

  * JavaScript arrays
  * Browser localStorage
* Stores:

  * Transactions
  * Dark mode preference

---

## 🛠️ Technologies Used

* HTML
* CSS
* JavaScript (Vanilla JS)
* Chart.js

---

## 📂 Project Structure

```id="g4p8zq"
finance-dashboard/
│── index.html
│── style.css
│── script.js
│── README.md
```

---

## ⚙️ Setup Instructions

1. Clone or download the repository
2. Open the project folder
3. Open `index.html` in browser

OR

Use Live Server in VS Code

---

## 💡 Approach

* Designed a **simple and clean UI**
* Used **vanilla JavaScript** for simplicity
* Implemented:

  * Dynamic rendering
  * Chart visualization
  * Role-based UI behavior
  * Action-based editing system
* Managed state using localStorage

---

## 📱 Responsiveness

* Works on different screen sizes
* Uses basic CSS media queries

---

## ⚠️ Assumptions

* No backend is used
* Role-based access is simulated
* Data persists only in browser

---

## ✨ Possible Improvements

* Replace prompt with modal form
* Add delete confirmation UI
* Add monthly trend chart
* Add animations
* Connect to backend API

---

## 📌 Conclusion

This project demonstrates:

* Frontend UI development
* Data visualization using charts
* CRUD operations
* Role-based access control
* User experience enhancements (dark mode)

---

## 👨‍💻 Author

Hari Sai Sri Nimmala
