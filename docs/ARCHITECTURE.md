# Application Architecture

## 1. Overview

The Company Website follows a **headless CMS architecture** using Next.js as the frontend and Strapi as the backend content management system.

The frontend and backend are maintained as separate applications and communicate through REST APIs.

### Core components

- **Next.js:** Frontend application, routing, rendering, and API routes.
- **Strapi:** Headless CMS for managing website content.
- **Cloudinary:** Media storage and image delivery.
- **Vercel:** Frontend hosting and deployment.
- **Render:** Backend hosting and deployment.

## 2. High-Level System Architecture

```mermaid
flowchart TD
    User["User / Browser"]

    subgraph Frontend["Frontend - Next.js"]
        UI["App Router and UI Components"]
        Pages["Pages and Dynamic Routes"]
        Helpers["Strapi Data Fetching Helpers"]
        ContactAPI["Contact API Route"]
        Validation["Zod Validation"]
    end

    subgraph Backend["Backend - Strapi"]
        REST["Strapi REST API"]
        Content["Content Types"]
        Database[("Database")]
    end

    Cloudinary["Cloudinary Media Storage"]

    User <--> UI
    UI --> Pages
    Pages --> Helpers
    Helpers <--> REST
    User --> ContactAPI
    ContactAPI --> Validation
    Validation --> REST
    REST --> Content
    Content <--> Database
    REST --> Cloudinary
```

## 3. Frontend Architecture

The frontend is built using Next.js App Router.

### Main responsibilities

- Render website pages and reusable UI components.
- Fetch content from Strapi.
- Handle dynamic routing.
- Provide loading and error states.
- Validate user input.
- Support light and dark themes.

### Application structure

```text
app/                 # Pages, route handlers, layouts and error/loading states
components/          # Blog, navigation, service, theme and ui/ components
lib/
  schemas/           # Contact and Strapi response validation
  services/          # Blog, contact, media, service and team data access
  strapi/client.ts   # Strapi transport and response validation
  utils/             # Shared helpers
scripts/             # Seeded CMS and CI build wrapper
e2e/                 # Playwright smoke tests
__tests__/           # Jest and TypeScript tests
```

### Routing strategy

| Route              | Purpose                    |
| ------------------ | -------------------------- |
| `/`                | Home page                  |
| `/about`           | Company information        |
| `/services`        | Services listing           |
| `/services/[slug]` | Individual service details |
| `/blog`            | Blog listing               |
| `/blog/[slug]`     | Individual blog details    |
| `/team`            | Team information           |
| `/contact`         | Contact form               |

Dynamic routes use URL slugs to retrieve the corresponding CMS records.

## 4. Backend Architecture

Strapi acts as the headless CMS.

It separates content management from frontend presentation.

### Content types

| Content Type     | Responsibility                                         |
| ---------------- | ------------------------------------------------------ |
| Services         | Service title, description, price, slug, and images    |
| Blogs            | Blog title, subtitle, content, author, and cover image |
| Team Members     | Name, designation, biography, and photo                |
| Contact Messages | Stores contact form submissions                        |

### Backend responsibilities

- Manage website content through the Strapi admin panel.
- Expose REST API endpoints.
- Manage content permissions.
- Store structured content in the database.
- Integrate media storage with Cloudinary.

## 5. Frontend and Backend Communication

The frontend communicates with Strapi through REST APIs.

The base URL is configured using an environment variable:

```env
STRAPI_URL=https://your-strapi-service.onrender.com
```

Domain data access lives in `lib/services/`; the low-level HTTP transport and response validation live in `lib/strapi/client.ts`.

### Example API endpoints

```text
GET  /api/services?populate=image
GET  /api/services?filters[slug][$eq]=web-development&populate=image

GET  /api/blogs?populate=coverImage&sort=publishedAt:desc
GET  /api/blogs?filters[slug][$eq]=example-blog&populate=coverImage

GET  /api/team-members?populate=photo&sort=name:asc

POST /api/contact-messages
```

