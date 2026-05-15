document.getElementById('userEmail').textContent = localStorage.getItem('email') || '';
let allEmployees = [];

function logout() { localStorage.clear(); window.location.replace('/login.html'); }

function showAlert(msg, type = 'success') {
  const el = document.getElementById('alertBox');
  el.className = 'alert alert-' + type;
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 4000);
}

// ── Load departments into select ──────────────────────────────
async function loadDepts() {
  const depts = await api.get('/api/departments');
  const sel   = document.getElementById('empDept');
  sel.innerHTML = '<option value="">-- Select --</option>';
  depts.forEach(d => sel.innerHTML += `<option value="${d.id}">${d.name}</option>`);
}

// ── Load & render employees ───────────────────────────────────
async function loadEmployees() {
  allEmployees = await api.get('/api/employees');
  renderTable(allEmployees);
}

function renderTable(employees) {
  const tbody = document.getElementById('empTable');
  if (!employees.length) {
    tbody.innerHTML = `<tr><td colspan="9"><div class="empty-state"><div class="icon">👥</div>No employees found</div></td></tr>`;
    return;
  }
  tbody.innerHTML = employees.map(e => `
    <tr>
      <td><strong>${e.id}</strong></td>
      <td>${e.name}</td>
      <td>${e.email}</td>
      <td>${e.phone || '—'}</td>
      <td>${e.departmentName || '—'}</td>
      <td>${e.designation || '—'}</td>
      <td>₹${Number(e.salary).toLocaleString('en-IN')}</td>
      <td><span class="badge ${e.status === 'ACTIVE' ? 'badge-green' : 'badge-red'}">${e.status}</span></td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="openEditModal(${e.id})">✏️ Edit</button>
        <button class="btn btn-danger  btn-sm" onclick="deleteEmployee(${e.id}, '${e.name}')">🗑️</button>
      </td>
    </tr>`).join('');
}

function handleSearch() {
  const kw = document.getElementById('searchInput').value.toLowerCase();
  renderTable(allEmployees.filter(e =>
    e.name.toLowerCase().includes(kw) || String(e.id).includes(kw)));
}

// ── Modal ─────────────────────────────────────────────────────
function openAddModal() {
  document.getElementById('modalTitle').textContent = 'Add Employee';
  document.getElementById('empId').value    = '';
  document.getElementById('empName').value  = '';
  document.getElementById('empEmail').value = '';
  document.getElementById('empPhone').value = '';
  document.getElementById('empDesig').value = '';
  document.getElementById('empAddr').value  = '';
  document.getElementById('empDept').value  = '';
  document.getElementById('empSalary').value = '';
  document.getElementById('modal').classList.add('show');
}

async function openEditModal(id) {
  document.getElementById('modalTitle').textContent = 'Edit Employee';
  const e = await api.get('/api/employees/' + id);
  document.getElementById('empId').value     = e.id;
  document.getElementById('empName').value   = e.name;
  document.getElementById('empEmail').value  = e.email;
  document.getElementById('empPhone').value  = e.phone;
  document.getElementById('empDesig').value  = e.designation;
  document.getElementById('empAddr').value   = e.address;
  document.getElementById('empDept').value   = e.departmentId;
  document.getElementById('empSalary').value = e.salary;
  document.getElementById('modal').classList.add('show');
}

function closeModal() { document.getElementById('modal').classList.remove('show'); }

async function saveEmployee() {
  const id      = document.getElementById('empId').value;
  const payload = {
    name:         document.getElementById('empName').value.trim(),
    email:        document.getElementById('empEmail').value.trim(),
    phone:        document.getElementById('empPhone').value.trim(),
    designation:  document.getElementById('empDesig').value.trim(),
    address:      document.getElementById('empAddr').value.trim(),
    departmentId: parseInt(document.getElementById('empDept').value) || 0,
    salary:       parseFloat(document.getElementById('empSalary').value) || 0,
  };
  if (!payload.name || !payload.email) { showAlert('Name and email are required', 'danger'); return; }
  try {
    if (id) {
      await api.put('/api/employees/' + id, payload);
      showAlert('Employee updated successfully');
    } else {
      await api.post('/api/employees', payload);
      showAlert('Employee added successfully');
    }
    closeModal();
    loadEmployees();
  } catch (e) { showAlert(e.message, 'danger'); }
}

async function deleteEmployee(id, name) {
  if (!confirm(`Delete ${name}? This will mark them as inactive.`)) return;
  try {
    await api.delete('/api/employees/' + id);
    showAlert('Employee deleted');
    loadEmployees();
  } catch (e) { showAlert(e.message, 'danger'); }
}

// ── Init ──────────────────────────────────────────────────────
(async () => { await loadDepts(); await loadEmployees(); })();
