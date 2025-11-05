# Mayank Naruka - Portfolio Website

A modern, responsive portfolio website for a developer and mentor, built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

[View Live Website](https://your-portfolio-url.vercel.app) *(Deploy to update this URL)*

## ✨ Features

- **Modern Design**: Clean, professional design with smooth animations and interactions
- **Fully Responsive**: Optimized for all devices from mobile (320px) to desktop (1440px+)
- **SEO Optimized**: Comprehensive meta tags, Open Graph, and Twitter Card support
- **Performance**: Fast loading with code splitting and lazy loading
- **Sections**:
  - 🏠 Hero/Landing with animated elements
  - 👤 About Me with timeline
  - 🛠️ Skills & Expertise with progress indicators
  - 💼 Featured Projects showcase
  - 🎓 Mentorship Services (Free & Paid)
  - 📝 Blog & Insights
  - 📧 Contact Form with validation
  
## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) & [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/) (recommended)

## 📦 Installation & Setup

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Steps

1. **Clone or navigate to the project**
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Brand Colors

Edit the colors in `app/globals.css`:

```css
@theme {
  --color-primary-500: #3b82f6; /* Your primary color */
  --color-accent-500: #f97316;  /* Your accent color */
}
```

### Personal Information

Update your details in:
- **Hero Section**: `components/sections/Hero.tsx`
- **About Section**: `components/sections/About.tsx`
- **Contact Info**: `components/sections/Contact.tsx`
- **Footer**: `components/Footer.tsx`

### Projects

Edit the projects array in `components/sections/Projects.tsx`:

```typescript
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tech: ['Tech', 'Stack'],
    github: 'https://github.com/...',
    live: 'https://...',
    // ...
  },
];
```

### Skills

Modify the skills in `components/sections/Skills.tsx`:

```typescript
const skillCategories = [
  {
    title: 'Category Name',
    skills: [
      { name: 'Skill Name', icon: Icon, level: 90 },
    ],
  },
];
```

### Blog Posts

Update blog posts in `components/sections/Blog.tsx`:

```typescript
const blogPosts = [
  {
    title: 'Your Article',
    excerpt: 'Description',
    date: 'Date',
    // ...
  },
];
```

## 📱 Adding Your Profile Picture

Replace the placeholder in `components/sections/Hero.tsx` and `components/sections/About.tsx`:

1. Add your image to `public/images/profile.jpg`
2. Update the Hero section:

```tsx
<Image 
  src="/images/profile.jpg" 
  alt="Mayank Naruka"
  width={400}
  height={400}
  className="rounded-full"
/>
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/mayanknaruka/portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repository

### Deploy to Other Platforms

The site can be deployed to any platform that supports Next.js:
- **AWS Amplify**
- **Cloudflare Pages**
- **Railway**
- **Render**

## 📊 SEO & Analytics

### SEO Features Included

- Meta tags for search engines
- Open Graph tags for social media
- Twitter Card tags
- Structured data ready
- Sitemap ready
- robots.txt ready

### Add Google Analytics

1. Create a Google Analytics account
2. Get your tracking ID
3. Add to `app/layout.tsx`:

```tsx
import Script from 'next/script'

// Add in layout:
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_TRACKING_ID');
  `}
</Script>
```

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Environment Variables

Create a `.env.local` file for sensitive data:

```env
# Email service (if using EmailJS or similar)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Analytics
NEXT_PUBLIC_GA_ID=your_ga_id
```

## 🎯 Performance Optimization

- ✅ Code splitting enabled
- ✅ Image optimization with Next.js Image
- ✅ Lazy loading for images and components
- ✅ CSS purging with Tailwind
- ✅ Minification in production
- ✅ Font optimization with next/font

## 🤝 Contact Form Integration

The contact form currently uses a simulated submission. To connect it to a real backend:

### Option 1: EmailJS (Free)

1. Sign up at [emailjs.com](https://emailjs.com)
2. Get your credentials
3. Update `components/sections/Contact.tsx`:

```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    );
    setSubmitStatus('success');
  } catch (error) {
    setSubmitStatus('error');
  }
};
```

### Option 2: Formspree (Free)

1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update form action in `components/sections/Contact.tsx`

### Option 3: API Route

Create `app/api/contact/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const data = await request.json();
  // Send email using nodemailer or similar
  return NextResponse.json({ success: true });
}
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Mayank Naruka**

- GitHub: [@mayanknaruka](https://github.com/mayanknaruka)
- LinkedIn: [Mayank Naruka](https://www.linkedin.com/in/mayank-naruka-779ba3242/)
- Twitter: [@MayankNaruka21](https://x.com/MayankNaruka21)
- Email: mayanknaruka47@gmail.com
- Phone: +91 7627015634
- Location: Jaipur, Rajasthan, India

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Icons from React Icons and Lucide React
- Animations powered by Framer Motion
- Built with Next.js and Tailwind CSS

## 📞 Support

If you have any questions or need help with customization:
- Email: mayanknaruka47@gmail.com
- Twitter: [@MayankNaruka21](https://x.com/MayankNaruka21)

---

**Made with ❤️ by Mayank Naruka**
