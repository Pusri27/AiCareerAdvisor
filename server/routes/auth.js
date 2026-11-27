import express from 'express';
import User from '../models/User.js';
import CareerProfile from '../models/CareerProfile.js';
import Goal from '../models/Goal.js';
import SkillHistory from '../models/SkillHistory.js';
import JobApplication from '../models/JobApplication.js';
import { generateToken, protect } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { registerValidation, loginValidation } from '../middleware/validator.js';

const router = express.Router();

const DEMO_EMAIL = 'demo@career.pusriananda.site';
const DEMO_SEED_SKILLS = [
    { name: 'TypeScript', level: 82, category: 'technical' },
    { name: 'React', level: 86, category: 'technical' },
    { name: 'Node.js', level: 78, category: 'technical' },
    { name: 'PostgreSQL', level: 72, category: 'technical' },
    { name: 'System Design', level: 64, category: 'domain' },
    { name: 'AWS', level: 58, category: 'technical' },
];

// @route   POST /api/auth/demo
// @desc    Instant 1-click live demo workspace login
// @access  Public
router.post('/demo', async (req, res) => {
    try {
        let user = await User.findOne({ email: DEMO_EMAIL });

        if (!user) {
            user = await User.create({
                name: 'Alex Rivera',
                email: DEMO_EMAIL,
                password: 'DemoUser2026!Secure'
            });
        }

        let profile = await CareerProfile.findOne({ user: user._id });
        if (!profile || !profile.currentRole || !profile.skills?.length) {
            profile = await CareerProfile.findOneAndUpdate(
                { user: user._id },
                {
                    user: user._id,
                    currentRole: 'Full-Stack Engineer',
                    targetRole: 'Senior Staff Engineer',
                    yearsOfExperience: 4,
                    industry: 'Cloud & SaaS',
                    preferredWorkStyle: 'hybrid',
                    preferredLocation: 'Singapore',
                    careerScore: 76,
                    skills: DEMO_SEED_SKILLS,
                },
                { new: true, upsert: true }
            );
        }

        const existingHistory = await SkillHistory.countDocuments({ user: user._id });
        if (existingHistory === 0) {
            const now = Date.now();
            const snapshots = [
                { daysAgo: 21, delta: -12 },
                { daysAgo: 14, delta: -7 },
                { daysAgo: 7, delta: -3 },
                { daysAgo: 0, delta: 0 },
            ];
            const historyDocs = [];
            for (const snap of snapshots) {
                for (const skill of DEMO_SEED_SKILLS.slice(0, 4)) {
                    historyDocs.push({
                        user: user._id,
                        skill: skill.name,
                        level: Math.max(20, skill.level + snap.delta),
                        source: 'manual',
                        recordedAt: new Date(now - snap.daysAgo * 86400000),
                    });
                }
            }
            await SkillHistory.insertMany(historyDocs);
        }

        const existingGoals = await Goal.countDocuments({ user: user._id });
        if (existingGoals === 0) {
            const deadline1 = new Date(Date.now() + 45 * 86400000);
            const deadline2 = new Date(Date.now() + 60 * 86400000);
            await Goal.insertMany([
                {
                    user: user._id,
                    title: 'Master Distributed System Design',
                    targetSkill: 'System Design',
                    startingLevel: 50,
                    currentLevel: 64,
                    targetLevel: 85,
                    progress: 40,
                    deadline: deadline1,
                    status: 'active',
                    milestones: [
                        { title: 'Design rate limiter & caching layer', completed: true },
                        { title: 'Complete event-driven architecture study', completed: false },
                    ],
                },
                {
                    user: user._id,
                    title: 'AWS Solutions Architect Readiness',
                    targetSkill: 'AWS',
                    startingLevel: 45,
                    currentLevel: 58,
                    targetLevel: 80,
                    progress: 37,
                    deadline: deadline2,
                    status: 'active',
                    milestones: [
                        { title: 'Deploy multi-region ECS service', completed: true },
                        { title: 'Pass 2 timed practice exams', completed: false },
                    ],
                },
            ]);
        }

        const existingApps = await JobApplication.countDocuments({ user: user._id });
        if (existingApps === 0) {
            await JobApplication.insertMany([
                {
                    user: user._id,
                    jobTitle: 'Senior Full-Stack Engineer',
                    company: 'Stripe',
                    location: 'Singapore (Hybrid)',
                    status: 'interview',
                    appliedDate: new Date(Date.now() - 8 * 86400000),
                },
                {
                    user: user._id,
                    jobTitle: 'Staff Frontend Architect',
                    company: 'Linear',
                    location: 'Remote',
                    status: 'applied',
                    appliedDate: new Date(Date.now() - 4 * 86400000),
                },
                {
                    user: user._id,
                    jobTitle: 'Backend Platform Engineer',
                    company: 'Datadog',
                    location: 'Remote',
                    status: 'saved',
                },
            ]);
        }

        const token = generateToken(user._id);

        res.json({
            success: true,
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                token,
                isDemo: true
            }
        });
    } catch (error) {
        console.error('Demo Login Error:', error);
        res.status(500).json({
            success: false,
            message: 'Unable to launch demo workspace'
        });
    }
});

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', authLimiter, registerValidation, async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // Create user
        const user = await User.create({ name, email, password });

        // Create empty career profile
        await CareerProfile.create({ user: user._id });

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                token
            }
        });
    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', authLimiter, loginValidation, async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check for user
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            success: true,
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                token
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
