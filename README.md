# Recipe API 🍳

A full-stack Recipe API application with Spring Boot backend and React frontend, featuring a comprehensive recipe database with advanced search and pagination capabilities.

## 🌟 Features

### Backend (Spring Boot)
- **RESTful API** with pagination support
- **Oracle Database** integration with JPA/Hibernate
- **Smart Data Loading** with duplicate prevention
- **CORS Configuration** for frontend integration
- **8,451 Recipes** loaded from JSON data
- **Batch Processing** for optimal performance

### Frontend (React)
- **Modern UI** with Tailwind CSS
- **Recipe Cards** with ratings and cooking times
- **Advanced Search** by title or cuisine
- **Pagination** with customizable page sizes
- **Responsive Design** for mobile and desktop
- **Real-time Filtering** and sorting

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 16+
- Oracle Database XE
- Maven 3.6+

### Backend Setup
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipeapi
   ```

2. **Configure Database**
   - Update `recipeapi/src/main/resources/application.properties`
   ```properties
   spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
   spring.datasource.username=scott
   spring.datasource.password=tiger
   ```

3. **Run the Backend**
   ```bash
   cd recipeapi
   ./mvnw spring-boot:run
   ```
   
   Backend will start on `http://localhost:9090`

### Frontend Setup
1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   Frontend will start on `http://localhost:5173`

## 📊 API Endpoints

### Get Recipes
```http
GET /api/recipes?page=1&limit=12
```

**Parameters:**
- `page`: Page number (default: 1)
- `limit`: Recipes per page (default: 10)

**Response:**
```json
[
  {
    "id": 1,
    "title": "Recipe Title",
    "cuisine": "Cuisine Type",
    "rating": 4.5,
    "prepTime": 30,
    "cookTime": 45,
    "totalTime": 75,
    "description": "Recipe description...",
    "nutrients": "{\"calories\": \"350 kcal\"}",
    "serves": "4 servings"
  }
]
```

## 🎨 Frontend Features

### Search & Filter
- **Real-time Search**: Search by recipe title or cuisine
- **Dynamic Filtering**: Instant results as you type
- **Case-insensitive**: Search without worrying about capitalization

### Pagination
- **Customizable Page Size**: 6, 12, 24, or 48 recipes per page
- **Smart Navigation**: Previous/Next buttons with page numbers
- **Total Count**: Shows total recipes found

### Recipe Cards
- **Rich Information**: Title, cuisine, rating, cooking times
- **Star Ratings**: Visual rating display
- **Expandable Descriptions**: Read more/less functionality
- **Responsive Layout**: Works on all screen sizes

## 🗄️ Database Schema

### Recipes Table
```sql
CREATE TABLE recipes (
    id NUMBER PRIMARY KEY,
    title VARCHAR2(500),
    cuisine VARCHAR2(100),
    rating FLOAT,
    prep_time NUMBER,
    cook_time NUMBER,
    total_time NUMBER,
    description CLOB,
    nutrients CLOB,
    serves VARCHAR2(50)
);
```

## 🔧 Configuration

### Application Properties
```properties
# Server Configuration
server.port=9090
spring.application.name=recipeapi

# Database Configuration
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=scott
spring.datasource.password=tiger
spring.datasource.driver-class-name=oracle.jdbc.OracleDriver

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.OracleDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

## 📁 Project Structure

```
recipeapi/
├── backend/
│   ├── src/main/java/com/example/recipeapi/
│   │   ├── config/          # CORS configuration
│   │   ├── controller/      # REST controllers
│   │   ├── loader/          # Data loading logic
│   │   ├── model/           # JPA entities
│   │   └── repository/      # Data repositories
│   └── src/main/resources/
│       ├── application.properties
│       └── recipes.json     # Recipe data
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx          # Main application
│   │   └── main.jsx         # Entry point
│   ├── public/
│   └── package.json
└── README.md
```

## 🎯 Key Features

### Smart Data Loading
- **Duplicate Prevention**: Checks existing data before loading
- **Batch Processing**: Loads recipes in batches of 100 for performance
- **Automatic Recovery**: Reloads data if database is empty

### Performance Optimizations
- **Database Indexing**: Optimized queries on rating and title
- **Batch Operations**: Efficient bulk data insertion
- **Lazy Loading**: Frontend loads data as needed

### Error Handling
- **Graceful Degradation**: Frontend handles API errors smoothly
- **User Feedback**: Loading states and error messages
- **Data Validation**: Null-safe recipe processing

## 🌐 Live Demo

Access the application at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:9090/api/recipes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Recipe data from various culinary sources
- Built with Spring Boot and React
- Styled with Tailwind CSS
- Database powered by Oracle

---

**Happy Cooking!** 🍳✨