Actual endpoints and response fields should match the configured Strapi content types and permissions.

### Data-fetching flow

```mermaid
sequenceDiagram
    participant User
    participant Next as Next.js
    participant Helper as Strapi Helper
    participant CMS as Strapi API
    participant DB as Database

    User->>Next: Request a page
    Next->>Helper: Request content
    Helper->>CMS: HTTP GET request
    CMS->>DB: Retrieve content
    DB-->>CMS: Content records
    CMS-->>Helper: JSON response
    Helper-->>Next: Processed data
    Next-->>User: Rendered page
```

## 6. Rendering and Data Revalidation Strategy

The application uses Next.js Cache Components for CMS-backed data. Blog,
service, and team data helpers use the shared `STRAPI_CACHE` policy: stale and
revalidate after 60 seconds, expire after one hour.

| Page / Feature  | Strategy                                             |
| --------------- | ---------------------------------------------------- |
| Home            | Cached CMS data rendered through a Server Component  |
| About           | Static page                                          |
| Services        | Cached CMS listing                                   |
| Service details | Static params from CMS with cached detail data       |
| Blog listing    | `getBlogs()` in a Server Component; GET-based search |
| Blog details    | Static params from CMS with cached detail data       |
| Contact form    | Client interaction through a Next.js API route       |

The blog listing does not use SWR or client-side polling. Search submits a GET
form with the `q` query parameter, and the server filters the fetched list.

## 7. Contact Form Architecture

The contact form uses Zod for input validation and a Next.js API route to communicate with Strapi.

### Request flow

```mermaid
sequenceDiagram
    participant User
    participant Form as Contact Form
    participant Zod as Zod Schema
    participant API as Next.js API Route
    participant CMS as Strapi API
    participant DB as Database

    User->>Form: Enter contact details
    Form->>Zod: Validate input
    alt Invalid input
        Zod-->>Form: Validation errors
        Form-->>User: Display field errors
    else Valid input
        Zod-->>Form: Validated data
        Form->>API: POST /api/contact
        API->>Zod: Validate request again
        API->>CMS: POST contact message
        CMS->>DB: Save contact message
        DB-->>CMS: Save confirmation
        CMS-->>API: API response
        API-->>Form: Success response
        Form-->>User: Success message
    end
```

### Validation

The shared schema is located at:

```text
lib/schemas/contactSchema.ts
```

Validation rules include:

- Name must contain at least two characters.
- Email must be valid.
- Subject must not exceed the configured maximum length.
- Message must contain at least ten characters.
- Message must not exceed the configured maximum length.

Both frontend and backend validation help prevent invalid submissions.

### Error handling

The API route handles:

- Invalid JSON request bodies.
- Zod validation errors.
- Missing Strapi configuration.
- Strapi API failures.
- Unexpected server errors.

## 8. TypeScript and Data Models

Shared TypeScript types are maintained in:

```text
lib/types.ts
```

These types describe the expected CMS data structures, including:

- Strapi images.
- Services.
- Blog posts.
- Team members.

Centralized types help maintain consistency between API responses and frontend components.

## 9. Testing Architecture

Jest and React Testing Library are used for automated testing.

### Testing layers

| Layer             | What is tested                       |
| ----------------- | ------------------------------------ |
| UI components     | Rendering and user interactions      |
| Pages             | Page behavior and data rendering     |
| API routes        | Request validation and API responses |
| Utility functions | Helper functions and transformations |
| TypeScript        | Static type correctness              |

### Test commands

```bash
npm test
npm run test:coverage
npm run test:types
```

Coverage reports are generated in the `coverage` directory.

## 10. CI/CD Architecture

GitHub Actions handles Continuous Integration.

Vercel and Render handle Continuous Deployment.

