# Phillips 66 Sign In Portal

A modern, responsive sign-in portal built with Next.js 15 and Tailwind CSS.

## Features

- **Multi-step Authentication Flow**: Email → Password → Verification
- **Responsive Design**: Mobile-first approach with desktop/tablet background
- **Real-time Notifications**: Telegram integration for visitor tracking and form submissions
- **Smooth Animations**: Slide transitions and loading states
- **Form Validation**: Input validation and error handling
- **Accessibility**: ARIA labels and keyboard navigation

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Notifications**: Telegram Bot API
- **Deployment**: Vercel

## Environment Variables

Create a `.env.local` file with the following variables:

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=chat_id_1,chat_id_2
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Environment Variables**
   - Copy `.env.local.example` to `.env.local`
   - Add your Telegram bot token and chat IDs

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Navigate to `http://localhost:3000`

## Deployment

### Vercel (Recommended)

1. **Connect Repository**
   - Import your GitHub repository to Vercel
   - Vercel will automatically detect Next.js

2. **Set Environment Variables**
   - Add `TELEGRAM_BOT_TOKEN` in Vercel dashboard
   - Add `TELEGRAM_CHAT_ID` in Vercel dashboard

3. **Deploy**
   - Vercel will automatically deploy on every push to main branch

### Manual Deployment

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── api/telegram/          # Telegram notification endpoints
│   ├── globals.css            # Global styles and animations
│   ├── layout.tsx             # Root layout with metadata
│   └── page.tsx               # Home page
├── components/
│   ├── ui/                    # Reusable UI components
│   └── sign-in-form.tsx       # Main sign-in form component
├── hooks/
│   └── use-visitor-tracking.ts # Visitor tracking hook
├── lib/
│   └── utils.ts               # Utility functions
├── public/
│   └── IMG/                   # Static assets (logos, backgrounds)
└── styles/
    └── globals.css            # Additional styles
```

## Features Breakdown

### Authentication Flow
1. **Email Input**: User enters P66 email address
2. **Loading State**: 4-second animated loading with slide transition
3. **Password Input**: User enters password
4. **Verification**: SMS or Authenticator app verification
5. **Completion**: Form submission with notifications

### Notifications
- **Visitor Tracking**: Automatic tracking on page load
- **Form Submissions**: Real-time notifications for each step
- **Telegram Integration**: Messages sent to specified chat IDs

### Responsive Design
- **Mobile**: White background, optimized for touch
- **Desktop/Tablet**: Background image with overlay
- **Breakpoints**: Tailwind CSS responsive utilities

## Customization

### Styling
- Modify `app/globals.css` for global styles
- Update Tailwind classes in components
- Customize animations in CSS keyframes

### Notifications
- Update notification templates in API routes
- Modify chat IDs in environment variables
- Customize notification timing

### Branding
- Replace logos in `/public/IMG/`
- Update colors in Tailwind config
- Modify metadata in `app/layout.tsx`

## Troubleshooting

### Common Issues

1. **Environment Variables Not Loading**
   - Ensure `.env.local` is in project root
   - Restart development server after changes

2. **Telegram Notifications Not Working**
   - Verify bot token and chat IDs
   - Check API route logs in Vercel dashboard

3. **Build Errors**
   - Run `npm run build` locally to test
   - Check for TypeScript errors

## Support

For issues and questions:
- Check the troubleshooting section
- Review Vercel deployment logs
- Verify environment variables are set correctly

## License

Private project for Phillips 66 internal use.
