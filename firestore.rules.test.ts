/**
 * Adversarial "Dirty Dozen" Security Rules Verification Suite
 * Reference specification for @firebase/rules-unit-testing against firestore.rules
 */
export const DIRTY_DOZEN_PAYLOADS = [
  { name: 'Unauthenticated list on /enquiries', path: 'enquiries', op: 'list', auth: null },
  { name: 'Unauthenticated get on /enquiries/enq-1', path: 'enquiries/enq-1', op: 'get', auth: null },
  { name: 'Non-admin signed-in list on /enquiries', path: 'enquiries', op: 'list', auth: { uid: 'user1', email: 'visitor@example.com', email_verified: true } },
  { name: 'Unverified admin email spoof on /packages/pkg-1', path: 'packages/pkg-1', op: 'create', auth: { uid: 'spoof', email: 'eliteholidays94@gmail.com', email_verified: false } },
  { name: 'Shadow field on /enquiries/enq-1 create', path: 'enquiries/enq-1', op: 'create', data: { customerName: 'Test', mobile: '9999999999', whatsapp: '9999999999', destination: 'Ayodhya', status: 'New', isVerified: true } },
  { name: 'Spoofed status Confirmed on /enquiries/enq-1 create', path: 'enquiries/enq-1', op: 'create', data: { customerName: 'Test', mobile: '9999999999', whatsapp: '9999999999', destination: 'Ayodhya', status: 'Confirmed' } },
  { name: 'Spoofed createdAt timestamp on /enquiries/enq-1 create', path: 'enquiries/enq-1', op: 'create', data: { customerName: 'Test', mobile: '9999999999', whatsapp: '9999999999', destination: 'Ayodhya', status: 'New', createdAt: '2020-01-01T00:00:00Z' } },
  { name: 'Oversized 50KB notes payload on /enquiries/enq-1', path: 'enquiries/enq-1', op: 'create', data: { notes: 'x'.repeat(50000) } },
  { name: 'Non-admin self-escalation on /admins/user1', path: 'admins/user1', op: 'create', auth: { uid: 'user1', email: 'visitor@example.com', email_verified: true }, data: { email: 'visitor@example.com', role: 'admin' } },
  { name: 'Immutable createdAt mutation on /packages/pkg-1 update', path: 'packages/pkg-1', op: 'update', auth: { uid: 'admin', email: 'eliteholidays94@gmail.com', email_verified: true } },
  { name: 'Unauthenticated delete on /packages/pkg-1', path: 'packages/pkg-1', op: 'delete', auth: null },
  { name: 'Invalid document ID injection on /packages/bad$id', path: 'packages/bad$id', op: 'create', auth: { uid: 'admin', email: 'eliteholidays94@gmail.com', email_verified: true } },
];
