# heart-health-predictor
A machine learning-based heart disease prediction system built using the MERN stack and Flask. This web application enables users to assess heart health risk, consult doctors, and access personalized cardiac care.

## Features

- User-friendly frontend built with React for interactive UI.
- Backend REST API with Node.js and Express.
- Machine learning model integration for heart health prediction.
- User authentication and authorization.
- Secure environment variable management with `.env`.
- Excludes `node_modules` and sensitive data from the repository.

## Environment Setup

### Backend Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/hearthealthdb
JWT_SECRET=your-super-secret-jwt-key-here-change-in-production
```

### Frontend Environment Variables

Create a `.env` file in the `frontend/` directory with the following variables:

```env
REACT_APP_API_URL=http://localhost:5001
REACT_APP_ENV=development
```

### Required Environment Variables

**Backend (.env):**
- `PORT`: Server port (default: 5001)
- `NODE_ENV`: Environment mode (development/production)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `TWILIO_ACCOUNT_SID`: Twilio account SID for SMS alerts
- `TWILIO_AUTH_TOKEN`: Twilio auth token for SMS alerts
- `TWILIO_PHONE_NUMBER`: Twilio phone number for sending SMS alerts
- `EMERGENCY_PHONE_NUMBER`: Emergency contact phone number to receive SMS alerts

**Frontend (.env):**
- `REACT_APP_API_URL`: Backend API base URL
- `REACT_APP_ENV`: Environment mode

### Optional Environment Variables

You can also configure these optional variables:

**Backend:**
- Email configuration for notifications
- External API keys (OpenAI, Stripe, etc.)
- Cloud storage credentials

**Frontend:**
- External service API keys
- Feature flags
- Analytics configuration

## Security Notes

- Never commit `.env` files to version control
- Use different JWT secrets for development and production
- Keep database credentials secure
- Rotate API keys regularly in production