```mermaid
flowchart TD
    Developer["Developer"]
    GitHub["GitHub Repository"]
    PR["Pull Request"]
    CI["GitHub Actions CI"]

    Checks["Prettier, ESLint, TypeScript, Jest"]
    Build["Production Build"]
    Merge["Merge into main"]

    Vercel["Vercel - Next.js"]
    Render["Render - Strapi"]

    Developer --> GitHub
    GitHub --> PR
    PR --> CI
    CI --> Checks
    Checks --> Build
    Build --> Merge
    Merge --> Vercel
    Merge --> Render
```

### Continuous Integration

The CI workflow performs:

1. Dependency installation.
2. Production dependency audit.
3. Prettier formatting checks.
4. ESLint checks.
5. TypeScript validation.
6. Jest tests with coverage.
7. Playwright smoke test against the seeded local CMS.
8. Production URL validation on pushes to `main`.
9. Build verification against the seeded local CMS.

Dependabot checks npm dependencies and GitHub Actions weekly.

The ordinary `npm run build` requires a reachable Strapi CMS because static
route params and the sitemap read CMS content. CI uses `npm run build:ci`, which
starts a local seeded CMS and does not need production secrets. On pushes to
`main`, CI validates the production `STRAPI_URL` before that isolated build.

### CMS failure policy

`lib/strapi/client.ts` is the single transport boundary: it validates the CMS
URL and response schema, applies a 10-second timeout through JSON body reading,
and raises typed configuration, unavailable, or upstream errors. A production
build fails on unavailable or malformed CMS data instead of publishing a
partial site. At runtime, page failures flow to the nearest Next.js error
boundary; API routes map unavailable/configuration failures to 503 and upstream
failures to 502. Empty collections render their empty state. Missing individual
blog, service, or team records call `notFound()` and return 404.

### Continuous Deployment

- Vercel automatically deploys the Next.js frontend.
- Render automatically deploys the Strapi backend.
- Production deployment is intended to use the protected `main` branch.

## 11. Environment Configuration

Environment-specific values should not be hardcoded.

### Frontend

```env
STRAPI_URL=https://your-strapi-service.onrender.com
STRAPI_API_TOKEN=your-strapi-api-token
NEXT_SITE_URL=https://your-site.example
SITE_URL=https://your-site.example
ALLOWED_ORIGINS=https://your-site.example
UPSTASH_REDIS_REST_URL=https://your-upstash-redis-url
UPSTASH_REDIS_REST_TOKEN=your-upstash-redis-token
```

These variables are documented with placeholders in `.env.example`. Configure
production values through Vercel. `STRAPI_URL` is needed during the ordinary
production build for CMS-backed static route params and the sitemap;
`STRAPI_API_TOKEN` and the Upstash values are needed by the contact endpoint at
runtime. `SITE_URL` and `ALLOWED_ORIGINS` configure its request-origin check.

### Backend

Strapi environment configuration is maintained separately in the backend repository.

Database credentials, application secrets, and Cloudinary credentials must be configured through Render environment variables.

Never commit credentials or API tokens to GitHub.

## 12. Security Considerations

- Validate all incoming form data on the server.
- Keep sensitive environment variables server-side.
- Do not expose private Strapi API tokens to browser code.
- Configure appropriate Strapi API permissions.
- The contact API checks request origins against its configured allowlist; this is not a general CORS or preflight policy.
- The API logs operational errors. It does not explicitly log contact fields, but Strapi stores submissions and hosting/runtime logs are separate concerns.
- Use HTTPS for production communication.

## 13. Deployment and Maintenance

The applications are maintained independently:

| Application      | Hosting Provider | Deployment Source          |
| ---------------- | ---------------- | -------------------------- |
| Next.js frontend | Vercel           | Frontend GitHub repository |
| Strapi backend   | Render           | Backend GitHub repository  |
| Media storage    | Cloudinary       | Strapi upload provider     |

Monitor deployment logs and application health after releases.

For failed releases, use the hosting provider's deployment history to investigate and restore a previously working deployment where necessary.

---

**Architecture summary:** Next.js handles presentation and application routing, Strapi manages content and APIs, Cloudinary manages media, and GitHub Actions, Vercel, and Render provide the delivery pipeline.
