import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import walletRoutes from './routes/walletRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use('/api/wallets', walletRoutes);

app.get('/', (req: Request, res: Response) => {
    res.send('Budget Tracker API is running 🚀');
});

await connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});