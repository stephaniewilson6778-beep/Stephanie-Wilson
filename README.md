
# 🚀 ShopNest Deployment Guide

This app is built with React, Tailwind CSS, and Google Gemini API.

## 🛠️ Local Development
1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`

## 🌐 Hosting on Vercel (Recommended)
1. Push your code to a **GitHub** repository.
2. Go to [Vercel.com](https://vercel.com) and click **"Add New" > "Project"**.
3. Import your repository.
4. **Environment Variables**:
   - In the project settings, add a new variable.
   - Key: `API_KEY`
   - Value: `[Your-Gemini-API-Key]`
5. Click **Deploy**.

## ☁️ Hosting on Netlify
1. Connect your GitHub to [Netlify](https://netlify.com).
2. Select this project.
3. In "Site Configuration" > "Environment Variables", add your `API_KEY`.
4. Build command: `npm run build`
5. Publish directory: `dist`

## 🔒 Security Note
For production, ensure your API key is restricted to your domain in the [Google AI Console](https://aistudio.google.com/app/apikey).
