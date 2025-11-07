# Student Management - Spring Boot

Simple CRUD REST API for students using Spring Boot, JPA and H2.

## Run locally
1. `mvn spring-boot:run` (or `mvn clean package` then `java -jar target/*.jar`)
2. API base: `http://localhost:8080/api/students`
3. H2 console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:studentsdb`)

## Endpoints
- GET /api/students
- GET /api/students/{id}
- POST /api/students
- PUT /api/students/{id}
- DELETE /api/students/{id}

# Student Management — Frontend (static)


This is a lightweight frontend for the Spring Boot Student Management backend.
Place the files in `src/main/resources/static/` so the Spring Boot app serves them at `http://localhost:8080/`.


## Files added
- `src/main/resources/static/index.html`
- `src/main/resources/static/styles.css`
- `src/main/resources/static/app.js`


## Run locally
1. Build the backend jar (skip tests while developing):


```bash
mvn -DskipTests clean package

## Tech
Java 17, Spring Boot 3.x, Maven, H2 database.

## Author
Mahesh Salunke

