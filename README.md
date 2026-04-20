# Lead Management System

## Project Overview
This project is a simple Lead Management System developed as part of an internship assignment.  
It allows users to add lead details through a form and view them in a table. The data is stored using a backend API and saved in a JSON file so that it remains available even after refreshing or restarting the server.

---

## Features
- Add new leads using a form  
- View all submitted leads in a table  
- Delete leads  
- Form validation (all fields required, valid email, 10-digit phone number)  
- Persistent data storage using JSON file  
- Clean and simple user interface  

---

## Tech Stack
- HTML  
- CSS  
- JavaScript  
- Node.js  
- Express  

---

## Project Structure

lead-management/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│
├── backend/
│   ├── server.js
│   ├── leads.json
│
└── README.md

---

## How to Run the Project

### 1. Run Backend

Open terminal and navigate to backend folder:

cd backend

Install dependencies:

npm install

Start the server:

node server.js

The server will run on:
http://localhost:3000

---

### 2. Run Frontend

Go to the frontend folder and open:

index.html

in your browser.

---

## Assumptions / Notes
- Data is stored in a JSON file instead of a database  
- Phone number validation is limited to 10 digits  
- Basic validation is implemented on the frontend  
- No authentication or login system is included  

---

## Conclusion
This project helped me understand how frontend and backend are connected using APIs, how data flows in an application, and how basic validation and storage works.