# Fortune College of Nursing — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Master Gate & Role Integrity**: `user_profiles/{uid}` documents MUST have `uid == request.auth.uid` on self-creation, and self-registration is strictly restricted to `role in ['applicant', 'student', 'parent', 'alumni']` with `status == 'Active'`. Users CANNOT self-assign `admin` or staff roles (`admissions_officer`, `examination_officer`, `finance_officer`, `clinical_instructor`, `lecturer`, `librarian`, `student_affairs`).
2. **CMS & Public Institutional Data**: `institution_settings`, `hero_config`, `site_assets`, `quick_highlights`, `programmes`, `metrics`, `testimonials`, `news_events`, `gallery_items`, `departments` are publicly readable (`get`/`list`) for prospective visitors, and writable ONLY by verified administrators (`isAdmin()`).
3. **PII Isolation**: User profiles, admission applications, programme inquiries, contact messages, newsletter subscribers, exam records, finance invoices, and hostel allocations are NEVER readable by anonymous users or unverified accounts (`email_verified == false`).
4. **Temporal & Immutable Field Integrity**: Every write validates `updatedAt == request.time`, `createdAt == request.time` on creation, and `incoming().createdAt == existing().createdAt` on updates.
5. **Terminal State Locking**: Once an `admission_application` reaches `'Enrolled'`, an `exam_record` reaches `'Senate Approved'`, a `clinical_logbook_entry` reaches `'Verified'`, or a `finance_invoice` reaches `'Paid'`, non-admin users CANNOT mutate the record.
6. **Path & Payload Bounds**: Every document ID matches `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), and every string and array has an explicit upper `.size()` limit aligned with `firebase-blueprint.json`.

## 2. "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Privilege Escalation on Signup**: `create /user_profiles/{uid}` with `role: 'admin'` by non-admin user -> DENIED.
2. **Shadow Field Injection on Profile**: `update /user_profiles/{uid}` adding `{ isVerified: true }` -> DENIED (`hasOnly` rejects).
3. **Unverified Admin Email Spoof**: Request with `email: 'wilson.umoh@gmail.com'`, `email_verified: false` attempting CMS write -> DENIED.
4. **Cross-User PII Read**: Non-admin user reading `/user_profiles/{otherUid}` -> DENIED.
5. **Blanket List Scraping**: Non-admin user running `list /admission_applications` without `where('userId', '==', auth.uid)` -> DENIED (`allow list` enforces `resource.data.userId == request.auth.uid`).
6. **Oversized Document ID Poisoning**: Creating document with 200-char ID or invalid characters (`../hack`) -> DENIED (`isValidId`).
7. **Timestamp Spoofing**: Creating `/clinical_logbook_entries/{id}` with client-backdated `createdAt` instead of `request.time` -> DENIED.
8. **Logbook Ownership Spoofing**: Student creating `/clinical_logbook_entries/{id}` with `userId: 'other-uid'` -> DENIED.
9. **Post-Verification Logbook Tampering**: Student updating `/clinical_logbook_entries/{id}` after `verificationStatus == 'Verified'` -> DENIED.
10. **Exam Grade Manipulation**: Student or unprivileged user updating `/exam_records/{id}` after `status == 'Senate Approved'` -> DENIED.
11. **Invoice Amount Tampering**: Student paying invoice while altering `amountDue` or `studentId` -> DENIED (`affectedKeys().hasOnly` + `isFinancePayAction`).
12. **Unbounded String / Payload Exhaustion**: Submitting `/contact_messages/{id}` with a 50KB `message` string (`> 3000`) -> DENIED.
