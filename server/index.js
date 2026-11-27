import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import connectDB from './config/db.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route imports
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import agentRoutes from './routes/agent.js';
import jobRoutes from './routes/jobs.js';
import progressRoutes from './routes/progress.js';
import applicationsRoutes from './routes/applications.js';

const app = express();

// Security Middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
    crossOriginEmbedderPolicy: false,
}));

// CORS - Allow frontend domains
const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:5173',
    'https://ai-career-advisor.vercel.app',
    'https://ai-career-advisor-opal.vercel.app',
    'https://career.pusriananda.site',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (same-origin, mobile apps, curl, etc.)
        if (!origin) return callback(null, true);

        // Allow listed origins, Vercel preview deployments, and pusriananda.site subdomains
        if (
            allowedOrigins.includes(origin) ||
            /\.vercel\.app$/.test(origin) ||
            /^https:\/\/([a-z0-9-]+\.)?pusriananda\.site$/.test(origin)
        ) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware to ensure DB connection per request on Vercel
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        console.error('Database connection error on request:', err.message);
        res.status(500).json({
            success: false,
            message: 'Database connection failed: ' + err.message
        });
    }
});

// API Routes (rate limiting applied per route)
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/agent', agentRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/applications', applicationsRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'AI Career Advisor API'
    });
});

// 404 handler
app.use(notFound);

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`CareerAI API running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
    });
}

export default app;
