# Orvexa Interiors Website

A modern Next.js website for Orvexa Interiors, featuring portfolio showcase, services, and contact information.

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Portfolio Showcase**: Dynamic portfolio with images and project details
- **Services Section**: Comprehensive services overview
- **Contact Integration**: Contact forms and information
- **Blog System**: Content management for articles
- **Database Integration**: PostgreSQL with Neon for data storage

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Database**: Neon PostgreSQL
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm
- Neon PostgreSQL database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Configure your environment variables in `.env.local`:
   ```env
   DATABASE_URL=postgresql://username:password@hostname/database?sslmode=require
   ```

5. Set up your database schema by running the init script:
   ```bash
   # Run the database initialization script
   # (You'll need to execute the SQL in scripts/init-db.sql in your Neon dashboard)
   ```

### Development

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Building for Production

```bash
npm run build
npm run start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`: Your Neon database connection string
4. Deploy

### Other Platforms

The app is configured for static export if needed. Update `next.config.mjs` to enable static export:

```javascript
const nextConfig = {
  output: 'export',
  // ... other config
}
```

## Database Setup

1. Create a Neon PostgreSQL database
2. Run the SQL schema from `scripts/init-db.sql`
3. Update your `DATABASE_URL` environment variable

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | Neon PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | NextAuth.js secret (if using auth) | No |
| `NEXTAUTH_URL` | NextAuth.js URL | No |

## Project Structure

```
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components
├── lib/                 # Utility functions and database
├── public/              # Static assets
├── scripts/             # Database setup scripts
└── styles/              # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary.