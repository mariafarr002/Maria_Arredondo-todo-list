# My Daily Do's

My Daily Do's is a full-stack task management application built with React and Vite. The app helps users organize daily tasks, track progress, and manage productivity through a clean planner-inspired interface.
Users can create, edit, complete, and organize tasks while securely accessing their own data through authentication. The application includes filtering, sorting, pagination, profile statistics, and a responsive design optimized for desktop and mobile devices.


<br>

# Table of Contents
[Installation](#installation)
[Running the Development Server](#running-the-development-server)
[Features](#features)
[Technologies Used](#technologies-used)
[Screenshots](#screenshots)
[Available Scripts](#available-scripts)
[Design Decisions](#design-decisions)
[About the Project](#about-the-project)
[Future Improvements](#future-improvements)
[License](#license)
[Contact Information](#contact-information)

<br>

## Installation
1. Clone the repository:
```
bash
git clone http://github.com/mariafarr002/Maria_Arredondo-todo-list.git
```
2. Move into a project folder:
```
bash
cd Maria_Arredondo-todo-list
```
3. Install dependencies:
```
bash
npm install
```

<br>

## Running the Development Server
Open your terminal and run:
```
bash
npm run dev
```

Open the local URL shown in your terminal (usually http://localhost:5173/) to view the application in your browser.

<br>

## Features

Authentication
- Secure login and logout functionality
- Protected routes for authenticated users
- User profile page displaying account information

Task Management
- Create new tasks
- Edit existing tasks
- Mark tasks as completed
- View active and completed tasks
- Persist tasks through API integration

Filtering & Sorting
- Filter tasks by keyword
- Filter tasks by status (All, Active, Completed)
- Sort tasks by different criteria
- Debounced search filtering for improved performance

Pagination
- Navigate through multiple pages of todos
- URL-based page state using React Router search parameters

Statistics
- View total task count
- Track completed tasks
- Track active tasks
- Monitor completion percentage

User Experience
- Responsive planner-inspired design
- Mobile-friendly navigation
- Error handling and feedback messages
- Accessible forms and controls

<br>

## Technologies Used
**React:** JavaScript library used to build the user interface.
**Vite:** Development and build tool used to set up the React application.
**JavaScript:** Used to create and manage the todo list data.
**HTML:** Provides the structure for displaying the application.
**CSS:** Used for styling the application.
**JSX:** Allows HTML-like syntax to be written within JavaScript.

<br>

## Screenshots

Screenshots of my application 

![Login Page](images/your-login-page.jpeg)

![Task Dashboard](images/task-dashboard.jpeg)

![Profile Page](images/profile-page.jpeg)

![Mobile View](images/ex-of-mobile-view.jpeg)


<br>

## Available Scripts

The following scripts are available in the project:

|Command           |     Description                               |
|:----------------:|:---------------------------------------------:|
|npm install       |	 Installs the project dependencies         |
|npm run dev	   |     Starts the local development server.      |
|npm run build     |     Builds the application for production.    |
|npm run preview   |	 Previews the production build locally.    |

<br>

## Design Decisions

**Planner-Inspired Interface**
The application uses warm neutral colors, soft accent tones, and a notebook-inspired aesthetic to create a calm and welcoming user experience.

**CSS Modules**
CSS Modules were used to keep styles organized, reusable, and scoped to individual components.

**URL-Based Filters**
Pagination and filtering are synchronized with URL search parameters, making views shareable and preserving user state across refreshes.

**Responsive Design**
The layout adapts to both desktop and mobile devices, including a mobile navigation experience.


<br>

## About the Project

This app was created for Lesson-01 of Code the Dream's React 26.4 course.

It demonstrates basic React concepts, including:

- A cleaned-up Vite and React scaffold.
- Creating a custom todoList array.
- Rendering todo items inside an unordered list.
- Understanding basic JSX syntax.
- State management with hooks
- Context API authentication
- Protected routes
- CRUD operations
- API integration
- Search and filtering
- Pagination
- CSS Modules
- Client-side routing using React Router


<br>

## Future Improvements

Some features I would like to add to My Daily Do's in the future include:

- Task categories and tags
- Due dates and reminders
- Drag-and-drop task organization
- Dark mode support
- User avatars and profile customization
- Task priorities
- Calendar view
- Dashboard analytics
- Task sharing and collaboration


<br>

## License


This project was developed for educational purposes as part of the Code the Dream React curriculum.

<br>

## Contact Information

**Author:** Maria Arredondo

**GitHub:** mariafarr002
**LinkedIn** linkedin.com/in/maria-arredondo-645a49405

For questions, suggestions, or feedback about this project, please feel free to connect through GitHub.