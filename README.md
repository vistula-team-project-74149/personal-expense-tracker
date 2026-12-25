# Personal Expense Tracker

## Student Information

- Course: Team Project – IT
- Saliha Zeynep Cire – 74149
- Eyüp Yahya Süzen – 73841

## Project Description

Personal Expense Tracker is a web application that allows
users to manage their personal income and expenses.

The application provides transaction management, category
and date filtering, and automatic balance calculation.
All transactions are stored in a persistent H2 database.

## Features

- Add income and expense transactions
- View saved transactions
- Edit existing transactions
- Delete transactions
- Filter transactions by category and date
- Calculate total income, total expenses and balance
- Persistent data storage

## Technologies

- Java 21
- Spring Boot 4.2.1
- Spring Data JPA
- H2 Database
- HTML, CSS and JavaScript
- REST API
- Maven
- Git and GitHub

## Architecture

The application uses a client-server architecture.

```text
Web Browser (HTML, CSS, JavaScript)
              |
           REST API
              |
    ExpenseEntryController
              |
    ExpenseEntryRepository
              |
       H2 File Database
```

The frontend sends HTTP requests to the REST API.
The controller processes requests and communicates with
the database through Spring Data JPA.

Filtering and balance calculations are performed in the frontend.

## Database

The application uses a persistent H2 file-based database.

The expense_entries table contains:

| Field | Type |
|---|---|
| id | Long |
| description | String |
| amount | BigDecimal |
| category | String |
| type | INCOME or EXPENSE |
| entry_date | LocalDate |

The database files are stored in the local data directory
and are excluded from Git.

## Requirements

- JDK 21 or newer compatible version
- Git
- Web browser

## How to Run

Clone the repository:

```bash
git clone https://github.com/vistula-team-project-74149/personal-expense-tracker.git
cd personal-expense-tracker
```

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

macOS or Linux:

```bash
bash mvnw spring-boot:run
```

Open the application:

http://localhost:8080

No separate database installation is required.

## REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/entries | Get all transactions |
| GET | /api/entries/{id} | Get one transaction |
| POST | /api/entries | Create a transaction |
| PUT | /api/entries/{id} | Update a transaction |
| DELETE | /api/entries/{id} | Delete a transaction |

### Example POST Request

POST /api/entries

Content-Type: application/json

```json
{
  "description": "Groceries",
  "amount": 150,
  "category": "Food",
  "type": "EXPENSE",
  "date": "2026-12-25"
}
```

The API validates required fields and positive amounts.

## Testing

The Spring Boot context test can be executed using:

Windows:

```powershell
.\mvnw.cmd test
```

macOS or Linux:

```bash
bash mvnw test
```

Stop the running application before executing the test.

The following features were also tested manually:

- Creating, reading, updating and deleting transactions
- Category and date filtering
- Balance calculation
- Persistence after restarting the application

## Individual Contributions

### Saliha Zeynep Cire – 74149

- Spring Boot project setup
- H2 database configuration
- Entity and repository implementation
- REST API and CRUD operations
- Backend testing

### Eyüp Yahya Süzen – 73841

- HTML and CSS user interface
- JavaScript functionality
- REST API integration
- Transaction filtering
- Balance calculation
- Frontend testing

Both team members contributed through Git commits
and reviewed Pull Requests.

## Screenshots

### Application Dashboard

![Dashboard](screenshots/dashboard.png)

### Category Filtering

![Category Filtering](screenshots/filter.png)

## Demonstration

The application can be demonstrated locally by following
the setup instructions above.

Local application URL: http://localhost:8080

The application is intended for local single-user use
and is not publicly deployed.

## GitHub Repository

https://github.com/vistula-team-project-74149/personal-expense-tracker