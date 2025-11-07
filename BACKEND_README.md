# Healthcare Management System - Backend

A comprehensive healthcare management system built with Spring Boot 3.5.6, implementing role-based authentication and comprehensive healthcare modules.

## Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Doctor, Patient, Diagnostic Center Admin)
- Secure password encryption with BCrypt
- Token refresh and validation

### 👥 User Management
- Multi-role user registration and login
- Profile management for all user types
- Account activation/deactivation
- Password reset functionality

### 🏥 Doctor Management
- Doctor profile with specialization, experience, qualifications
- Availability scheduling
- Consultation fee management
- Hospital affiliation tracking

### 👤 Patient Management
- Comprehensive patient profiles
- Medical history and allergy tracking
- Insurance information management
- Emergency contact details

### 📅 Appointment System
- Appointment booking and management
- Status tracking (Scheduled, Confirmed, Completed, Cancelled)
- Doctor-patient appointment history
- Appointment notifications

### 🔬 Diagnostic Services
- Diagnostic center management
- Test catalog with pricing
- Test result management
- Lab report generation

### 📊 Dashboard Analytics
- Role-specific dashboards
- Real-time statistics
- User activity monitoring
- System health metrics

## Technology Stack

- **Framework**: Spring Boot 3.5.6
- **Database**: MySQL 8.0
- **Security**: Spring Security with JWT
- **ORM**: JPA/Hibernate
- **Validation**: Bean Validation
- **Documentation**: Built-in API documentation

## Project Structure

```
src/main/java/com/diagnocare/Healthcare/
├── config/          # Configuration classes
├── controller/      # REST Controllers
├── entity/         # JPA Entities
├── repository/     # Data Access Layer
├── service/        # Business Logic Layer
├── security/       # Security Configuration
└── util/          # Utility Classes
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/search` - Search users
- `PUT /api/users/{id}/status` - Update user status

### Doctor APIs
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/{id}` - Get doctor details
- `GET /api/doctors/specialization/{spec}` - Get doctors by specialization
- `PUT /api/doctors/profile` - Update doctor profile
- `GET /api/doctors/my-appointments` - Get doctor's appointments
- `GET /api/doctors/my-patients` - Get doctor's patients

### Patient APIs
- `GET /api/patients/profile` - Get patient profile
- `PUT /api/patients/profile` - Update patient profile
- `GET /api/patients/my-appointments` - Get patient's appointments
- `GET /api/patients/my-tests` - Get patient's test results
- `GET /api/patients/doctors` - Find available doctors

### Appointment APIs
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - Get appointments
- `GET /api/appointments/{id}` - Get appointment details
- `PUT /api/appointments/{id}/status` - Update appointment status
- `DELETE /api/appointments/{id}` - Cancel appointment

### Diagnostic APIs
- `GET /api/diagnostic/centers` - Get diagnostic centers
- `GET /api/diagnostic/tests` - Get available tests
- `POST /api/diagnostic/book-test` - Book diagnostic test
- `GET /api/diagnostic/results/{patientId}` - Get test results

### Admin APIs
- `GET /api/admin/users` - Get all users
- `GET /api/admin/statistics` - Get system statistics
- `POST /api/admin/approve-doctor/{id}` - Approve doctor registration
- `PUT /api/admin/user/{id}/status` - Update user status

### Dashboard APIs
- `GET /api/dashboard/admin` - Admin dashboard data
- `GET /api/dashboard/doctor` - Doctor dashboard data
- `GET /api/dashboard/patient` - Patient dashboard data

## Database Schema

### Core Entities
- **User**: Base user entity with authentication details
- **Doctor**: Extended doctor profile with medical credentials
- **Patient**: Patient profile with medical history
- **Appointment**: Appointment booking and tracking
- **DiagnosticCenter**: Laboratory and diagnostic facilities
- **DiagnosticTest**: Available tests and pricing
- **TestResult**: Patient test results and reports

### Key Relationships
- User → Doctor (One-to-One)
- User → Patient (One-to-One)
- Patient → Appointment (One-to-Many)
- Doctor → Appointment (One-to-Many)
- DiagnosticCenter → DiagnosticTest (One-to-Many)
- Patient → TestResult (One-to-Many)

## Security Features

### JWT Authentication
- Stateless authentication
- Token expiration handling
- Role-based access control
- CORS configuration for frontend integration

### Role Permissions
- **ADMIN**: Full system access, user management, system statistics
- **DOCTOR**: Patient management, appointment handling, medical records
- **PATIENT**: Profile management, appointment booking, test results
- **DIAGNOSTIC_CENTER_ADMIN**: Test management, result uploads

## Configuration

### Database Configuration
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/healthcare_db
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

### JWT Configuration
```properties
jwt.secret=yourSecretKey
jwt.expiration=86400000
```

## Sample Data

The application includes a `DataInitializer` component that creates sample data:

### Sample Users
- **Admin**: username: `admin`, password: `admin123`
- **Doctor**: username: `doctor`, password: `doctor123`
- **Patient**: username: `patient`, password: `patient123`

### Sample Doctors
- Dr. John Smith (Cardiology)
- Dr. Sarah Johnson (Neurology)
- Dr. Michael Brown (Orthopedics)

### Sample Diagnostic Centers
- Central Diagnostic Lab
- Advanced Imaging Center

### Sample Tests
- Complete Blood Count (CBC)
- Lipid Profile
- Chest X-Ray
- MRI Brain

## Getting Started

### Prerequisites
- Java 17 or higher
- MySQL 8.0
- Maven 3.6+

### Installation
1. Clone the repository
2. Configure database settings in `application.properties`
3. Create MySQL database: `healthcare_db`
4. Run the application: `mvn spring-boot:run`
5. Access the application at `http://localhost:8080`

### API Testing
- Use tools like Postman or curl to test API endpoints
- Include JWT token in Authorization header for protected endpoints
- Sample token format: `Bearer <your-jwt-token>`

## Error Handling

The application includes comprehensive error handling:
- Input validation errors
- Authentication/authorization errors
- Business logic exceptions
- Database constraint violations

## Future Enhancements

- Real-time notifications
- File upload for medical documents
- Payment integration
- Telemedicine features
- Mobile app support
- Advanced reporting and analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License.