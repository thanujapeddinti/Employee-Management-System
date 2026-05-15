document.getElementById('userEmail').textContent = localStorage.getItem('email') || '';

async function loadStats() {
  try {
    const [emp, dept, pay] = await Promise.all([
      api.get('/api/employees/count'),
      api.get('/api/departments/count'),
      api.get('/api/payroll/summary'),
    ]);
    document.getElementById('empCount').textContent     = emp.count;
    document.getElementById('deptCount').textContent    = dept.count;
    document.getElementById('payrollTotal').textContent =
      '₹' + Number(pay.totalPayroll).toLocaleString('en-IN');
  } catch (e) { console.error('Stats error:', e); }
}

function logout() {
  localStorage.clear();
  window.location.replace('/login.html');
}

loadStats();
