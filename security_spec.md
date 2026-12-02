# Security Specification — Elite Holidays Firestore Rules

## 1. Data Invariants
1. Public visitors can read `packages`, `offers`, `blogs`, and `settings`, plus `/test/connection`.
2. Public visitors can NEVER read, list, update, or delete `enquiries` (which contain customer PII: mobile, WhatsApp, budget, travel plans).
3. Public visitors can create an `enquiry` ONLY if all required fields are present, no shadow fields exist, string lengths are strictly bounded, `status` is initialized to `'New'`, and `createdAt == request.time && updatedAt == request.time`.
4. Only verified administrators (`request.auth.token.email_verified == true` AND either `request.auth.token.email == 'eliteholidays94@gmail.com'` or an existing `/admins/{uid}` document) can create/update/delete `packages`, `offers`, `blogs`, `settings`, `admins`, or read/update/delete `enquiries`.
5. All document IDs (`packageId`, `offerId`, `blogId`, `enquiryId`, `settingId`, `adminId`) must match `^[a-zA-Z0-9_-]+$` and be <= 128 characters.
6. On updates, `createdAt` is immutable (`incoming().createdAt == existing().createdAt`) and `updatedAt == request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `list` on `/enquiries` -> DENIED (PII isolation).
2. Unauthenticated `get` on `/enquiries/enq-1` -> DENIED (PII isolation).
3. Signed-in non-admin user `list` on `/enquiries` -> DENIED.
4. Spoofed email claim (`email: 'eliteholidays94@gmail.com'`, `email_verified: false`) attempting `create` on `/packages/pkg-1` -> DENIED.
5. Unauthenticated `create` on `/enquiries/enq-1` with shadow field `{ isVerified: true }` -> DENIED (`hasOnly` check).
6. Unauthenticated `create` on `/enquiries/enq-1` with `status: 'Confirmed'` -> DENIED (`status == 'New'` check).
7. Unauthenticated `create` on `/enquiries/enq-1` with spoofed `createdAt` (not `request.time`) -> DENIED.
8. Unauthenticated `create` on `/enquiries/enq-1` with 50KB `notes` payload -> DENIED (`size() <= 1500`).
9. Non-admin signed-in user attempting `create` on `/admins/{uid}` to escalate privilege -> DENIED.
10. Admin attempting `update` on `/packages/pkg-1` while mutating `createdAt` -> DENIED (`createdAt == existing().createdAt`).
11. Unauthenticated `update` or `delete` on `/packages/pkg-1` -> DENIED.
12. Injection of oversized/invalid document ID (`/packages/bad$id!...`) -> DENIED (`isValidId` check).
