let balance = 1000;

const balanceEl = document.getElementById("balance");
const amountEl = document.getElementById("amount");
const messageEl = document.getElementById("message");

function updateUI() {
  balanceEl.textContent = `Balance: $${balance}`;
}

function getAmount() {
  const amount = Number(amountEl.value);

  if (!amount || amount <= 0) {
    messageEl.textContent = "Invalid amount!";
    messageEl.style.color = "red";
    return null;
  }

  return amount;
}

function deposit() {
  const amount = getAmount();
  if (amount === null) return;

  balance += amount;
  updateUI();

  messageEl.textContent = "Deposit successful!";
  messageEl.style.color = "green";
  amountEl.value = "";
}

function withdraw() {
  const amount = getAmount();
  if (amount === null) return;

  if (amount > balance) {
    messageEl.textContent = "Insufficient balance!";
    messageEl.style.color = "red";
    return;
  }

  balance -= amount;
  updateUI();

  messageEl.textContent = "Withdrawal successful!";
  messageEl.style.color = "green";
  amountEl.value = "";
}
