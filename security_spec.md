# Security Specification — Dasaram for Business Firestore Rules

## 1. Data Invariants
1. **PII Isolation (`/inquiries/{inquiryId}`)**: Business inquiries contain sensitive PII (`ownerName`, `mobileNumber`, `email`, `address`). Public visitors may ONLY submit (`create`) a new inquiry; they can NEVER `get`, `list`, `update`, or `delete` any inquiry document.
2. **Verified Admin Only Access**: Reading, listing, updating status/adminNotes, or deleting inquiries is strictly restricted to verified administrators (`request.auth.token.email_verified == true` AND either bootstrapped owner email `karenajatin425@gmail.com` or an existing `/admins/{uid}` document).
3. **Strict Schema & Size Boundaries**: Every string field enforces exact `minLength`/`maxLength` bounds and regex patterns synchronized verbatim with `firebase-blueprint.json`. No shadow/ghost fields are permitted (`hasOnly`).
4. **Initial Workflow Integrity**: Newly created inquiries MUST have `status == 'new'`, `createdAt == request.time`, and `updatedAt == request.time`. Public submitters cannot inject `adminNotes` or pre-set status to `completed`.
5. **Immutable Submission Data & Timestamps**: During admin updates, `createdAt`, `businessName`, `ownerName`, `mobileNumber`, `email`, `address`, `serviceType`, and `notes` remain immutable; only `status`, `adminNotes`, and `updatedAt` (strictly `request.time`) may change.
6. **No Self-Assigned Admin Roles**: `/admins/{adminId}` forbids all client `create`, `update`, `delete`, and `list` operations.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow/Ghost Field Injection on Create**: Valid inquiry + `{ "isAdmin": true }` -> MUST DENY (`hasOnly` check).
2. **Admin Notes Injection on Public Create**: Valid inquiry + `{ "adminNotes": "vip" }` -> MUST DENY.
3. **Status Shortcutting on Create**: Valid inquiry with `status: "completed"` -> MUST DENY (`status == 'new'` required).
4. **Forged Client Timestamp on Create**: Valid inquiry with client-supplied `createdAt` != `request.time` -> MUST DENY.
5. **Resource Poisoning via Oversized Document ID**: `create` at `/inquiries/<200-char-id>` -> MUST DENY (`isValidId` <= 128 chars).
6. **Resource Poisoning via Oversized Address**: `address` of length 301+ chars -> MUST DENY (`size() <= 300`).
7. **Invalid Mobile Number Pattern**: `mobileNumber: "abc<script>"` -> MUST DENY (`matches('^[0-9+\\-\\s()]{7,20}$')`).
8. **Invalid Email Format**: `email: "not-an-email"` -> MUST DENY (`matches('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$')`).
9. **Public / Non-Admin PII Read (`get` & `list`)**: Unauthenticated or non-admin user tries `get` or `list` on `/inquiries` -> MUST DENY.
10. **Email Spoofing (Unverified Email)**: User with `email == 'karenajatin425@gmail.com'` but `email_verified == false` attempts `list` -> MUST DENY.
11. **Value Poisoning & Field Tampering on Update**: Admin attempts to overwrite `email` or set `status: 12345` -> MUST DENY (`isValidInquiryUpdate` + `affectedKeys().hasOnly`).
12. **Self-Assigned Admin Escalation**: Authenticated user attempts `create` on `/admins/{uid}` -> MUST DENY.
