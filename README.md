# Internship Application Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) web application to track internship applications, update their status, and filter them.

## Features
- Add new internship applications (Company and Role)
- View all saved applications from MongoDB Atlas
- Update application status (`Applied`, `Interview`, `Offer`, `Rejected`)
- Filter applications by status
- Delete applications

## Tech Stack
- **Frontend:** React (Vite)
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)

## Screenshots

### All Applications
![All applications](screenshots/all.png)

### Filtered by Applied
![Applied filter](screenshots/applied.png)

### Filtered by Interview
![Interview filter](screenshots/interview.png)

## How to Run Locally

### 1. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend` folder and add your MongoDB connection string:
```env
MONGO_URI=your_mongodb_connection_string
```
Start the backend server:
```bash
node server.js
```

### 2. Frontend Setup
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## AI Tools Used (Code0 & Claude)
I used Claude to write most of the initial code and to help with debugging. I used Code0 (CodeZero) in VS Code for the status filter and empty-state message.

### Code0 Activities

**Activity 1: Status Filter**
- **Asked Code0:** Add a dropdown in `frontend/src/App.jsx` to filter applications by status (`All`, `Applied`, `Interview`, `Offer`, `Rejected`).
- **How it helped:** Added a `statusFilter` state, the dropdown menu, and a filtered list in `App.jsx`.
- **What I checked:** Tested `All`, `Applied`, and `Interview` options in the browser.
- **Result:** Each option displayed only the matching applications.

**Activity 2: Better Empty-State Message**
- **Asked Code0:** Show `"No applications with this status."` when a filter matches nothing, while keeping `"No applications yet."` when the list is completely empty.
- **How it helped:** Updated the conditional rendering logic in `App.jsx`.
- **What I checked:** Selected Offer (no entries), then All.
- **Result:** Offer showed "No applications with this status." and All showed my entries again.

### Activity 3: API Testing

- **Asked Code0:** List 4 test cases for my API, including invalid input, without editing files.
- **How it helped:** It gave PowerShell commands and expected results for each case.
- **What I checked:** Ran all 4: valid create, missing company, invalid status, and deleting a non-existent ID.
- **Result:** All passed. The valid entry was saved, and the other three returned the expected error messages.

## Known Limitations

- No user login, so anyone using the app sees the same list.
- Only the status can be edited from the screen, not the company or role.
- The API address is fixed to localhost, and the app is not deployed online.
- Tests were run manually; there are no automated tests.

## Application Architecture

React (port 5173) -> Express API on Node.js (port 5000) -> Mongoose -> MongoDB Atlas

- GET /api/applications: list applications
- POST /api/applications: add an application
- PUT /api/applications/:id: update status
- DELETE /api/applications/:id: delete an application
