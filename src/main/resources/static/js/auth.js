// auth.js — runs in <head> of every protected page
// Redirects to login if no valid token found
(function () {
  var token = localStorage.getItem('token');
  if (!token || token === 'undefined' || token === 'null') {
    document.documentElement.style.visibility = 'hidden';
    window.location.replace('/login.html');
  }
})();
