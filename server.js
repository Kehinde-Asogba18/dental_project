require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require("./models")
const { sequelize } = db
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const authRoutes = require("./src/routes/authRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");
const patientRoutes = require("./src/routes/patientRoutes");
const staffRoutes = require("./src/routes/staffRoutes");
const appointmentRoutes = require("./src/routes/appointmentRoutes");

app.use(express.json());

app.get('/', (req, res) => {
   res.send('Welcome to the Dental Clinic API'); 
}
);



const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Dental Clinic API",
      version: "1.0.0",
      description: "A Dental Clinic API",
      contact: {
        name: "Backend team",
        email: "kehinde.Asogba.it@gmail.com",
      },
    },
    components: {
  securitySchemes: {
    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT",
    },
  },
  schemas: {
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { 
              type: "string", 
              example: "admin@gmail.com" 
            },
            password: { 
              type: "string",
              example: "123456" 
            },
          },
        },

        CreateStaffRequest: {
          type: "object",
          properties: {
            fullname: { 
              type: "string", 
              example: "John Doe" 
            },
            email: { 
              type: "string", 
              example: "john@gmail.com" 
            },
            password: { 
              type: "string", 
              example: "123456" 
            },
            role: {
              type: "string",
              enum: ["dentist", "receptionist"],
              example: "dentist",
            },
          },
        },

        PatientRequest: {
          type: "object",
          properties: {
            fullname: { 
              type: "string", 
              example: "Jane Doe"
            },
            phone: { 
              type: "string", 
              example: "08012345678"
            },
            address: { 
              type: "string", 
              example: "Lagos" 
            },
          },
        },

        AppointmentRequest: {
          type: "object",
          properties: {
            patient_id: { type: "string", example: "uuid" },
            dentist_id: { type: "string", example: "uuid" },
            appointment_date: {
              type: "string",
              example: "2026-04-20 10:00:00",
            },
          },
        },

        SuccessResponse: {
          type: "object",
          properties: {
            status: { type: "boolean", example: true },
            message: { type: "string", example: "Success" },
          },
        },

        ErrorResponse: {
          type: "object",
          properties: {
            status: { type: "boolean", example: false },
            message: { type: "string", example: "Error occurred" },
          },
        },
      },
},



    servers: [
      {
        url: `http://localhost:${port}`,
      },
    ],
  },
  apis: ["./src/routes/**/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

sequelize
  .authenticate()
  .then((result) => {
    console.log("database established");
    app.listen(port, () => {
      console.log("Database connected succesfully");
      console.log(`Server is listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.log("Databaase error : ", err);
  });





// app.use("/users", userRoutes);
// app.use("/api/v1/dashboard", dashboardRoutes);
// app.use("/patient", patientRoutes);
// app.use("/staff", staffRoutes);
// app.use("/appointment", appointmentRoutes);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/staff", staffRoutes);        // admin + staff merged
app.use("/api/v1/patients", patientRoutes);
app.use("/api/v1/appointments", appointmentRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);