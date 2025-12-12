📆 Calendar Event API

A simple and efficient Node.js + Express + TypeScript + MongoDB backend for creating and managing calendar events with automatic conflict detection.

This API ensures users cannot book overlapping events.
For example:

If an event exists from 10:00–11:00, and a new event is requested from 10:30–11:30,
the API will detect the conflict and return an error.

🚀 Features

✔ Create calendar events

✔ Prevent overlapping (conflicting) events

✔ Fetch existing events

✔ Robust date validation (Moment.js)

✔ Clean service-based architecture

✔ MongoDB + Mongoose ORM

✔ Built with TypeScript

📥 Clone the Repository
git clone https://github.com/basilkeldhose/calender-event-api.git
cd calender-event-api

📦 Install Dependencies
npm install

⚙️ Create a .env File

Add the following environment variables:

DBURL=mongodb+srv://beldhose2015_db_user:i3HYQhnbMGsqzvf3@cluster0.lvqkg0o.mongodb.net/caleted_task_db?retryWrites=true&w=majority
PORT=8080


⚠ Security Tip: Avoid pushing real DB credentials to public GitHub repositories.

🏃 Run the Project
Run in Development Mode
npm run dev

Run Normally (Production-like)
npm run start

🧪 Testing the API (Postman Recommended)

You can use Postman or Thunder Client to test the endpoints.

Sample Request Body — Create a New Event
{
  "title": "Team Sync Meeting",
  "description": "Weekly update and task review",
  "startTime": "2025-12-15T10:30:00+05:30",
  "endTime": "2025-12-15T11:30:00+05:30"
}
