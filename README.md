# GigFlow – Freelancing Marketplace Platform

GigFlow is a full-stack MERN application that connects clients and freelancers.  
Clients can post jobs, freelancers can place bids, and clients can hire or reject bids.

## 🚀 Features

### 👤 User Authentication
- Register / Login
- JWT-based secure authentication
- Protected Routes

### 📝 Job Posting (Client Side)
- Create new job with title, description, and budget
- View all jobs
- Edit or delete posted jobs

### 📌 Freelancer Bidding System
- Freelancers can:
  - View job details
  - Submit bids with message + price
- Clients can:
  - View all bids for a job
  - Hire a freelancer
  - Reject bids
  - Auto-close job after hiring

### 📊 Job Status Workflow
- Pending → Assigned → Completed
- Automatic bid rejection when freelancer hired

---

## 🛠️ Tech Stack

### **Frontend**
- React.js
- Axios
- React Router
- CSS

### **Backend**
- Node.js
- Express.js
- MongoDB + Mongoose

### **Authentication**
- JWT & Cookies
- Protected Routes

---

## 📁 Folder Structure

GigFlow/
│
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── server.js
│ └── .env
│
└── frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── context/
│ └── services/
└── package.json
