document.getElementById('userEmail').textContent = localStorage.getItem('email') || '';
let allPayroll = [];

function logout() { localStorage.clear(); window.location.replace('/login.html'); }

function showAlert(msg, type = 'success') {
  const el = document.getElementById('alertBox');
  el.className = 'alert alert-' + type;
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 4000);
}

function calcNet() {
  const b = parseFloat(document.getElementById('payBasic').value)      || 0;
  const n = parseFloat(document.getElementById('payBonus').value)      || 0;
  const d = parseFloat(document.getElementById('payDeductions').value) || 0;
  document.getElementById('payNet').value = '₹' + (b + n - d).toLocaleString('en-IN');
}

async function loadEmployees() {
  const emps = await api.get('/api/employees');
  const sel  = document.getElementById('payEmployee');
  sel.innerHTML = '<option value="">-- Select --</option>';
  emps.forEach(e => sel.innerHTML += `<option value="${e.id}">${e.name}</option>`);
}

async function loadPayroll() {
  allPayroll = await api.get('/api/payroll');
  renderTable(allPayroll);
}

function renderTable(records) {
  const tbody = document.getElementById('payTable');
  if (!records.length) {
    tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state"><div class="icon">💰</div>No payroll records found</div></td></tr>`;
    return;
  }
  tbody.innerHTML = records.map(p => `
    <tr>
      <td><strong>${p.id}</strong></td>
      <td>${p.employeeName}</td>
      <td><span class="badge badge-blue">${p.month}</span></td>
      <td>${Number(p.basicSalary).toLocaleString('en-IN')}</td>
      <td style="color:#16a34a">+${Number(p.bonus).toLocaleString('en-IN')}</td>
      <td style="color:#dc2626">-${Number(p.deductions).toLocaleString('en-IN')}</td>
      <td><strong>₹${Number(p.netSalary).toLocaleString('en-IN')}</strong></td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="openEditModal(${p.id})">✏️ Edit</button>
        <button class="btn btn-danger  btn-sm" onclick="deletePayroll(${p.id})">🗑️</button>
      </td>
    </tr>`).join('');
}

function handleSearch() {
  const kw = document.getElementById('searchInput').value.toLowerCase();
  renderTable(allPayroll.filter(p => p.employeeName.toLowerCase().includes(kw)));
}

function openAddModal() {
  document.getElementById('modalTitle').textContent = 'Add Payroll';
  document.getElementById('payId').value          = '';
  document.getElementById('payEmployee').value    = '';
  document.getElementById('payMonth').value       = '';
  document.getElementById('payBasic').value       = '';
  document.getElementById('payBonus').value       = '0';
  document.getElementById('payDeductions').value  = '0';
  document.getElementById('payNet').value         = '';
  document.getElementById('modal').classList.add('show');
}

function openEditModal(id) {
  document.getElementById('modalTitle').textContent = 'Edit Payroll';
  const p = allPayroll.find(x => x.id === id);
  document.getElementById('payId').value          = p.id;
  document.getElementById('payEmployee').value    = p.employeeId;
  document.getElementById('payMonth').value       = p.month;
  document.getElementById('payBasic').value       = p.basicSalary;
  document.getElementById('payBonus').value       = p.bonus;
  document.getElementById('payDeductions').value  = p.deductions;
  calcNet();
  document.getElementById('modal').classList.add('show');
}

function closeModal() { document.getElementById('modal').classList.remove('show'); }

async function savePayroll() {
  const id = document.getElementById('payId').value;
  const payload = {
    employeeId:  parseInt(document.getElementById('payEmployee').value) || 0,
    month:       document.getElementById('payMonth').value.trim(),
    basicSalary: parseFloat(document.getElementById('payBasic').value) || 0,
    bonus:       parseFloat(document.getElementById('payBonus').value) || 0,
    deductions:  parseFloat(document.getElementById('payDeductions').value) || 0,
  };
  if (!payload.employeeId || !payload.month || !payload.basicSalary) {
    showAlert('Employee, month and basic salary are required', 'danger'); return;
  }
  try {
    if (id) {
      const r = await api.put('/api/payroll/' + id, payload);
      showAlert('Payroll updated. Net: ₹' + Number(r.netSalary).toLocaleString('en-IN'));
    } else {
      const r = await api.post('/api/payroll', payload);
      showAlert('Payroll added. Net: ₹' + Number(r.netSalary).toLocaleString('en-IN'));
    }
    closeModal(); loadPayroll();
  } catch (e) { showAlert(e.message, 'danger'); }
}

async function deletePayroll(id) {
  if (!confirm('Delete this payroll record?')) return;
  try {
    await api.delete('/api/payroll/' + id);
    showAlert('Payroll record deleted');
    loadPayroll();
  } catch (e) { showAlert(e.message, 'danger'); }
}

(async () => { await loadEmployees(); await loadPayroll(); })();
