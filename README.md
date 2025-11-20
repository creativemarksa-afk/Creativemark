# Creativemark

A modern, full-stack business website built with Next.js 15, featuring a comprehensive admin panel for content management. The platform supports company formation, branding, and business growth services with multilingual support (English/Arabic).

## 🚀 Features

### Frontend
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Multilingual Support**: English and Arabic with RTL support
- **Dynamic Content**: Projects, blogs, and client reviews
- **Contact Integration**: WhatsApp and phone contact with GTM tracking
- **SEO Optimized**: Next.js metadata, sitemap generation
- **PWA Ready**: Service worker and manifest configuration

### Admin Panel
- **Authentication**: Secure login with Supabase Auth
- **Content Management**: CRUD operations for blogs, projects, and reviews
- **File Uploads**: Image management with Supabase Storage
- **Dashboard**: Analytics and content overview
- **Email Integration**: Contact form handling with Nodemailer

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Internationalization**: react-i18next
- **Icons**: Lucide React
- **Email**: Nodemailer
- **Animations**: Framer Motion
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun
- Supabase account

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/creativemark.git
   cd creativemark
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:

   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

   # Email Configuration
   SMTP_HOST=your_smtp_host
   SMTP_PORT=587
   SMTP_USER=your_email@example.com
   SMTP_PASS=your_email_password
   CONTACT_EMAIL=contact@creativemark.com

   # Google Analytics (optional)
   NEXT_PUBLIC_GA_MEASUREMENT_ID=GA_MEASUREMENT_ID

   # Google Tag Manager (optional)
   GTM_ID=GTM-XXXXXXX
   ```

4. **Supabase Setup**
   - Create a new Supabase project
   - Run the following SQL in your Supabase SQL editor:

   ```sql
   -- Blogs table
   CREATE TABLE blogs (
     id SERIAL PRIMARY KEY,
     eng_title TEXT NOT NULL,
     arb_title TEXT NOT NULL,
     eng_description TEXT NOT NULL,
     arb_description TEXT NOT NULL,
     category_eng TEXT,
     category_arb TEXT,
     images JSONB DEFAULT '[]',
     slug TEXT UNIQUE NOT NULL,
     content JSONB DEFAULT '[]',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Projects table
   CREATE TABLE projects (
     id SERIAL PRIMARY KEY,
     eng_title TEXT NOT NULL,
     arb_title TEXT NOT NULL,
     eng_description TEXT NOT NULL,
     arb_description TEXT NOT NULL,
     category_eng TEXT,
     category_arb TEXT,
     images JSONB DEFAULT '[]',
     slug TEXT UNIQUE NOT NULL,
     content JSONB DEFAULT '[]',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Reviews table
   CREATE TABLE reviews (
     id SERIAL PRIMARY KEY,
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     rating INTEGER CHECK (rating >= 1 AND rating <= 5),
     review TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

5. **Storage Bucket**
   - Create a storage bucket named "CreativeMark" in Supabase
   - Set it to public

## 🚀 Running the Application

1. **Development Server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

2. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin/login

## 👨‍💼 Admin Access

1. Navigate to `/admin/login`
2. Sign up for an admin account (first user becomes admin)
3. Access the dashboard at `/admin/dashboard`

### Admin Features
- **Dashboard**: Overview of content and analytics
- **Blogs Management**: Create, edit, delete blog posts
- **Projects Management**: Manage project portfolios
- **Reviews Management**: Moderate client reviews
- **Settings**: User profile management

## 📁 Project Structure

```
creativemark/
├── app/                    # Next.js App Router
│   ├── (admin)/           # Admin route group
│   ├── (frontend)/        # Frontend route group
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── admin/            # Admin components
│   ├── frontend/         # Frontend components
│   └── ui/               # Reusable UI components
├── lib/                  # Utility libraries
├── public/               # Static assets
│   ├── locales/          # Translation files
│   └── images/           # Images
└── tailwind.config.ts    # Tailwind configuration
```

## 🌍 Internationalization

The app supports English and Arabic languages:
- Automatic language detection
- RTL support for Arabic
- Translation files in `public/locales/`

## 📧 Email Configuration

Configure SMTP settings in `.env.local` for contact form functionality.

## ☁️ Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- Self-hosted

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React i18next](https://react.i18next.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is private and proprietary to Creativemark.
