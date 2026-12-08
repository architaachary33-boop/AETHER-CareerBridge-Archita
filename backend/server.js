const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors({
  origin: 'http://localhost:5173'
}));




app.use(express.json());

// Opportunities data
const opportunities = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'TCS',
    location: 'Bengaluru'
  },
  {
    id: 2,
    title: 'Data Analyst Intern',
    company: 'Infosys',
    location: 'Bhubaneswar'
  },
  {
    id: 3,
    title: 'Python Developer Intern',
    company: 'Wipro',
    location: 'Hyderabad'
  }
];

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to CareerBridge Backend!');
});

// Health API
app.get('/api/health', (req, res) => {
  res.json({
    message: 'CareerBridge Backend is running!',
    status: 'Success'
  });
});

// Get all opportunities
app.get('/api/opportunities', (req, res) => {
  res.json(opportunities);
});

// Get opportunity by ID
app.get('/api/opportunities/:id', (req, res) => {
  const id = Number(req.params.id);

  const opportunity = opportunities.find(
    job => job.id === id
  );

  if (!opportunity) {
    return res.status(404).json({
      message: 'Opportunity not found'
    });
  }

  res.json(opportunity);
});

// Start server
app.listen(PORT, () => {
  console.log(`CareerBridge running on port ${PORT}`);
});