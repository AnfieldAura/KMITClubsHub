# KMIT Clubs Hub

KMIT Clubs Hub is a Vite + React + TypeScript frontend for student club discovery, club membership requests, event creation, faculty approvals, and role-based dashboard access.

The current app uses a mock API in `src/services/mockApi.ts`. Data is stored in browser `localStorage`, so no backend server or database is required for local development.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn-ui / Radix UI
- React Router
- localStorage mock API

## Prerequisites

Install:

- Node.js 18 or newer
- npm

Check versions:

```powershell
node -v
npm -v
```

## Install

From the project root:

```powershell
npm install
```

If PowerShell blocks `npm` because script execution is disabled, use:

```powershell
npm.cmd install
```

## Run Locally

Start the development server:

```powershell
npm run dev
```

PowerShell-safe version:

```powershell
npm.cmd run dev
```

Open the URL printed by Vite, usually:

```text
http://localhost:5173/
```

## Build

Create a production build:

```powershell
npm run build
```

PowerShell-safe version:

```powershell
npm.cmd run build
```

The production files are generated in:

```text
dist/
```

## Preview Production Build

After building:

```powershell
npm run preview
```

PowerShell-safe version:

```powershell
npm.cmd run preview
```

## Lint

```powershell
npm run lint
```

PowerShell-safe version:

```powershell
npm.cmd run lint
```

## Demo Credentials

These accounts are seeded by `src/services/mockApi.ts` into browser `localStorage`.

| Role | Login ID | Password | Scope |
| --- | --- | --- | --- |
| Admin | `ADMIN001` | `admin123` | All clubs and users |
| Faculty | `FAC001` | `faculty123` | Mudra |
| Faculty | `FAC002` | `faculty123` | Aalap |
| Faculty | `FAC003` | `faculty123` | Traces of Lenses |
| Faculty | `FAC004` | `faculty123` | Abhinaya |
| Club Leader | `CLUB001` | `leader123` | Mudra |
| Club Leader | `CLUB002` | `leader123` | Aalap |
| Club Leader | `CLUB003` | `leader123` | Traces of Lenses |
| Club Leader | `CLUB004` | `leader123` | Abhinaya |
| Member | `21K61A0501` | `password123` | Mudra |
| Member | `21K61A0502` | `password123` | Aalap |

You can also log in with the seeded email addresses shown in `mockApi.ts`, but the Login ID values above are easiest.

## User Roles

Role hierarchy:

```text
Admin > Faculty Member > Club Leader > Member
```

- Admin can manage all clubs and lower-role users.
- Faculty members approve or reject events for their assigned club.
- Club leaders create events and approve or reject member join requests for their club.
- Members request club access and join approved events.

## Environment Variables

No environment variables are required for the mock/local version.

Important Vite rule:

- Browser-exposed variables must start with `VITE_`.
- Do not set `NODE_ENV` inside `.env.local`; Vite may show a warning. Use Vite modes or config instead.

The repository ignores `.env.local` through `*.local`, so local secrets should not be committed.

## Reset Local Demo Data

Because this app stores mock data in browser `localStorage`, old data can remain after code changes.

To reset from the browser:

1. Open DevTools.
2. Go to Application.
3. Open Local Storage.
4. Delete keys starting with `kmit_`.
5. Refresh the page.

Useful keys:

```text
kmit_users
kmit_events
kmit_join_requests
kmit_event_joins
kmit_registrations
kmit_users_seed_version
```

## Deploy

First build the app:

```powershell
npm run build
```

Deploy the generated `dist/` folder.

### Vercel

Recommended settings:

```text
Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

### Netlify

Recommended settings:

```text
Build Command: npm run build
Publish Directory: dist
```

### Static Hosting

Any static host can serve the `dist/` folder after:

```powershell
npm run build
```

Examples include Netlify, Vercel, GitHub Pages, Firebase Hosting, and an Nginx/Apache static server.

### Lovable

If using Lovable, open the project and use:

```text
Share -> Publish
```

Project URL:

```text
https://lovable.dev/projects/773fc298-7f21-4582-a66a-8753be91c56d
```

## Common Issues

### `npm.ps1 cannot be loaded`

PowerShell may block npm scripts. Use:

```powershell
npm.cmd run dev
npm.cmd run build
```

Or update the PowerShell execution policy if your machine policy allows it.

### Login does not work after changing seeded users

Clear browser localStorage keys starting with `kmit_`, then refresh. The mock API seeds users only when needed or when the seed version changes.

### Build warning about `NODE_ENV`

Remove `NODE_ENV` from `.env.local`. Vite supports modes, and only `NODE_ENV=development` is supported for development builds.
