# DRF + React CRUD Demo

A simple full-stack task manager built with Django Rest Framework and React. The backend exposes a REST API for tasks, and the frontend provides a clean CRUD interface for creating, viewing, editing, completing, and deleting them.

## Overview

This project is intentionally small and easy to run locally. It is useful as a starter template for learning how a React UI can communicate with a Django REST API.

## Features

- Create, read, update, and delete tasks
- Toggle task completion status
- Persist data in SQLite
- Separate backend and frontend apps
- Configurable API URL through `VITE_API_URL`

## Tech Stack

- Backend: Django, Django Rest Framework
- Frontend: React, Vite
- Database: SQLite

## Project Structure

- `backend/` - Django project with the `tasks` app and DRF API
- `frontend/` - React + Vite client
- `.venv/` - local Python virtual environment

## API Endpoint

The main endpoint is:

- `GET /api/tasks/`
- `POST /api/tasks/`
- `GET /api/tasks/<id>/`
- `PUT /api/tasks/<id>/`
- `PATCH /api/tasks/<id>/`
- `DELETE /api/tasks/<id>/`

## Run the Backend

From the project root:

```powershell
cd C:\Users\Acer\Downloads\PHP
.venv\Scripts\python backend\manage.py migrate
.venv\Scripts\python backend\manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/api/tasks/`.

## Run the Frontend

From the frontend folder:

```powershell
cd C:\Users\Acer\Downloads\PHP\frontend
npm install
npm run dev
```

The frontend defaults to `http://127.0.0.1:8000/api/tasks/`. If your backend runs somewhere else, set `VITE_API_URL` before starting Vite.

## Development Notes

- The backend task model stores `title`, `description`, `completed`, `created_at`, and `updated_at`.
- The frontend loads tasks from the API, displays them in a list, and sends JSON requests for create, update, patch, and delete actions.
- CORS support is required so the browser app can call the Django API during local development.

## Publishing To A New Repo

I can prepare the repository for publishing, but I cannot push it from here until a git remote is created and connected. If you want, I can give you the exact steps to:

1. initialize git in this folder,
2. create a new GitHub repo,
3. add the remote,
4. commit the files, and
5. push the first branch.
