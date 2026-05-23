// Variables Initialization (Chapters 2, 3, 4)
var totalBudgetAmount = 0;
var totalExpensesAmount = 0;
var balanceAmount = 0;

// DOM Elements Retrieval (Chapters 58 - 67)
var budgetInput = document.getElementById("total-amount");
var setBudgetButton = document.getElementById("total-amount-button");
var expenseTitleInput = document.getElementById("product-title");
var expenseCostInput = document.getElementById("user-amount");
var checkAmountButton = document.getElementById("check-amount");

var totalBudgetDisplay = document.getElementById("amount");
var expensesDisplay = document.getElementById("expenditure-value");
var balanceDisplay = document.getElementById("balance-amount");
var expenseListContainer = document.getElementById("list");

// Error Elements
var budgetError = document.getElementById("budget-error");
var expenseError = document.getElementById("product-title-error");

// Functions (Chapters 35 - 38)

// 1. Set Budget Function
function setBudget() {
    var inputValue = budgetInput.value;

    // Validation (Chapters 8, 40)
    if (inputValue === "" || inputValue < 0) {
        budgetError.classList.remove("hide"); // Error show karein
        return;
    }
    budgetError.classList.add("hide"); // Valid hone par error hide karein

    // Math & Strings conversion (Chapters 26 - 29)
    totalBudgetAmount = Number(inputValue);
    balanceAmount = totalBudgetAmount - totalExpensesAmount;

    // Update Display
    updateUI();
    budgetInput.value = "";
}

// 2. Add Expense Function
function addExpense() {
    var title = expenseTitleInput.value;
    var costValue = expenseCostInput.value;

    // Validation
    if (title === "" || costValue === "" || costValue < 0) {
        expenseError.classList.remove("hide"); // Error show karein
        return;
    }
    expenseError.classList.add("hide"); // Valid hone par error hide karein

    var cost = Number(costValue);

    // Calculations (Chapters 5, 6, 7)
    totalExpensesAmount = totalExpensesAmount + cost;
    balanceAmount = totalBudgetAmount - totalExpensesAmount;

    // Create Main Container Row (Aapki CSS class: sublist-content)
    var expenseRow = document.createElement("div");
    expenseRow.className = "sublist-content"; 

    // Product Title Element (Aapki CSS class: product)
    var titleDiv = document.createElement("div");
    titleDiv.className = "product";
    titleDiv.innerHTML = title; // Chapter 57

    // Product Cost Element (Aapki CSS class: amount)
    var costDiv = document.createElement("div");
    costDiv.className = "amount";
    costDiv.innerHTML = cost;

    // Edit Button (Aapki CSS class: edit + Image regular icon)
    var editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';
    editBtn.onclick = function() {
        // Purani values ko wapas input boxes mein bhejna
        expenseTitleInput.value = title;
        expenseCostInput.value = cost;
        
        // Calculations se minus karna taake update ho sake
        totalExpensesAmount = totalExpensesAmount - cost;
        balanceAmount = totalBudgetAmount - totalExpensesAmount;
        
        // DOM se element remove karna (Chapter 66)
        expenseListContainer.removeChild(expenseRow);
        updateUI();
    };

    // Delete Button (Aapki CSS class: delete + Image regular icon)
    var deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
    deleteBtn.onclick = function() {
        totalExpensesAmount = totalExpensesAmount - cost;
        balanceAmount = totalBudgetAmount - totalExpensesAmount;
        expenseListContainer.removeChild(expenseRow); // DOM Removal (Chapter 66)
        updateUI();
    };

    // Elements ko sahi tarteeb se append karna (Bina faltu div containers ke)
    expenseRow.appendChild(titleDiv);
    expenseRow.appendChild(costDiv);
    expenseRow.appendChild(editBtn);
    expenseRow.appendChild(deleteBtn);

    expenseListContainer.appendChild(expenseRow);

    // Reset Inputs & Update UI
    updateUI();
    expenseTitleInput.value = "";
    expenseCostInput.value = "";
}

// 3. UI Updates Function
function updateUI() {
    totalBudgetDisplay.innerHTML = totalBudgetAmount;
    expensesDisplay.innerHTML = totalExpensesAmount;
    balanceDisplay.innerHTML = balanceAmount;
}

// Event Listeners (Chapters 48 - 55)
setBudgetButton.onclick = setBudget;
checkAmountButton.onclick = addExpense;
