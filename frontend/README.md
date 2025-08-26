# School Management System Frontend

A professional, modern frontend for a comprehensive school management system built with React, featuring both a public website and a secure admin dashboard.

## 🚀 Features

### Public Website
- **Homepage** - Modern, responsive design with school information and statistics
- **About Us** - School mission, vision, and core values
- **Announcements** - Dynamic announcements with auto-expiry functionality
- **Staff Directory** - Complete staff profiles with search and filtering
- **Food Application** - Student food delivery application form
- **Contact** - Contact information and inquiry form

### Admin Dashboard
- **Dashboard Home** - Overview with statistics, recent activity, and quick actions
- **Announcements Management** - CRUD operations with priority levels and expiry dates
- **Staff Management** - Complete staff profile management with photo uploads
- **Food Applications** - Review and manage student applications with status updates
- **Documents Management** - File upload, categorization, and organization
- **Settings** - System configuration, notifications, and security settings

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks and functional components
- **Zustand** - Lightweight state management
- **React Router DOM** - Client-side routing with protected routes
- **Tailwind CSS** - Utility-first CSS framework with custom components
- **Axios** - HTTP client for API communication
- **React Hot Toast** - User-friendly notifications
- **Lucide React** - Modern icon library
- **Date-fns** - Date manipulation utilities

## 📁 Project Structure

```
src/
├── assets/           # Images, logos, icons
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── AnnouncementCard.jsx
│   └── StaffCard.jsx
├── pages/           # Public website pages
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Announcements.jsx
│   ├── Staff.jsx
│   ├── ApplyForFood.jsx
│   └── Contact.jsx
├── admin/           # Admin dashboard
│   ├── components/
│   │   └── AdminLayout.jsx
│   └── pages/
│       ├── DashboardHome.jsx
│       ├── ManageAnnouncements.jsx
│       ├── ManageStaff.jsx
│       ├── ManageFoodApplications.jsx
│       ├── ManageDocuments.jsx
│       └── AdminSettings.jsx
├── store/           # Zustand state management
│   ├── authStore.js
│   ├── announcementsStore.js
│   ├── staffStore.js
│   └── foodApplicationsStore.js
├── services/        # API service functions
│   ├── api.js
│   ├── authService.js
│   ├── announcementsService.js
│   ├── staffService.js
│   └── foodApplicationsService.js
├── utils/           # Utility functions
│   ├── dateUtils.js
│   └── validation.js
├── hooks/           # Custom React hooks
├── App.jsx          # Main application component
└── main.jsx         # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd school-website/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Authentication & Security

### Route Protection
- Public routes are accessible to all users
- Admin routes are protected with `ProtectedRoute` component
- Authentication state is managed with Zustand and persisted in localStorage

### Admin Access
- Login at `/admin/login`
- Dashboard accessible at `/admin`
- Automatic logout on token expiration
- Secure route redirection

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#2563eb) - Main brand color
- **Secondary**: Gray (#64748b) - Supporting elements
- **Success**: Green (#10b981) - Positive actions
- **Warning**: Orange (#f59e0b) - Caution states
- **Error**: Red (#ef4444) - Error states

### Typography
- **Font Family**: Inter (system fallbacks)
- **Headings**: Bold, large scale
- **Body**: Regular weight, readable sizes

### Components
- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Consistent styling with hover states
- **Forms**: Clean inputs with focus states
- **Navigation**: Responsive sidebar and top bar

## 📱 Responsive Design

- **Mobile First** approach
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Flexible Grids** that adapt to screen sizes
- **Touch-friendly** interactions for mobile devices

## 🔧 Configuration

### API Configuration
```javascript
// src/config/api.js
export const API_BASE_URL = 'http://localhost:5000/api';
```

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=School Management System
```

## 📊 State Management

### Zustand Stores
- **authStore**: Authentication state and user data
- **announcementsStore**: Announcements CRUD operations
- **staffStore**: Staff management state
- **foodApplicationsStore**: Food application data

### Store Features
- Automatic state persistence
- Loading and error states
- Optimistic updates
- Real-time data synchronization

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🔍 API Integration

### Endpoints
- **Public**: `/api/announcements`, `/api/staff`, `/api/food-applications`
- **Admin**: `/api/admin/*` (protected routes)
- **Auth**: `/api/admin/login`

### Request/Response Handling
- Automatic JWT token attachment
- Error handling with user-friendly messages
- Loading states for better UX
- Toast notifications for feedback

## 🧪 Testing

### Component Testing
```bash
npm run test
```

### E2E Testing
```bash
npm run test:e2e
```

## 📈 Performance

### Optimization Features
- **Code Splitting** with React Router
- **Lazy Loading** for admin components
- **Image Optimization** with proper sizing
- **Bundle Analysis** with build tools

### Best Practices
- Memoized components where appropriate
- Efficient state updates
- Minimal re-renders
- Optimized bundle size

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process on port 5173
   npx kill-port 5173
   ```

2. **Build Errors**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **API Connection Issues**
   - Check backend server status
   - Verify API_BASE_URL configuration
   - Check CORS settings

### Debug Mode
```bash
# Enable debug logging
DEBUG=* npm run dev
```

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Standards
- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages
- Include JSDoc comments for complex functions

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help
- Check the [Issues](../../issues) page
- Review the documentation
- Contact the development team

### Feature Requests
- Submit feature requests via GitHub Issues
- Include detailed descriptions and use cases
- Provide mockups or examples if possible

## 🔮 Roadmap

### Upcoming Features
- **Real-time Notifications** with WebSocket
- **Advanced Analytics** dashboard
- **Multi-language Support** (French, Kinyarwanda)
- **Mobile App** with React Native
- **Advanced Reporting** system
- **Integration APIs** for third-party services

### Version History
- **v1.0.0** - Initial release with core functionality
- **v1.1.0** - Enhanced admin dashboard
- **v1.2.0** - Document management system
- **v1.3.0** - Advanced settings and configuration

---

**Built with ❤️ for modern education management**
