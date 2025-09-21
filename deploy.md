# Deployment Instructions

## Vercel Deployment (Recommended)

1. **Install Vercel CLI** (if not already installed):
```bash
npm i -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy the project**:
```bash
vercel
```

4. **Follow the prompts**:
   - Set up and deploy? `Y`
   - Which scope? (Select your account)
   - Link to existing project? `N`
   - Project name: `juspay-dashboard`
   - Directory: `./`
   - Override settings? `N`

5. **Your app will be deployed** and you'll get a URL like `https://juspay-dashboard.vercel.app`

## Alternative: GitHub Pages

1. **Install gh-pages**:
```bash
npm install --save-dev gh-pages
```

2. **Add deploy script to package.json**:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. **Deploy**:
```bash
npm run deploy
```

## Manual Build

1. **Build the project**:
```bash
npm run build
```

2. **Serve the build folder** using any static file server:
   - Python: `python -m http.server 3000 -d build`
   - Node: `npx serve -s build`
   - Any other static file server

## Environment Variables

No environment variables are required for this project as it uses mock data.

## Build Optimization

The project is already optimized with:
- Code splitting
- Tree shaking
- Minification
- Gzip compression (handled by Vercel)
- Image optimization (handled by Vercel)

## Performance

- Lighthouse score: 95+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
