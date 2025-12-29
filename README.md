🌿 Serenity Journal
Serenity Journal is a full-stack mental health wellness platform designed to bridge the gap between self-reflection and professional support. It provides users with a safe space to journal, track emotional trends using AI-powered insights, and access wellness resources.

✨ Key Features
OTP-Based Login: Secure and passwordless authentication using registered email addresses.

Daily Intentions & Journaling: A dedicated interface to record reflections and set intentions for the day.

Mental Wellness Progress: Visual tracking of emotional patterns over a 7-day period using dynamic charts.

AI-Powered Insights: Personalized feedback and daily suggestions based on mood consistency.

Educational Blog: A resource library with articles on CBT, mindfulness, and sleep hygiene.

Professional Support: A directory of certified mental health experts available for consultation.

Crisis Assistance: Immediate access to global and local emergency hotlines.

🚀 Tech Stack
Frontend: React.js, Tailwind CSS, Vite.

Backend: Node.js, Express.js.

Database: MySQL.

Authentication: OTP-based system via Email and JWT.

📂 Project Structure
According to your current workspace layout:

Plaintext

MentalHealth/
├── my-react-app/          # Frontend (Vite + React)
│   ├── public/            # Static assets
│   ├── src/               # React components and logic
│   ├── index.html         # Entry point
│   ├── tailwind.config.js # Styling configuration
│   └── vite.config.js     # Vite configuration
├── server/                # Backend (Node.js + Express)
│   ├── config/            # Database connection (MySQL)
│   ├── controllers/       # Route handlers & Business logic
│   ├── middleware/        # Auth & validation middleware
│   ├── models/            # MySQL schemas/table definitions
│   ├── routes/            # API endpoint definitions
│   ├── utils/             # Helper functions (OTP, Email)
│   ├── .env               # Environment variables
│   └── index.js           # Server entry point
└── .gitignore             # Git exclusion rules
🛠️ Installation & Setup
1. Prerequisites
Node.js (v18+)

MySQL Server

2. Database Configuration
Create a MySQL database and update the credentials in server/.env:

Code snippet

DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=serenity_journal
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
3. Backend Setup
Bash

cd server
npm install
node index.js
4. Frontend Setup
Bash

cd my-react-app
npm install
npm run dev
🛡️ Safety Disclaimer
Serenity Journal is a tool for self-reflection and is not a replacement for professional medical advice. If you are in immediate danger, please use the Emergency Support resources provided within the app.

Developed by Yash Pandey


<img width="1876" height="1096" alt="Screenshot 2025-12-29 195822" src="https://github.com/user-attachments/assets/b357f780-e461-44c5-9711-b871e86d30f8" />

