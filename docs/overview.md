# Project Overview

This application is a modern freelancer operating system that helps freelancers manage clients, collect and showcase reviews, generate professional business documents, and streamline client workflows in one platform. Users can manage clients, request testimonials through shareable links, embed approved reviews on external websites, generate invoices and agreements from reusable templates, and use AI-assisted tools to create proposals, onboarding documents, and other professional content. The platform also includes a community-driven template system where users can publish and reuse document templates.

---

# Goals

1. Create a centralized platform for freelancers to manage clients and business documents.
2. Make testimonial collection and review embedding simple and professional.
3. Provide reusable document templates for common freelance workflows.
4. Implement AI-assisted document generation to reduce repetitive writing tasks.
5. Build a scalable SaaS architecture using Next.js and NestJS.
6. Demonstrate production-level engineering practices for portfolio and learning purposes.
7. Support public template sharing and community-driven template discovery.
8. Provide a clean, modern, and responsive user experience.

---

# Core User Flow

1. User signs up and creates an account.
2. User sets up their freelancer profile, branding, and business information.
3. User creates a client record with contact information and notes.
4. User generates or selects a document template (invoice, proposal, agreement, or onboarding document).
5. User optionally uses AI tools to generate proposal text, agreements, or onboarding content.
6. User sends documents or review requests to the client through email.
7. Client opens a public review page and submits a testimonial.
8. User reviews and approves the submitted testimonial.
9. User embeds approved reviews on their personal website using the generated embed script.
10. User saves or publishes custom templates to the community template library.
11. User manages documents, clients, and reviews through the dashboard.

---

# Features

## Authentication & User Management

- Email/password authentication
- JWT-based session management
- Refresh token support
- Password reset flow
- User profile management
- Freelancer branding settings

---

## Client Management

- Create, edit, archive, and delete clients
- Store client notes and project history
- Client tagging and status management
- Search and filter clients

---

## Reviews & Testimonials

- Public review submission pages
- Shareable review request links
- Review approval workflow
- Review management dashboard
- Embeddable review widgets
- Public freelancer review profile

---

## Documents

- Invoice generation
- Estimate generation
- Client agreement generation
- Welcome/onboarding document generation
- PDF export and download
- Reusable document variables
- Document versioning support

---

## AI Features

- AI-generated proposals
- AI-generated onboarding documents
- AI-assisted agreement drafting
- AI-generated invoice descriptions
- AI-generated review summaries

---

## Templates

- Personal template library
- Community template publishing
- Template cloning
- Template categorization
- Template search and discovery

---

## File Storage

- Upload logos and profile images
- Store generated PDFs
- Secure private document storage
- Public asset hosting for embeds

---

## Email System

- Review request emails
- Authentication emails
- Document delivery emails
- Notification emails
- Queue-based email processing

---

## Infrastructure & Developer Features

- Modular NestJS architecture
- PostgreSQL database with Prisma ORM
- Cloudflare R2 object storage
- Redis and BullMQ queues
- REST API architecture
- Signed upload URLs
- Environment-based configuration

---

# In Scope

- Next.js frontend application
- NestJS backend API
- PostgreSQL database integration
- JWT authentication system
- Client management system
- Review collection and approval system
- Embeddable review widget
- AI-assisted document generation
- Invoice and agreement templates
- Community template publishing
- PDF generation and storage
- Email notification system
- Cloudflare R2 file storage
- Queue-based background jobs
- Responsive dashboard UI

---

# Out of Scope

- Full accounting and bookkeeping
- Tax calculation and filing
- Payment gateway marketplace
- Team collaboration features
- Real-time chat system
- Full project management/kanban boards
- Video conferencing
- Native mobile applications
- Advanced analytics and reporting
- Built-in website builder
- Full e-signature compliance platform
- Multi-language localization
- Social media scheduling tools

---

# Success Criteria

The project is considered complete for MVP when:

1. Users can register, log in, and manage their accounts securely.
2. Users can create and manage clients from the dashboard.
3. Users can send review requests and receive testimonials through public links.
4. Users can approve testimonials and embed them on external websites.
5. Users can generate invoices, agreements, and onboarding documents from templates.
6. AI-generated content works reliably for proposals and onboarding documents.
7. Generated documents can be exported as PDFs.
8. Users can upload and manage files using cloud storage.
9. Email workflows function correctly using queued background jobs.
10. Users can publish and reuse community templates.
11. The application is fully deployed and usable in production environments.
12. The codebase demonstrates scalable architecture and clean project organization.