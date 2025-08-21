# Recipe Management System

A full-stack web application for managing and exploring recipes with a React frontend and Spring Boot backend using MySQL database.

## Features

### Frontend (React)
- **Recipe Table**: Display recipes in a responsive table with pagination
- **Advanced Filtering**: Search by title, cuisine, rating, total time, and calories
- **Star Ratings**: Visual star-based rating system
- **Detail View**: Right-side drawer with comprehensive recipe information
- **Responsive Design**: Mobile-friendly interface
- **Loading States**: Elegant loading and error handling

### Backend (Spring Boot)
- **RESTful API**: Clean REST endpoints for recipe operations
- **Database Integration**: MySQL with JPA/Hibernate
- **Advanced Search**: Complex filtering with multiple criteria
- **Data Loading**: JSON file parsing and database insertion
- **CORS Support**: Configured for frontend integration

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Lucide React (icons)
- Vite (build tool)

### Backend
- Spring Boot 2.7.0
- Spring Data JPA
- MySQL 8+
- Jackson (JSON processing)
- Hibernate Types (JSON support)

### Database
- MySQL 8+
- JSON column support for complex data

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- Java 11+
- Maven
- MySQL 8+

### Database Setup
1. Install MySQL and create the database:
```sql
CREATE DATABASE recipe_db;
```

2. Run the schema creation script:
```bash
mysql -u root -p recipe_db < mysql-schema.sql
```

### Backend Setup
1. Navigate to the backend directory:
```bash
cd backend
```

2. Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

3. Install dependencies and run:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup
1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## API Endpoints

### Get All Recipes (Paginated)
```
GET /api/recipes?page=1&limit=10
```

### Search Recipes
```
GET /api/recipes/search?title=pie&cuisine=Southern&rating=>=4.5&total_time=<=120&calories=<=400
```

### Load Sample Data
```
POST /api/recipes/load
```

## Usage

### Loading Data
1. Click "Load Sample Data" button to populate the database with recipes from US_recipes.json
2. The system will parse the JSON file and handle NaN values properly

### Filtering Recipes
1. Click "Show Filters" to reveal filter options
2. Use filter syntax:
   - `>=4.5` for values greater than or equal to 4.5
   - `<=400` for values less than or equal to 400
   - `=300` for exact matches
3. Click "Search Recipes" to apply filters

### Viewing Recipe Details
1. Click on any table row to open the detail drawer
2. View comprehensive recipe information including:
   - Ingredients and instructions
   - Nutrition information
   - Cooking times (expandable)
   - Star ratings

## Project Structure

```
├── backend/
│   ├── src/main/java/com/securin/recipeapi/
│   │   ├── controller/          # REST controllers
│   │   ├── dto/                # Data transfer objects
│   │   ├── entity/             # JPA entities
│   │   ├── repository/         # Data repositories
│   │   ├── service/            # Business logic
│   │   └── config/             # Configuration classes
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── src/
│   ├── components/             # React components
│   │   ├── StarRating.jsx
│   │   ├── RecipeDrawer.jsx
│   │   ├── FilterPanel.jsx
│   │   └── Pagination.jsx
│   ├── App.jsx                # Main application component
│   └── App.css               # Styles
├── mysql-schema.sql          # Database schema
└── README.md
```

## Database Schema

The `recipes` table includes:
- `id`: Primary key
- `cuisine`: Recipe cuisine type
- `title`: Recipe title
- `rating`: Star rating (0-5)
- `prep_time`: Preparation time in minutes
- `cook_time`: Cooking time in minutes
- `total_time`: Total time in minutes
- `description`: Recipe description
- `nutrients`: JSON column with nutrition data
- `serves`: Number of servings
- `ingredients`: JSON array of ingredients
- `instructions`: JSON array of cooking instructions
- `url`: Source URL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.