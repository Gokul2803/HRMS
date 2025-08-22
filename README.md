# Attendance Management System

A comprehensive React.js web application for managing employee attendance, school visits, and daily allowance claims.

## 🚀 Features

### Core Features
- **Authentication System** - Secure login/logout with JWT tokens
- **User Management** - Employee profiles and role-based access
- **School Management** - Add, edit, and manage school information
- **Attendance Tracking** - Mark punch-in/punch-out with location and photos
- **Daily Reports** - Comprehensive attendance analytics and reporting
- **Allowance Management** - Submit and track DA (Daily Allowance) claims
- **Responsive Design** - Mobile-first approach with modern UI/UX

### Technical Features
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React Hook Form** for form handling
- **React Dropzone** for file uploads
- **React Hot Toast** for notifications
- **Framer Motion** for animations
- **Lucide React** for icons

## 🛠️ Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd attendance-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Application header
│   └── Sidebar.tsx     # Navigation sidebar
├── screens/            # Main application screens
│   ├── Login.tsx       # Authentication screen
│   ├── Home.tsx        # Dashboard
│   ├── MarkAttendance.tsx  # Attendance tracking
│   ├── DailyReports.tsx    # Reports and analytics
│   ├── Allowance.tsx       # DA claims
│   └── AddSchool.tsx       # School management
├── services/           # API services
│   └── auth.service.ts # Authentication service
├── hooks/             # Custom React hooks
│   └── useAuth.ts     # Authentication hook
├── config/            # Configuration files
│   └── api.config.ts  # API endpoints
├── types/             # TypeScript type definitions
│   └── index.ts       # Main types
└── utils/             # Utility functions
```

## 🎨 Design System

### Color Palette
- **Primary**: #014B6E (Dark Blue)
- **Secondary**: #4EC6C6 (Teal)
- **Accent**: #B8DDDA (Light Teal)
- **Background**: Gradient backgrounds
- **Text**: #222 (Dark Gray)

### Typography
- **Primary Font**: Montserrat
- **Secondary Font**: Poppins
- **Font Weights**: 300, 400, 500, 600, 700

### Components
- **Buttons**: Primary, Secondary, Outline variants
- **Cards**: Info cards, Action cards, Status cards
- **Forms**: Input fields, Select dropdowns, File uploads
- **Navigation**: Sidebar, Header, Breadcrumbs

## 🔌 API Integration

The application is designed to integrate with backend APIs. Update the configuration in `src/config/api.config.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  // ... other config
};
```

### Required API Endpoints

#### Authentication
- `POST /api/Auth/AuthenticateAdmin` - User login
- `POST /api/Auth/Logout` - User logout

#### User Management
- `GET /api/User/GetData` - Get user data
- `PUT /api/User/UpdateProfile` - Update user profile

#### School Management
- `POST /api/User/CreateUpdateDeleteSchool` - CRUD operations for schools
- `GET /api/User/GetSchools` - Get all schools

#### Attendance
- `POST /api/Punching/AddEpunchRecord` - Mark attendance
- `GET /api/Punching/GetEpunchRecord` - Get attendance records
- `GET /api/Punching/GetAssignedSchool` - Get assigned schools

#### Allowance
- `POST /api/DA/AddDARecord` - Submit DA claim
- `GET /api/DA/GetKMValueByDateRange` - Get kilometer rates
- `GET /api/DA/GetDAReportData` - Get DA reports

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=https://your-api-domain.com/api
REACT_APP_ENVIRONMENT=production
```

### Deploy to Platforms
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **AWS S3**: Upload the `build` folder
- **Heroku**: Use the buildpack for Create React App

## 🔒 Security Features

- JWT token validation
- Input sanitization
- File upload security
- Session management
- Role-based access control

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Updates & Maintenance

- Regular dependency updates
- Security patches
- Feature enhancements
- Performance optimizations

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
