# RealEstate Pro - Full-Stack Real Estate Web Application

A modern, full-featured real estate platform built with React, TypeScript, Tailwind CSS, and Supabase. This application provides a comprehensive solution for property listings, user management, and real-time messaging between buyers and sellers.

## 🏠 Features

### Core Functionality
- **Property Listings**: Browse, search, and filter properties with advanced criteria
- **User Authentication**: Email/password and Google OAuth integration via Supabase Auth
- **Property Management**: Add, edit, and delete property listings (authenticated users)
- **Real-time Messaging**: Direct communication between buyers and sellers
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Advanced Search**: Filter by price, location, property type, bedrooms, bathrooms, and more

### User Experience
- **Modern UI/UX**: Clean, professional design with smooth animations using Framer Motion
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Image Galleries**: Property image carousels and lightbox viewing
- **Dashboard**: Comprehensive user dashboard for managing listings and messages
- **Real-time Updates**: Live messaging and property status updates

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Supabase Integration**: PostgreSQL database with Row Level Security
- **Authentication**: Secure user management with profile creation
- **File Organization**: Modular architecture with clean separation of concerns
- **Performance Optimized**: Lazy loading, efficient queries, and optimized images

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Create a `.env` file based on `.env.example`
   - Add your Supabase credentials

4. **Run database migrations**
   - The migrations will be applied automatically when you connect to Supabase
   - Sample data will be populated for immediate testing

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - The application will be running with sample data

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation component
│   ├── PropertyCard.tsx # Property listing card
│   ├── PropertyFilters.tsx # Search and filter component
│   └── ProtectedRoute.tsx # Route protection
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state management
├── lib/               # Utilities and configurations
│   └── supabase.ts    # Supabase client and types
├── pages/             # Page components
│   ├── Landing.tsx    # Homepage with featured properties
│   ├── Properties.tsx # All properties listing page
│   ├── PropertyDetails.tsx # Individual property page
│   ├── Login.tsx      # User login page
│   ├── Signup.tsx     # User registration page
│   ├── Dashboard.tsx  # User dashboard
│   └── Messages.tsx   # Messaging interface
├── App.tsx            # Main application component
└── main.tsx          # Application entry point

supabase/
└── migrations/        # Database schema and sample data
    ├── create_initial_schema.sql
    └── add_sample_data.sql
```

## 🗄️ Database Schema

### Tables
- **profiles**: User information and roles
- **properties**: Property listings with comprehensive details
- **messages**: Real-time messaging between users

### Key Features
- **Row Level Security**: Secure data access policies
- **Foreign Key Relationships**: Proper data integrity
- **Indexes**: Optimized query performance
- **Triggers**: Automatic timestamp updates

## 🔐 Authentication & Security

- **Supabase Auth**: Secure authentication with email/password and Google OAuth
- **Row Level Security**: Database-level security policies
- **Protected Routes**: Client-side route protection
- **Input Validation**: Form validation with Yup schemas
- **Type Safety**: Full TypeScript coverage

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6) for main actions and branding
- **Success**: Green (#10B981) for positive actions
- **Neutral**: Gray scale for text and backgrounds
- **Accent**: Yellow (#F59E0B) for featured items

### Typography
- **Headings**: Bold, clear hierarchy
- **Body Text**: Readable with proper line spacing
- **Interactive Elements**: Clear visual feedback

### Components
- **Cards**: Consistent shadow and border radius
- **Buttons**: Primary, secondary, and outline variants
- **Forms**: Consistent input styling with validation states
- **Navigation**: Responsive with mobile menu

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: Tailored for tablet and desktop
- **Touch Friendly**: Appropriate touch targets
- **Performance**: Optimized images and lazy loading

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting provider
3. Configure environment variables in your hosting dashboard

### Database (Supabase)
- Database is hosted on Supabase cloud
- Automatic backups and scaling
- Global CDN for optimal performance

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality
- **ESLint**: Code linting and formatting
- **TypeScript**: Type checking
- **Prettier**: Code formatting (recommended)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the documentation
- Open an issue on GitHub
- Contact the development team

## 🎯 Future Enhancements

- **Advanced Search**: Map-based property search
- **Payment Integration**: Stripe integration for premium listings
- **Analytics Dashboard**: Property performance metrics
- **Mobile App**: React Native mobile application
- **AI Features**: Property recommendations and price predictions

---

Built with ❤️ using React, TypeScript, Tailwind CSS, and Supabase.