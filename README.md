# City Complaint Frontend

The React app of City Complaint, a platform where people report problems in their city and follow them until they are fixed. It uses the City Complaint API.

Phitron Software Development, Final Exam.

- Live site: https://city-complaint-sigma.vercel.app
- Live API: https://city-complaint-api-mocha.vercel.app
- Backend code: https://github.com/Saom0323/city-complaint-api

## Features

- Login, signup, forgot password and reset password
- Protected routes, with different pages for admins and users
- Expired access tokens are refreshed automatically
- Dashboard with counts by status and category
- Complaints with search, filters, sorting, pagination and a progress timeline
- Admin pages for complaint status, categories and users
- Form validation, confirmation modals, and loading, error and empty states
- Works on phones, tablets and desktops

Built with React, React Router, Tailwind CSS, DaisyUI, React Icons, React Hot Toast, Axios and Vite.

## Setup

Requires Node.js 22.22 or newer, and the backend running.

```bash
npm install
```

Copy `.env.example` to `.env`, set `VITE_API_URL` to the address of the backend, then:

```bash
npm run dev
```

The app opens at http://localhost:5173.

## Structure

| Folder | Content |
|---|---|
| `src/api` | Axios client and token refresh |
| `src/context` | The logged-in user |
| `src/hooks` | Loading data, forms, and list filters in the URL |
| `src/components` | Reusable components and layouts |
| `src/pages` | One file per page |
| `src/utils` | Validation rules, labels and dates |

## Deployment

Import the repository on Vercel or Netlify (build command `npm run build`, output folder `dist`) and set `VITE_API_URL` to the live backend. Then set `FRONTEND_URL` on the backend to the live address of this app.
