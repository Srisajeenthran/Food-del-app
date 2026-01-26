# 🚀 Deployment Guide

This guide will help you deploy the Food Delivery App to production.

## 📋 Prerequisites

1. **Cloudinary Account** (for image storage)
   - Sign up at [cloudinary.com](https://cloudinary.com)
   - Get your Cloud Name, API Key, and API Secret

2. **MongoDB Atlas** (cloud database)
   - Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Create a free cluster
   - Get your connection string

3. **Render Account** (for backend)
   - Sign up at [render.com](https://render.com)

4. **Vercel Account** (for frontend)
   - Sign up at [vercel.com](https://vercel.com)

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Backend

1. Ensure all dependencies are installed:
   ```bash
   cd backend
   npm install
   ```

2. Make sure your code is committed to Git.

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com) and create a new **Web Service**

2. Connect your GitHub repository

3. Configure the service:
   - **Name**: `food-delivery-backend` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free tier is sufficient

4. Add Environment Variables in Render dashboard:
   ```
   MONGO_URL=your_mongodb_atlas_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   VERCEL_FRONTEND_URL=https://your-frontend.vercel.app
   PORT=10000
   ```
   **Note**: Render automatically sets PORT, but you can specify it.

5. Click **Create Web Service**

6. Wait for deployment to complete. Your backend URL will be: `https://your-app-name.onrender.com`

## 🎨 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. Create a `.env` file in the `frontend` directory:
   ```env
   VITE_API_URL=https://your-backend.onrender.com
   ```
   Replace `your-backend.onrender.com` with your actual Render backend URL.

2. Build the frontend to test:
   ```bash
   cd frontend
   npm install
   npm run build
   ```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and click **New Project**

2. Import your GitHub repository

3. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. Add Environment Variable:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend.onrender.com` (your Render backend URL)

5. Click **Deploy**

6. Your frontend will be deployed at: `https://your-app.vercel.app`

## 👨‍💼 Admin Panel Deployment (Vercel)

### Step 1: Prepare Admin Panel

1. Create a `.env` file in the `admin` directory:
   ```env
   VITE_API_URL=https://your-backend.onrender.com
   ```
   Replace with your actual Render backend URL.

### Step 2: Deploy to Vercel

1. Create a **New Project** in Vercel

2. Import the same GitHub repository

3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `admin`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. Add Environment Variable:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend.onrender.com`

5. Click **Deploy**

## ✅ Post-Deployment Checklist

### Backend (Render)
- [ ] Backend is accessible at `https://your-app.onrender.com`
- [ ] API endpoint `/` returns "API Working"
- [ ] Environment variables are set correctly
- [ ] MongoDB connection is working
- [ ] Cloudinary credentials are configured

### Frontend (Vercel)
- [ ] Frontend is accessible at `https://your-app.vercel.app`
- [ ] Environment variable `VITE_API_URL` is set
- [ ] Can fetch food items from backend
- [ ] Images are displaying correctly
- [ ] CORS is working (no CORS errors in browser console)

### Admin Panel (Vercel)
- [ ] Admin panel is accessible
- [ ] Can login/register
- [ ] Can upload food items with images
- [ ] Images are uploaded to Cloudinary
- [ ] Images display correctly after upload

## 🔍 Troubleshooting

### Images Not Displaying

1. **Check Cloudinary Configuration**
   - Verify credentials in Render environment variables
   - Check Cloudinary dashboard to see if images are being uploaded
   - Ensure images are public in Cloudinary

2. **Check CORS Settings**
   - Verify your Vercel frontend URL is in the CORS allowed origins
   - Check browser console for CORS errors
   - Update `backend/server.js` CORS configuration if needed

3. **Check Image URLs**
   - Open browser DevTools → Network tab
   - Check if image requests are successful
   - Verify image URLs are correct (should be Cloudinary URLs)

### Backend Not Starting

1. **Check Environment Variables**
   - Verify all required variables are set in Render
   - Check MongoDB connection string format
   - Ensure Cloudinary credentials are correct

2. **Check Logs**
   - View deployment logs in Render dashboard
   - Look for error messages
   - Check MongoDB connection errors

### Frontend Not Connecting to Backend

1. **Verify API URL**
   - Check `VITE_API_URL` in Vercel environment variables
   - Ensure it matches your Render backend URL
   - Test backend URL in browser: `https://your-backend.onrender.com`

2. **Check Network Requests**
   - Open browser DevTools → Network tab
   - Check if API requests are being made
   - Verify request URLs are correct

## 📝 Important Notes

1. **Render Free Tier Limitations**
   - Services spin down after 15 minutes of inactivity
   - First request after spin-down may take 30-60 seconds
   - Consider upgrading for production use

2. **Cloudinary Free Tier**
   - 25 GB storage
   - 25 GB monthly bandwidth
   - Sufficient for most small to medium applications

3. **Environment Variables**
   - Never commit `.env` files to Git
   - Always set environment variables in deployment platforms
   - Use different credentials for development and production

4. **Image Storage**
   - Old images stored locally won't work after deployment
   - Re-upload images through admin panel after deployment
   - All new images will be stored in Cloudinary

## 🎉 Success!

Once everything is deployed:
- ✅ Backend: `https://your-backend.onrender.com`
- ✅ Frontend: `https://your-frontend.vercel.app`
- ✅ Admin: `https://your-admin.vercel.app`

Your food delivery app is now live! 🚀

