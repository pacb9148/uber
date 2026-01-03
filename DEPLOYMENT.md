# Web Deployment Guide for YellowCab

## Important: This is a React Native App

This is **not** a static HTML website that can be hosted on GitHub Pages. It's a React Native/Expo app that requires a build process and runtime environment.

## How to Deploy as a Web App

### Option 1: Expo Application Services (Easiest)

1. Install the Expo CLI globally:

```bash
npm install -g eas-cli
```

2. Login to Expo:

```bash
eas login
```

3. Build for web:

```bash
expo export:web
```

4. Deploy using EAS:

```bash
eas deploy
```

### Option 2: Deploy to Vercel or Netlify

1. Install the necessary adapter:

```bash
npm install --save-dev @expo/webpack-config
```

2. For Vercel, create `vercel.json`:

```json
{
  "build": {
    "env": {
      "EXPO_WEB_BUNDLE": "true",
      "EXPO_USE_WEB_PLATFORM": "true"
    }
  },
  "routes": [{ "handle": "filesystem" }, { "src": "/.*", "dest": "/" }]
}
```

3. Configure your hosting platform to run:

```bash
npm install
npm run web:export
```

### Option 3: Traditional Web Server

1. Build the web bundle:

```bash
expo export:web
```

2. This creates a `dist/web` folder with the built app

3. Upload the contents of `dist/web` to your web server

## GitHub Pages Limitation

**GitHub Pages cannot host this app** because:

- It requires React Native runtime
- It needs JavaScript bundling (Metro bundler)
- It has API calls, authentication, and native features
- It uses npm dependencies that need to be installed

## For Development

Run locally with:

```bash
npm install
npm run web
```

This will start the development server at `http://localhost:8081`

## Original GitHub Repository

The source code is at: `https://github.com/amoschanda/uber`
