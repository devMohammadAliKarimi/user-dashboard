# User Dashboard (React + Vite + TypeScript)

A modern and responsive user management dashboard built as a technical assignment using **React**, **Vite**, **TypeScript**, **Ant Design**, **React Query**, and **Zustand**.

This project demonstrates clean architecture, modularity, good UI/UX practices, and strong React fundamentals.

---

## 🚀 Features

### 🔹 User List
- Fetch users from mock API using **React Query**
- Soft-delete users using Zustand store
- Search users by name or email (client-side)
- Auto-merge API users + local added users + deleted user filtering

### 🔹 User Details Page
- Full user profile
- Uses React Query for API users
- Instantly resolves added & deleted users locally
- Clean and simple layout

### 🔹 Add User
- Add new users via modal form
- New users stored in Zustand (not API)
- Auto-generates next ID
- Form validation + icons + clean UI

### 🔹 UI / UX
- Responsive design with Tailwind + Ant Design
- Icon-based action buttons
- Skeleton loading placeholders
- Clean layout container and reusable components

---

## 🛠 Tech Stack

| Category | Tool |
|---------|------|
| Framework | React 18 |
| Bundler | Vite |
| Language | TypeScript |
| UI Library | Ant Design |
| State Management | Zustand |
| Server State | React Query |
| Styling | Tailwind CSS |
| Routing | React Router v6 |

---

## 📦 Installation & Setup

Follow these exact steps to run the project:

### 1️⃣ Clone the repository
```sh
git clone <https://github.com/devMohammadAliKarimi/user-dashboard.git>
cd user-dashboard

### 🔹 Install dependencies
yarn install or npm install

### 🔹 Start development server
yarn dev or npm run dev

### 🔹 Build for production
yarn build or npm run build

### 📁 Project Structure

src/
 ├── api/              # API request functions
 ├── components/       # Reusable UI components (Modal, SearchBar, Layout...)
 ├── hooks/            # Custom hooks (useUsers logic)
 ├── pages/            # Main pages (UserList, UserDetails)
 ├── store/            # Zustand store (users, added, deleted)
 ├── types/            # TypeScript interfaces and shared types
 ├── App.tsx           # App routes and layout
 ├── main.tsx          # React DOM rendering
 └── index.css         # Tailwind + global styles


👨‍💻 Author
MohammadAli Karimi
Frontend Developer