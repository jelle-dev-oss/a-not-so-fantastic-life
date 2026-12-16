# Library Management System
### Laravel REST API + React Native Expo

## Project Description

The Library Management System is a web-based application with a React Native Expo companion mobile application.

The system uses an existing Laravel backend that provides RESTful API endpoints for authentication and book management. The Expo mobile application connects directly to the Laravel API to allow the librarian to log in and manage library books.

**Important:** The React Native application uses the existing Laravel backend and database. No separate backend is created.

## Technologies Used

### Backend
- Laravel 12
- PHP
- MySQL
- Laravel Sanctum
- RESTful API

### Mobile Application
- React Native
- Expo SDK 58
- JavaScript
- Axios
- AsyncStorage

## Project Structure

```text
LibraryManagement/
│
├── app/                  # Laravel application
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
│   ├── api.php           # REST API routes
│   └── web.php
├── composer.json
├── artisan
│
├── LibraryApp/           # React Native Expo application
│   ├── app/
│   ├── assets/
│   ├── src/
│   │   ├── context/
│   │   ├── screens/
│   │   └── services/
│   ├── package.json
│   ├── app.json
│   └── eas.json
│
└── README.md
```

## Requirements

Install the following before running the project:

- PHP 8.2 or compatible version
- Composer
- Node.js and npm
- XAMPP (MySQL)
- Visual Studio Code
- Expo Go or a compatible Expo Development Build
- Android phone or emulator

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd LibraryManagement
```

### 2. Set Up Laravel Backend

Install PHP dependencies:

```bash
composer install
```

Create the environment file:

```bash
copy .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

Configure the database settings in `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=root
DB_PASSWORD=
```

Create the database using phpMyAdmin and configure the correct database name.

Run migrations only when setting up a new, empty database:

```bash
php artisan migrate
```

**Note:** Do not use `php artisan migrate:fresh` on an existing database because it deletes existing tables and data.

Start the Laravel development server:

```bash
php artisan serve --host=0.0.0.0 --port=8000
```

The API will be available at:

```text
http://YOUR_LAPTOP_IP:8000/api
```

### 3. Set Up React Native Expo

Open another terminal and navigate to the Expo project:

```bash
cd LibraryApp
```

Install dependencies:

```bash
npm install
```

### 4. Configure Laravel API Connection

Open:

```text
LibraryApp/src/services/api.js
```

Update the API base URL using your laptop's current IP address:

```javascript
const API_URL = 'http://YOUR_LAPTOP_IP:8000/api';
```

Example:

```javascript
const API_URL = 'http://192.168.1.20:8000/api';
```

**Important:**
- Replace the example IP with the actual IPv4 address of the laptop.
- The laptop and Android phone must be connected to a network that allows communication between devices.
- If the network changes, check the laptop's new IP address and update the API URL.
- Keep the Laravel server running while testing the mobile application.

### 5. Run the Expo Application

For an installed custom development build:

```bash
npx expo start --dev-client
```

Open the installed LibraryApp development build on your Android phone and connect it to the development server.

For a new development build, use:

```bash
eas build --profile development --platform android
```

## API Documentation

All API endpoints use the existing Laravel backend.

### Authentication Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/login` | Authenticate librarian | No |
| POST | `/api/logout` | Log out librarian | Bearer Token |
| GET | `/api/user` | Get authenticated user | Bearer Token |

### Book Management Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/books` | Retrieve all books | Librarian |
| POST | `/api/books` | Add a book | Librarian |
| GET | `/api/books/{id}` | Retrieve a specific book | Librarian |
| PUT | `/api/books/{id}` | Update a book | Librarian |
| DELETE | `/api/books/{id}` | Delete a book | Librarian |

### Required Headers

For authenticated requests:

```http
Accept: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

For requests with JSON data:

```http
Content-Type: application/json
```

### Login Request Example

**POST** `/api/login`

```json
{
  "email": "librarian@example.com",
  "password": "your_password"
}
```

The API returns an authentication token and user information after successful login.

### Add Book Request Example

**POST** `/api/books`

```json
{
  "title": "Sample Book",
  "author": "Sample Author",
  "isbn": "1234567890",
  "quantity": 5
}
```

The request must include a valid librarian bearer token.

## Authentication and Authorization

The system uses Laravel Sanctum for API token authentication.

- The librarian logs in using an existing Laravel account.
- Laravel validates the login credentials.
- Upon successful authentication, Laravel generates an access token.
- The Expo application stores the token using AsyncStorage.
- The token is included in protected API requests.
- Only users with the librarian role can access book management endpoints.

## Troubleshooting

### Network Error

If the Expo application displays a Network Error:

1. Check if the Laravel server is running.
2. Verify the laptop's current IPv4 address.
3. Update the API URL in `src/services/api.js`.
4. Check if the phone can access the Laravel server through its browser.
5. Check Windows Firewall and network settings.

### 401 Unauthorized

Check the login credentials and verify that the API token is valid.

### 403 Forbidden

Check whether the authenticated account has the required librarian role.

### Expo Development Server Cannot Connect

Make sure the development build is installed and the phone can communicate with the laptop running the Expo development server.

## Development Notes

- The Laravel project remains the main backend.
- The existing MySQL database is shared by the web and mobile applications.
- The Expo application communicates with Laravel through RESTful API requests.
- API requests and responses use JSON.
- Laravel Sanctum handles API authentication.
- The application is intended for librarian book management.

## Authors

Developed as part of the ITM 112 project requirements.

**Project:** Library Management System  
**Backend:** Laravel  
**Mobile Application:** React Native Expo
