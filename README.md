# SecureGate - Community Security Management App

> **Status**: ✅ Working locally on port 5000

## 🏠 **What is SecureGate?**

SecureGate is a comprehensive community security management application designed for residential communities. It provides a mobile-first interface for residents to report incidents, request emergency assistance, and communicate with security personnel. Administrators can manage reports, respond to emergencies, and monitor community security activities.

## 🚀 **Quick Start (Portable)**

This project has been configured to work across different environments and operating systems. Fully portable and ready for local development, production deployment, or containerization.

### **Prerequisites**

- Node.js 18+
- npm or yarn

### **Installation & Setup**

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Build the project:**

   ```bash
   npm run build
   ```

3. **Start development server:**

   ```bash
   npm run dev
   ```

4. **Access the application:**
   - Frontend: http://localhost:5000
   - API: http://localhost:5000/api/v1/\*

## 🔧 **How Portability Works**

### **Build Output Detection**

The server automatically detects build output in multiple locations:

- `dist/public` (standard build)
- `build/public` (alternative build)
- `client/dist` (client-only builds)

### **Cross-Platform Scripts**

- Uses `cross-env` for environment variables
- Works on Windows, macOS, and Linux
- No OS-specific scripts needed

### **Environment Variables**

- `NODE_ENV`: Set automatically by scripts
- `PORT`: Defaults to 5000, configurable via environment
- `SESSION_SECRET`: Optional, defaults to 'your-secret-key'

## 🏗️ **Project Structure**

```
SecureGate/
├── client/          # React frontend source
├── server/          # Express.js backend
├── shared/          # Shared schemas and types
├── app/             # Additional app components
├── dist/            # Build output (created after build)
└── package.json     # Dependencies and scripts
```

## 🛡️ **Key Features**

### **For Residents**

- **Incident Reporting**: Submit security reports with photos, location, and details
- **Emergency Requests**: One-tap emergency button for urgent assistance
- **Status Tracking**: Monitor the progress of your reports
- **Community Feedback**: Submit feedback and ratings

### **For Administrators**

- **Report Management**: Review and respond to incident reports
- **Emergency Response**: Handle urgent security situations
- **User Management**: Manage resident accounts and permissions
- **Analytics**: Track security trends and response times

### **Security Features**

- **Session-based Authentication**: Secure user sessions
- **Role-based Access Control**: Different permissions for users vs admins
- **Password Security**: Bcrypt hashing for user passwords
- **Protected Routes**: Authentication middleware for secure endpoints

## 🗄️ **Database Options**

### **Development (Default)**

- Uses in-memory storage with sample data
- No database setup required
- Perfect for testing and development
- Sessions stored in memory

### **Production**

- PostgreSQL with Neon Database
- Set `DATABASE_URL` environment variable
- Persistent session storage
- Run `npm run db:push` to sync schema

## 🔌 **API Endpoints**

### **Authentication**

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/logout` - User logout

### **Reports**

- `POST /api/v1/reports` - Create incident report
- `GET /api/v1/reports` - Get user reports
- `GET /api/v1/reports/all` - Get all reports (admin)
- `PUT /api/v1/reports/:id/status` - Update report status

### **Emergencies**

- `POST /api/v1/emergencies` - Create emergency request
- `GET /api/v1/emergencies` - Get user emergencies
- `GET /api/v1/emergencies/active` - Get active emergencies
- `PUT /api/v1/emergencies/:id/status` - Update emergency status

### **Feedback**

- `POST /api/v1/feedback` - Submit community feedback
- `GET /api/v1/feedback` - Get all feedback (admin)

## 🐛 **Troubleshooting**

### **"Build directory not found" Error**

1. Ensure you've run `npm run build`
2. Check that `dist/public` directory exists
3. Verify file permissions

### **Port Already in Use**

- Change port in environment or `.env` file
- Kill existing processes: `npx kill-port 5000`

### **Database Connection Issues**

- **Development**: Uses in-memory storage by default
- **Production**: Ensure `DATABASE_URL` is set correctly
- Check database service is running

### **Cross-Platform Issues**

- Use `npm run dev` (not OS-specific scripts)
- Ensure `cross-env` is installed: `npm install --save-dev cross-env`

## 🌐 **Making It Truly Portable**

### **For Different Environments**

1. **Local Development**: Use `npm run dev`
2. **Production Build**: Use `npm run build && npm run start`
3. **Docker**: Use included `docker-compose.yml`
4. **Cloud Deployment**: Configure environment variables

### **Database Portability**

- Development: In-memory storage (default)
- Staging: PostgreSQL with local database
- Production: PostgreSQL with cloud database (Neon, AWS RDS, etc.)

## 🐳 **Docker Support**

SecureGate includes Docker configuration for easy deployment:

```bash
# Start with Docker Compose
docker-compose up -d

# Or build and run manually
docker build -t securegate .
docker run -p 5000:5000 securegate
```

## 📱 **Mobile-First Design**

- **Responsive Layout**: Optimized for mobile devices
- **Bottom Navigation**: Easy thumb navigation
- **Touch-Friendly**: Large buttons and touch targets
- **Progressive Web App**: Can be installed on mobile devices

## 🔒 **Security Considerations**

- **HTTPS Required**: In production, always use HTTPS
- **Session Security**: Secure, httpOnly cookies
- **Input Validation**: Zod schema validation for all inputs
- **Rate Limiting**: Consider adding rate limiting for production
- **CORS Configuration**: Configure CORS for your domain

## 📝 **Project History**

This project was originally designed as a community security management system. The current version has been optimized for:

- Cross-platform compatibility (Windows, macOS, Linux)
- Local development with hot reload
- Production deployment readiness
- Containerization support
- Mobile-first user experience

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 **License**

MIT License - see LICENSE file for details.

---

**Built with ❤️ for safer communities**
