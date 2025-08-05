const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

const internData = {
  internName: 'John Doe',
  referralCode: 'johndoe2025',
  totalDonations: 1000,
};

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // In a real application, you'd want to authenticate the user here
  // For simplicity, we'll just return the dummy data
  res.json(internData);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
