# Docklance — document engine notes (frontend + backend)

**Purpose:** Single source of truth for the document data model, multi-business tenancy, and project scoping. Implement API/Prisma against this spec when replacing `apps/web/lib/mock-data.ts`.

**Related:** [architecture.md](./architecture.md), [overview.md](./overview.md), web types in `apps/web/lib/types.ts`.

---

## Design goal

Docklance is a **document engine for freelancers**, not only invoicing:

- One **base document** shape with typed `content` per type
- **Businesses** — multiple brands per user (e.g. Fluid, Zysotec), each with logo, legal info, payment defaults
- **Projects** — work container per client; all doc types attach to a project
- **Templates** — reusable blueprints (JSON/block schema)
- **AI output** — meta records for generated drafts (queue-backed in API)
- **Review requests** — internal model for testimonial flow (separate from client-facing docs)

---

## Base document shape (all types)

```ts
{
  id: string
  type: 'invoice' | 'estimate' | 'proposal' | 'agreement' | 'onboarding'
  title: string
  senderId: string          // User.id (JWT sub)
  recipientId: string       // Client.id
  businessId: string        // Business.id — branding + sender snapshot source
  projectId?: string        // Project.id — optional but recommended
  status: string            // type-specific lifecycle (see below)
  createdAt: Date
  updatedAt: Date
  metadata: {
    documentNumber: string
    currency: string
    issueDate: string
    dueDate?: string
    totalAmount: number
    logoUrl?: string        // copied from Business at create; overridable
    projectReference?: string
    purchaseOrderNumber?: string
    customFields?: Record<string, string>
  }
  content: Record<string, unknown>  // validated per type (Zod in API)
}
```

**Invariants (API):**

- `senderId` = `userId` from JWT; never trust body
- `businessId` must belong to `userId`
- `projectId` (if set) must belong to same `userId` and same `clientId` as `recipientId`
- `recipientId` (client) must belong to `userId`
- On create: snapshot `content.sender` from Business + `content.recipient` from Client (so PDFs stay stable if profile changes)

---

## Prisma sketch (backend — not implemented yet)

```prisma
model User { id String @id ... }

model Business {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  name      String
  legalName String?
  logoKey   String?   // R2 key → signed URL
  email     String
  phone     String?
  address   String?
  website   String?
  taxId     String?
  defaultCurrency String @default("USD")
  paymentInstructions String?
  isDefault Boolean  @default(false)
  projects  Project[]
  documents Document[]
  templates Template[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  @@index([userId])
}

model Project {
  id          String   @id @default(cuid())
  userId      String
  businessId  String
  business    Business @relation(...)
  clientId    String
  client      Client   @relation(...)
  name        String
  description String?
  status      String   // active | completed | archived
  documents   Document[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  @@index([userId, businessId])
  @@index([clientId])
}

model Client { ... userId ... }

model Document {
  id           String   @id @default(cuid())
  userId       String
  type         String   // invoice | estimate | ...
  title        String
  recipientId  String
  businessId   String
  projectId    String?
  status       String
  metadata     Json
  content      Json
  pdfKey       String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  @@index([userId, projectId])
  @@index([recipientId])
}

model Template {
  id          String @id
  userId      String
  name        String
  documentType String
  structure   Json
  visibility  String // private | public
  ...
}

model ReviewRequest { ... }  // see section 6

model AiGeneration { ... }   // see section 7
```

---

## Document types — required & optional fields

Fields live in `content` unless noted as `metadata.*`.

### 1. Invoice

| Required | Optional |
| --- | --- |
| `invoiceNumber` (sync `metadata.documentNumber`) | `taxRate`, `discount` |
| `issueDate`, `dueDate` | `notes` / `footerMessage` |
| `sender`, `recipient` (PartyInfo) | `paymentInstructions`, `lateFeePolicy` |
| `lineItems[]` | `logoUrl`, `projectReference`, `purchaseOrderNumber` |
| `totalAmount`, `currency` | `customFields` |
| `paymentStatus` (draft/sent/paid/overdue) | |

`status` on base doc can mirror `paymentStatus` for queries.

### 2. Estimate / quote

| Required | Optional |
| --- | --- |
| `estimateNumber`, `issueDate` | `discount`, `taxEstimate` |
| `sender`, `recipient`, `lineItems` | `assumptions`, `exclusions` |
| `estimatedTotal`, `currency` | `timelineEstimate` |
| `validityPeriod` | `approvalStatus`, `notes`, `signatureBlock` |

