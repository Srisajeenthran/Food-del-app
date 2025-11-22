# 🍔 Food Delivery App

A modern, full-stack food delivery application built with React, Node.js, Express, and MongoDB. This application features a beautiful customer-facing frontend, a comprehensive admin panel, and a robust backend API.

## ✨ Features

### Customer Frontend
- 🎨 Modern, user-friendly interface with smooth animations
- 🛒 Shopping cart functionality with real-time updates
- 🔍 Food browsing by categories
- 📱 Responsive design for all devices
- 🔐 User authentication (Login/Register)
- 📦 Order tracking and history
- 💳 Secure checkout process
- 🎯 Interactive food items with hover effects

### Admin Panel
- ➕ Add new food items with image upload
- 📋 Manage food items list
- 📊 View and manage orders
- 🔄 Update order status (Processing, Out for delivery, Delivered)
- 📈 Dashboard overview
- 🎨 Modern admin interface

### Backend API
- 🔒 JWT-based authentication
- 🗄️ MongoDB database integration
- 📤 File upload handling (Multer)
- 🛡️ Secure API endpoints
- 🛒 Cart management
- 📦 Order processing
- 👤 User management

## 🚀 Tech Stack

### Frontend
- **React 19** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling with modern gradients and animations

### Admin Panel
- **React 19** - UI library
- **React Router** - Navigation
- **React Toastify** - Notifications
- **Vite** - Build tool
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express 5** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File uploads
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
food-delivery-app/
├── frontend/          # Customer-facing React app
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   └── assets/       # Images and icons
│   └── package.json
│
├── admin/             # Admin panel React app
│   ├── src/
│   │   ├── components/   # Admin components
│   │   ├── pages/        # Admin pages
│   │   └── assets/       # Admin assets
│   └── package.json
│
└── backend/           # Node.js/Express API
    ├── config/        # Database configuration
    ├── controllers/   # Route controllers
    ├── models/        # MongoDB models
    ├── routes/        # API routes
    ├── middleware/    # Custom middleware
    ├── uploads/       # Uploaded images
    └── server.js      # Entry point
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Step 1: Clone the repository
```bash
git clone <repository-url>
cd food-delivery-app
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Configure Backend
Update the MongoDB connection string in `backend/config/db.js` with your MongoDB URI, or create a `.env` file in the `backend` directory:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=4000
```

**Note:** Currently, the database connection is configured in `backend/config/db.js`. You can modify it directly or implement environment variable support.

### Step 4: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 5: Install Admin Panel Dependencies
```bash
cd ../admin
npm install
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm run server
```
Backend will run on `http://localhost:4000`

**Important:** Make sure MongoDB is running and the connection string in `backend/config/db.js` is correct before starting the server.

### Start Frontend (Customer App)
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173` (or similar Vite port)

### Start Admin Panel
```bash
cd admin
npm run dev
```
Admin panel will run on `http://localhost:5174` (or similar Vite port)

## 📝 API Endpoints

### Authentication
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - User login

### Food Items
- `GET /api/food/list` - Get all food items
- `POST /api/food/add` - Add new food item (Admin)
- `POST /api/food/remove` - Remove food item (Admin)

### Cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `POST /api/cart/get` - Get cart items

### Orders
- `POST /api/order/place` - Place new order
- `GET /api/order/list` - Get all orders (Admin)
- `POST /api/order/status` - Update order status (Admin)

## 🎨 Features Highlights

### Modern UI/UX
- Gradient backgrounds and smooth animations
- Responsive design for mobile, tablet, and desktop
- Interactive hover effects
- Custom scrollbars
- Loading states and error handling
- Empty state messages

### User Experience
- Smooth page transitions
- Real-time cart updates
- Intuitive navigation
- Mobile-friendly menu
- Toast notifications (Admin)

## 🔐 Security Features
- JWT token-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Input validation

## 📱 Responsive Design
The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## 🧪 Development

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Admin Panel:**
```bash
cd admin
npm run build
```

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License
This project is licensed under the MIT License.

## 👨‍💻 Author
Food Delivery App - Full Stack Development

## 🙏 Acknowledgments
- React team for the amazing framework
- MongoDB for the database solution
- All open-source contributors

---

## 📋 Additional Notes

### Database Setup
- The application uses MongoDB. You can use MongoDB Atlas (cloud) or a local MongoDB instance.
- Update the connection string in `backend/config/db.js` with your MongoDB URI.
- The database will automatically create collections for users, foods, carts, and orders.

### Image Uploads
- Food images are uploaded to `backend/uploads/` directory.
- Make sure this directory has write permissions.
- Images are served at `/images/` endpoint.

### Port Configuration
- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173` (Vite default)
- Admin: `http://localhost:5174` (Vite default)

If ports are in use, Vite will automatically use the next available port.

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB is running and accessible
- Verify the connection string in `backend/config/db.js`
- Ensure port 4000 is not in use

### Frontend/Admin won't start
- Make sure you've run `npm install` in the respective directories
- Check if the ports are available
- Verify Node.js version (v18+)

### Images not loading
- Check if `backend/uploads/` directory exists
- Verify file upload permissions
- Ensure backend server is running

---

**Note:** Make sure MongoDB is running before starting the backend server. Update the connection string in the backend configuration file.

