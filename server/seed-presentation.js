import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import CareerProfile from './models/CareerProfile.js';
import Goal from './models/Goal.js';
import JobApplication from './models/JobApplication.js';
import ChatSession from './models/ChatSession.js';
import SkillHistory from './models/SkillHistory.js';

dotenv.config();

async function seedData() {
    try {
        console.log('🌱 Connecting to MongoDB Atlas for presentation seed...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected successfully!');

        const targetEmail = 'shark@animal.com';

        // Clean existing records for this email
        const existingUser = await User.findOne({ email: targetEmail });
        if (existingUser) {
            console.log(`🧹 Cleaning existing data for ${targetEmail}...`);
            await CareerProfile.deleteMany({ user: existingUser._id });
            await Goal.deleteMany({ user: existingUser._id });
            await JobApplication.deleteMany({ user: existingUser._id });
            await ChatSession.deleteMany({ user: existingUser._id });
            await SkillHistory.deleteMany({ user: existingUser._id });
            await User.deleteOne({ _id: existingUser._id });
            console.log('✅ Previous user data cleared.');
        }

        // 1. Create User
        console.log('👤 Creating User account...');
        const user = new User({
            name: 'Shark Professional',
            email: targetEmail,
            password: 'Shark123', // Will be hashed automatically by userSchema pre-save hook
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        });
        await user.save();
        console.log(`✅ User created! ID: ${user._id}`);

        // 2. Create Career Profile
        console.log('📋 Creating rich Career Profile...');
        const profile = new CareerProfile({
            user: user._id,
            currentRole: 'Full-Stack Software Engineer',
            targetRole: 'Lead AI & Full-Stack Architect',
            yearsOfExperience: 3,
            industry: 'Software & Artificial Intelligence',
            preferredWorkStyle: 'remote',
            preferredLocation: 'Jakarta / Remote Worldwide',
            salaryExpectation: {
                min: 25000000,
                max: 45000000,
                currency: 'IDR'
            },
            careerScore: 88,
            lastAnalysis: new Date(),
            skills: [
                { name: 'JavaScript / TypeScript', level: 92, category: 'technical' },
                { name: 'React.js & Next.js', level: 90, category: 'technical' },
                { name: 'Node.js & Express', level: 88, category: 'technical' },
                { name: 'Python & AI Integration', level: 82, category: 'technical' },
                { name: 'MongoDB & Database Design', level: 85, category: 'technical' },
                { name: 'Docker & Microservices', level: 80, category: 'technical' },
                { name: 'System Architecture', level: 75, category: 'technical' },
                { name: 'Communication & Leadership', level: 88, category: 'soft' }
            ],
            interests: [
                'Artificial Intelligence & LLMs',
                'Multi-Agent Systems',
                'Cloud Architecture',
                'UI/UX Design',
                'Open Source'
            ],
            careerGoals: [
                { title: 'Kuasai Multi-Agent AI Systems', targetDate: new Date(Date.now() + 30 * 86400000), status: 'in_progress' },
                { title: 'Dapatkan Sertifikasi AWS Solutions Architect', targetDate: new Date(Date.now() + 90 * 86400000), status: 'not_started' },
                { title: 'Rilis App AI Career Advisor ke Production', targetDate: new Date(Date.now() - 5 * 86400000), status: 'completed' }
            ],
            analysisHistory: [
                {
                    date: new Date(Date.now() - 30 * 86400000),
                    score: 72,
                    insights: 'Skill dasar Web Development sangat baik. Disarankan untuk mulai mempelajari integrasi AI dan sistem Docker.'
                },
                {
                    date: new Date(Date.now() - 15 * 86400000),
                    score: 80,
                    insights: 'Kemajuan signifikan pada arsitektur microservices dan integrasi OpenRouter AI.'
                },
                {
                    date: new Date(),
                    score: 88,
                    insights: 'Sangat kompeten dalam arsitektur Full-Stack & AI Multi-Agent. Siap menuju jenjang Lead Architect.'
                }
            ]
        });
        await profile.save();
        console.log('✅ Career Profile created.');

        // 3. Create Goals
        console.log('🎯 Creating Goals...');
        await Goal.insertMany([
            {
                user: user._id,
                title: 'Kuasai Multi-Agent AI Framework & Prompt Engineering',
                description: 'Mempelajari cara membangun agen AI independen untuk analisis data otomatis dan pembuatan roadmap.',
                targetSkill: 'Python & AI Integration',
                startingLevel: 50,
                currentLevel: 82,
                targetLevel: 95,
                deadline: new Date(Date.now() + 30 * 86400000),
                status: 'active',
                milestones: [
                    { title: 'Pelajari konsep LLM & OpenRouter API', completed: true, completedAt: new Date(Date.now() - 20 * 86400000) },
                    { title: 'Implementasi Multi-Agent Orchestrator', completed: true, completedAt: new Date(Date.now() - 5 * 86400000) },
                    { title: 'Optimasi latency & token consumption', completed: false }
                ]
            },
            {
                user: user._id,
                title: 'Mastering System Design & Distributed Systems',
                description: 'Mendalami load balancing, caching strategi (Redis), dan arsitektur event-driven.',
                targetSkill: 'System Architecture',
                startingLevel: 40,
                currentLevel: 75,
                targetLevel: 90,
                deadline: new Date(Date.now() + 60 * 86400000),
                status: 'active',
                milestones: [
                    { title: 'Baca buku Designing Data-Intensive Applications', completed: true, completedAt: new Date(Date.now() - 10 * 86400000) },
                    { title: 'Desain skema database sharding & caching', completed: false }
                ]
            },
            {
                user: user._id,
                title: 'Peluncuran Aplikasi AI Career Advisor',
                description: 'Containerization dengan Docker, setup MongoDB Atlas, dan deployment.',
                targetSkill: 'Docker & Microservices',
                startingLevel: 30,
                currentLevel: 100,
                targetLevel: 100,
                deadline: new Date(Date.now() - 2 * 86400000),
                status: 'completed',
                completedAt: new Date(Date.now() - 2 * 86400000),
                milestones: [
                    { title: 'Buat docker-compose setup', completed: true, completedAt: new Date(Date.now() - 3 * 86400000) },
                    { title: 'Integrasi MongoDB Atlas Cloud', completed: true, completedAt: new Date(Date.now() - 2 * 86400000) }
                ]
            }
        ]);
        console.log('✅ Goals created.');

        // 4. Create Job Applications
        console.log('💼 Creating Job Applications...');
        await JobApplication.insertMany([
            {
                user: user._id,
                jobTitle: 'Senior AI Full-Stack Engineer',
                company: 'TechCorp Global',
                location: 'Jakarta / Remote',
                jobUrl: 'https://example.com/job/senior-ai-engineer',
                salary: { min: 30000000, max: 42000000, currency: 'IDR' },
                status: 'interview',
                appliedDate: new Date(Date.now() - 12 * 86400000),
                source: 'linkedin',
                notes: 'Tahap interview teknis berlangsung sangat lancar. Diskusi seputar arsitektur LLM dan React.',
                interviews: [
                    {
                        type: 'phone',
                        scheduledAt: new Date(Date.now() - 8 * 86400000),
                        completedAt: new Date(Date.now() - 8 * 86400000),
                        notes: 'HR Screening: Lolos ke tahap technical test.'
                    },
                    {
                        type: 'technical',
                        scheduledAt: new Date(Date.now() - 2 * 86400000),
                        completedAt: new Date(Date.now() - 2 * 86400000),
                        notes: 'Coding challenge System Design & AI Agents. Lolos ke User / Final Interview.'
                    }
                ],
                reminders: [
                    {
                        type: 'interview_prep',
                        dueDate: new Date(Date.now() + 2 * 86400000),
                        message: 'Persiapkan materi arsitektur cloud untuk Final Interview minggu depan.',
                        completed: false
                    }
                ],
                contacts: [
                    { name: 'Sarah Jenkins', role: 'Tech Recruiter', email: 'sarah@techcorp.com' }
                ]
            },
            {
                user: user._id,
                jobTitle: 'Lead Software Engineer - AI Products',
                company: 'Unicorn Tech Indonesia',
                location: 'Jakarta South',
                salary: { min: 35000000, max: 50000000, currency: 'IDR' },
                status: 'offer',
                appliedDate: new Date(Date.now() - 20 * 86400000),
                source: 'referral',
                notes: 'Menerima offer letter resmi! Paket kompensasi sangat menarik.',
                offer: {
                    salary: 40000000,
                    bonus: 80000000,
                    benefits: 'Health Insurance, Remote Allowance, Stock Options',
                    startDate: new Date(Date.now() + 25 * 86400000)
                }
            },
            {
                user: user._id,
                jobTitle: 'Full-Stack React & Node Engineer',
                company: 'Bukalapak Tech',
                location: 'Hybrid Jakarta',
                status: 'applied',
                appliedDate: new Date(Date.now() - 5 * 86400000),
                source: 'company_website'
            },
            {
                user: user._id,
                jobTitle: 'Principal Systems Architect',
                company: 'Global AI Labs',
                location: 'Remote US/Asia',
                status: 'saved',
                source: 'linkedin'
            }
        ]);
        console.log('✅ Job Applications created.');

        // 5. Create Chat Sessions
        console.log('💬 Creating AI Chat Sessions...');
        await ChatSession.insertMany([
            {
                user: user._id,
                title: 'Rekomendasi Roadmap Fullstack ke Lead AI Architect',
                isActive: true,
                messages: [
                    {
                        role: 'user',
                        content: 'Halo AI Advisor! Bagaimana langkah terbaik bagi saya untuk transisi dari Senior Fullstack ke Lead AI Architect?',
                        timestamp: new Date(Date.now() - 3 * 86400000)
                    },
                    {
                        role: 'assistant',
                        content: `Halo **Shark**! Transisi dari Senior Full-Stack ke **Lead AI Architect** adalah langkah karir yang sangat prospektif.

Berikut 4 fokus utama yang perlu Anda tingkatkan:

1. **AI & LLM Orchestration**:
   - Kuasai konsep Multi-Agent Systems, RAG (Retrieval-Augmented Generation), dan Prompt Engineering.
   - Pahami cara menghubungkan LLM dengan database vektor (ChromaDB / Pinecone).

2. **System Design & Cloud Scale**:
   - Pelajari arsitektur mikroserver asinkron dan caching layer.
   - Pahami optimasi biaya token dan latency API.

3. **Leadership & Technical Strategy**:
   - Asah kemampuan memimpin tim engineer dan mendesain arsitektur produk yang scalable.

Profil Anda saat ini memiliki skor **88/100**. Anda sudah memiliki fondasi yang sangat kuat! 🚀`,
                        timestamp: new Date(Date.now() - 3 * 86400000)
                    },
                    {
                        role: 'user',
                        content: 'Terima kasih! Skill teknis apa yang paling dicari oleh perusahaan Unicorn saat ini?',
                        timestamp: new Date(Date.now() - 2 * 86400000)
                    },
                    {
                        role: 'assistant',
                        content: `Berdasarkan analisis pasar kerja terbaru, perusahaan Unicorn sangat mencari kombinasi skill berikut:

- **Frontend & Fullstack**: React / Next.js dengan Server-Driven UI & TypeScript.
- **Backend & Data**: Node.js / Go / Python untuk microservices real-time.
- **AI Integration**: Pengalaman membangun aplikasi produktif berbasis LLM (seperti OpenRouter, OpenAI, LangChain).
- **DevOps**: Containerization (Docker, Kubernetes) & CI/CD Pipelines.

Pengalaman Anda membangun **AI Career Advisor** adalah contoh portofolio yang sangat kuat untuk ditunjukkan dalam interview! 💼`,
                        timestamp: new Date(Date.now() - 2 * 86400000)
                    }
                ]
            },
            {
                user: user._id,
                title: 'Persiapan Technical Interview System Design',
                isActive: true,
                messages: [
                    {
                        role: 'user',
                        content: 'Bisa berikan contoh pertanyaan System Design yang sering keluar untuk posisi Senior Engineer?',
                        timestamp: new Date(Date.now() - 1 * 86400000)
                    },
                    {
                        role: 'assistant',
                        content: `Tentu! Berikut 3 topik System Design terpopuler:

1. **Design a Rate Limiter Service**:
   - Jelaskan algoritma Token Bucket vs Leaky Bucket.
   - Penggunaan Redis sebagai in-memory store.

2. **Design a Real-time AI Chatbot Platform**:
   - WebSocket vs Server-Sent Events (SSE) untuk streaming balasan AI.
   - Skema caching balasan umum untuk menghemat token API.

3. **Design a Scalable Job Board & Matching Engine**:
   - Arsitektur pencarian teks penuh (Elasticsearch / Full-text MongoDB).

Apakah Anda ingin kita melakukan simulasi mock interview untuk salah satu topik di atas?`,
                        timestamp: new Date(Date.now() - 1 * 86400000)
                    }
                ]
            }
        ]);
        console.log('✅ Chat Sessions created.');

        // 6. Create Skill History Tracking (for progress charts)
        console.log('📈 Creating Skill Progress History...');
        const skillsToTrack = [
            { skill: 'JavaScript / TypeScript', base: 80 },
            { skill: 'React.js & Next.js', base: 75 },
            { skill: 'Node.js & Express', base: 70 },
            { skill: 'Python & AI Integration', base: 50 },
            { skill: 'Docker & Microservices', base: 55 }
        ];

        const historyEntries = [];
        for (let i = 30; i >= 0; i -= 5) {
            const date = new Date(Date.now() - i * 86400000);
            const progressRatio = (30 - i) / 30; // 0 to 1

            for (const item of skillsToTrack) {
                const currentLevel = Math.min(100, Math.round(item.base + progressRatio * 20));
                historyEntries.push({
                    user: user._id,
                    skill: item.skill,
                    level: currentLevel,
                    source: i === 0 ? 'ai_analysis' : 'manual',
                    recordedAt: date
                });
            }
        }
        await SkillHistory.insertMany(historyEntries);
        console.log('✅ Skill History created.');

        console.log('\n🎉 ALL PRESENTATION DUMMY DATA SEEDED SUCCESSFULLY!');
        console.log('====================================================');
        console.log('📧 Email    : shark@animal.com');
        console.log('🔑 Password : Shark123');
        console.log('====================================================\n');

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
}

seedData();
