document.getElementById('userEmail').textContent = localStorage.getItem('email') || '';
let allDepts = [];

function logout() { localStorage.clear(); window.location.replace('/login.html'); }

function showAlert(msg, type = 'success') {
  const el = document.getElementById('alertBox');
  el.className = 'alert alert-' + type;
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 4000);
}

async function loadDepts() {
  allDepts = await api.get('/api/departments');
  renderTable(allDepts);
}

function renderTable(depts) {
  const tbody = document.getElementById('deptTable');

  if (!depts.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="empty-state">
            <div class="icon">🏢</div>
            No departments found
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = depts.map((d, index) => `
    <tr>
      <td><strong>${index + 1}</strong></td>
      <td>${d.name}</td>
      <td>${d.managerName || '—'}</td>
      <td>
        <span class="badge badge-blue">
          ${d.employeeCount} employees
        </span>
      </td>
      <td>
        <button class="btn btn-warning btn-sm"
          onclick="openEditModal(${d.id})">
          ✏️ Edit
        </button>

        <button class="btn btn-danger btn-sm"
          onclick="deleteDept(${d.id}, '${d.name}')">
          🗑️
        </button>
      </td>
    </tr>
  `).join('');
}
function handleSearch() {
  const kw = document.getElementById('searchInput').value.toLowerCase();
  renderTable(allDepts.filter(d => d.name.toLowerCase().includes(kw)));
}
function openAddModal() {
  document.getElementById('modalTitle').textContent = 'Add Department';
  document.getElementById('deptId').value      = '';
  document.getElementById('deptName').value    = '';
  document.getElementById('deptManager').value = '';
  document.getElementById('modal').classList.add('show');
}

async function openEditModal(id) {
  document.getElementById('modalTitle').textContent = 'Edit Department';
  const d = allDepts.find(x => x.id === id);
  document.getElementById('deptId').value      = d.id;
  document.getElementById('deptName').value    = d.name;
  document.getElementById('deptManager').value = d.managerName || '';
  document.getElementById('modal').classList.add('show');
}

function closeModal() { document.getElementById('modal').classList.remove('show'); }

async function saveDept() {
  const id      = document.getElementById('deptId').value;
  const payload = {
    name:        document.getElementById('deptName').value.trim(),
    managerName: document.getElementById('deptManager').value.trim(),
  };
  if (!payload.name) { showAlert('Department name is required', 'danger'); return; }
  try {
    if (id) {
      await api.put('/api/departments/' + id, payload);
      showAlert('Department updated');
    } else {
      await api.post('/api/departments', payload);
      showAlert('Department added');
    }
    closeModal(); loadDepts();
  } catch (e) { showAlert(e.message, 'danger'); }
}

async function deleteDept(id, name) {
  if (!confirm(`Delete department "${name}"? Employees will be unassigned.`)) return;
  try {
    await api.delete('/api/departments/' + id);
    showAlert('Department deleted');
    loadDepts();
  } catch (e) { showAlert(e.message, 'danger'); }
}

loadDepts();
