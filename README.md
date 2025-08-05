# iRaters Landing Page

A React-based landing for iRaters.


## Installation

```bash
# Clone repository
git clone https://github.com/pdowodunni/iRaters-landing-.git
cd iraters-landing-page

# Install dependencies
npm install

# Start development server
npm run dev
```

## Available Scripts

- `npm run dev` — Runs the app in development mode
- `npm run build` — Builds the app for production

## Project Structure

```
/src
  /components   Shared UI components
  /pages        Feature pages 
  /utils        Utilities
  /assets       Icons and static images

/public         Static assets and index.html

/tailwind.config.js  Tailwind CSS configuration
/package.json        Project metadata and scripts
``` 

## Deployment

Built files in `build/`. Deploy to Netlify, Vercel, or any static host. For Netlify, add a `_redirects` file:

```
/* /index.html 200
```
