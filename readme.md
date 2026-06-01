# 🚀 Task Management System (Internship Assignment)

## 📌 Project Overview
A production-ready Full-Stack Task Management system featuring robust Role-Based Access Control (RBAC), secure authentication, and a clean RESTful API architecture.

## 🛠 Tech Stack
- **Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs.
- **Frontend:** React.js, Vite, Axios, React Router.
- **Security:** Helmet, CORS, Data Sanitization, express-validator.

## 🚀 Running the Project
1. **Clone & Install:** `npm install` in both `/backend` and `/frontend`.
2. **Environment Setup:** Create `.env` in backend (use the provided format).
3. **Run Backend:** `npm run dev` (Runs on port 5000).
4. **Run Frontend:** `npm run dev` (Runs on port 5173).

## 🗄️ Database Design & Relationships
- **User Schema:** Manages credentials and roles.
- **Task Schema:** Contains task details. `createdBy` uses a reference (`mongoose.Schema.Types.ObjectId`) to the `User` model, creating a 1-to-Many relationship (1 User -> Many Tasks).
- **Indexes:** Added to `email` (User) and `createdBy` (Task) to optimize read performance.

## 🔒 Security Measures Implemented
- **Helmet.js:** Secures HTTP headers.
- **Bcrypt:** Salting & Hashing passwords.
- **JWT:** Stateless secure authentication.
- **RBAC Middleware:** Ensures vertical privilege escalation protection.

## 📈 Future Scalability Strategy
To take this monolith to an enterprise level, I'd implement the following:
1. **Microservices Architecture:** Split Auth, User Management, and Task Management into separate services communicating via gRPC or event bus.
2. **Redis Caching:** Cache the `GET /api/v1/tasks` endpoints to reduce MongoDB read load, clearing cache on PUT/POST/DELETE.
3. **Queue Systems (BullMQ/RabbitMQ):** Offload heavy tasks (like sending "Due Date Approaching" emails) to background workers.
4. **Horizontal Scaling & Load Balancing:** Containerize with Docker, deploy to Kubernetes, and use Nginx/AWS ALB to distribute traffic across multiple Node.js instances.
5. **CI/CD:** GitHub Actions to run Jest tests, build Docker images, and deploy to AWS EKS or ECS.