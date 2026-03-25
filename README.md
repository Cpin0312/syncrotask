# SyncroTask - SaaS Task Management

SyncroTask is a modern, responsive, and robust SaaS web application for managing tasks, tracking progress, and visualizing deadlines through intuitive dashboards and calendars. Built with Next.js 15, Tailwind CSS v4, and Firebase.

## Features

- **Authentication**: Secure login and signup with Email/Password and Google Auth using Firebase Authentication.
- **Task Management**: Create, read, update, and delete tasks. Set titles, descriptions, status (Todo, InProgress, Done), priority (Low, Mid, High), progress percentages, and due dates.
- **Interactive Calendar**: Visualize deadlines across the month. Click dates or view daily workloads at a glance.
- **Dashboard Overview**: Get KPIs on completion rates, due today, and overdue tasks.
- **Real-time Sync**: Changes sync instantly across devices with Firestore.
- **Beautiful UI**: Modern, sleek dark mode aesthetics developed with Tailwind CSS and Lucide React.

## Getting Started

### 1. Prerequisites
- Node.js (>= 18.x)
- npm or pnpm
- A Firebase project

### 2. Firebase Configuration
1. Go to your [Firebase Console](https://console.firebase.google.com/)
2. Create a new Web App to get your Firebase config
3. Go to Authentication and enable "Email/Password" and "Google" providers
4. Go to Firestore Database, create one, and update the rules:
```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

### 3. Setup Environment Variables
Clone the `.env.local.example` into `.env.local` and add your Firebase credentials:
```bash
cp .env.local.example .env.local
```
Fill in the `NEXT_PUBLIC_FIREBASE_*` variables.

### 4. Install Dependencies
```bash
npm install
```

### 5. Run the Local Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000` in your web browser.

## Deployment
This application is fully compatible with [Vercel](https://vercel.com/). You can import your Git repository to Vercel and add your environment variables to deploy it to production automatically.
