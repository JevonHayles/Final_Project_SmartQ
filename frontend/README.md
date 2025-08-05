# SmartQ - Government Facilities Appointment Management System

## Overview
SmartQ is a comprehensive queue management and appointment booking system designed for government facilities. It provides separate interfaces for citizens to book appointments and staff to manage queues efficiently.

## Features

### For Citizens
- **Appointment Booking**: 4-step booking process with location, service, date/time selection
- **Queue Status**: Real-time queue position and wait time updates
- **Appointment Management**: View, reschedule, and cancel appointments
- **Profile Management**: Personal information and preferences
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### For Staff
- **Queue Management**: Complete queue oversight with customer details
- **Real-time Controls**: Serve customers, mark as resolved, manage delays
- **Walk-in Management**: Add unscheduled visitors to the queue
- **Analytics Dashboard**: Performance metrics and insights
- **Multi-period Reporting**: Daily, weekly, and monthly analytics

## Technology Stack
- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Linting**: ESLint

## Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Input, etc.)
│   ├── auth/           # Authentication components
│   ├── appointments/   # Appointment-related components
│   ├── dashboard/      # User dashboard components
│   ├── government/     # Main government app wrapper
│   ├── layout/         # Layout components (Sidebar, etc.)
│   ├── profile/        # User profile components
│   ├── queue/          # Queue status components
│   ├── settings/       # Settings components
│   └── staff/          # Staff-specific components
├── data/               # Mock data and constants
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── styles/             # Global styles
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Demo Credentials
**User Access:**
- Email: `user@smartq.gov`
- Password: `user123`

**Staff Access:**
- Email: `staff@smartq.gov`
- Password: `staff123`

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Standards
- Use TypeScript for type safety
- Follow React functional component patterns
- Use Tailwind CSS for styling
- Maintain responsive design principles
- Include proper error handling and loading states

## Contributing
1. Follow the established file structure
2. Use descriptive component and function names
3. Add proper TypeScript types
4. Include comments for complex logic
5. Test on multiple screen sizes

## License
This project is designed for government facility use and follows public sector development standards.