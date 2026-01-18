# Deployment Guide

This guide will help you deploy the Dental Clinic website to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier is sufficient)
- Git installed on your machine

## Step 1: Push to GitHub

1. Initialize git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Dental clinic website"
   ```

2. Create a new repository on GitHub

3. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/dental-clinic.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" > "Project"
3. Import your GitHub repository
4. Vercel will auto-detect the settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click "Deploy"

### Option B: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts to link your project

## Step 3: Configure Environment (Optional)

If you need environment variables (e.g., for Web3Forms):

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add any needed variables
4. Redeploy the project

## Step 4: Custom Domain (Optional)

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS settings as instructed

## Automatic Deployments

Vercel automatically deploys:
- **Production**: Pushes to the `main` branch
- **Preview**: Pull requests and other branches

## Build Optimization

The project is already optimized with:
- Minified CSS and JavaScript
- Tree-shaking for smaller bundle size
- Gzip compression
- Optimized images (if added)

## Troubleshooting

### Build Fails

Check that:
- All dependencies are in `package.json`
- TypeScript has no errors: `npm run typecheck`
- Build works locally: `npm run build`

### Vercel Analytics Not Working

1. Ensure `@vercel/analytics` is in dependencies
2. Check that Analytics component is imported in `App.tsx`
3. Visit project settings > Analytics to enable

## Monitoring

After deployment:
- View analytics at `vercel.com/your-project/analytics`
- Check build logs for any issues
- Monitor performance with Vercel Speed Insights

## Support

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Vercel Support: [vercel.com/support](https://vercel.com/support)
