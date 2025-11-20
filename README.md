# HR Portal — React App

An HR management portal built with React + Vite. It provides a simple, localStorage‑backed experience for employees and HR to manage profiles, review HR policies, and handle leave requests — all in the browser with no server required.

This document explains how to run the app and breaks down the key functionality by role.

## Quick Start

Prerequisites:
- Node.js 18+ and npm

Install and run:
```
npm install
npm run dev
```
The development server URL will be shown in the terminal (typically http://localhost:5173).

Build for production:
```
npm run build
npm run preview
```

## What You Can Do in the HR Portal

The app supports two roles: `HR` and `Employee`. Sessions and data are stored in the browser’s `localStorage` so you can try everything without setting up a backend.

### Common
- Sign up and log in to start a session.
- View and update your profile information.
- Submit and review your own leave requests.

### Employee Functionality
- Create an account (email-based) and sign in.
- Maintain your employee profile (e.g., name, role, contact info).
- Submit new leave requests and track their status (`Pending`, `Approved`, `Rejected`).

### HR Functionality
- Access the HR Dashboard for a high‑level view of the system.
- View all employee profiles and add/update/remove profiles when needed.
- Review all leave requests across the organization and approve or reject them.
- Publish/read HR policies for employees to consult.

## Feature Breakdown (by modules)

- App shell and routing
  - `src/main.jsx`: App entry; sets up `BrowserRouter` and wraps the app in `AppProvider` for shared state.
  - `src/App.jsx`: Defines routes and top‑level layout (navigation between dashboard/policies/leaves/etc.).

- State and data (no backend)
  - `src/context/AppContext.jsx`: Centralized context providing auth/session, roles, and domain helpers (`profiles`, `leaves`).
  - `src/storage.js`: Implements persistence with `localStorage` for users, profiles, session, and leave requests.
  - Roles available via `roles`: `HR`, `Employee`.

- UI components (examples)
  - `src/components/HRDashboard.jsx`: Overview for HR users.
  - `src/components/HRPolicy.jsx`: HR policies view.
  - `src/components/LeaveManagement.jsx`: HR view to approve/reject leave.
  - `src/components/LeaveRequest.jsx`: Employee view to create and see leave requests.
  - `src/components/Signup.jsx`: Sign up / authentication entry.

## How Data and Auth Work

- Authentication/session
  - On login or signup, the current user object is saved under the `hrportal_session` key.
  - `AppProvider` exposes `login`, `logout`, and the current `user`. It also syncs session changes across open tabs.

- Profiles
  - Stored under `hrportal_profiles`. You can create/update a profile (upsert by email) and remove one.
  - HR can manage any profile; employees typically manage their own.

- Leave requests
  - Stored under `hrportal_leave_requests`. Each request gets a unique `id`, a creation timestamp, and a `status` defaulting to `Pending`.
  - Employees create requests; HR reviews and updates the status or deletes if necessary.

Note: Because everything is stored in `localStorage`, data is specific to your browser/profile and not shared with others. Clearing site data will remove all records and your current session.

## Using the App (Typical Flows)

1) Employee self‑service
- Open the app → Sign up or Log in as an Employee.
- Go to Profile to fill in your details.
- Open Leave Requests → create a new request → monitor status.

2) HR admin
- Log in as HR.
- Open HR Dashboard to see overview and shortcuts.
- Go to Leave Management → review pending requests → Approve/Reject.
- Go to Profiles to add or update employee records.
- Open HR Policy to view or share policy information.

## Tech Stack

- React 18 + Vite (fast dev server and build)
- React Router (client‑side routing)
- React Context API (app‑wide state)
- localStorage (persistence; no external DB)

## Development Notes

- The app is intentionally backend‑less for easy demos. For production, replace `src/storage.js` with API calls to a real backend and add proper authentication.
- Role enforcement is minimal and for demo purposes only; do not use as‑is for sensitive data.

## Project Scripts

- `npm run dev` — start dev server with HMR
- `npm run build` — production build to `dist`
- `npm run preview` — preview the build locally

## License

This project is provided for educational/demo purposes. Add your preferred license here.
