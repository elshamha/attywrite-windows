# OAuth Setup Guide for A Writer's Web Dream

## ✨ Your login screen now includes Google & Facebook OAuth!

The frontend is ready and beautiful, but you'll need to set up OAuth apps with Google and Facebook to make them functional.

## 🔧 Setup Instructions

### 1. Google OAuth Setup

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/
   - Create a new project or select existing one

2. **Enable Google+ API:**
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it

3. **Create OAuth Credentials:**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client ID"
   - Choose "Web application"
   - Add authorized redirect URI: `http://127.0.0.1:8000/accounts/google/login/callback/`

4. **Add to Django Admin:**
   - Go to Django admin: `http://127.0.0.1:8000/admin/`
   - Navigate to "Social Applications"
   - Add new application:
     - Provider: Google
     - Name: Google OAuth
     - Client ID: (from Google Console)
     - Secret key: (from Google Console)
     - Sites: Select your site

### 2. Facebook OAuth Setup

1. **Go to Facebook Developers:**
   - Visit: https://developers.facebook.com/
   - Create a new app

2. **Configure Facebook Login:**
   - Add "Facebook Login" product
   - Set redirect URI: `http://127.0.0.1:8000/accounts/facebook/login/callback/`

3. **Get App Credentials:**
   - Copy App ID and App Secret

4. **Add to Django Admin:**
   - Go to Django admin: `http://127.0.0.1:8000/admin/`
   - Navigate to "Social Applications"
   - Add new application:
     - Provider: Facebook
     - Name: Facebook OAuth
     - Client ID: (Facebook App ID)
     - Secret key: (Facebook App Secret)
     - Sites: Select your site

## 🎯 Testing

Once configured:
1. Users can click "Google" or "Facebook" buttons
2. They'll be redirected to the respective OAuth provider
3. After authorization, they'll return to your app logged in
4. User accounts will be automatically created in Django

## 🔒 Security Notes

- Keep your OAuth credentials secret
- Use environment variables in production
- Configure proper redirect URIs for your domain
- Review OAuth scopes and permissions

## 🎨 What's Already Done

✅ Beautiful OAuth buttons with Google & Facebook branding
✅ Smooth animations and hover effects
✅ Mobile responsive design
✅ Django backend OAuth configuration
✅ Automatic user creation and login

Your login screen is now a professional, multi-option authentication system! 🚀