
document.getElementById('loginBtn').addEventListener('click', () => {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();
  const storedUser = JSON.parse(localStorage.getItem('censusUser'));

  if (!email || !password) { alert('Please fill both fields.'); return; }
  if (!storedUser) { alert('No account found. Please sign up first.'); return; }

  if (email === storedUser.email && password === storedUser.password) {
    window.open('http://127.0.0.1:3000/census/index.html', '_blank');
  } else {
    alert('Email or password is incorrect.');
  }
});

document.getElementById('resetLoginText').addEventListener('click', () => {
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
});

document.getElementById('forgotPassword').addEventListener('click', () => {
  alert('Password reset instructions sent to your email (demo).');
});

document.getElementById('googleSignInBtn').addEventListener('click', () => {
  google.accounts.id.prompt();
});
