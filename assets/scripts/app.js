let ExpenseName;
let ExpensePrice;
function addExpense() {
    const expenseItem = document.createElement("li");

    expenseItem.textContent = currentExpenseName.value;

    expensesList.append(expenseItem);

    ExpensePrice =
        parseFloat(totalExpenses.textContent) +
        parseFloat(currentExpensePrice.value);

    totalExpenses.textContent = ExpensePrice.toString();
}
function deleteLastExpense(){
    expensesList.lastElementChild.remove();
    ExpensePrice=parseFloat(totalExpenses.textContent)-parseFloat(currentExpensePrice.value);
   totalExpenses.textContent=ExpensePrice.toString();
}
addButton.addEventListener("click",addExpense);
deleteButton.addEventListener("click",deleteLastExpense);
