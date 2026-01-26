# Divine Haven - Next.js Showcase Site

A modern showcase website for Divine Haven, built with Next.js 14 and Tailwind CSS.

## Features

- **Landing Page**: Beautiful hero section with team information
- **Team Showcase**: Profiles and links to individual portfolios
- **Under Construction**: Catch-all route for future pages
- **Modern Design**: Gradient effects, responsive layout, dark theme

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Docker

```bash
# Build and start
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Structure

- `/app/page.tsx` - Main landing page
- `/app/[...slug]/page.tsx` - Under construction catch-all
- `/app/layout.tsx` - Root layout
- `/app/globals.css` - Global styles with Tailwind

## Adding New Pages

Create new routes in `/app/`:
- `/app/blog/page.tsx` - Blog page
- `/app/projects/page.tsx` - Projects page
- etc.

## Port

- Development: `http://localhost:3000`
- Production (Docker): `http://localhost:3001` (proxied via nginx to `divine-haven.com`)
