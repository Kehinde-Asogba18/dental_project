# Dental Clinic Management API

A robust RESTful API built with Node.js, Express, and Sequelize for managing a dental clinic. This application provides secure endpoints for managing users (Admins, Dentists, Receptionists, and Patients), scheduling appointments, and sending automated email notifications.

## 🚀 Technologies Used

- **Backend Framework**: Node.js with Express.js
- **Database ORM**: Sequelize
- **Database Engine**: MySQL
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs for password hashing
- **Validation**: Joi
- **Email Service**: Nodemailer with Handlebars (.hbs) templates
- **API Documentation**: Swagger UI (swagger-jsdoc)

## ✨ Core Features

- **Role-Based Access Control (RBAC)**: Secure routes restricted by user roles (`admin`, `dentist`, `receptionist`, `patient`).
- **User Management**:
  - Admins can create staff members (Dentists, Receptionists).
  - Secure login flow with JWT tokens.
  - Forgot/Reset Password flow with OTPs sent via email.
- **Patient Management**:
  - Create, read, update, and delete patient records.
- **Appointment Scheduling**:
  - Receptionists can book and manage appointments.
  - Automated confirmation, completion, and cancellation emails sent to both the assigned Dentist and the Patient.
- **Interactive API Documentation**: Auto-generated Swagger documentation for easy frontend integration and testing.

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd DENTIST_PROJECT2
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables Configuration**
   Create a `.env` file in the root directory and configure the following variables:
   ```env
   PORT=3000
   
   # Database Credentials
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_database_password
   DB_NAME=dental_clinic_db
   
   # JWT Secret
   SECRET_KEY=your_super_secret_jwt_key
   
   # Gmail Nodemailer Setup (App Password Required)
   GMAIL_APP_USER=your_email@gmail.com
   GMAIL_APP_PASS=your_16_character_app_password
   ```

4. **Database Setup**
   Ensure your MySQL server is running, then run the Sequelize migrations to generate your tables:
   ```bash
   npx sequelize-cli db:migrate
   ```

5. **Start the Server**
   To start the server in development mode (using Nodemon):
   ```bash
   npm run dev
   ```
   To start the server in production mode:
   ```bash
   npm start
   ```

## 📖 API Documentation (Swagger)

Once the server is running, you can access the interactive Swagger API Documentation by navigating to:
```
http://localhost:4500/api-docs
```
*(Replace `4500` with your port if different).*

Here, you can see all available endpoints, required request payloads, and test the API directly from your browser.

## 🔐 Authentication

Most routes are protected and require a valid JWT token. 
1. Log in via the `/users/login` endpoint.
2. Copy the token provided in the response header (`Authorization`).
3. If using Swagger, click the **Authorize** button at the top and paste your token to test secure routes.

## 📧 Email Templates

Email templates are located in the `src/views` folder. They are written in Handlebars (`.hbs`) and dynamically inject details like the patient's name, doctor's name, OTPs, and appointment dates depending on the event triggering the email.
