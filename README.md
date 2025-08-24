# 🎬 BookShow - Movie Ticket Booking Application

A full-stack movie ticket booking application built with React.js, Node.js, and MongoDB. Users can browse movies, book tickets, manage wishlists, and make secure payments using Razorpay.

![BookShow](https://img.shields.io/badge/BookShow-Movie%20Booking-blue)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green)
![Razorpay](https://img.shields.io/badge/Payment-Razorpay-orange)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Authentication](#-authentication)
- [Payment Integration](#-payment-integration)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🎯 Core Features

- **User Authentication**: Secure login/register with JWT tokens
- **Movie Browsing**: Browse and search movies with filters
- **Ticket Booking**: Select dates, time slots, and seats
- **Real-time Seat Management**: View and book available seats
- **Payment Integration**: Secure payments via Razorpay
- **Wishlist Management**: Add/remove movies to personal wishlist
- **Booking History**: View past and current bookings
- **Responsive Design**: Mobile-friendly interface

### 🎨 User Interface

- **Modern UI/UX**: Clean and intuitive design
- **Interactive Seat Selection**: Visual seat layout with availability
- **Date Picker**: Easy date selection for movie bookings
- **Time Slot Selection**: Multiple show timings
- **Toast Notifications**: Real-time feedback messages
- **Loading States**: Smooth user experience

### 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt password encryption
- **CORS Protection**: Cross-origin resource sharing security
- **Input Validation**: Server-side data validation
- **Error Handling**: Comprehensive error management

## 🛠 Tech Stack

### Frontend (Client)

- **React 19.1.0**: Modern UI library
- **Redux Toolkit**: State management
- **React Router DOM**: Client-side routing
- **Vite**: Fast build tool and dev server
- **SCSS**: Advanced CSS styling
- **Axios**: HTTP client for API calls
- **React Toastify**: Toast notifications
- **Iconify**: Icon library
- **React Player**: Video player for trailers

### Backend (Server)

- **Node.js**: JavaScript runtime
- **Express.js 5.1.0**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **JWT**: JSON Web Tokens for authentication
- **Bcryptjs**: Password hashing
- **Cors**: Cross-origin resource sharing
- **Cookie Parser**: Cookie handling
- **Razorpay**: Payment gateway integration
- **Nodemailer**: Email functionality

### Development Tools

- **ESLint**: Code linting
- **Nodemon**: Development server with auto-restart
- **Sass**: CSS preprocessor
- **Vite**: Build tool and dev server

## 📁 Project Structure

```
bookshow-main/
├── client/                          # Frontend React Application
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── api/                     # API service functions
│   │   │   ├── _api.js             # Axios configuration
│   │   │   ├── bookings.js         # Booking API calls
│   │   │   ├── movies.js           # Movies API calls
│   │   │   ├── user.js             # User API calls
│   │   │   └── wishlist.js         # Wishlist API calls
│   │   ├── assets/                  # Images, icons, etc.
│   │   ├── components/              # Reusable UI components
│   │   │   ├── atoms/              # Basic components (buttons, inputs)
│   │   │   ├── molecules/          # Complex components (navbar, modals)
│   │   │   └── PaymentPopup/       # Payment integration component
│   │   ├── data/                    # Static data files
│   │   ├── layout/                  # Layout components
│   │   ├── pages/                   # Page components
│   │   │   ├── booking/            # Seat selection and booking
│   │   │   ├── home/               # Homepage
│   │   │   ├── movies/             # Movie listing and details
│   │   │   ├── myBooking/          # Booking history
│   │   │   ├── search/             # Search functionality
│   │   │   └── wishlist/           # Wishlist management
│   │   ├── popups/                  # Modal popups (login, register)
│   │   ├── routes/                  # Route protection components
│   │   ├── store/                   # Redux store configuration
│   │   │   ├── actions/            # Redux actions
│   │   │   ├── slices/             # Redux slices
│   │   │   └── store.js            # Store configuration
│   │   ├── styles/                  # Global styles
│   │   ├── App.jsx                  # Main app component
│   │   └── main.jsx                 # App entry point
│   ├── package.json                 # Frontend dependencies
│   ├── vite.config.js              # Vite configuration
│   └── vercel.json                 # Vercel deployment config
│
├── server/                          # Backend Node.js Application
│   ├── src/
│   │   ├── controllers/            # Request handlers
│   │   │   ├── bookings.controller.js
│   │   │   ├── movies.controller.js
│   │   │   ├── user.controller.js
│   │   │   └── wishlist.controller.js
│   │   ├── db/                     # Database connection
│   │   ├── middlewares/            # Custom middleware
│   │   │   └── auth.middleware.js  # JWT authentication
│   │   ├── model/                  # MongoDB schemas
│   │   │   ├── bookings.model.js
│   │   │   ├── movies.model.js
│   │   │   ├── reviews.model.js
│   │   │   └── user.model.js
│   │   └── routes/                 # API routes
│   │       ├── auth.route.js
│   │       ├── bookings.route.js
│   │       ├── movies.route.js
│   │       ├── payment.route.js
│   │       ├── user.route.js
│   │       └── wishlist.route.js
│   ├── package.json                # Backend dependencies
│   └── server.js                   # Server entry point
│
└── README.md                       # Project documentation
```

## 🚀 Installation

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd bookshow-main
```

### Step 2: Install Dependencies

#### Backend Setup

```bash
cd server
npm install
```

#### Frontend Setup

```bash
cd client
npm install
```

### Step 3: Environment Configuration

Create `.env` files in both client and server directories:

#### Server Environment Variables

Create `server/.env`:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/bookshow
# or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/bookshow

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
AUTH_COOKIE=auth-token

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret_key

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

#### Client Environment Variables

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

### Step 4: Start the Application

#### Start Backend Server

```bash
cd server
npm run dev
```

Server will start on `http://localhost:3000`

#### Start Frontend Development Server

```bash
cd client
npm run dev
```

Client will start on `http://localhost:5173`

## 🔧 Environment Variables

### Server Environment Variables

| Variable              | Description                | Required | Default               |
| --------------------- | -------------------------- | -------- | --------------------- |
| `PORT`                | Server port number         | No       | 3000                  |
| `NODE_ENV`            | Environment mode           | No       | development           |
| `MONGODB_URI`         | MongoDB connection string  | Yes      | -                     |
| `JWT_SECRET`          | Secret key for JWT tokens  | Yes      | -                     |
| `AUTH_COOKIE`         | Cookie name for auth token | No       | auth-token            |
| `CORS_ORIGIN`         | Allowed CORS origins       | No       | http://localhost:5173 |
| `RAZORPAY_KEY_ID`     | Razorpay public key        | Yes      | -                     |
| `RAZORPAY_KEY_SECRET` | Razorpay secret key        | Yes      | -                     |
| `EMAIL_HOST`          | SMTP host for emails       | No       | -                     |
| `EMAIL_PORT`          | SMTP port for emails       | No       | 587                   |
| `EMAIL_USER`          | Email username             | No       | -                     |
| `EMAIL_PASS`          | Email password             | No       | -                     |

### Client Environment Variables

| Variable            | Description          | Required | Default               |
| ------------------- | -------------------- | -------- | --------------------- |
| `VITE_API_BASE_URL` | Backend API base URL | Yes      | http://localhost:3000 |

## 📚 API Documentation

### Authentication Endpoints

#### Register User

```http
POST /api/users/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "age": 25
}
```

#### Login User

```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User

```http
GET /api/users/me
Authorization: Bearer <token>
```

#### Logout User

```http
GET /api/users/logout
Authorization: Bearer <token>
```

### Movies Endpoints

#### Get All Movies

```http
GET /api/movies
```

#### Get Movie by ID

```http
GET /api/movies/:id
```

#### Search Movies

```http
GET /api/movies/search?query=movie_name
```

### Booking Endpoints

#### Create Booking

```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "user_id",
  "movieId": "movie_id",
  "seats": ["A1", "A2"],
  "slot": "Evening",
  "bookingDate": "2024-01-15",
  "amount": 500
}
```

#### Get All Bookings (Admin)

```http
GET /api/bookings/all?movieId=movie_id&date=2024-01-15&slot=Evening
```

#### Get User Bookings

```http
GET /api/bookings/user/:userId
Authorization: Bearer <token>
```

#### Delete Booking

```http
DELETE /api/bookings/:bookingId
Authorization: Bearer <token>
```

### Wishlist Endpoints

#### Add to Wishlist

```http
POST /api/users/wishlist
Authorization: Bearer <token>
Content-Type: application/json

{
  "movieId": "movie_id"
}
```

#### Remove from Wishlist

```http
DELETE /api/users/wishlist/:movieId
Authorization: Bearer <token>
```

#### Get User Wishlist

```http
GET /api/users/:userId/wishlist
Authorization: Bearer <token>
```

### Payment Endpoints

#### Get Razorpay Key

```http
GET /api/payment/get-razorpay-key-id
```

#### Create Payment Order

```http
POST /api/payment/order
Content-Type: application/json

{
  "amount": 500,
  "orderId": "ORDER_123456789"
}
```

#### Verify Payment

```http
POST /api/payment/verify
Content-Type: application/json

{
  "razorpay_order_id": "order_id",
  "razorpay_payment_id": "payment_id",
  "razorpay_signature": "signature"
}
```

## 🗄 Database Schema

### User Model

```javascript
{
  name: String (required, min 5 chars),
  email: String (required, unique),
  password: String (required, min 8 chars),
  age: Number (optional),
  profileImage: String (optional),
  lastLogin: Date (default: now),
  wishlist: [ObjectId] (ref: Movies),
  timestamps: true
}
```

### Movie Model

```javascript
{
  title: String (required),
  description: String (required),
  duration: String (required),
  languages: [String] (required),
  genres: [String] (required),
  rating: Number (required),
  releaseDate: Date (required),
  thumbnailImage: String (required),
  bannerImage: String (required),
  trailerUrl: String (optional),
  timestamps: true
}
```

### Booking Model

```javascript
{
  userId: ObjectId (ref: Users, required),
  movieId: ObjectId (ref: Movies, required),
  seat: [String] (required),
  payments: {
    id: String (required),
    status: String (enum: ["Pending", "Completed", "Failed"]),
    initiatedAt: Date (default: now),
    amount: Number (default: 0)
  },
  amount: Number (default: 0),
  bookingDate: Date (default: now),
  slot: String (enum: ["Morning", "Afternoon", "Evening", "Night"]),
  timestamps: true
}
```

### Review Model

```javascript
{
  userId: ObjectId (ref: Users, required),
  movieId: ObjectId (ref: Movies, required),
  rating: Number (required, min 1, max 5),
  comment: String (required),
  timestamps: true
}
```

## 🔐 Authentication

### JWT Token Structure

```javascript
{
  userId: "user_id_here",
  iat: timestamp,
  exp: timestamp
}
```

### Authentication Flow

1. **Registration**: User creates account with email/password
2. **Login**: User authenticates and receives JWT token
3. **Token Storage**: Token stored in HTTP-only cookie
4. **Request Authentication**: Token validated on protected routes
5. **Logout**: Token invalidated and cookie cleared

### Protected Routes

- `/api/bookings/*` - Booking operations
- `/api/users/wishlist` - Wishlist operations
- `/api/users/me` - User profile
- `/api/users/logout` - Logout

## 💳 Payment Integration

### Razorpay Integration

- **Payment Gateway**: Razorpay
- **Supported Currencies**: INR (Indian Rupees)
- **Payment Methods**: Cards, UPI, Net Banking, Wallets
- **Security**: PCI DSS compliant

### Payment Flow

1. **Order Creation**: Create Razorpay order
2. **Payment Initiation**: Open Razorpay checkout
3. **Payment Processing**: User completes payment
4. **Verification**: Verify payment signature
5. **Booking Confirmation**: Create booking record

### Payment Configuration

```javascript
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
```

## 🚀 Deployment

### Frontend Deployment (Vercel)

1. **Build the Application**

```bash
cd client
npm run build
```

2. **Deploy to Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

3. **Environment Variables**
   Set `VITE_API_BASE_URL` to your backend URL in Vercel dashboard.

### Backend Deployment (Railway/Heroku)

1. **Prepare for Deployment**

```bash
cd server
npm install
```

2. **Environment Variables**
   Set all required environment variables in your hosting platform.

3. **Database Setup**

- Use MongoDB Atlas for cloud database
- Update `MONGODB_URI` in environment variables

## 🧪 Testing

### Manual Testing Checklist

#### Authentication

- [ ] User registration
- [ ] User login
- [ ] JWT token validation
- [ ] User logout
- [ ] Protected route access

#### Movie Features

- [ ] Movie listing
- [ ] Movie search
- [ ] Movie details
- [ ] Movie filtering

#### Booking System

- [ ] Date selection
- [ ] Time slot selection
- [ ] Seat selection
- [ ] Booking creation
- [ ] Payment integration
- [ ] Booking confirmation

#### Wishlist

- [ ] Add to wishlist
- [ ] Remove from wishlist
- [ ] View wishlist
- [ ] Wishlist persistence

#### User Management

- [ ] View booking history
- [ ] User profile
- [ ] Password validation

## 🐛 Common Issues & Solutions

### Frontend Issues

#### CORS Errors

**Problem**: API calls failing due to CORS
**Solution**: Ensure `CORS_ORIGIN` is set correctly in server environment

#### Authentication Issues

**Problem**: Users logged out unexpectedly
**Solution**: Check JWT token expiration and cookie settings

#### Payment Integration Issues

**Problem**: Razorpay not loading
**Solution**: Verify Razorpay keys and network connectivity

### Backend Issues

#### Database Connection

**Problem**: MongoDB connection failed
**Solution**: Check `MONGODB_URI` and network connectivity

#### JWT Token Issues

**Problem**: Token validation failing
**Solution**: Verify `JWT_SECRET` and token format

#### Payment Verification

**Problem**: Payment verification failing
**Solution**: Check Razorpay signature verification logic

## 🤝 Contributing

### Development Setup

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style

- Use ESLint for code linting
- Follow React best practices
- Use meaningful commit messages
- Add comments for complex logic

### Pull Request Guidelines

- Provide clear description of changes
- Include screenshots for UI changes
- Test all affected functionality
- Update documentation if needed

## 👥 Authors

- **Govindswamy** - (https://github.com/govindswamy26)

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend framework
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Razorpay](https://razorpay.com/) - Payment gateway
- [Vite](https://vitejs.dev/) - Build tool
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management

**Note**: This is a demonstration project. For production use, ensure proper security measures, error handling, and testing are implemented.
