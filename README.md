# SAI.OS — Developer Portfolio

A high-quality, responsive developer portfolio created for Sai Krishna Teja
Nerusu, an AI and Full-Stack Developer based in Glasgow, United Kingdom.

The portfolio presents my technical experience, skills and flagship project,
Ultra Class, through a modern interface with responsive layouts, interactive
components and GSAP-powered animations.

## Portfolio Highlights

- Responsive desktop, tablet and mobile layouts
- Animated hero section with a custom portrait presentation
- Professional experience timeline
- Categorised technical-skills section
- Recruiter-focused contact section
- Downloadable CV
- Custom mobile navigation
- GSAP entrance and scroll animations
- Dynamic Open Graph social-preview image
- Dedicated Ultra Class case-study page
- SEO and social-sharing metadata
- Reduced-motion accessibility support

## Featured Project — Ultra Class

Ultra Class is an AI-powered classroom engagement platform designed to improve
communication between students and lecturers.

Core capabilities include:

- Role-based access for administrators, lecturers and students
- Live classroom sessions
- Anonymous student questions
- Question management and pinning
- Interactive MCQ polls
- AI question clustering
- AI session summaries
- Engagement and sentiment analysis
- AI-supported teaching recommendations
- Published summaries for participating students
- Anonymised evaluation logging and export

## Technology Stack

### Portfolio

- Next.js
- React
- TypeScript
- CSS
- GSAP
- ScrollTrigger
- Next.js Metadata API
- Open Graph image generation

### Ultra Class

- React
- Node.js
- Express.js
- MongoDB
- REST APIs
- JWT authentication
- Role-based access control
- Generative AI integration

## Project Structure

```text
app
├── components
│   ├── Navbar.tsx
│   ├── PortfolioAnimations.tsx
│   └── CaseStudyAnimations.tsx
├── projects
│   └── ultra-class
│       └── page.tsx
├── globals.css
├── layout.tsx
├── opengraph-image.tsx
└── page.tsx

public
├── images
│   ├── sai-portrait.png
│   └── projects
│       ├── ultra-class-dashboard.png
│       └── ultra-class
├── Sai-Krishna-CV.pdf
└── sai-logo.svg