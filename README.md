# Employee Management System (Full Stack)

A Full Stack **Employee Management System** built using **3-Tier Architecture** with **Spring Boot (Java 8)**, **React.js**, and **PostgreSQL**. It allows users to create, view, update, delete, search, and toggle the active/inactive status of employee records.

> **Note:** Implemented using **Spring Boot (Java)** instead of ASP.NET Core while strictly following the required 3-tier architecture, REST API endpoints, validation rules, and database schema.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Java 1.8, Spring Boot 2.7.14 |
| **Data Access (DAL)** | Spring Data JPA (Hibernate) |
| **Database** | PostgreSQL (`employee_db`) |
| **Frontend** | React.js (Vite), Axios, Bootstrap |
| **API Documentation** | Swagger UI (`springdoc-openapi-ui`) |
| **Validation** | Bean Validation (`javax.validation`) |
| **Build Tool** | Maven |
| **Version Control** | Git & GitHub |

---

## 🏗️ Architecture & Application Flow (3-Tier)

```text
React.js UI (Frontend - localhost:5173)
        ↓  (HTTP / Axios REST API calls)
Presentation Layer (Controller - @RestController | localhost:8080)
        ↓  (DTOs & Request/Response handling)
Business Logic Layer (Service - @Service & Interface)
        ↓  (Validations, Business Rules, DTO ↔ Entity Mapping)
Data Access Layer (Repository - JpaRepository)
        ↓  (ORM / Hibernate SQL Queries)
PostgreSQL Database (`employee_db` → `employees` Table)
```

---

## ⚙️ Configuration

Set your PostgreSQL password via the `DB_PASSWORD` environment variable before starting the backend:

```bash
export DB_PASSWORD=your_postgres_password
```

On Windows PowerShell:

```powershell
$env:DB_PASSWORD="your_postgres_password"
```
