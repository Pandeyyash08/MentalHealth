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

<img width="1916" height="1152" alt="Screenshot 2025-12-29 195657" src="https://github.com/user-attachments/assets/ec168509-5337-41be-bda0-fcd2eaa6eaea" />
<img width="1871" height="1079" alt="Screenshot 2025-12-29 195705" src="https://github.com/user-attachments/assets/7b27c397-715e-4442-9db1-adaab2840913" />
<img width="1910" height="1092" alt="Screenshot 2025-12-29 195715" src="https://github.com/user-attachments/assets/d46d3403-9a46-4c3a-b683-0eea8b60d843" />
<img width="1907" height="1094" alt="Screenshot 2025-12-29 195733" src="https://github.com/user-attachments/assets/2bc8ba21-debe-4747-bc39-55b10a0af664" />
<img width="1893" height="1095" alt="Screenshot 2025-12-29 195748" src="https://github.com/user-attachments/assets/c1c849c7-0999-4073-bb46-fdb76e80f5b9" />
<img width="1841" height="562" alt="Screenshot 2025-12-29 195756" src="https://github.com/user-attachments/assets/a21cb1ed-b2ff-4fed-93c1-4c580462c580" />
<img width="1890" height="1094" alt="Screenshot 2025-12-29 195808" src="https://github.com/user-attachments/assets/d235ac47-c357-4d4a-aa28-7a85d498ee08" />
<img width="1876" height="1096" alt="Screenshot 2025-12-29 195822" src="https://github.com/user-attachments/assets/5ef94a5f-9bc8-4612-8818-5b1582e29c51" />



