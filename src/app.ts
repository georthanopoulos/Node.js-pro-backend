import express from 'express';
import userRoutes from './routes/user.routes';
import authRoutes from './routes/auth.routes';
import { setupSwagger } from './swagger';
import cors from 'cors'; 

const app = express();
app.use(express.json());

// app.use(cors());

app.use(cors({
    origin: ['http://localhost:4200']
}))

setupSwagger(app);
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes);
// app.use('/api/roles', roleRoutes);


export default app;