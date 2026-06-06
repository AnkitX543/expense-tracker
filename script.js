const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const transactionList = document.getElementById("transaction-list");
const balance = document.getElementById("balance");

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateBalance() {
    const total = transactions.reduce(
        (sum, transaction) => sum + transaction.amount,
        0
    );

    balance.textContent = total.toFixed(2);
}

function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${transaction.description} : ₹${transaction.amount}
            <button class="delete-btn" onclick="deleteTransaction(${index})">
                X
            </button>
        `;

        transactionList.appendChild(li);
    });

    updateBalance();
    saveTransactions();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    renderTransactions();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newTransaction = {
        description: description.value,
        amount: Number(amount.value)
    };

    transactions.push(newTransaction);

    description.value = "";
    amount.value = "";

    renderTransactions();
});

renderTransactions();