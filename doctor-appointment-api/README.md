# Doctor Appointment Booking API

A RESTful API built with **NestJS** and **PostgreSQL** to manage doctor appointment bookings. This backend service allows creation and management of doctors and their appointments, with support for pagination and validation.

---

## Features

- CRUD for Doctors & Appointments
- Pagination support
- Swagger API Documentation
- DTO Validation using `class-validator`
- PostgreSQL Integration via TypeORM
- Environment configuration with `.env`

---

## Tech Stack

- **Backend:** NestJS
- **Database:** PostgreSQL
- **ORM:** TypeORM
- **Docs:** Swagger (OpenAPI)
- **Validation:** class-validator

---

## Folder Structure
src/
├── appointments/
│ ├── appointments.controller.ts
│ ├── appointments.service.ts
│ ├── dto/
│ └── entities/
├── doctors/
│ ├── doctors.controller.ts
│ ├── doctors.service.ts
│ ├── dto/
│ └── entities/
├── common/
│ └── pagination.dto.ts
├── app.module.ts
└── main.ts



