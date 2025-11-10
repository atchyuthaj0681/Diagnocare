# Diagnocare - Healthcare Management System

Diagnocare is a full-stack healthcare management system with a Java Spring Boot backend and a React frontend.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control (Admin, Doctor, Patient, Diagnostic Center Admin)
- **User Management**: Multi-role user registration, login, and profile management
- **Doctor Management**: Doctor profiles with specialization, experience, availability scheduling
- **Patient Management**: Comprehensive patient profiles with medical history and insurance information
- **Appointment System**: Appointment booking, management, and status tracking
- **Diagnostic Services**: Diagnostic center management, test catalog, and lab report generation
- **Dashboard Analytics**: Role-specific dashboards with real-time statistics

## Technology Stack

- **Backend**: Java 17, Spring Boot 3.5.6, Spring Security, Spring Data JPA, Maven
- **Frontend**: React 19.2.0, React Router, Bootstrap, Axios
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: Configurable (H2, MySQL, PostgreSQL)

## Prerequisites

- Java 17 or higher
- Maven 3.8+
- Node.js 16+ and npm
- Git

## Quick Start Guide

### 1. Clone and Setup

```bash
git clone <repository-url>
cd Diagnocare-main
```

### 2. Backend Setup

1. **Navigate to the project root**:
   ```bash
   cd Diagnocare-main
   ```

2. **Configure Database** (Optional):
   Edit `src/main/resources/application.properties` to configure your database settings.

3. **Start the Backend Server**:
   ```bash
   mvn spring-boot:run
   ```
   The backend API will be available at: `http://localhost:8080`

### 3. Frontend Setup

1. **Open a new terminal** and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Frontend Server**:
   ```bash
   npm start
   ```
   The frontend will be available at: `http://localhost:3000`

## Available Scripts

### Backend (Maven)
- `mvn spring-boot:run` - Start the development server
- `mvn clean compile` - Compile the project
- `mvn test` - Run tests
- `mvn clean package` - Build for production

### Frontend (npm)
- `npm start` - Start development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (one-way operation)

## Project Structure

```
Diagnocare-main/
├── src/main/java/com/diagnocare/Healthcare/    # Backend source code
│   ├── config/          # Security and configuration
│   ├── controller/      # REST API controllers
│   ├── dto/            # Data Transfer Objects
│   ├── entity/         # JPA entities
│   ├── repository/     # Data repositories
│   └── service/        # Business logic
├── src/main/resources/  # Configuration files
├── frontend/           # React frontend
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   └── services/   # API service calls
│   └── public/         # Static assets
└── pom.xml            # Maven configuration
```

## API Endpoints

The backend provides REST APIs for:
- Authentication (`/api/auth/*`)
- User management (`/api/users/*`)
- Doctor management (`/api/doctors/*`)
- Patient management (`/api/patients/*`)
- Appointments (`/api/appointments/*`)
- Admin functions (`/api/admin/*`)

## Development Notes

- The backend uses JWT for stateless authentication
- Frontend communicates with backend via Axios HTTP client
- CORS is configured for development (localhost:3000)
- Database tables are auto-created via JPA
- Role-based access control is implemented throughout the application

## Production Deployment

1. **Build the frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Package the backend**:
   ```bash
   mvn clean package
   ```

3. **Run the JAR file**:
   ```bash
   java -jar target/Healthcare-0.0.1-SNAPSHOT.jar
   ```

## Troubleshooting

- **Port conflicts**: Ensure ports 8080 (backend) and 3000 (frontend) are available
- **Database issues**: Check your database configuration in `application.properties`
- **CORS errors**: Verify the backend CORS configuration allows your frontend domain
- **Build failures**: Ensure you have the correct Java and Node.js versions installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

