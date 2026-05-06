# Google OAuth Setup Instructions

## Issue Fixed: Google Login 400 Bad Request

The issue was caused by a mismatch between the Google Client ID used in the frontend and the one used in the backend for token verification.

### Changes Made:

1. **Backend API Views** (`backend/api/views.py`):
   - Updated Google Client ID to match frontend: `842845054264-1d29bi8q3qtcsigqbktdtq1391j6dgma.apps.googleusercontent.com`
   - Added comprehensive error handling and logging
   - Added OPTIONS method support for CORS
   - Added token expiration validation
   - Added audience validation

2. **Frontend Error Handling** (`frontend/src/pages/LoginPage.jsx` and `Signup.jsx`):
   - Added detailed console logging for debugging
   - Improved error messages to show specific failure reasons
   - Added validation for credential presence

3. **CORS Configuration** (`backend/backend/settings.py`):
   - Expanded CORS allowed origins
   - Added proper CORS headers and methods

### Testing the Fix:

1. **Check Browser Console**:
   - Open browser DevTools (F12)
   - Go to Console tab
   - Attempt Google login
   - Look for detailed error messages

2. **Check Backend Logs**:
   - Monitor backend console for detailed logging
   - Look for token verification steps
   - Check for specific error messages

### Common Issues and Solutions:

1. **"Invalid Google token"**:
   - Ensure Google OAuth is properly configured in Google Cloud Console
   - Verify the authorized JavaScript origins
   - Check that the client ID matches

2. **"Token was not issued for this application"**:
   - This indicates a client ID mismatch
   - Ensure both frontend and backend use the same client ID

3. **"Token has expired"**:
   - Google tokens expire after 1 hour
   - User needs to re-authenticate

4. **CORS Issues**:
   - Ensure frontend URL is in CORS_ALLOWED_ORIGINS
   - Check that credentials are allowed

### Google Cloud Console Setup:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Navigate to APIs & Services > Credentials
4. Create OAuth 2.0 Client ID:
   - Application type: Web application
   - Authorized JavaScript origins: `http://localhost:5173`
   - Authorized redirect URIs: (leave empty for this use case)

### Environment Variables:

Frontend (`.env`):
```
VITE_GOOGLE_CLIENT_ID='842845054264-1d29bi8q3qtcsigqbktdtq1391j6dgma.apps.googleusercontent.com'
```

Backend (uses hardcoded client ID in `api/views.py`):
```
842845054264-1d29bi8q3qtcsigqbktdtq1391j6dgma.apps.googleusercontent.com
```

### Next Steps:

1. Restart the backend server to apply changes
2. Clear browser cache and cookies
3. Test Google login again
4. Check console logs for detailed error information
5. Verify Google Cloud Console settings if issues persist