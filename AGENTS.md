# AGENTS.md

## Firebase Backend

This project uses **Firebase** (Cloud Firestore & Firebase Authentication) configured via `/firebase-applet-config.json` and secured by `/firestore.rules` and `/firebase-blueprint.json`.

- **Client Initialization:** `/src/lib/firebase.ts` initializes `app`, `db = getFirestore(app, firebaseConfig.firestoreDatabaseId)`, and `auth = getAuth(app)`.
- **Service Layer:** `/src/services/firebaseService.ts` handles Firestore persistence, real-time synchronization, role-based access control, and authentication.
- **Security Rules:** `/firestore.rules` enforces strict schema, ownership, and RBAC constraints, validated with `@firebase/eslint-plugin-security-rules`.
