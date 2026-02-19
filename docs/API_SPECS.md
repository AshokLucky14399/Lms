# Sample API Specifications

## Authentication Service (Auth Service)

### `POST /api/v1/auth/register`
**Description:** Register a new user.
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "StrongPassword123!",
  "role": "student" // or "instructor"
}
```
**Response (201 Created):**
```json
{
  "user_id": "uuid-v4-string",
  "message": "User registered successfully."
}
```

### `POST /api/v1/auth/login`
**Description:** Login with email/password.
**Response (200 OK):**
```json
{
  "access_token": "jwt.token.string",
  "refresh_token": "refresh.token.string",
  "expires_in": 3600
}
```

## Course Service

### `GET /api/v1/courses/:id`
**Description:** Get full details of a course.
**Response (200 OK):**
```json
{
  "id": "course-uuid",
  "title": "Advanced Go Programming",
  "modules": [
    {
      "id": "mod-1",
      "title": "Concurrency Patterns",
      "lessons": [...]
    }
  ]
}
```

## AI Mentor Service

### `POST /api/v1/ai/chat`
**Description:** Send a message to the AI mentor.
**Request Body:**
```json
{
  "course_id": "course-uuid",
  "context": "current_lesson_id",
  "message": "I don't understand how channels work in Go."
}
```
**Response (200 OK):**
```json
{
  "reply": "Channels in Go are like pipes... [AI response]",
  "suggested_resources": ["link-to-lesson-3"]
}
```
