# Company Website

A modern, responsive company website built with **Next.js and Strapi CMS**. The application uses a headless CMS architecture to manage website content dynamically, with a focus on performance, maintainability, accessibility, and scalability.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [CI/CD Pipeline](#cicd-pipeline)
- [Deployment](#deployment)
- [CMS Integration](#cms-integration)

## Overview

This project demonstrates a company website using Next.js as the frontend and Strapi as the headless CMS.

Website content is managed through Strapi rather than being hardcoded into frontend components. The Next.js application communicates with Strapi REST APIs to retrieve services, blog posts, and other dynamic content.

## Features

- Responsive company website.
- Dynamic content management through Strapi CMS.
- Home page with company information and highlighted services.
- About and Team pages.
- Dynamic Services listing and detail pages.
- Blog listing and dynamic blog detail pages.
- Contact form integrated with Strapi.
- Server-side form validation using Zod.
- Light and dark theme support.
- Dynamic image handling through Cloudinary.
- Loading states and error handling.
- Static generation and incremental static regeneration where configured.
- Live blog updates using SWR.
- Automated testing with Jest.
- Code formatting and linting with Prettier and ESLint.
- Git hooks using Husky and lint-staged.

## Technology Stack

| Technology            | Purpose                        |
| --------------------- | ------------------------------ |
| Next.js               | React framework and frontend   |
| React                 | UI development                 |
| TypeScript            | Static type checking           |
| Tailwind CSS          | Styling and responsive design  |
| Strapi                | Headless CMS                   |
| REST API              | Frontend and CMS communication |
| SWR                   | Data fetching and revalidation |
| Zod                   | Schema validation              |
| Jest                  | Unit and integration testing   |
| React Testing Library | Component testing              |
| Prettier              | Code formatting                |
| ESLint                | Code quality                   |
| Husky                 | Git hooks                      |
| lint-staged           | Pre-commit checks              |
| Vercel                | Frontend hosting               |
| Render                | Backend hosting                |
| Cloudinary            | Media storage                  |

## Project Structure

```text
companyy-website/
│
├── app/
│   ├── about/
│   ├── api/
│   │   ├── blogs/
│   │   └── contact/
│   ├── blog/
│   │   └── [slug]/
│   ├── services/
│   │   └── [slug]/
│   ├── team/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
│
├── lib/
│   ├── schemas/
│   │   └── contactSchema.ts
│   ├── strapi.ts
│   └── types.ts
│
├── public/
│
├── __tests__/
│   ├── app/
│   ├── components/
│   └── lib/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .husky/
├── jest.config.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

_Note: The structure is representative. Update it if your actual folders differ._

## Prerequisites

Make sure the following tools are installed:

- Node.js 22 or a compatible version.
- npm.
- Git.
- Access to the Strapi CMS instance.

Check installed versions:

```bash
node -v
npm -v
git --version
```

## Installation

### 1. Clone the repository

```bash
git clone <YOUR_FRONTEND_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the project

```bash
cd companyy-website
```

### 3. Install dependencies

```bash
npm install
```

For reproducible CI installations, use:

```bash
npm ci
```

## Environment Variables

Create a `.env.local` file in the project root.

```env
STRAPI_URL=https://your-strapi-service.onrender.com
```

| Variable     | Description                    |
| ------------ | ------------------------------ |
| `STRAPI_URL` | Base URL of the Strapi backend |

**Important:**

- Do not include `/api` at the end of `STRAPI_URL`.
- Do not include a trailing slash.
- Never commit `.env.local` or expose secret API tokens.
- Configure production environment variables in Vercel.

## Running the Application

### Development

```bash
npm run dev
```

Open:

http://localhost:3000

### Production build

```bash
npm run build
```

### Start production server

```bash
npm run start
```

## Testing

The project uses Jest and React Testing Library.

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Run tests with coverage

```bash
npm run test:coverage
```

### Run TypeScript checks

```bash
npm run test:types
```

Review the coverage report generated in:

```text
coverage/lcov-report/index.html
```

## Code Quality

### Run ESLint

```bash
npm run lint
```

### Fix ESLint issues

```bash
npm run lint:fix
```

### Format files

```bash
npm run format
```

### Check formatting

```bash
npm run format:check
```

### Git hooks

Husky and lint-staged are configured to run checks before commits.

The pre-commit hook runs tests and processes staged files using ESLint and Prettier.

Commit messages follow Conventional Commits.

Examples:

```text
feat: add dynamic blog pages
fix: resolve contact form validation
test: add service component tests
docs: update project documentation
ci: configure github actions
```

## CI/CD Pipeline

GitHub Actions is used for Continuous Integration.

The CI workflow runs checks such as:

1. Install dependencies.
2. Check Prettier formatting.
3. Run ESLint.
4. Run TypeScript checks.
5. Execute Jest tests with coverage.
6. Build the Next.js application.

The workflow runs on pushes, pull requests, and manual execution when configured with `workflow_dispatch`.

### Continuous Deployment

| Application      | Hosting | Deployment                       |
| ---------------- | ------- | -------------------------------- |
| Next.js frontend | Vercel  | Automatic deployment from GitHub |
| Strapi backend   | Render  | Automatic deployment from GitHub |

Production deployments should use the protected `main` branch, with required CI checks before merging.

## Deployment

### Frontend – Vercel

1. Connect the GitHub frontend repository to Vercel.
2. Configure `STRAPI_URL` in project environment variables.
3. Set the production branch to `main`.
4. Deploy the application.

### Backend – Render

1. Connect the Strapi repository to Render.
2. Configure the required environment variables.
3. Configure the database and Cloudinary provider.
4. Enable automatic deployment from the production branch.

## CMS Integration

Strapi manages dynamic website content.

The frontend retrieves content through Strapi REST APIs.

Content types include:

- Services
- Blogs
- Team Members
- Contact Messages

Media assets are managed using Cloudinary.

The frontend uses reusable data-fetching helpers to communicate with the CMS and handle API responses.

## Future Improvements

- Add authentication and role-based access where required.
- Add SEO metadata and structured data.
- Add API response caching and performance monitoring.
- Expand automated test coverage.
- Add deployment health checks and rollback procedures.

---

**Built with Next.js, TypeScript, Tailwind CSS, and Strapi.**
