# Security Specification — Lucky Bell Tri-Lingual Catalog & CMS

## 1. Data Invariants
1. **Public Catalog Integrity**: Only verified admins (`isAdmin()`) can create, update, or delete `siteContent`, `products`, and `news`. Public visitors can only read `siteContent` and list/get `products` where `status == 'active'` and `news` where `published == true`.
2. **PII Isolation (`inquiries`)**: Any visitor may submit an inquiry (`create` with `status == 'new'` and `createdAt == request.time`), but ONLY verified admins can `get`, `list`, `update`, or `delete` inquiries.
3. **Zero Privilege Escalation (`admins`, `adminEmails`)**: Only an existing verified admin (or the bootstrapped owner `andrew@fencing.org.hk` with `email_verified == true`) can read or write `/admins/{uid}` and `/adminEmails/{emailId}`.
4. **Email Spoofing Prevention**: All email-based admin checks strictly require `request.auth.token.email_verified == true`.
5. **Temporal Integrity & Strict Schema Keys**: Every mutation validates exact allowed keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update), strict string/list size bounds, and `request.time` server timestamps.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated user attempts to create/update `siteContent/about` -> `PERMISSION_DENIED`.
2. Authenticated non-admin user attempts to create a `products` item -> `PERMISSION_DENIED`.
3. Spoofed admin email with `email_verified: false` attempts to write `products` -> `PERMISSION_DENIED`.
4. Non-admin attempts to read/list `inquiries` (PII scraping) -> `PERMISSION_DENIED`.
5. Visitor attempts to create an `inquiries` doc with `status: 'reviewed'` -> `PERMISSION_DENIED`.
6. Visitor attempts to create an `inquiries` doc with forged `createdAt` timestamp != `request.time` -> `PERMISSION_DENIED`.
7. Shadow Update: Admin or non-admin sends extra ghost field (`isVerified: true`) on `products` -> `PERMISSION_DENIED`.
8. Non-admin attempts to register themselves in `/admins/{uid}` or `/adminEmails/{email}` -> `PERMISSION_DENIED`.
9. Resource poisoning: Oversized `productId` (> 128 chars) or invalid characters (`../hack`) -> `PERMISSION_DENIED`.
10. Value poisoning: Oversized `description.en` (> 4000 chars) or non-string `sku` -> `PERMISSION_DENIED`.
11. Unauthenticated user attempts to `list` draft `products` (`status == 'draft'`) -> `PERMISSION_DENIED`.
12. Visitor attempts to `update` or `delete` an existing `inquiries` document -> `PERMISSION_DENIED`.
