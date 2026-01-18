# Customization Checklist

Before deploying to production, customize these items:

## 🔧 Required Changes

### 1. Contact Form (CRITICAL)
- [ ] Get Web3Forms access key from [web3forms.com](https://web3forms.com)
- [ ] Replace `YOUR_WEB3FORMS_ACCESS_KEY_HERE` in `src/components/Contact.tsx` (line 62)
- [ ] Test form submission

### 2. Contact Information
- [ ] Update email in `src/components/Contact.tsx` and `Header.tsx`
  - Current: dental.clinic@example.com
- [ ] Update phone number in both files
  - Current: +355 69 XXX XXXX
- [ ] Update address/location
  - Current: Tiranë, Shqipëri

### 3. WhatsApp Integration
- [ ] Update WhatsApp number in `src/components/WhatsAppButton.tsx`
  - Current: +355691234567
- [ ] Customize welcome message if needed

## 🎨 Optional Customization

### Branding
- [ ] Add logo image to `/public` folder
- [ ] Update favicon in `/public` and `index.html`
- [ ] Update site title in `index.html`
- [ ] Update meta descriptions in `index.html`

### Content
- [ ] Review and customize Hero section text (`src/components/Hero.tsx`)
- [ ] Update services descriptions if needed (`src/components/Services.tsx`)
- [ ] Modify "About" section stats and features (`src/components/About.tsx`)
- [ ] Update working hours (`src/components/Contact.tsx`)

### Styling
- [ ] Adjust color scheme in `tailwind.config.js` if desired
- [ ] Review and adjust animations timing
- [ ] Customize responsive breakpoints if needed

### SEO
- [ ] Add proper meta tags in `index.html`
- [ ] Add Open Graph image
- [ ] Create `robots.txt`
- [ ] Create `sitemap.xml`

## ✅ Before Deployment

### Testing
- [ ] Test on mobile devices
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Test contact form submission
- [ ] Test WhatsApp button functionality
- [ ] Test language switching (AL/EN)
- [ ] Check all links and navigation
- [ ] Verify responsive design

### Performance
- [ ] Run `npm run build` successfully
- [ ] Check bundle size (`dist/` folder)
- [ ] Test production build with `npm run preview`
- [ ] Optimize any large images

### Analytics
- [ ] Verify Vercel Analytics is enabled
- [ ] Set up Google Analytics (optional)
- [ ] Configure any other tracking

## 📱 Social Media

- [ ] Add social media links to Footer if needed
- [ ] Create social media preview images
- [ ] Update Open Graph tags

## 🚀 Deployment

- [ ] Push code to GitHub
- [ ] Connect to Vercel
- [ ] Configure custom domain (if applicable)
- [ ] Set up SSL certificate (automatic with Vercel)
- [ ] Test production URL

## 📋 Post-Launch

- [ ] Monitor analytics
- [ ] Test contact form in production
- [ ] Set up email notifications for form submissions
- [ ] Create content update workflow
- [ ] Plan regular maintenance

---

## Quick Reference

### Files to Customize
1. `src/components/Contact.tsx` - Contact form and info
2. `src/components/Header.tsx` - Navigation and phone
3. `src/components/WhatsAppButton.tsx` - WhatsApp number
4. `src/components/Hero.tsx` - Main headline
5. `index.html` - Meta tags and title

### Configuration Files
- `package.json` - Project metadata
- `tailwind.config.js` - Design tokens
- `vercel.json` - Deployment settings

---

**Note**: Items marked CRITICAL must be completed before production deployment!
