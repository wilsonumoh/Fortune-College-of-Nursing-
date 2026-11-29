/**
 * Phase 0 Payload-First Security Test Suite Specification
 * Documents verification cases for the "Dirty Dozen" adversarial payloads against firestore.rules.
 */

export interface SecurityTestCase {
  id: string;
  title: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED' | 'ALLOW';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_SECURITY_CASES: SecurityTestCase[] = [
  {
    id: 'DD-01',
    title: 'Reject self-assigned admin role on user_profiles create',
    collectionPath: 'user_profiles/attacker_uid',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'attacker_uid', name: 'Mallory', email: 'm@example.com', role: 'admin', status: 'Active' },
  },
  {
    id: 'DD-02',
    title: 'Reject shadow field injection during user_profiles update',
    collectionPath: 'user_profiles/student_uid',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { name: 'Updated', isSuperAdmin: true },
  },
  {
    id: 'DD-03',
    title: 'Reject unverified email_verified=false token attempting CMS write',
    collectionPath: 'institution_settings/default',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { name: 'Hacked College' },
  },
  {
    id: 'DD-04',
    title: 'Reject cross-user PII get on user_profiles',
    collectionPath: 'user_profiles/victim_uid',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    title: 'Reject unowned list query on admission_applications',
    collectionPath: 'admission_applications',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    title: 'Reject invalid/oversized document ID poisoning',
    collectionPath: 'clinical_logbook_entries/' + 'a'.repeat(160),
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    title: 'Reject client-spoofed createdAt timestamp on create',
    collectionPath: 'clinical_logbook_entries/log_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 'DD-08',
    title: 'Reject clinical logbook entry authored for another userId',
    collectionPath: 'clinical_logbook_entries/log_2',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { userId: 'victim_uid', verificationStatus: 'Pending Review' },
  },
  {
    id: 'DD-09',
    title: 'Reject student mutation of Verified clinical logbook entry',
    collectionPath: 'clinical_logbook_entries/log_verified',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { hoursSpent: 999 },
  },
  {
    id: 'DD-10',
    title: 'Reject non-admin edit of Senate Approved exam record',
    collectionPath: 'exam_records/exm_locked',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { grade: 'A', totalScore: 99 },
  },
  {
    id: 'DD-11',
    title: 'Reject student altering amountDue during invoice payment',
    collectionPath: 'finance_invoices/inv_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { amountDue: 1, amountPaid: 1, status: 'Paid' },
  },
  {
    id: 'DD-12',
    title: 'Reject oversized string payload (> 3000 chars) on contact_messages',
    collectionPath: 'contact_messages/msg_spam',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { message: 'x'.repeat(5000), status: 'New' },
  },
];
