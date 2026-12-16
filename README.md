# SkillSwap 🤝

SkillSwap is a MERN stack web application that allows users to share, learn, and exchange skills with others. Users can add their skills, explore skills offered by other users, send skill requests, and communicate through one-to-one chat after a request is accepted.

The platform also provides user profile management and password-changing functionality.

---

## ⚡ How It Works

1. Users register or log in to access the platform.
2. Users can add and manage their skills.
3. Users can explore skills offered by other users.
4. Users can send skill requests, which the receiver can accept or reject.
5. Once a request is accepted, users can communicate through one-to-one chat.
6. Users can view their profile details and change their account password.
7. Protected routes ensure that only authenticated users can access restricted features.
8. MongoDB stores application data, Express.js provides APIs, and React.js handles the frontend.

---

## 📸 Screenshots

For screenshots of SkillSwap, see [here](screenshots/README.md).

---

## 🚀 Features

### 1. User Authentication
- User registration and login.
- Passwords securely hashed using bcrypt.
- JWT-based authentication.
- Protected routes for authenticated users.

### 2. Skill Management
- Add new skills.
- Edit existing skills.
- Delete skills.
- Browse skills offered by other users.

### 3. Skill Requests
- Send requests to other users to learn their skills.
- View sent and received requests.
- Accept or reject received requests.
- Manage learning requests.

### 4. One-to-One Chat
- Chat between users after a skill request is accepted.
- Messages are stored in MongoDB.
- Periodic message fetching to display updated conversations.

### 5. User Profile Management
- View registered user details, including name and email.
- Change the current account password.
- Validate the current password before updating.
- Password strength validation.
- Confirm the new password before submission.

### 6. Protected Routes
- Restrict access to authenticated users.
- Redirect unauthenticated users to the login page.
- Protect profile, skills, explore, and learning pages.

### 7. Responsive User Interface
- Built using React.js and Bootstrap.
- Navigation bar with profile dropdown.
- Consistent styling across application pages.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- JavaScript
- Bootstrap
- Bootstrap Icons
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Database
- MongoDB Atlas

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## 📂 Project Structure

```text
SKILLSWAP/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Skill.js
│   │   ├── Request.js
│   │   └── Message.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── profileRoute.js
│   │   ├── skillRoutes.js
│   │   ├── requestRoutes.js
│   │   └── messageRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── About.js
│   │   │   ├── ChatBox.js
│   │   │   ├── Explore.js
│   │   │   ├── Home.js
│   │   │   ├── Learning.js
│   │   │   ├── Login.js
│   │   │   ├── MySkills.js
│   │   │   ├── Profile.js
│   │   │   ├── ReceivedRequests.js
│   │   │   ├── Register.js
│   │   │   └── SentRequests.js
│   │   │
│   │   ├── styles/
│   │   ├── utils/
│   │   │   └── api.js
│   │   │
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   │
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Pooji2142/skillswap.git
cd skillswap
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start the React application:

```bash
npm start
```

Frontend runs at:

`http://localhost:3000`

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in a user |

### Profile

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profile` | Fetch logged-in user's profile |
| PUT | `/api/profile/change-password` | Change account password |

*Profile endpoints require JWT authentication.*

---

## 🌐 Deployment

SkillSwap is deployed using the following services:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

For deployment, configure the required environment variables in the respective hosting platforms.

Frontend environment variable:

```env
REACT_APP_API_URL=your_deployed_backend_url
```

Backend environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## 🎯 Project Objective

The main objective of SkillSwap is to create a platform where people can learn from each other by sharing their knowledge and skills. It encourages collaborative learning by connecting users with different skill sets and providing a simple way to exchange knowledge.
