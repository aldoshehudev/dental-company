# Dental Clinic Website - Project Overview

## Project Description

A stunning, professional dental clinic landing page showcasing modern web development practices with React, TypeScript, Tailwind CSS, and Framer Motion animations.

## Key Features

### Design & UX
- **Clean Modern Design**: Professional blue and white color scheme (#0EA5E9, #3B82F6)
- **Smooth Animations**: Powered by Framer Motion for delightful user interactions
- **Glassmorphism Effects**: Modern translucent UI elements
- **Responsive Design**: Fully optimized for all screen sizes
- **Accessibility**: Semantic HTML and ARIA labels

### Functionality
- **Bilingual Support**: Albanian (SQ) and English (EN) language toggle
- **Contact Form**: Integrated with Web3Forms for serverless form handling
- **WhatsApp Integration**: Floating button for direct messaging
- **Analytics**: Vercel Analytics integration for visitor tracking
- **Smooth Scrolling**: Section-based navigation with smooth scroll behavior

### Sections
1. **Hero Section**: Eye-catching introduction with call-to-action
2. **Services Section**: 6 dental services with icons and descriptions
3. **About Section**: Why choose us + statistics showcase
4. **Contact Section**: Form, contact info, and working hours
5. **Footer**: Branding and attribution

## Technology Stack

### Core
- **React 18**: Modern UI library with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Custom CSS**: Glassmorphism and gradient effects

### Icons & Assets
- **Lucide React**: Beautiful, consistent icon set

### Analytics & Forms
- **Vercel Analytics**: Website analytics
- **Web3Forms**: Serverless contact form handling

## Project Structure

```
dental-company/
├── public/                # Static assets
├── src/
│   ├── components/       # React components
│   │   ├── Header.tsx   # Navigation bar
│   │   ├── Hero.tsx     # Hero section
│   │   ├── Services.tsx # Services showcase
│   │   ├── About.tsx    # About section
│   │   ├── Contact.tsx  # Contact form
│   │   ├── Footer.tsx   # Footer
│   │   └── WhatsAppButton.tsx
│   ├── contexts/        # React contexts
│   │   └── LanguageContext.tsx
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── vite.config.ts       # Vite configuration
└── tsconfig.json        # TypeScript configuration
```

## Quick Start

### Installation
```bash
cd dental-company
npm install
```

### Development
```bash
npm run dev
# Open http://localhost:5173
```

### Production Build
```bash
npm run build
# Output in dist/
```

### Preview Production Build
```bash
npm run preview
```

## Configuration Required

### 1. Web3Forms
- Sign up at [web3forms.com](https://web3forms.com)
- Get your access key
- Replace in `src/components/Contact.tsx`:
  ```typescript
  access_key: 'YOUR_WEB3FORMS_ACCESS_KEY_HERE'
  ```

### 2. WhatsApp Number
- Update in `src/components/WhatsAppButton.tsx`:
  ```typescript
  const whatsappNumber = '+355691234567';
  ```

### 3. Contact Information
- Update in `src/components/Contact.tsx` and `Header.tsx`
- Email: dental.clinic@example.com
- Phone: +355 69 XXX XXXX
- Location: Tiranë, Shqipëri

## Performance Optimizations

- **Code Splitting**: Automatic with Vite
- **Tree Shaking**: Removes unused code
- **Minification**: CSS and JS minified in production
- **Gzip Compression**: Enabled via Vercel
- **Lazy Loading**: Framer Motion animations

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

See `DEPLOYMENT.md` for detailed deployment instructions to Vercel.

Quick deploy:
```bash
npm run build
vercel --prod
```

## Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  dental: {
    blue: '#0EA5E9',
    'dark-blue': '#3B82F6',
    // Add more colors
  },
}
```

### Content
All content is in the component files:
- Translations in language objects
- Easy to modify text
- Structured for maintainability

### Animations
Modify Framer Motion props in components:
- `initial`: Starting state
- `animate`: End state
- `transition`: Animation timing

## Support & Maintenance

### Common Tasks
- **Update content**: Edit component files
- **Add new service**: Add to Services.tsx array
- **Change colors**: Update Tailwind config
- **Add pages**: Create new component, update App.tsx

### Troubleshooting
- Build errors: Run `npm run typecheck`
- Style issues: Check Tailwind classes
- Form not working: Verify Web3Forms key

## License

MIT License - Feel free to use for commercial projects

## Credits

Built with modern web technologies and best practices.
Designed for dental clinics in Tirana, Albania.
