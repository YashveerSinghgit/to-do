import dotenv from 'dotenv'
import express from 'express'
import connectDB from './config/db.js';
import taskRoutes from './routes/task.js';
import authRoutes from './routes/auth.js';
import errorHandler from './middlewares/errorHandler.js';
import { protect } from './middlewares/authProtect.js';
import { logger } from './middlewares/logger.js';
import fileUpload from 'express-fileupload';


const app = express();
dotenv.config({ path: './config/config.env' })

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(logger);
app.get('/ping', (req, res) => {
    res.send('You pingged?');
}) 

app.use(fileUpload());
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', protect, taskRoutes);
// Middleware to handle errors
app.use(errorHandler);


connectDB();
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})