### 3. Agreement / contract

| Required | Optional |
| --- | --- |
| `contractTitle`, `parties` | `milestones[]` |
| `effectiveDate`, `scopeOfWork` | `confidentialityClause`, `intellectualPropertyRights` |
| `paymentTerms`, `deliverables` | `latePaymentPenalties`, `communicationPolicy` |
| `revisionPolicy`, `terminationClause` | `workingHours`, `disputeResolutionMethod` |
| `jurisdiction`, `signatures` | `customClauses[]`, `attachments[]` |

### 4. Proposal

| Required | Optional |
| --- | --- |
| `proposalTitle`, `clientInfo` | `caseStudies`, `testimonials` |
| `problemStatement`, `proposedSolution` | `teamIntroduction`, `assumptions`, `risks` |
| `scopeOfWork`, `pricingSummary` | `comparisonOptions`, `FAQ`, `visuals`, `appendix` |
| `timeline`, `deliverables`, `callToAction` | |

### 5. Welcome / onboarding

| Required | Optional |
| --- | --- |
| `welcomeTitle`, `clientName` | `teamIntroduction`, `projectMilestones` |
| `projectOverview`, `nextSteps` | `fileSubmissionInstructions`, `meetingSchedule` |
| `communicationChannels`, `timelineOverview` | `expectations`, `responseTimePolicy`, `resourcesLinks`, `FAQ` |
| `toolsUsed[]` | |

### 6. Review / testimonial request (internal)

Not a public “document” type in embed; separate table.

| Required | Optional |
| --- | --- |
| `requestId`, `clientName`, `freelancerId` | `ratingPrompt`, `projectReference` |
| `requestMessage`, `reviewLink` | `reminderSchedule`, `personalizedMessage` |
| `status` (sent/opened/submitted) | `emailTemplateUsed` |

### 7. AI-generated output (meta)

| Required | Optional |
| --- | --- |
| `documentType`, `generatedContent`, `inputPrompt`, `userId`, `createdAt` | `tone`, `industryContext`, `confidenceScore` |
| | `revisionHistory[]`, `templateUsedId` |

**API:** persist draft → user promotes to `Document` or discards. Generation via BullMQ `ai` queue.

### 8. Template (blueprint)

| Required | Optional |
| --- | --- |
| `templateName`, `documentType`, `structure`, `ownerId`, `visibility` | `description`, `tags[]`, `previewUrl` |
| | `usageCount`, `rating`, `aiOptimized`, `category` |

---

## NestJS module mapping

| Module | Endpoints (planned) |
| --- | --- |
| `businesses` | `GET/POST/PATCH/DELETE /businesses`, `POST /businesses/:id/default` |
| `projects` | CRUD under `/projects`, filter `?clientId=&businessId=` |
| `documents` | CRUD `/documents`, `POST /documents/:id/pdf`, filter by `projectId` |
| `templates` | CRUD + community clone |
| `reviews` | Review request + public submit (existing architecture) |
| `ai` | `POST /ai/generate` → job id → poll or webhook |

**Service pattern:** `DocumentsService.create(dto, userId)` validates business/project/client ownership, builds party snapshots, writes `metadata` + `content`.

---

## Frontend (current mock)

- Types: `apps/web/lib/types.ts`
- Defaults: `apps/web/lib/document-content.ts`
- Form config: `apps/web/lib/document-config.ts`
- Mock seed: `apps/web/lib/mock-data.ts`
- UI: `/dashboard/businesses`, `/dashboard/projects`, business + project selectors on document editor

When API ships: replace mock imports with `lib/api/*` fetchers; keep the same types in `@repo/shared` where possible.

---

## Migration checklist (backend)

1. Add Prisma models: `Business`, `Project`; extend `Document` with `businessId`, `projectId`, `metadata` JSON, `content` JSON
2. Migration script: existing single-business users → one default `Business` row
3. `DocumentsModule` DTOs: Zod schemas per `DocumentType` for `content`
4. Presigned logo upload on `Business.logoKey`
5. Enforce project–client consistency in service layer
6. PDF worker: read `metadata.logoUrl` + `content.sender` for header

---

## Open questions

- Single default business auto-created on register? **Recommend yes.**
- Can a project move between businesses? **Recommend no** (archive + recreate).
- Store full party snapshot in `content` vs resolve at render? **Snapshot on send/PDF; draft may resolve live.**
