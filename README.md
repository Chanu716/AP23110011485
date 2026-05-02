# Campus Hiring Submission

This repo has:

- `logging_middleware`
- `notification_app_be`
- `notification_app_fe`
- `notification_system_design.md`

## Backend

```bash
cd notification_app_be
npm install
npm run dev
```

## Frontend

```bash
cd notification_app_fe
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.

## Env

Backend:

```env
ACCESS_TOKEN=your_token
PORT=4000
```

Frontend:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
NEXT_PUBLIC_ACCESS_TOKEN=your_token
```

## What is done

- reusable logging middleware
- backend API for notifications and priority notifications
- frontend pages for all notifications and priority inbox
- simple viewed/unviewed state in local storage
