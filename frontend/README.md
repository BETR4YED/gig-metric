# GigMetric - Gig Worker Earnings Calculator

A comprehensive web application for gig economy workers to calculate true earnings after expenses. Built for college final year project demonstration with full-stack implementation, GPS tracking, and JWT authentication.

## 🎯 Features

- **Earnings Calculation**: Calculate net profit after fuel, maintenance, and other expenses
- **Platform Support**: Food delivery (Swiggy/Zomato), Quick commerce (Zepto/Blinkit), Bike taxi (Rapido/Uber)
- **GPS Distance Estimation**: Device-based distance estimation using geolocation accuracy (provides estimated distance range based on GPS signal strength)
- **User Authentication**: JWT-based login system with registration and dashboard
- **Earnings History**: Save and view past calculations
- **PDF Export**: Download calculation history as PDF reports
- **Responsive Design**: Mobile-first Tailwind CSS implementation

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite build system
- **Tailwind CSS** for styling
- **React Router DOM** for navigation
- **Axios** for API calls
- **jsPDF** for PDF export

### Backend
- **Flask** with Flask-SQLAlchemy
- **Flask-JWT-Extended** for authentication
- **Flask-CORS** for cross-origin support
- **SQLite** database (no setup required)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- pip (Python package manager)

### Setup

#### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

The backend server will run on `http://localhost:5000`

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

The frontend server will run on `http://localhost:3000`

### Access the Application
Open `http://localhost:3000` in your browser.

## 📡 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login (returns JWT token)
- `GET /auth/profile` - Get user profile

### Calculations
- `POST /api/calculate` - Save a new calculation (requires JWT)
- `GET /api/history` - Get user's calculation history (requires JWT)

## 🔐 Authentication

### Login
```
POST /auth/login
Body: { "username": "your_username", "password": "your_password" }
Response: { "token": "jwt_token", "user_id": 1 }
```

### Protected Routes
Include the JWT token in localStorage as `token`. The ProtectedRoute component will check for this token before allowing access to the dashboard.

## 📊 Earnings Calculator

The calculator computes:
1. **Fuel Cost**: `(distanceKm / mileage) × fuelPrice`
2. **Maintenance Cost**: `distanceKm × maintenancePerKm`
3. **Total Expenses**: Fuel Cost + Maintenance Cost
4. **Net Profit**: Gross Earnings - Total Expenses
5. **Hourly Rate**: Net Profit / Hours Worked
6. **Profit Margin**: (Net Profit / Gross Earnings) × 100

## 📱 Demo Instructions

1. Register a new account or use existing credentials
2. Select your gig platform (Swiggy/Zomato, Zepto/Blinkit, or Rapido/Uber)
3. Enter your shift details:
   - Gross Earnings
   - Distance Covered (or click GPS for auto-detection)
   - Hours Worked
   - Fuel Price per Liter
   - Vehicle Mileage
   - Maintenance cost per km
4. Click "Calculate Earnings" to see results
5. View expense breakdown with visual progress bars
6. Navigate to Dashboard to view history and export to PDF

## 📍 GPS Distance Estimation

The GPS feature uses the browser's Geolocation API to estimate distance traveled. Since GPS provides your current position (latitude/longitude) rather than distance traveled, the app estimates distance based on:

- **GPS Signal Accuracy**: Lower accuracy values (3-10m) indicate better signal strength
- **Distance Range**: The app calculates a reasonable distance estimate based on signal quality
- **Customizable**: You can accept the estimate, enter a custom distance, or use manual input

### How It Works

1. Click the GPS icon next to the Distance field
2. Grant location permission when prompted
3. The app detects your position and calculates an estimated distance based on GPS accuracy
4. Use "Use Estimate" to accept the suggested distance, or "Enter custom distance" to provide your own

**Note**: GPS accuracy varies based on device, environment, and satellite availability. For precise distance tracking, use a mileage app before your shift or enter the actual distance manually.

## 📁 Project Structure

```
gigmetric/
├── backend/
│   ├── app.py           # Main Flask application with CORS and JWT
│   ├── models.py        # SQLAlchemy models (User, Calculation)
│   ├── auth.py          # Authentication routes (register/login/profile)
│   ├── api.py           # API routes for calculations and history
│   └── database.db      # SQLite database
├── frontend/
│   ├── index.html       # App entry HTML with CDN assets
│   ├── vite.config.js   # Vite build configuration with proxy
│   ├── src/
│   │   ├── main.jsx             # Entry point with BrowserRouter
│   │   ├── App.jsx              # Router configuration with ProtectedRoute
│   │   ├── GigMetricApp.jsx     # Main calculator component with GPS integration
│   │   ├── Dashboard.jsx        # Protected dashboard with history and PDF export
│   │   ├── index.css            # Tailwind directives
│   │   ├── Auth/
│   │   │   ├── Login.jsx        # JWT login page
│   │   │   └── Register.jsx     # JWT registration page
│   │   ├── components/
│   │   │   └── GpsModal.jsx     # GPS modal with distance estimation logic
│   │   └── utils/
│   │       └── ProtectedRoute.jsx # Route guard component
│   └── public/                  # Static assets (optional, CDN loaded)
└── README.md
```

## 🎓 College Project Documentation

This project demonstrates:
- Full-stack web application development
- RESTful API design and consumption
- JWT-based authentication and authorization
- Database modeling with SQLite
- Geolocation API integration
- PDF document generation
- Responsive UI design with Tailwind CSS
- State management in React

## 🔧 Troubleshooting

### GPS Not Working
- Ensure your browser allows location access
- GPS accuracy may vary based on device and environment
- Use manual distance input if GPS fails

### API Connection Issues
- Verify backend is running on port 5000
- Check CORS configuration in Flask
- Ensure proxy is configured in vite.config.js

### Login Issues
- Clear browser localStorage if token is stale
- Verify username/password in database

## 📸 Demo Screenshots

![Home Page](https://github.com/your-repo/gig-metric/assets/demo-home.png)
*Main calculator page with input form and results*

![Dashboard](https://github.com/your-repo/gig-metric/assets/demo-dashboard.png)
*Protected dashboard showing calculation history and PDF export*

## 🤝 Contributing

This is a college project demo. Feel free to use as reference for your own projects.

## 📄 License

Educational project - free to use for learning purposes.

---

Built with ❤️ for the Gig Economy Community
