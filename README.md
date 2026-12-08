# Contact Management System

A modern contact management application built with React.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-REST_API-green)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-Forms-EC5990?logo=reacthookform&logoColor=white)
![Yup](https://img.shields.io/badge/Yup-Validation-7766CC)

## Overview

Contact Management is a web application designed to help users manage their contacts easily.

Users can add, view, edit, delete, search, and manage multiple contacts through a clean and user-friendly interface.

The application uses React for the frontend and JSON Server as a mock REST API for data persistence.

## Features

- Add new contacts
- View all contacts
- Edit existing contact information
- Delete individual contacts
- Delete multiple contacts
- Search contacts by name, last name, email, or phone number
- Reusable React components
- Form validation using Yup and React Hook Form
- Email format validation
- Iranian mobile number validation
- Duplicate email validation
- Responsive user interface
- REST API integration

## Screenshots

### Home Page
<img src="./screenshots/home.PNG" width="400" alt="Home Page">

### Add Contact
<img src="./screenshots/add-contact.PNG" width="400" alt="Add Contact">

### Edit Contact
<img src="./screenshots/edit-contact.PNG" width="400" alt="Edit Contact">

## Technologies Used

- **React 19:** Building the user interface
- **JavaScript:** Application logic
- **Vite:** Development server and build tool
- **CSS:** Styling the application
- **JSON Server:** Mock REST API and data persistence
- **Fetch API:** Handling HTTP requests
- **React Context API:** Sharing application state
- **React Hook Form:** Managing form state and submissions
- **Yup:** Defining form validation schemas
- **@hookform/resolvers:** Connecting Yup with React Hook Form

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Contacts.jsx
│   ├── ContactsList.jsx
│   ├── ContactItem.jsx
│   ├── ContactForm.jsx
│   ├── Home.jsx
│   ├── Modal.jsx
│   └── SearchBar.jsx
├── context/
│   └── ContactContext.jsx
├── flux/
│   ├── actions.js
│   ├── initialState.js
│   └── reducer.js
├── services/
│   └── contactsApi.js
├── validation/
│   └── contactSchema.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx

db.json
README.md
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/zahramortzv/zahra_mortazavi_week17
```

2. Navigate to the project directory:

```bash
cd contactapp
```

3. Install dependencies:

```bash
npm install
```

## Usage

The application requires two separate terminal sessions.

**1. Start the JSON Server:**

```bash
npm run server
```

The API will be available at:

```text
http://localhost:3001/contacts
```

**2. Start the React development server:**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Form Validation

The application uses React Hook Form and Yup to manage and validate contact forms.

The validation rules include:

- Name is required.
- Last name is required.
- Email is required and must have a valid format.
- Duplicate email addresses are not allowed.
- Mobile numbers must contain 11 digits and start with 09.

The same validation schema is used for both adding and editing contacts.

## API Documentation

The application uses JSON Server to simulate a REST API.

**Base URL:**

```text
http://localhost:3001/contacts
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /contacts | Fetch all contacts |
| POST | /contacts | Create a new contact |
| PATCH | /contacts/:id | Update an existing contact |
| DELETE | /contacts/:id | Delete a contact |

## Architecture

The project follows a modular structure to separate UI components, state management, validation, and API operations.

- **Components:** Responsible for rendering the user interface using reusable components.
- **Context:** Provides shared contact state across components.
- **Flux:** Organizes state management using actions, initial state, and reducers.
- **Services:** Handles communication with the REST API.
- **Validation:** Defines form validation rules using Yup.
- **React Hook Form:** Manages form state, validation errors, and form submissions.