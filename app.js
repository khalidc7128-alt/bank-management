const API_URL = "http://localhost:8080";

// Create Account
document.getElementById("createForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("accName").value;
  const accNo = document.getElementById("accNumber").value;
  const balance = document.getElementById("initialDeposit").value;

  const res = await fetch(`${API_URL}/create?accNo=${accNo}&name=${encodeURIComponent(name)}&balance=${balance}`, {
    method: "POST"
  });
  alert(await res.text());
  e.target.reset();
  loadHistory();
});

// Find Account / Check Balance
document.getElementById("findForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const accNo = document.getElementById("searchAccNo").value;
  const res = await fetch(`${API_URL}/find?accNo=${accNo}`);
  const text = await res.text();
  document.getElementById("accountDetails").innerText = text;
});

// Deposit / Withdraw
async function handleTransaction(type) {
  const accNo = document.getElementById("txnAccNo").value;
  const amount = document.getElementById("txnAmount").value;

  if (!accNo || !amount) {
    alert("Please enter Account Number and Amount.");
    return;
  }

  const res = await fetch(`${API_URL}/${type}?accNo=${accNo}&amount=${amount}`, {
    method: "POST"
  });
  alert(await res.text());
  loadHistory();
}

// Load Transaction History
async function loadHistory() {
  const res = await fetch(`${API_URL}/history`);
  const data = await res.json();
  const tbody = document.getElementById("historyBody");
  tbody.innerHTML = "";

  data.forEach(item => {
    tbody.innerHTML += `
      <tr>
        <td>${item.accNo}</td>
        <td>${item.type}</td>
        <td>₹${item.amount}</td>
        <td>₹${item.balance}</td>
      </tr>
    `;
  });
}

loadHistory();