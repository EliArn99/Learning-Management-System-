<div align="center">

# 🎓 Learning Management System

### Django-based platform for university course management

A role-based web application for managing courses, students, teachers, assignments, quizzes, grading and internal communication.

**Python · Django · PostgreSQL · Docker · Bootstrap · JavaScript**

</div>

---

## 📌 Overview

Learning Management System is a Django web application designed to support academic workflows for students and teachers within a university-style environment.

The platform centralizes course enrollment, assignments, submissions, grading, quizzes, dashboards and internal communication while using an administrative approval process to control access for newly registered users.

The project focuses primarily on backend development, relational data modeling, authentication, authorization and business logic using Django and PostgreSQL.

---

## 🚀 Main Features

### 👥 User Roles and Profiles

The application supports different user types with dedicated profiles and functionality.

#### Students

Student profiles include:

* personal profile information;
* automatically generated faculty number;
* achievement tracking;
* enrolled courses;
* assignments and submissions;
* quizzes;
* academic progress information.

#### Teachers

Teacher profiles include:

* education information;
* years of professional experience;
* course management;
* assignment creation and grading;
* quiz management;
* access to teaching-related dashboard information.

---

## ✅ Administrator Approval Workflow

New Student and Teacher accounts require administrator approval before they gain full access to the platform.

```text
User registration
      ↓
Student / Teacher profile created
      ↓
Account awaiting approval
      ↓
Administrator reviews account
      ↓
Account approved
      ↓
Role-specific dashboard access
```

Until approval, the user is redirected to an approval-pending page instead of accessing the main application functionality.

This provides an additional level of control over who can access the LMS.

---

## 📚 Course Management

The course module provides functionality for managing the educational structure of the platform.

Students can:

* browse available courses;
* enroll in courses;
* access course information;
* access learning-related functionality associated with their courses.

Teachers can manage the courses they are responsible for and connect academic activities such as assignments and quizzes to the relevant courses.

---

## 📝 Assignments and Grading

The assignment module supports the workflow between teachers and students.

### Teachers can:

* create assignments;
* associate assignments with courses;
* review student submissions;
* grade submitted work;
* monitor pending and completed submissions.

### Students can:

* view assigned work;
* submit assignments;
* review submission status;
* view grades and academic feedback when available.

---

## 🧠 Quiz Module

The LMS includes a dedicated quiz application.

Students can access quizzes associated with their courses and monitor upcoming quiz activity from their dashboard.

The quiz functionality is separated into its own Django application, allowing it to evolve independently from the core course and assignment modules.

---

## 💬 Internal Messaging

The platform includes an internal messaging module for communication within the LMS.

It is implemented as a dedicated Django application rather than being coupled directly to courses or user profiles.

This separation keeps communication functionality easier to maintain and extend.

---

## 📊 Role-Based Dashboards

### Student Dashboard

The student dashboard provides an overview of:

* enrolled courses;
* upcoming assignments;
* upcoming quizzes;
* academic activity;
* quiz progress.

### Teacher Dashboard

The teacher dashboard provides information related to:

* managed courses;
* enrolled students;
* assignment submissions;
* graded submissions;
* pending submissions;
* recent academic activity.

---

# 🏗 Project Architecture

The project is divided into multiple Django applications based on responsibility.

```text
Learning-Management-System-/
│
├── mini_lms/          # Project configuration
├── users/             # Authentication, custom users and profiles
├── courses/           # Course management
├── assignments/       # Assignments, submissions and grading
├── quizz/             # Quiz functionality
├── messaging/         # Internal communication
├── dashboards/        # Student and teacher dashboards
│
├── templates/         # Django templates
├── static/            # CSS and frontend assets
│
├── Dockerfile
├── docker-compose.yml
├── docker-compose.prod.yml
├── entrypoint.sh
├── requirements.txt
├── .env.example
└── manage.py
```

The project uses a custom Django user model:

```text
users.CustomUser
```

and separates domain functionality into dedicated applications instead of placing all business logic in a single Django app.

---

## 🔄 Application Flow

```text
Browser
   ↓
Django URL Routing
   ↓
Authentication / User Approval
   ↓
Role-specific Views
   ↓
Forms and Business Logic
   ↓
Django Models
   ↓
Django ORM
   ↓
PostgreSQL
   ↓
Templates / Dashboards
```

---

# 🛠 Technology Stack

