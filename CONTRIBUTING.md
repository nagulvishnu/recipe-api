# Contributing to Recipe API

## 🍳 Project Overview
This is a full-stack Recipe API application featuring:
- Spring Boot backend with Oracle database
- React frontend with Tailwind CSS
- REST API with pagination and search
- 8,451+ recipes from various cuisines

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- Oracle Database XE
- Maven 3.6+

### Backend Setup
1. Navigate to `recipeapi/` directory
2. Configure Oracle database in `src/main/resources/application.properties`
3. Run: `./mvnw spring-boot:run`
4. Backend starts on `http://localhost:9090`

### Frontend Setup
1. Navigate to `frontend/` directory
2. Run: `npm install`
3. Run: `npm run dev`
4. Frontend starts on `http://localhost:5173`

## 📁 Project Structure
```
├── recipeapi/                 # Spring Boot backend
│   ├── src/main/java/        # Java source code
│   ├── src/main/resources/   # Configuration and resources
│   └── pom.xml               # Maven configuration
├── frontend/                 # React frontend
│   ├── src/                  # React source code
│   ├── public/               # Static assets
│   └── package.json          # Node.js dependencies
└── README.md                 # Project documentation
```

## 🔧 Configuration

### Database Configuration
Update `recipeapi/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=scott
spring.datasource.password=tiger
```

### Frontend API Configuration
Update `frontend/src/App.jsx` to match backend port:
```javascript
fetch('http://localhost:9090/api/recipes?page=${page}&limit=${limit}')
```

## 🧪 Testing
- Backend: Run `./mvnw test` in `recipeapi/` directory
- Frontend: Run `npm test` in `frontend/` directory

## 📝 Code Style
- Java: Follow Spring Boot conventions
- JavaScript/React: Use ESLint configuration
- Comments: Add meaningful comments for complex logic

## 🐛 Bug Reporting
1. Check existing issues
2. Create detailed bug report with:
   - Environment details
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable

## 💡 Feature Requests
1. Check existing issues and pull requests
2. Create feature request with:
   - Clear description
   - Use case scenarios
   - Implementation suggestions

## 📧 Contact
For questions about this project:
- Create an issue in the repository
- Contact project maintainers

## 📄 License
This project follows the license specified in the repository.

---

**Happy Cooking!** 🍳✨
