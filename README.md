# Job Portal Frontend

A modular React frontend for the **AI-powered Job Portal**, featuring role-based dashboards for recruiters and candidates. Built with professional polish, scalable structure, and recruiter-grade UX.

---

##  Features
- **Authentication**: JWT-based login & registration with role-based routing.
- **Recruiter Dashboard**:
  - Post jobs
  - View candidate applications with AI fit scores
  - Analytics charts for missing skills & average scores
- **Candidate Dashboard**:
  - Upload resumes
  - Get AI-powered fit scores against jobs
  - Track application history with recommendations
- **Protected Routes**: Role-based access control using `PrivateRoute` & `ProtectedRoute`.

---

##  Tech Stack
- **Frontend**: React.js, React Router, Axios
- **UI**: Chart.js / Recharts, Material-UI or Tailwind CSS (optional)
- **Backend**: Django REST API (separate repo)
- **AI/ML**: spaCy, scikit-learn, TF-IDF scoring (integrated via backend)

---

## 📂 Project Structure
src/
├── components/
│    ├── RecruiterDashboard.js
│    ├── CandidateDashboard.js
│    ├── Login.js
│    ├── Register.js
│    ├── ProtectedRoute.js
│    └── PrivateRoute.js
├── App.js
└── index.js

Code

---

## Setup Instructions
1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/job-portal-frontend.git
   cd job-portal-frontend
Install dependencies:

bash
npm install
Start development server:

bash
npm start
Ensure backend (Django REST API) is running at http://127.0.0.1:8000.

Environment Variables
Create a .env file in the root:

Code
REACT_APP_API_URL=http://127.0.0.1:8000
