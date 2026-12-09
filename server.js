require('dotenv').config();
const express = require('express');
const cors = require('cors');

const tableRoutes = require('./Routes/table.routes');
const emailRoutes = require('./Routes/email.routes');
const fileRoutes = require('./Routes/file.routes');
const authRoutes = require('./Routes/auth.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Welcome to the Generic NodeJS API');
});

// Route handlers - incoming urls are routed to the appropriate module based on the route prefix
app.use('/', tableRoutes);
app.use('/email', emailRoutes);
app.use('/file', fileRoutes);
app.use('/auth', authRoutes);

app.listen(process.env.APP_PORT, () => {
    console.log(`Server is running on port http://localhost:${process.env.APP_PORT}`);
});