# QuickNote — Full-stack Notes App

A responsive note-taking app built with HTML, CSS, vanilla JavaScript, Node.js and Express. Notes are saved in a local JSON file.

## Features

- Create notes with a title and content
- View saved notes, newest first
- Delete individual notes
- Asynchronous frontend requests using `fetch()`
- REST API with input validation and JSON persistence
- Responsive layout for mobile and desktop

## Run locally

1. Install [Node.js 18+](https://nodejs.org/).
2. Download or clone this repository.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the app:

   ```bash
   npm start
   ```

6. Open http://localhost:3000

For automatic restart during development, run `npm run dev`.

## REST API

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/notes` | Return all notes |
| `POST` | `/notes` | Create a note |
| `DELETE` | `/notes/:id` | Delete a note by ID |

Example POST body:

```json
{
  "title": "My first note",
  "content": "Remember to finish the project."
}
```

## Deploy on Render

1. Push this project to a GitHub repository.
2. Sign in to [Render](https://render.com/) and choose **New → Web Service**.
3. Connect your GitHub repository.
4. Use these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Create Web Service** and wait for deployment.
6. Open the generated `onrender.com` URL.

The included `render.yaml` can also be used as a Render Blueprint.

## Important storage note

This starter uses `data/notes.json` for simple persistent storage during local development. Some hosting platforms, including standard Render instances, use an ephemeral filesystem; files can be lost on redeploy or restart. For a production deployment where notes must persist reliably, connect a database such as MongoDB Atlas or use a persistent disk. Do not promise permanent cloud storage with the JSON-file version.

## Suggested GitHub repository description

A clean, responsive full-stack note-taking app with Node.js, Express, REST APIs, JSON storage and an asynchronous JavaScript frontend.
