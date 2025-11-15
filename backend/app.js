const express = require('express');
const cors = require('cors');
const sessionRoutes = require('./routes/sessions');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/sessions', sessionRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

