# taskflow-api

Minimal task management REST API built with Node.js and Express.

## Requirements

- Node.js 18+

## Install

```bash
npm install
```

## Run

```bash
node src/app.js
```

The server runs on port `3000` by default.

## Endpoints

### `GET /tasks`
List all tasks.

Optional query string:
- `status=open|done`

### `POST /tasks`
Create a task.

Request body:

```json
{
  "title": "Write demo",
  "description": "Prepare a Copilot Skills presentation"
}
```

### `GET /tasks/:id`
Get a single task by id.

### `PATCH /tasks/:id`
Update any of these fields: `title`, `description`, `status`.

Request body example:

```json
{
  "status": "done"
}
```

### `DELETE /tasks/:id`
Delete a task.

Returns `204` on success.

## Test

```bash
npm test
```