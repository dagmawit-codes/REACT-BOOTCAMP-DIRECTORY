# REACT-BOOTCAMP-DIRECTORY
A React Bootcamp Student Directory App
About the Project

The React Bootcamp Student Directory is a simple web application built with React. It displays a list of bootcamp students and their basic information in organized student cards.
The application helps users easily find students by searching their names or courses.
Features

Student Information: Displays each student's name, profile avatar, email address, course, and student ID.
Search Functionality: Allows users to search for students by name or course.
Live Search: The displayed student list updates automatically while typing.
Reusable Components: Uses separate React components to organize the application.
Responsive Design: The application is designed to work on both desktop and mobile screens.
Technologies Used

React – To build the user interface.
JavaScript – To handle application logic and functionality.
HTML – To structure the application.
CSS – To style the application.
Vite – To create and run the React development project.

React Concepts Used
This project demonstrates some basic React concepts:
Components: The application is divided into Header, SearchBar, StudentCard, and StudentList components.
Props: Student information is passed from parent components to child components.
useState: Used to manage the student list and search input.
map(): Used to display multiple student cards from an array.
filter(): Used to search and display matching students.

Project Structure
react-bootcamp-directory/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── header.jsx
│   ├── SearchBar.jsx
│   ├── StudentCard.jsx
│   └── StudentList.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

How to Run the Project
Follow these steps to run the application on your computer:
Clone or download this repository.
Open the project folder in VS Code.
Open the terminal.
Install the required dependencies:
npm install
Start the development server:
npm run dev
Open the local URL provided by Vite in your browser.

Purpose of the Project
This project was developed as part of a React Bootcamp assignment to practice building reusable components, passing data using props, managing state with useState, and displaying dynamic data using JavaScript array methods.


