const loginForm = document.getElementById('login-form');
const dashboard = document.getElementById('dashboard');
const internName = document.getElementById('intern-name');
const referralCode = document.getElementById('referral-code');
const totalDonations = document.getElementById('total-donations');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('http://localhost:3001/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (response.ok) {
      const data = await response.json();
      internName.textContent = data.internName;
      referralCode.textContent = `Referral Code: ${data.referralCode}`;
      totalDonations.textContent = `Total Donations: ₹${data.totalDonations}`;
      dashboard.style.display = 'block';
      loginForm.style.display = 'none';
    } else {
      alert('Invalid credentials');
    }
  } catch (err) {
    console.error(err);
    alert('Failed to connect to server');
  }
});
