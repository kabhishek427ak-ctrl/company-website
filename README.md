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
- Cached CMS content with Next.js Cache Components.
- Automated testing with Jest.
- Code formatting and linting with Prettier and ESLint.
- Git hooks using Husky and lint-staged.

## Technology Stack

| Technology               | Purpose                           |
| ------------------------ | --------------------------------- |
| Next.js                  | React framework and frontend      |
| React                    | UI development                    |
| TypeScript               | Static type checking              |
| Tailwind CSS             | Styling and responsive design     |
| Strapi                   | Headless CMS                      |
| REST API                 | Frontend and CMS communication    |
| Next.js Cache Components | CMS data caching and revalidation |
| Zod                      | Schema validation                 |
| Jest                     | Unit and integration testing      |
| React Testing Library    | Component testing                 |
| Prettier                 | Code formatting                   |
| ESLint                   | Code quality                      |
| Husky                    | Git hooks                         |
| lint-staged              | Pre-commit checks                 |
| Vercel                   | Frontend hosting                  |
| Render                   | Backend hosting                   |
| Cloudinary               | Media storage                     |

## Project Structure

```text
company-website/
  app/                    # App Router pages, API routes and UI states
  components/             # Blog, navigation, service, theme and UI components
    ui/                   # Reusable buttons, badges, banners and icons
  lib/
    schemas/              # Contact and Strapi response validation
    services/             # Blog, contact, media, service and team modules
    strapi/client.ts      # CMS HTTP transport and pagination
    utils/                # Shared helpers
  scripts/                # Seeded CMS and CI build wrapper
  e2e/                    # Playwright smoke tests
  __tests__/              # Jest and type tests
  .github/workflows/      # CI workflow
  .husky/                 # Git hooks
  .env.example
  next.config.ts
  package.json
```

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
cd company-website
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

Copy `.env.example` to `.env.local` and update the values for your environment.

```env
STRAPI_URL=https://your-strapi-service.onrender.com
STRAPI_API_TOKEN=your-strapi-api-token
NEXT_SITE_URL=http://localhost:3000
SITE_URL=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000
UPSTASH_REDIS_REST_URL=https://your-upstash-redis-url
UPSTASH_REDIS_REST_TOKEN=your-upstash-redis-token
```

| Variable                   | Description                                                                |
| -------------------------- | -------------------------------------------------------------------------- |
| `STRAPI_URL`               | Base URL of the Strapi backend. Do not include `/api` or a trailing slash. |
| `STRAPI_API_TOKEN`         | Server-only bearer token used to submit contact messages to Strapi.        |
| `NEXT_SITE_URL`            | Canonical site URL used for application metadata.                          |
| `SITE_URL`                 | Primary origin accepted by the contact API's origin check.                 |
| `ALLOWED_ORIGINS`          | Comma-separated additional origins accepted by that check.                 |
| `UPSTASH_REDIS_REST_URL`   | Upstash Redis REST endpoint used for rate limiting.                        |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST authentication token.                                   |

**Important:**

- Never commit `.env.local` or expose secret API tokens.
- Configure production environment variables in Vercel.
- The contact endpoint needs `STRAPI_API_TOKEN` and both Upstash Redis values
  at runtime. Origin checks are application-level checks, not general CORS
  response-header or preflight configuration.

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

`npm run build` fetches services, blogs, and team members from Strapi while
generating static routes and the sitemap. A reachable CMS with the expected
content types is required. `npm run build:ci` is the CI-only alternative: it
starts the deterministic seeded CMS in `scripts/test-cms.mjs`, so checks do not
depend on production CMS credentials or availability.

The production build fails if Strapi is unreachable or returns invalid data,
rather than publishing a partial CMS-backed site. At runtime, CMS requests have
a 10-second timeout; page errors reach the route error boundaries, API routes
return 502/503 for CMS failures, and a missing individual record returns 404.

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

Husky and lint-staged run ESLint and Prettier on staged files before commits.

Full Jest, TypeScript, Playwright, and build checks run in CI rather than the
pre-commit hook, keeping commits focused and fast.

Commit messages follow Conventional Commits.

Examples:

```text
feat: add dynamic blog pages
fix: resolve contact form validation
test: add service component tests
docs: update project documentation
ci: configure github actions
```

### Branch and pull request workflow

Create a feature branch for each change and merge it into `main` through a pull
request. Direct pushes to `main` are blocked. Pull requests require one approval
and a passing `Code Quality and Tests` check; stale approvals are dismissed when
new commits are pushed. Keep commit subjects specific to the change, for example
`test: add seeded Playwright homepage smoke test`.

## CI/CD Pipeline

GitHub Actions is used for Continuous Integration.

The CI workflow runs checks such as:

1. Install dependencies.
2. Audit production dependencies for high or critical vulnerabilities.
3. Check Prettier formatting.
4. Run ESLint.
5. Run TypeScript checks.
6. Execute Jest tests with coverage.
7. Run the Playwright smoke test against a seeded local CMS.
8. Validate the production CMS URL on pushes to `main`.
9. Build the Next.js application against the seeded local CMS.

CI audits production dependencies with `npm audit --omit=dev --audit-level=high`.
Dependabot checks npm dependencies and GitHub Actions weekly. The CI build uses
a seeded local CMS; the production `STRAPI_URL` is validated on pushes to
`main` before building.

The workflow runs on pushes, pull requests, and manual execution when configured with `workflow_dispatch`.

### Continuous Deployment

| Application      | Hosting | Deployment                       |
| ---------------- | ------- | -------------------------------- |
| Next.js frontend | Vercel  | Automatic deployment from GitHub |
| Strapi backend   | Render  | Automatic deployment from GitHub |

Production deployments should use the protected `main` branch, with required CI checks before merging.

## Deployment

### Frontend - Vercel

1. Connect the GitHub frontend repository to Vercel.
2. Configure `STRAPI_URL` in project environment variables.
3. Set the production branch to `main`.
4. Deploy the application.

### Backend - Render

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
