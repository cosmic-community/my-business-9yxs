# Faithful Media - Christian Video Platform

![App Preview](https://imgix.cosmicjs.com/1ade9da0-47ac-11f1-a330-bd8a29342713-autopilot-photo-1544005313-94ddf0286df2-1777893993578.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern Next.js application for a faceless Christian media brand featuring motivational videos, Bible teachings, visual storytelling, and worship content.

## Features

- 🎬 Video gallery with category filtering
- 📱 Multi-platform support (YouTube, TikTok, YouTube Shorts)
- 🏷️ Category-based content organization
- 💬 Testimonials showcase
- 📄 Dynamic information pages
- 📖 Scripture reference integration
- ⭐ Featured video highlights
- 📱 Fully responsive design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f881f928e1bd1510594eed&clone_repository=69f8831528e1bd1510594f3e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online business website with products or services, information pages, and customer testimonials.
> 
> User instructions: A faceless Christian media brand that creates:
> 
> Short motivational videos (TikTok, YouTube Shorts)
> Deep teaching videos (YouTube)
> Visual Bible storytelling
> Worship + message edits
> 
> 👉 Think of it like combining:
> 
> BibleProject (teaching)
> TikTok (viral reach)
> YouTube (monetization"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Business". The content is managed in Cosmic CMS with the following object types: categories, videos, pages, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic SDK** - Content management

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

Visit `http://localhost:3000` to view your application.

## Cosmic SDK Examples

```typescript
// Fetch all videos with depth
const response = await cosmic.objects
  .find({ type: 'videos' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get featured videos
const featured = await cosmic.objects
  .find({ type: 'videos', 'metadata.featured': true })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with [Cosmic](https://www.cosmicjs.com/docs) using these object types:
- **Categories** - Content organization
- **Videos** - Main video content
- **Pages** - Static information pages
- **Testimonials** - Customer feedback

## Deployment Options

Deploy to Vercel, Netlify, or any platform supporting Next.js. Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.

<!-- README_END -->