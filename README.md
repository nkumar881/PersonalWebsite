# Nikhil Kumar Portfolio

Futuristic coding-themed personal portfolio rebuilt as a production-ready React frontend plus Express backend.

## Stack

- Frontend: React, Vite, React Router, Tailwind CSS, Framer Motion, Lucide React
- Backend: Node.js, Express, CORS, Helmet, rate limiting, Zod validation, optional Nodemailer

## Project Structure

```text
.
├── backend
│   ├── package.json
│   └── src
├── frontend
│   ├── package.json
│   ├── public
│   │   └── resume
│   └── src
├── package.json
└── README.md
```

## Install Dependencies

Install frontend dependencies:

```bash
cd frontend
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

## Run Frontend

```bash
cd frontend
npm run dev
```

The Vite app runs on `http://localhost:5173`.

## Run Backend

```bash
cd backend
npm run dev
```

The API runs on `http://localhost:5001`.

## Environment Variables

Frontend:

```bash
cd frontend
cp .env.example .env
```

Set:

```bash
VITE_API_BASE_URL=http://localhost:5001
```

Backend:

```bash
cd backend
cp .env.example .env
```

Set:

```bash
PORT=5001
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
CONTACT_RECIPIENT_EMAIL=nkumar88@iastate.edu
CONTACT_FROM_EMAIL=noreply@example.com
SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
```

If SMTP variables are omitted, `POST /api/contact` still validates and accepts submissions, but logs them to the server instead of sending email.

## Production Notes

- Portfolio content is centralized in `frontend/src/data/portfolio.js`.
- The Resume page uses `frontend/public/resume/nikhil-kumar-resume.pdf`.
- Routing uses `HashRouter` so the frontend works cleanly on GitHub Pages without custom rewrite rules.

## Deploy Frontend

### GitHub Pages

1. Install frontend dependencies.
2. Run `npm run build` inside `frontend`.
3. Publish the generated `frontend/dist` directory to GitHub Pages.
4. Because the app uses `HashRouter`, routes work as `/#/about`, `/#/projects`, and so on without extra SPA fallback setup.

### Vercel

1. Import the repository into Vercel.
2. Set the root directory to `frontend`.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add `VITE_API_BASE_URL` in the Vercel project environment settings.

## Deploy Backend

### Render

1. Create a new Web Service pointing at the `backend` directory.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add the backend `.env` variables in the Render dashboard.
5. Update `ALLOWED_ORIGINS` to include the deployed frontend URL.

### Railway

1. Create a new project from the repository.
2. Set the service root to `backend`.
3. Railway will install dependencies automatically.
4. Start command: `npm start`
5. Add the same backend environment variables.

## API

### `POST /api/contact`

JSON payload:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "subject": "Optional subject",
  "message": "Your message"
}
```

Validation:

- `name` is required
- `email` must be valid
- `message` is required
- requests are rate-limited

## Customization

- Update content in `frontend/src/data/portfolio.js`
- Replace the resume PDF in `frontend/public/resume/`
- Replace placeholder project visuals by extending `ProjectCard` or adding per-project image paths in the data file