| Technology           | Purpose                                |
| -------------------- | -------------------------------------- |
| Python 3.13          | Backend programming language           |
| Django 5.2           | Web framework                          |
| PostgreSQL           | Relational database                    |
| HTML5                | Page structure                         |
| CSS3                 | Styling                                |
| Bootstrap 5          | Responsive interface and forms         |
| JavaScript           | Frontend interactions                  |
| django-crispy-forms  | Form rendering                         |
| crispy-bootstrap5    | Bootstrap integration for Django forms |
| django-widget-tweaks | Form widget customization              |
| Pillow               | Image handling                         |
| Gunicorn             | WSGI application server                |
| WhiteNoise           | Static file serving                    |
| Docker               | Application containerization           |
| Docker Compose       | Application and database orchestration |
| Git / GitHub         | Version control                        |

---

# 🔐 Configuration and Security

Application configuration is loaded from environment variables.

The project supports environment-based configuration for:

* Django secret key;
* debug mode;
* allowed hosts;
* PostgreSQL connection;
* timezone;
* email configuration.

Sensitive credentials should never be committed to Git.

The repository includes:

```text
.env.example
```

as a template for local configuration.

---

# 🧱 Local Installation

## 1. Clone the repository

```bash
git clone https://github.com/EliArn99/Learning-Management-System-.git
cd Learning-Management-System-
```

---

## 2. Create a virtual environment

### Windows

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### Linux / macOS

```bash
python3 -m venv .venv
source .venv/bin/activate
```

---

## 3. Install dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Configure environment variables

Copy the example configuration:

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### Linux / macOS

```bash
cp .env.example .env
```

Then configure the required values.

Example:

```env
SECRET_KEY=your-development-secret-key
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

DB_ENGINE=django.db.backends.postgresql
DB_NAME=mini_lms
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=5432

TIME_ZONE=UTC

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
```

---

## 5. Create the PostgreSQL database

Create a PostgreSQL database matching the values from your `.env` file.

For example:

```text
Database: mini_lms
User: postgres
Port: 5432
```

---

## 6. Apply migrations

```bash
python manage.py migrate
```

---

## 7. Create an administrator

```bash
python manage.py createsuperuser
```

The administrator can then use Django Admin to manage users and approve Student and Teacher accounts.

---

## 8. Run the application

```bash
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/
```

Django Admin:

```text
http://127.0.0.1:8000/admin/
```

---

# 🐳 Running with Docker

The repository contains a Docker configuration for Django and PostgreSQL.

Before starting it, create the development environment file expected by `docker-compose.yml`.

### Windows PowerShell

```powershell
Copy-Item .env.example .env.dev
```

### Linux / macOS

```bash
cp .env.example .env.dev
```

Update the database configuration for the Docker network:

```env
SECRET_KEY=your-development-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_ENGINE=django.db.backends.postgresql
DB_NAME=mini_lms
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=db
DB_PORT=5432
```

Then start the containers:

```bash
docker compose up --build
```

The application container uses PostgreSQL as its database service.

To create an administrator inside Docker:

```bash
docker compose exec web python manage.py createsuperuser
```

---

# 🚀 Deployment Structure

The repository also contains a separate production-oriented Docker Compose configuration.

Its architecture is designed around:

```text
Client
   ↓
Nginx
   ↓
Gunicorn
   ↓
Django
   ↓
PostgreSQL
```

The production configuration separates static/media storage from the application container and uses Gunicorn as the Django WSGI server.

Production deployment requires environment-specific configuration and should not reuse development credentials.

---

# 🧩 Django Applications

| Application   | Responsibility                                                 |
| ------------- | -------------------------------------------------------------- |
| `users`       | Custom user model, authentication and Student/Teacher profiles |
| `courses`     | Course-related functionality                                   |
| `assignments` | Assignments, submissions and grading                           |
| `quizz`       | Quiz functionality                                             |
| `messaging`   | Internal messaging                                             |
| `dashboards`  | Student and Teacher dashboards                                 |
| `mini_lms`    | Main Django project configuration                              |

---

# 💡 Key Development Concepts

This project demonstrates practical use of:

* Django project architecture;
* custom user models;
* role-based functionality;
* user approval workflows;
* relational database design;
* Django ORM;
* authentication and authorization;
* Model/View/Template architecture;
* modular Django applications;
* PostgreSQL integration;
* environment-based configuration;
* Docker containerization;
* server-side form handling;
* academic workflow modeling.

---

# 🗺 Future Improvements

Possible future improvements include:

* richer course search and filtering;
* additional quiz question types;
* timed quizzes;
* automatic quiz grading;
* course discussion forums;
* dedicated administrative dashboard;
* email notifications;
* expanded academic analytics;
* richer reporting for teachers;
* additional automated test coverage;
* improved production deployment automation.

---

# 👩‍💻 Author

**Elka Arnautska**

Python / Django Developer

GitHub: [github.com/EliArn99](https://github.com/EliArn99)

---

# 📄 License

This project is distributed under the MIT License.

See the [`LICENSE`](LICENSE) file for details.
