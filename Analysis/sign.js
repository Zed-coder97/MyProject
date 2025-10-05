const signupBtn = document.getElementById('signupBtn');
signupBtn.addEventListener('click', () => {
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();

  if (!name || !email || !password) { alert('Please fill all fields.'); return; }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) { alert('Invalid email format.'); return; }
  if (password.length < 6) { alert('Password must be at least 6 characters.'); return; }

  // Save to localStorage
  localStorage.setItem('censusUser', JSON.stringify({name,email,password}));
  alert('Account created successfully! Redirecting to login...');
  window.location.href = 'login.html';
});

// Google login button (just demo)
document.getElementById('googleSignInBtn').addEventListener('click', () => {
  google.accounts.id.prompt();
});