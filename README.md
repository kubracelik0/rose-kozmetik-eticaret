# Rosé Beauty

A cosmetics e-commerce website made for the Web Design and Programming course project.

Visitors can browse makeup, skincare, fragrance and haircare products, search and sort them, read reviews and fill a shopping bag. Members can place orders, see their order history, ask questions about products and write reviews. An admin page is used to add products, change stock quantities, answer questions and messages, and manage orders and reviews.

Extra features: a six-question skin quiz that recommends products for the visitor's skin type, a morning and night routine builder, reviews with a verified buyer badge, and live search in the menu.

The project report is in [Report.pdf](Report.pdf).

## Technologies

- **Front-end:** HTML, CSS, JavaScript, React (Vite), Material UI
- **Back-end:** Java 21, Spring Boot (Web, Data JPA, Security, Validation)
- **Database:** PostgreSQL 17
- **Authentication:** Firebase Authentication

## Folder structure

```
Report.pdf
SourceCode/
  frontend/   React application
  backend/    Spring Boot application
  database/   PostgreSQL backup (ecommdb_backup.dump)
```

## Running the project

1. **Database:** create the database and restore the backup.
   ```
   createdb -U postgres ecommdb
   pg_restore -U postgres -d ecommdb SourceCode/database/ecommdb_backup.dump
   ```
2. **Back-end** (http://localhost:8080): set your PostgreSQL password in the `DB_PASSWORD` environment variable, then run:
   ```
   cd SourceCode/backend
   ./mvnw spring-boot:run
   ```
3. **Front-end** (http://localhost:5173): copy `.env.example` to `.env` and fill in the Firebase web settings, then run:
   ```
   cd SourceCode/frontend
   npm install
   npm run dev
   ```

The e-mail addresses listed in `app.admin-emails` in `application.properties` get the admin role when they sign up.
