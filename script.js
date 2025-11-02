const scanInput = document.getElementById('scanInput');
const scanBtn = document.getElementById('scanBtn');
const nameInput = document.getElementById('nameInput');
const qtyInput = document.getElementById('qtyInput');
const barcodeInput = document.getElementById('barcodeInput');
const addBtn = document.getElementById('addBtn');
const stockTable = document.getElementById('stockTable');

let inventory = [];

// ----- Add Product -----
addBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  const qty = qtyInput.value.trim();
  const barcode = barcodeInput.value.trim();

  if (!name || !qty || !barcode) {
    alert('Please fill all fields!');
    return;
  }

  const existing = inventory.find(item => item.barcode === barcode);
  if (existing) {
    existing.quantity = parseInt(existing.quantity) + parseInt(qty);
  } else {
    inventory.push({ name, quantity: qty, barcode });
  }

  nameInput.value = '';
  qtyInput.value = '';
  barcodeInput.value = '';
  nameInput.focus();

  renderTable();
});

// ----- Scan Button -----
scanBtn.addEventListener('click', () => {
  const code = scanInput.value.trim();
  if (!code) return;
  alert(`Scanned: ${code}`);
  scanInput.value = '';
});

// ----- Delete Product -----
function deleteProduct(barcode) {
  inventory = inventory.filter(item => item.barcode !== barcode);
  renderTable();
}

// ----- Render Table -----
function renderTable() {
  stockTable.innerHTML = '';
  inventory.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>${item.barcode}</td>
      <td><button onclick="deleteProduct('${item.barcode}')">Delete</button></td>
    `;
    stockTable.appendChild(row);
  });
}

// ----- Enter Key Navigation -----
scanInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') scanBtn.click();
});
nameInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') qtyInput.focus();
});
qtyInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') barcodeInput.focus();
});
barcodeInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addBtn.click();
});
