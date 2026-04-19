# User & Orders API

A simple backend REST API built using **Node.js, Express, and Sequelize**.
This project demonstrates CRUD operations, model relationships, and a clean architecture using service layers.

---

## 🚀 Features

- User & Order management
- One-to-Many relationship (User → Orders)
- Full CRUD operations
- Clean architecture (Routes → Controllers → Services → Models)
- Sequelize ORM with MySQL
- Docker support for database
- Global error handling

---

## 🧱 Tech Stack

- Node.js
- Express.js
- Sequelize
- MySQL
- Docker & Docker Compose

---

## 📁 Project Structure

```
user-orders-api/
│
├── models/
├── migrations/
├── config/
│   └── config.js
├── seeders/
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── services/
│   └── routes/
│
├── app.js
├── server.js
├── docker-compose.yml
├── .env
└── README.md
```

---

## ⚙️ Setup & Run (Step by Step)

### Prerequisites

- Node.js 18+ and npm
- Docker Desktop (or Docker Engine)

### 1. Clone the repository

```
git clone https://github.com/BaraaMasri99/express-sequelize-user-orders
cd user-orders-api
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Create `.env` file

```
PORT=3000

DB_USER=root
DB_PASSWORD=root
DB_NAME=user_orders_db
DB_HOST=127.0.0.1
DB_PORT=3307
DB_DIALECT=mysql
```

---

### 4. Run Docker (MySQL)

```
docker compose up -d
```

---

### 5. Run migrations

```
npm run migrate
```

The runtime app and Sequelize CLI both use `config/config.js`, which reads database settings from `.env`.

---

### 6. Start the server

```
npm run dev
```

For a normal Node start without nodemon:

```
npm start
```

### 7. Verify server is running

```
GET http://localhost:3000
```

---

## 📌 API Endpoints

### Base URL

```
http://localhost:3000
```

### 👤 Users

#### Create User

- **POST** `/users`

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Baraa",
    "email": "baraa@example.com"
  }'
```

Sample JSON body:

```
{
  "name": "Baraa",
  "email": "baraa@example.com"
}
```

---

#### Get All Users

- **GET** `/users`

```bash
curl http://localhost:3000/users
```

---

#### Get User by ID

- **GET** `/users/:id`

```bash
curl http://localhost:3000/users/1
```

---

#### Update User

- **PUT** `/users/:id`

```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Baraa Masri",
    "email": "baraa_new@example.com"
  }'
```

Sample JSON body:

```
{
  "name": "Baraa Masri",
  "email": "baraa_new@example.com"
}
```

---

#### Delete User

- **DELETE** `/users/:id`

```bash
curl -X DELETE http://localhost:3000/users/1
```

---

### 📦 Orders

#### Create Order

- **POST** `/orders`

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Laptop",
    "quantity": 1,
    "price": 700,
    "userId": 1
  }'
```

Sample JSON body:

```
{
  "productName": "Laptop",
  "quantity": 1,
  "price": 700,
  "userId": 1
}
```

---

#### Get All Orders

- **GET** `/orders`

```bash
curl http://localhost:3000/orders
```

---

#### Get Order by ID

- **GET** `/orders/:id`

```bash
curl http://localhost:3000/orders/1
```

---

#### Update Order

- **PUT** `/orders/:id`

```bash
curl -X PUT http://localhost:3000/orders/1 \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Mouse",
    "quantity": 2,
    "price": 25,
    "userId": 1
  }'
```

Sample JSON body:

```
{
  "productName": "Mouse",
  "quantity": 2,
  "price": 25,
  "userId": 1
}
```

---

#### Delete Order

- **DELETE** `/orders/:id`

```bash
curl -X DELETE http://localhost:3000/orders/2
```

---

## 🔗 Relationships

- A **User** has many **Orders**
- An **Order** belongs to one **User**

---

## ❗ Error Handling

The application includes:

- Global error handler
- Database constraint handling (e.g., duplicate email)
- Proper HTTP status codes

---

## 🐳 Docker

The project uses Docker to run MySQL:

```
docker compose up -d
```

---

## 📌 Notes

- Sequelize handles database validation (e.g., unique email)
- Database constraints also enforce order quantity and price minimums
- CASCADE is used for deleting related orders when a user is deleted
- Clean architecture improves maintainability and readability

---

## 📬 Author

- **Baraa**
