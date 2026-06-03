# Village API Platform

## Project Overview

Village API Platform is a full-stack web application that provides village-level location intelligence data across India.

The platform allows users to:

* Search villages by name
* Browse states and districts
* View village records
* Access analytics through charts and dashboards
* Authenticate through a login system

This project was developed as part of an internship project to demonstrate full-stack development, database management, API development, and data visualization skills.

---

## Features

### Authentication

* Login System
* Session Persistence using Local Storage

### Data Management

* State-wise Village Data
* District-wise Filtering
* Village Search Functionality
* PostgreSQL Database Integration

### Analytics

* Interactive Dashboard
* Village Statistics
* State and District Counts
* Charts using Recharts

### User Experience

* Responsive UI
* Dark Mode Support
* Modern Dashboard Design

---

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Recharts

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### Version Control

* Git
* GitHub

---

## Project Structure

VillageAPIProject

├── backend

│   ├── server.js

│   ├── package.json

│   └── prisma

│

├── frontend

│   ├── src

│   ├── public

│   ├── package.json

│   └── vite.config.js

│

├── README.md

└── .gitignore

---

## Database Structure

Main Table:

raw_villages

### Fields

* state_name
* district_name
* subdistrict_name
* village_name
* village_code

---

## API Endpoints

### Health Check

GET /

### Login

POST /login

### Get States

GET /states

### Get Districts

GET /districts?state=STATE_NAME

### Get Subdistricts

GET /subdistricts?district=DISTRICT_NAME

### Search Villages

GET /search?q=VILLAGE_NAME

### Villages by Subdistrict

GET /raw_villages-by-subdistrict?subdistrict=SUBDISTRICT_NAME

---

## Installation Guide

### 1. Clone Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

### 2. Backend Setup

cd backend

npm install

node server.js

Backend runs on:

http://localhost:3000

### 3. Frontend Setup

cd frontend

npm install

npm run dev

Frontend runs on:

http://localhost:5173

---

## Database Setup

### Step 1

Install PostgreSQL

### Step 2

Create Database

Database Name:

villageapi

### Step 3

Import Dataset

Import the provided village dataset into:

raw_villages

table.

### Step 4

Update Database Credentials

Open:

backend/server.js

Update:

* host
* user
* password
* database
* port

according to your PostgreSQL configuration.

---

## Demo Credentials

Email:

[admin@gmail.com](mailto:admin@gmail.com)

Password:

123456

---

## Current Project Status

### Completed

* Frontend Development
* Backend Development
* PostgreSQL Integration
* Login Authentication
* Village Search
* State and District Filtering
* Dashboard Analytics
* Dark Mode
* GitHub Version Control

### Deployment Status

This project is currently configured for local execution and testing.

Frontend and Backend run successfully on a local development environment.

---

## Future Enhancements

* JWT Authentication
* Role-Based Access Control
* CSV Export
* Advanced Analytics Dashboard
* User Management
* API Rate Limiting
* Cloud Deployment

---

## Author

Developed as part of Internship Project Submission.

Tech Stack: React.js, Node.js, Express.js, PostgreSQL, Tailwind CSS

