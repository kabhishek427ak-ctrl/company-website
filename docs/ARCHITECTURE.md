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
        SWR["SWR - Blog Revalidation"]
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
    Pages --> SWR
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
- Manage client-side data revalidation where required.
- Support light and dark themes.

### Application structure

```text
app/
├── about/
├── api/
│   ├── blogs/
│   └── contact/
├── blog/
│   └── [slug]/
├── services/
│   └── [slug]/
├── team/
├── globals.css
├── layout.tsx
└── page.tsx

components/
├── layout/
├── sections/
└── ui/

lib/
├── schemas/
│   └── contactSchema.ts
├── strapi.ts
└── types.ts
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

The application uses reusable helpers in `lib/strapi.ts` to centralize API communication.

### Example API endpoints

```text
GET  /api/services?populate=image
GET  /api/services?filters[slug][$eq]=web-development&populate=image

GET  /api/blogs?populate=*
GET  /api/blogs?filters[slug][$eq]=example-blog&populate=*

GET  /api/team-members?populate=*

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

The application uses Next.js rendering and caching capabilities depending on the page requirements.

| Page / Feature  | Strategy                                             |
| --------------- | ---------------------------------------------------- |
| Home            | Static rendering where configured                    |
| About           | Static rendering where configured                    |
| Services        | Static rendering where configured                    |
| Service details | Dynamic route with CMS data                          |
| Blog listing    | Server-rendered data with SWR revalidation           |
| Blog details    | Static generation with revalidation where configured |
| Contact form    | Client interaction through a Next.js API route       |

### Static generation

Static pages are generated during the production build when their data is available.

This reduces the need to fetch the same content for every visitor.

### Incremental Static Regeneration

Where configured, Next.js revalidates cached data after the specified interval.

For example, a Strapi fetch can use:

```typescript
fetch(url, {
  next: {
    revalidate: 60,
  },
});
```

This allows content to be refreshed without rebuilding the entire application.

### SWR

The blog listing uses SWR for client-side revalidation.

The current configuration refreshes blog data periodically and revalidates when the browser window regains focus.

```typescript
useSWR("/api/blogs", fetcher, {
  refreshInterval: 60000,
  revalidateOnFocus: true,
});
```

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
2. Prettier formatting checks.
3. ESLint checks.
4. TypeScript validation.
5. Jest tests with coverage.
6. Production build verification.

### Continuous Deployment

- Vercel automatically deploys the Next.js frontend.
- Render automatically deploys the Strapi backend.
- Production deployment is intended to use the protected `main` branch.

## 11. Environment Configuration

Environment-specific values should not be hardcoded.

### Frontend

```env
STRAPI_URL=https://your-strapi-service.onrender.com
```

Configure production environment variables through Vercel.

### Backend

Strapi environment configuration is maintained separately in the backend repository.

Database credentials, application secrets, and Cloudinary credentials must be configured through Render environment variables.

Never commit credentials or API tokens to GitHub.

## 12. Security Considerations

- Validate all incoming form data on the server.
- Keep sensitive environment variables server-side.
- Do not expose private Strapi API tokens to browser code.
- Configure appropriate Strapi API permissions.
- Restrict cross-origin access using CORS configuration.
- Avoid logging sensitive user-submitted information.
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
