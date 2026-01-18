# Web3Forms Setup Guide

Web3Forms is a free contact form service that doesn't require a backend. Follow these steps to set up the contact form:

## Step 1: Get Your Access Key

1. Visit [web3forms.com](https://web3forms.com)
2. Enter your email address to receive your free access key
3. Check your email for the access key

## Step 2: Configure the Contact Form

1. Open `src/components/Contact.tsx`
2. Find line 62 where it says:
   ```typescript
   access_key: 'YOUR_WEB3FORMS_ACCESS_KEY_HERE',
   ```
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY_HERE` with your actual access key from Web3Forms

## Step 3: Test the Contact Form

1. Run the development server:
   ```bash
   npm run dev
   ```

2. Navigate to the contact section
3. Fill out and submit the test form
4. Check your email for the test submission

## Features

The contact form includes:
- Name field (required)
- Email field (required)
- Phone field (optional)
- Message field (required)
- Success/error notifications
- Loading states
- Form validation
- Automatic reset after successful submission

## Customization

You can customize the form behavior in `src/components/Contact.tsx`:
- Add more fields
- Change validation rules
- Modify success/error messages
- Adjust styling

## Support

For issues with Web3Forms:
- Visit [web3forms.com/docs](https://docs.web3forms.com)
- Email: support@web3forms.com
