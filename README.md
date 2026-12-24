# Campus Facility Complaint Management System
- **Deployed Link :** https://campus-complaint-frontend.onrender.com/ <br>
**Full Stack Development – MT2 Practical Examination**

- **Student Name:** Aditya Kasaudhan
- **Roll Number:** 2500320100084
- **GitHub Repository:** https://github.com/theaditya-dev/fsd3-mt2

A full-stack MERN web application that lets students submit campus facility complaints and track/manage complaint resolution statuses (`Pending`, `In Progress`, `Resolved`).

---

## Technology Stack

- **Frontend:** React.js (Vite), Functional Components, React Hooks, React Router, Fetch API, CSS
- **Backend:** Node.js, Express.js, REST APIs, CORS, dotenv
- **Database:** MongoDB, Mongoose (`CampusComplaintDB` database, `complaints` collection)

---

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
├── render.yaml
└── README.md
```

---

## Database Schema

- **Database Name:** `CampusComplaintDB`
- **Collection Name:** `complaints`
- **Fields:**
  - `studentName` (`String`, required)
  - `rollNumber` (`String`, required)
  - `email` (`String`, required, validated email)
  - `category` (`String`, required, enum: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`)
  - `location` (`String`, required)
  - `description` (`String`, required)
  - `status` (`String`, enum: `Pending`, `In Progress`, `Resolved`, default: `Pending`)
  - `createdAt`, `updatedAt` (auto-managed via `timestamps: true`)

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/complaints` | Submit a new complaint (status forced to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get details of a single complaint |
| `PUT` | `/api/complaints/:id` | Update complaint details and/or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get dashboard counts (`total`, `pending`, `inProgress`, `resolved`) |
| `GET` | `/api/health` | Health check endpoint |

---

## Local Setup & Execution

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/CampusComplaintDB?retryWrites=true&w=majority
DB_NAME=CampusComplaintDB
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
# or
npm start
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Ensure `frontend/.env` has:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Deployment on Render

This repository includes a [`render.yaml`](./render.yaml) Blueprint for deploying both services on Render:

### Step 1: Deploy Backend (Web Service)
1. Sign in to [Render](https://render.com) and click **New → Web Service** (or **New → Blueprint** using `render.yaml`).
2. Connect GitHub repository `theaditya-dev/fsd3-mt2`.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `DB_NAME` = `CampusComplaintDB`
   - `MONGODB_URI` = *(your MongoDB Atlas connection string)*
   - `CLIENT_URL` = *(your deployed Render frontend URL, e.g., `https://campus-complaint-frontend.onrender.com`)*
5. Ensure MongoDB Atlas **Network Access** allows `0.0.0.0/0` (or Render's outbound IPs).
6. Deploy and copy the backend URL (e.g., `https://campus-complaint-backend.onrender.com`).

### Step 2: Deploy Frontend (Static Site)
1. On Render, click **New → Static Site**.
2. Connect GitHub repository `theaditya-dev/fsd3-mt2`.
3. Configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://<your-backend-service>.onrender.com/api`
5. Add a **Rewrite Rule** under **Redirects/Rewrites**:
   - **Source:** `/*` → **Destination:** `/index.html` → **Action:** `Rewrite`
6. Deploy the frontend, then copy its URL back into the backend's `CLIENT_URL` environment variable and redeploy the backend if needed.

### Step 3: Verify Deployment
- Open `<backend-url>/api/health` and confirm `{ "success": true, "status": "OK" }`.
- Open `<frontend-url>`, submit a test complaint, confirm it appears on Dashboard and All Complaints, update its status to `In Progress` and `Resolved`, test search/filters, and verify deletion persists after refresh.
