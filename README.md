# Village API Platform

## Project Overview

Village API Platform is a full-stack web application that provides village-level location intelligence data across India.

The platform allows users to search villages, browse states and districts, authenticate through a login system, and view analytics through an interactive dashboard.

This project was developed as part of a Data Analyst / Full Stack Development internship project.

---

## Features

* User Authentication (Login System)
* State-wise Village Data Access
* District Filtering
* Village Search Functionality
* PostgreSQL Database Integration
* REST API Architecture
* Analytics Dashboard
* Interactive Charts
* Dark Mode Support
* Railway Backend Deployment
* Responsive UI

---

## Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Recharts

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### Deployment

* Railway

---

## Project Structure

VillageAPIProject

├── backend

│ ├── server.js

│ ├── package.json

│ └── prisma

│

├── frontend

│ ├── src

│ ├── public

│ └── package.json

│

├── .gitignore

└── README.md

---

## Installation

### Clone Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

### Backend Setup

cd backend

npm install

node server.js

### Frontend Setup

cd frontend

npm install

npm run dev

---

## API Endpoints

### Health Check

GET /

### Login

POST /login

### States

GET /states

### Districts

GET /districts?state=STATE_NAME

### Search Villages

GET /search?q=VILLAGE_NAME

### Subdistricts

GET /subdistricts?district=DISTRICT_NAME

---

## Database

The application uses PostgreSQL to store village-level location intelligence data.

Main Table:

raw_villages

Fields:

* state_name
* district_name
* subdistrict_name
* village_name
* village_code

---

## Deployment

Backend deployed on Railway.

Backend URL:

https://village-api-platform-production-1a32.up.railway.app

---

## Future Enhancements

* JWT Authentication
* Role-Based Access Control
* Export Data to CSV
* Advanced Analytics Dashboard
* API Usage Monitoring
* User Management

---

## Author

Developed as part of Internship Project Submission.
