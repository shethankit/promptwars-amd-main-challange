# Mental Wellness Tracker - Complete Architecture

## 1. Project Folder Structure

```
promptwars-amd-main-challange/
├── public/
│   ├── favicon.ico
│   └── manifest.json
│
├── src/
│   ├── app/                          # Next.js app directory
│   │   ├── layout.tsx                # Root layout with metadata + Firebase setup
│   │   ├── page.tsx                  # Home/Dashboard page (redirects to /dashboard if logged in)
│   │   ├── signup/
│   │   │   └── page.tsx              # User signup form (Firebase Auth)
│   │   ├── signin/
│   │   │   └── page.tsx              # User signin form (Firebase Auth)
│   │   ├── dashboard/
│   │   │   └── page.tsx              # Protected: Dashboard/Home (requires auth)
│   │   ├── entry/
│   │   │   ├── new/page.tsx          # Protected: New journal entry page
│   │   │   └── [id]/page.tsx         # Protected: View/edit entry detail
│   │   ├── trends/
│   │   │   └── page.tsx              # Protected: Trends & analytics view
│   │   ├── api/                      # API routes (NOT Firebase Functions - Next.js API routes)
│   │   │   ├── entries/
│   │   │   │   ├── route.ts          # GET/POST entries (protected)
│   │   │   │   └── [id]/route.ts     # GET/PUT/DELETE single entry (protected)
│   │   │   ├── analyze/route.ts      # POST analyze journal (protected, calls Gemini)
│   │   │   ├── trends/route.ts       # GET trends data (protected)
│   │   │   ├── auth/
│   │   │   │   ├── signup/route.ts   # POST signup (create Firebase user + Firestore doc)
│   │   │   │   ├── signin/route.ts   # POST signin (Firebase Auth)
│   │   │   │   └── signout/route.ts  # POST signout (clear session)
│   │   │   └── user/route.ts         # GET user profile (protected)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ProtectedLayout.tsx   # Wrapper for protected pages (checks auth)
│   │   ├── pages/
│   │   │   ├── DashboardView.tsx     # Dashboard logic
│   │   │   ├── JournalFormView.tsx   # New entry form
│   │   │   ├── EntryDetailView.tsx   # View/edit entry
│   │   │   ├── TrendView.tsx         # Trends & analytics
│   │   │   ├── SignupView.tsx        # Signup form logic
│   │   │   └── SigninView.tsx        # Signin form logic
│   │   ├── forms/
│   │   │   ├── JournalForm.tsx       # Journal textarea + submission
│   │   │   ├── MoodSelector.tsx      # Mood input (1-10 scale)
│   │   │   ├── SignupForm.tsx        # Email + password + exam type
│   │   │   ├── SigninForm.tsx        # Email + password
│   │   │   └── ExamTypeSelect.tsx    # Exam type selector (reusable)
│   │   ├── display/
│   │   │   ├── EntryCard.tsx         # List item for entry
│   │   │   ├── AnalysisResult.tsx    # Display AI analysis
│   │   │   ├── StressTriggerList.tsx # Formatted trigger list
│   │   │   ├── CopingStrategies.tsx  # Display strategies with icons
│   │   │   ├── MindfulnessExercise.tsx # Display & play exercise
│   │   │   ├── MotivationalMessage.tsx # Personalized motivation
│   │   │   ├── TrendChart.tsx        # Mood trend visualization
│   │   │   └── EmotionalPatterns.tsx # Pattern display
│   │   ├── common/
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── StatusMessage.tsx     # Accessible status with icon + text
│   │   │   └── EmptyState.tsx        # No entries placeholder
│   │   └── icons/
│   │       ├── MoodIcon.tsx          # Mood emoji/icon mapper
│   │       └── StatusIcon.tsx        # Success/error/loading icons
│   │
│   ├── lib/
│   │   ├── types.ts                  # All TypeScript interfaces
│   │   ├── validationSchemas.ts      # Zod schemas for inputs
│   │   ├── firebase/
│   │   │   ├── client.ts             # Firebase client init (auth + firestore)
│   │   │   ├── auth.ts               # Firebase Auth helpers (signup, signin, logout)
│   │   │   └── token.ts              # Get & manage Firebase ID tokens
│   │   ├── firestore/
│   │   │   ├── client.ts             # Firestore client init
│   │   │   ├── db.ts                 # Database operations (wrapped functions)
│   │   │   └── schema.ts             # Firestore document type definitions
│   │   ├── gemini/
│   │   │   ├── client.ts             # Gemini API client
│   │   │   ├── schema.ts             # Response type definitions
│   │   │   └── prompt.ts             # Prompt generation
│   │   ├── api/
│   │   │   ├── client.ts             # Frontend API client (fetch wrapper + auth header)
│   │   │   └── endpoints.ts          # API route constants
│   │   ├── utils/
│   │   │   ├── analytics.ts          # Transform entries → trends
│   │   │   ├── parser.ts             # Parse Gemini response JSON
│   │   │   ├── dateFormatter.ts      # Format dates for display
│   │   │   ├── constants.ts          # Magic values (mood scale, limits)
│   │   │   └── validators.ts         # Custom validation helpers
│   │   └── middleware/
│   │       └── auth.ts               # Backend: Verify Firebase ID token on API routes
│   │
│   ├── styles/
│   │   ├── globals.css               # Tailwind imports
│   │   └── variables.css             # CSS custom properties (theme)
│   │
│   └── hooks/
│       ├── useAuth.ts                # Authentication hook
│       ├── useEntries.ts             # Fetch/manage entries
│       ├── useAnalysis.ts            # Call analyze API
│       ├── useTrends.ts              # Fetch trends
│       └── useForm.ts                # Form state management
│
├── functions/                        # Firebase Cloud Functions (OPTIONAL: can use Next.js API routes instead)
│   ├── src/
│   │   └── index.ts                  # Function exports (if needed)
│   └── package.json
│
├── .env.local                        # Local env vars (never commit)
├── .env.example                      # Template for env vars
├── .gitignore
├── firebase.json                     # Firebase config
├── firestore.rules                   # Firestore security rules
├── jest.config.js                    # Jest configuration
├── next.config.js                    # Next.js configuration (output: 'export')
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── eslint.config.js
├── REQUIREMENTS.md
├── CLAUDE.md
└── ARCHITECTURE.md                   # This file

```

---

## 2. Firestore Data Model

### Collection Structure

```
firestore/
├── users/{userId}                    # User document
├── entries/{userId}/{entryId}        # Journal entries
└── analyses/{userId}/{entryId}       # Cached AI analysis results
```

### Document Schemas

#### `users/{userId}`
```typescript
{
  uid: string;                        // Firebase UID
  email: string;                      // User email
  displayName: string;                // User's name
  examType: 'NEET' | 'JEE' | 'CUET' | 'CAT' | 'GATE' | 'UPSC' | 'BOARD' | null;
  preferredTone: 'supportive' | 'motivational' | 'practical'; // AI tone preference
  createdAt: Timestamp;               // Account creation date
  updatedAt: Timestamp;               // Last profile update
  streakDays: number;                 // Consecutive days with entries
  totalEntries: number;               // Total journal entries (denormalized for quick access)
}
```

#### `entries/{userId}/{entryId}`
```typescript
{
  entryId: string;                    // Unique entry ID (auto-generated)
  userId: string;                     // Reference to user
  journalText: string;                // The journal content (required, 10-5000 chars)
  mood: number;                       // Mood rating 1-10 (required)
  stressLevel: number;                // Stress rating 1-10 (optional)
  examType: 'NEET' | 'JEE' | 'CUET' | 'CAT' | 'GATE' | 'UPSC' | 'BOARD' | null;
  tags: string[];                     // User-added tags (optional)
  createdAt: Timestamp;               // Entry date/time
  updatedAt: Timestamp;               // Last edit time
  hasAnalysis: boolean;               // Flag indicating if analysis exists (for quick lookup)
  wordCount: number;                  // Entry length (for analytics)
}
```

#### `analyses/{userId}/{entryId}`
```typescript
{
  entryId: string;                    // Reference to entry
  userId: string;                     // Reference to user
  stressTriggers: {
    trigger: string;                  // Identified trigger (e.g., "exam deadline anxiety")
    severity: 'low' | 'medium' | 'high';
    description: string;              // Brief explanation
  }[];
  emotionalPatterns: {
    pattern: string;                  // Pattern description
    frequency: 'occasional' | 'recurring' | 'persistent';
    context: string;                  // When/why it appears
  }[];
  copingStrategies: {
    strategy: string;                 // Coping technique name
    description: string;              // How to apply it
    timing: 'immediate' | 'daily' | 'weekly';
    effectiveness: string;            // Expected benefit
  }[];
  mindfulnessExercise: {
    name: string;                     // Exercise name (e.g., "Box Breathing")
    duration: number;                 // Duration in seconds (e.g., 300)
    instructions: string[];           // Step-by-step instructions
    difficulty: 'beginner' | 'intermediate' | 'advanced';
  };
  motivationalMessage: string;        // Personalized encouragement
  keyInsights: string[];              // 2-3 non-obvious patterns
  createdAt: Timestamp;               // Analysis timestamp
  modelUsed: string;                  // "gemini-2.0-flash" (for versioning)
}
```

### Firestore Indexes (Required)
```
Collection: entries
Composite Index:
  - userId (Ascending)
  - createdAt (Descending)

Collection: analyses
Composite Index:
  - userId (Ascending)
  - createdAt (Descending)
```

### Security Rules
```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    match /entries/{userId}/{document=**} {
      allow read, write: if request.auth.uid == userId;
    }
    
    match /analyses/{userId}/{document=**} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

---

## 3. Firebase Authentication Architecture

### Overview
Firebase Authentication handles user signup, signin, and session management. All authenticated requests to protected APIs include a Firebase ID token in the Authorization header.

### Authentication Flow

#### Signup Flow
```
User enters email, password, exam type
  ↓
SignupForm validates with Zod
  ↓
POST /api/auth/signup
  ↓
Backend:
  1. Create Firebase user: auth.createUser(email, password)
  2. Get ID token from Firebase
  3. Create Firestore doc: users/{uid} with profile data
  4. Return ID token to frontend (session cookie via httpOnly)
  ↓
Frontend: Save token, redirect to /dashboard
```

#### Signin Flow
```
User enters email, password
  ↓
SigninForm validates with Zod
  ↓
POST /api/auth/signin
  ↓
Backend:
  1. Verify credentials with Firebase (signInWithEmailAndPassword)
  2. Get ID token
  3. Return token (set httpOnly cookie)
  ↓
Frontend: Save token, redirect to /dashboard
```

#### Session Management
```
Frontend:
  - useAuth hook listens to Firebase auth state changes
  - If user logged in → store token in secure httpOnly cookie
  - If user logged out → clear cookie, redirect to /signin

Protected Routes:
  - Check auth state before rendering (useAuth)
  - Redirect to /signin if not authenticated

API Routes:
  - Middleware verifies ID token from cookie
  - Attach user UID to request
  - Return 401 if token invalid/expired
```

#### Logout Flow
```
User clicks logout
  ↓
Frontend: Call POST /api/auth/signout
  ↓
Backend:
  1. Clear httpOnly cookie
  2. Optional: Revoke token
  ↓
Frontend: useAuth detects logout, redirect to /signin
```

### Environment Variables (Firebase Config)
```env
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

# Server-side only (for Firebase Admin SDK)
FIREBASE_ADMIN_SDK_KEY=xxx  # JSON string of service account key
```

### Firebase Library Files

#### `lib/firebase/client.ts`
```typescript
// Initialize Firebase client (used on frontend)
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export const firebaseApp = initializeApp({...config});
export const firebaseAuth = getAuth(firebaseApp);
export const firebaseDb = getFirestore(firebaseApp);
```

#### `lib/firebase/auth.ts` (Frontend)
```typescript
// Firebase Auth helpers
export async function signupUser(email: string, password: string, displayName: string, examType: string) {
  // Call API route /api/auth/signup
  // Return { uid, token }
}

export async function signinUser(email: string, password: string) {
  // Call API route /api/auth/signin
  // Return { uid, token }
}

export async function signoutUser() {
  // Call API route /api/auth/signout
}

export function onAuthStateChanged(callback) {
  // Listen to Firebase auth state changes
  // Call callback with user or null
}
```

#### `lib/firebase/token.ts`
```typescript
// Get and manage ID tokens
export async function getIdToken(): Promise<string> {
  // Get current user's ID token
  // Refresh if needed
}

export async function attachAuthHeader(init: RequestInit): Promise<RequestInit> {
  // Add Authorization: Bearer <token> to request
  const token = await getIdToken();
  return {
    ...init,
    headers: {
      ...init.headers,
      'Authorization': `Bearer ${token}`
    }
  };
}
```

#### `lib/middleware/auth.ts` (Backend - Next.js API Routes)
```typescript
// Verify Firebase ID token on protected API routes
import { auth as adminAuth } from 'firebase-admin/auth';

export async function verifyIdToken(token: string): Promise<string | null> {
  // Verify token with Firebase Admin SDK
  // Return uid if valid, null if invalid
}

export async function protectedRoute(req: NextApiRequest): Promise<string> {
  // Extract token from Authorization header
  // Verify with verifyIdToken
  // Return uid or throw 401 error
}
```

### API Routes for Auth

#### `POST /api/auth/signup`
```typescript
Request Body:
{
  email: string;      // Zod: email format
  password: string;   // Zod: min 6 chars
  displayName: string; // Zod: 2-50 chars
  examType: string;   // Zod: one of exam types
}

Response (Success):
{
  success: true;
  data: {
    uid: string;
    email: string;
    displayName: string;
  };
}

Response (Error):
{
  success: false;
  error: "Email already in use" | "Invalid email" | etc
}

Status Codes:
- 201: User created
- 400: Validation error or user already exists
- 500: Firebase error
```

#### `POST /api/auth/signin`
```typescript
Request Body:
{
  email: string;      // Zod: email format
  password: string;   // Zod: non-empty
}

Response (Success):
{
  success: true;
  data: {
    uid: string;
    email: string;
    displayName: string;
  };
}

Response (Error):
{
  success: false;
  error: "Invalid credentials" | "User not found" | etc
}

Status Codes:
- 200: Signin success
- 400: Invalid credentials
- 500: Firebase error
```

#### `POST /api/auth/signout`
```typescript
Response (Success):
{
  success: true;
}

Status Codes:
- 200: Success
- 500: Error
```

#### `GET /api/auth/me` (Get Current User)
```typescript
Headers: Authorization: Bearer <token>

Response (Success):
{
  success: true;
  data: {
    uid: string;
    email: string;
    displayName: string;
    examType: string;
  };
}

Status Codes:
- 200: Success
- 401: Unauthorized
```

### Protected Routes (Frontend)
```typescript
// /dashboard - requires auth
// /entry/new - requires auth
// /entry/[id] - requires auth
// /trends - requires auth

// Public routes
// / - home (redirects to /dashboard if logged in)
// /signup - signup form
// /signin - signin form
```

### Validation Schemas (Zod)

```typescript
// lib/validationSchemas.ts

export const signupSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be 6+ chars'),
  displayName: z.string().min(2).max(50),
  examType: z.enum(['NEET', 'JEE', 'CUET', 'CAT', 'GATE', 'UPSC', 'BOARD'])
});

export const signinSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password required')
});
```

### Security Considerations

1. **HttpOnly Cookies**
   - ID token stored in httpOnly cookie (not accessible to JS)
   - Cookie sent automatically on API requests
   - Prevents XSS attacks

2. **CSRF Protection**
   - Implement SameSite=Strict on cookies
   - Or use CSRF token in form data

3. **Token Refresh**
   - Firebase auto-refreshes tokens when expired
   - Frontend only makes new requests with valid tokens

4. **Password Requirements**
   - Min 6 chars (Firebase enforces)
   - Consider email verification (future feature)

5. **No Secrets in Frontend**
   - Firebase config is public (prefixed with NEXT_PUBLIC_)
   - API keys are restricted to web domain

### User Data Creation Flow

```
User signs up with email, password, examType
  ↓
API route /api/auth/signup:
  1. Create Firebase user: createUserWithEmailAndPassword()
  2. Get uid from Firebase
  3. Create Firestore doc: users/{uid}
     {
       uid: uid,
       email: email,
       displayName: displayName,
       examType: examType,
       createdAt: now,
       updatedAt: now,
       streakDays: 0,
       totalEntries: 0
     }
  ↓
Return uid + token to frontend
  ↓
Frontend stores token in cookie, redirects to /dashboard
```

---

## 4. API Contract (Next.js API Routes - Protected Endpoints)

### Endpoint: `POST /api/analyze`
**Purpose:** Analyze journal entry with Gemini and cache results

**Request Body:**
```typescript
{
  entryId: string;                    // Entry ID to analyze
  journalText: string;                // Journal content (10-5000 chars)
  mood: number;                       // 1-10
  stressLevel?: number;               // Optional 1-10
  examType?: string;                  // Optional exam type
}
```

**Response (Success):**
```typescript
{
  success: true;
  data: {
    stressTriggers: [
      { trigger: string, severity: 'low'|'medium'|'high', description: string }
    ];
    emotionalPatterns: [
      { pattern: string, frequency: 'occasional'|'recurring'|'persistent', context: string }
    ];
    copingStrategies: [
      { strategy: string, description: string, timing: 'immediate'|'daily'|'weekly', effectiveness: string }
    ];
    mindfulnessExercise: {
      name: string;
      duration: number;
      instructions: string[];
      difficulty: 'beginner'|'intermediate'|'advanced';
    };
    motivationalMessage: string;
    keyInsights: string[];
  };
}
```

**Response (Error):**
```typescript
{
  success: false;
  error: string;  // User-friendly error message
  code?: string;  // Error code (e.g., 'INVALID_INPUT', 'GEMINI_API_ERROR')
}
```

**Status Codes:**
- 200: Success
- 400: Validation error (invalid input)
- 401: Unauthorized
- 500: Server error (Gemini API issue, etc.)

---

### Endpoint: `POST /api/entries`
**Purpose:** Create new journal entry

**Request Body:**
```typescript
{
  journalText: string;        // Required, 10-5000 chars
  mood: number;               // Required, 1-10
  stressLevel?: number;       // Optional, 1-10
  examType?: string;          // Optional
  tags?: string[];            // Optional
}
```

**Response (Success):**
```typescript
{
  success: true;
  data: {
    entryId: string;
    userId: string;
    journalText: string;
    mood: number;
    stressLevel?: number;
    createdAt: string;        // ISO timestamp
  };
}
```

**Status Codes:**
- 201: Created
- 400: Validation error
- 401: Unauthorized
- 500: Server error

---

### Endpoint: `GET /api/entries`
**Purpose:** Get user's journal entries with pagination

**Query Params:**
```typescript
{
  limit?: number;             // Default: 10, Max: 50
  offset?: number;            // Default: 0
  sort?: 'newest' | 'oldest'; // Default: 'newest'
}
```

**Response (Success):**
```typescript
{
  success: true;
  data: {
    entries: [
      {
        entryId: string;
        journalText: string;
        mood: number;
        stressLevel?: number;
        createdAt: string;
        updatedAt: string;
        wordCount: number;
        hasAnalysis: boolean;
      }
    ];
    totalCount: number;
    limit: number;
    offset: number;
  };
}
```

---

### Endpoint: `GET /api/entries/{entryId}`
**Purpose:** Get single entry with analysis (if exists)

**Response (Success):**
```typescript
{
  success: true;
  data: {
    entry: { /* Entry document */ };
    analysis?: { /* Analysis document if exists */ };
  };
}
```

---

### Endpoint: `PUT /api/entries/{entryId}`
**Purpose:** Update journal entry

**Request Body:**
```typescript
{
  journalText?: string;
  mood?: number;
  stressLevel?: number;
  tags?: string[];
}
```

**Response:** Updated entry document

---

### Endpoint: `DELETE /api/entries/{entryId}`
**Purpose:** Delete journal entry and its analysis

**Response:**
```typescript
{
  success: true;
  message: "Entry deleted";
}
```

---

### Endpoint: `GET /api/trends`
**Purpose:** Get aggregated mood and stress trends (last 7, 14, 30 days)

**Query Params:**
```typescript
{
  days?: 7 | 14 | 30;         // Default: 7
}
```

**Response (Success):**
```typescript
{
  success: true;
  data: {
    period: number;           // Days covered
    moodTrend: {
      daily: [
        { date: string; mood: number; entryCount: number }
      ];
      average: number;
      min: number;
      max: number;
    };
    stressTrend: {
      daily: [
        { date: string; stress: number }
      ];
      average: number;
    };
    topTriggers: [
      { trigger: string; frequency: number }
    ];
    topPatterns: [
      { pattern: string; frequency: number }
    ];
    entryFrequency: {
      daysWithEntries: number;
      totalEntries: number;
      averageEntriesPerDay: number;
    };
  };
}
```

---

## 5. Gemini API Request & Response Schema

### Gemini Request Format
```typescript
const request = {
  contents: [
    {
      role: "user",
      parts: [
        {
          text: `[Structured prompt - see below]`
        }
      ]
    }
  ],
  generationConfig: {
    responseMimeType: "application/json",
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 2048
  },
  systemInstruction: {
    role: "user",
    parts: [
      {
        text: `[System prompt]`
      }
    ]
  }
};
```

### Gemini Response Schema (Guaranteed JSON)
```typescript
{
  stressTriggers: [
    {
      trigger: string;            // e.g., "Exam date approaching"
      severity: "low" | "medium" | "high";
      description: string;        // Why this is a trigger
    }
  ];
  emotionalPatterns: [
    {
      pattern: string;            // e.g., "Procrastination cycle"
      frequency: "occasional" | "recurring" | "persistent";
      context: string;            // When/where it manifests
    }
  ];
  copingStrategies: [
    {
      strategy: string;           // e.g., "Time-blocking technique"
      description: string;        // How to use it
      timing: "immediate" | "daily" | "weekly";
      effectiveness: string;      // Expected benefit
    }
  ];
  mindfulnessExercise: {
    name: string;                // e.g., "4-7-8 Breathing"
    duration: number;            // Seconds (e.g., 300)
    instructions: [              // Step-by-step
      "Step 1...",
      "Step 2..."
    ];
    difficulty: "beginner" | "intermediate" | "advanced";
  };
  motivationalMessage: string;   // Personalized encouragement
  keyInsights: [                 // 2-3 non-obvious patterns
    "Insight 1",
    "Insight 2"
  ];
}
```

### Prompt Structure (for Gemini)
The prompt will be:
1. **System instruction** → Define role as wellness companion, guidelines
2. **User message** → Journal text + metadata (mood, exam type)
3. **Structure requirement** → "Respond with ONLY valid JSON matching schema above"
4. **Context** → "Student preparing for [exam], current mood: [mood]/10"

---

## 6. React Components & Responsibilities

### Layout Components
| Component | Single Responsibility |
|-----------|----------------------|
| `Header.tsx` | Display app title, user info, logout button |
| `Sidebar.tsx` | Navigation (Dashboard, New Entry, Trends); mobile toggle; hidden if not authenticated |
| `Footer.tsx` | Copyright, links (optional) |
| `ProtectedLayout.tsx` | Wrapper for protected pages; checks auth state, redirects to /signin if not authenticated |

### Page View Components (Contain business logic)
| Component | Single Responsibility |
|-----------|----------------------|
| `DashboardView.tsx` | Load & display entries list, initiate edit/delete |
| `JournalFormView.tsx` | Render form, handle submission, show analysis results |
| `EntryDetailView.tsx` | Load single entry, allow edit, display analysis |
| `TrendView.tsx` | Fetch trends, pass to chart component |
| `SignupView.tsx` | Render signup form, handle Firebase signup, redirect to dashboard |
| `SigninView.tsx` | Render signin form, handle Firebase signin, redirect to dashboard |

### Form Components
| Component | Single Responsibility |
|-----------|----------------------|
| `JournalForm.tsx` | Textarea for journal + submit button; form state only |
| `MoodSelector.tsx` | Mood input (1-10 scale); emit value only |

### Display Components
| Component | Single Responsibility |
|-----------|----------------------|
| `EntryCard.tsx` | Display single entry preview (date, mood, excerpt) |
| `AnalysisResult.tsx` | Container for analysis display (delegates to child components) |
| `StressTriggerList.tsx` | Display triggers with severity badges |
| `CopingStrategies.tsx` | Display strategies with icons/descriptions |
| `MindfulnessExercise.tsx` | Display exercise with play/expand functionality |
| `MotivationalMessage.tsx` | Display motivational text with styling |
| `TrendChart.tsx` | Render mood trend chart (receives data as prop) |
| `EmotionalPatterns.tsx` | Display pattern cards |

### Common/Utility Components
| Component | Single Responsibility |
|-----------|----------------------|
| `LoadingSpinner.tsx` | Show loading state with animation |
| `ErrorBoundary.tsx` | Catch React errors, display fallback UI |
| `StatusMessage.tsx` | Show success/error/info with icon + aria-live |
| `EmptyState.tsx` | Display when no entries exist |

### Icon Components
| Component | Single Responsibility |
|-----------|----------------------|
| `MoodIcon.tsx` | Map mood number (1-10) to emoji/icon |
| `StatusIcon.tsx` | Map status ('success'/'error'/'loading') to icon |

**Component Total: 26 components**

---

## 7. Utility Modules & Responsibilities

### Type Definitions & Schemas

| Module | Responsibility |
|--------|-----------------|
| `lib/types.ts` | All TypeScript interfaces (Entry, Analysis, User, API responses, Auth types, etc.) |
| `lib/validationSchemas.ts` | Zod schemas for: signup, signin, journal input, mood, Gemini response |
| `lib/firestore/schema.ts` | Firestore document types (User, Entry, Analysis documents) |
| `lib/gemini/schema.ts` | Gemini response type definitions |

### Firebase & Authentication

| Module | Responsibility |
|--------|-----------------|
| `lib/firebase/client.ts` | Initialize Firebase client (auth + firestore) |
| `lib/firebase/auth.ts` | Frontend auth helpers: signupUser, signinUser, signoutUser |
| `lib/firebase/token.ts` | Get & manage Firebase ID tokens, attach to requests |
| `lib/middleware/auth.ts` | Backend: Verify Firebase ID token on protected API routes |

### Core Utilities

| Module | Responsibility |
|--------|-----------------|
| `lib/firestore/client.ts` | Initialize Firestore client (use firebase/client) |
| `lib/firestore/db.ts` | Wrapped Firestore operations: addEntry, getEntries, deleteEntry, etc. |
| `lib/gemini/client.ts` | Initialize Gemini client, call API |
| `lib/gemini/prompt.ts` | Generate structured prompts for Gemini |
| `lib/api/client.ts` | Frontend fetch wrapper (with auth header, error handling) |
| `lib/api/endpoints.ts` | API route constants (BASE_URL, routes) |
| `lib/utils/constants.ts` | Magic values: MOOD_SCALE, TEXT_LIMITS, CACHE_TTL, EXAM_TYPES |
| `lib/utils/parser.ts` | Parse Gemini JSON response, validate, extract data |
| `lib/utils/analytics.ts` | Transform entries array → trend data |
| `lib/utils/dateFormatter.ts` | Format Date → readable string |
| `lib/utils/validators.ts` | Custom validators (email format, mood range, text length) |

### React Hooks

| Hook | Responsibility |
|------|-----------------|
| `useAuth.ts` | Firebase auth state (user, loading, isAuthenticated, signout) |
| `useSignup.ts` | Handle signup form submission & Firebase signup |
| `useSignin.ts` | Handle signin form submission & Firebase signin |
| `useEntries.ts` | Fetch user's entries, handle loading/error states |
| `useAnalysis.ts` | Call analyze API, track loading/error |
| `useTrends.ts` | Fetch trends data with caching |
| `useForm.ts` | Generic form state (values, errors, touched, onChange, onSubmit) |

**Total Utility Modules: 21**
**Total Hooks: 7**

---

## 8. Environment Variables

### `.env.local` (Never commit)
```env
# Firebase Client Config (Public - safe to expose)
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx

# Firebase Admin SDK (Server-side only - for token verification)
FIREBASE_ADMIN_SDK_KEY=xxx  # JSON string of Firebase service account key

# Gemini API (Server-side only)
GEMINI_API_KEY=xxx

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

**Critical Rules:**
- Only `NEXT_PUBLIC_*` vars appear in frontend
- `FIREBASE_ADMIN_SDK_KEY` and `GEMINI_API_KEY` stay backend-only
- Never expose `FIREBASE_ADMIN_SDK_KEY` in browser code
- Use `lib/firebase/client.ts` (not Admin SDK) in frontend
- Use Firebase Admin SDK only in `/api` routes

---

## 9. Data Flow Diagrams

### Create Entry & Analyze Flow
```
User Input (Frontend)
  ↓
JournalFormView validates with Zod
  ↓
POST /api/entries → Backend (Next.js API route)
  ↓
1. Validate with Zod
2. Store in Firestore (entries/{userId}/{entryId})
3. Call POST /api/analyze
  ↓
  → Call Gemini API with structured prompt (responseMimeType: "application/json")
  ↓
  → Parse response with parser.ts + validate with Zod
  ↓
  → Cache in Firestore (analyses/{userId}/{entryId})
  ↓
Return analysis to frontend
  ↓
AnalysisResult component displays results
```

### Dashboard Load Flow
```
DashboardView mounts
  ↓
useEntries hook calls GET /api/entries
  ↓
Backend queries Firestore (entries/{userId}, ordered by createdAt DESC)
  ↓
Return paginated entries
  ↓
Frontend renders EntryCard list
  ↓
User clicks entry → navigate to /entry/{id}
  ↓
EntryDetailView loads entry + analysis (if exists)
```

### Trends Load Flow
```
TrendView mounts
  ↓
useTrends hook calls GET /api/trends?days=7
  ↓
Backend queries all user entries (last 7 days)
  ↓
analytics.ts transforms data:
  - Group by day
  - Calculate daily averages
  - Extract top triggers/patterns
  ↓
Return trend data
  ↓
TrendChart renders chart
```

---

## 10. Key Architectural Decisions

### Why Next.js API Routes (not separate Firebase Functions)?
- **Simpler deployment:** Single codebase, single deploy
- **Better TypeScript support:** Unified type system
- **Lower cold start latency:** API routes are warm
- **Easier debugging:** No separate function directory

### Why Gemini 2.0 Flash with `responseMimeType: "application/json"`?
- **Guaranteed JSON output:** No parsing errors
- **Faster inference:** Flash model is optimized
- **Cheaper:** Lower token cost than Pro
- **Predictable schema:** We control the structure

### Why Cache in Firestore?
- **Avoid re-analysis:** Same entry analyzed once, cached forever
- **Fast retrieval:** No Gemini latency on second load
- **Cost savings:** Minimize Gemini API calls (per efficiency scoring)
- **Scalability:** Database queries cheaper than AI calls at scale

### Why Firestore (not PostgreSQL)?
- **Firebase ecosystem:** Auth, Hosting, Functions all integrated
- **No infra management:** Scales automatically
- **Real-time capable:** Future feature (live updates)
- **Good for MVP:** Can migrate later if needed

### Why Zod Validation?
- **Type inference:** Schemas generate TypeScript types
- **Runtime safety:** Catch bad data before processing
- **Clear errors:** User-friendly validation messages
- **Composable:** Reuse schemas across components

### Why Firebase Authentication?
- **Built-in security:** Firebase handles password hashing, token generation
- **No session management:** Firebase handles token refresh automatically
- **httpOnly cookies:** Prevents XSS attacks (tokens never accessible to JS)
- **Firestore integration:** Same SDK, unified auth + database
- **Admin SDK:** Verify tokens server-side easily
- **Scalable:** No auth server to manage
- **GDPR-friendly:** Firebase Auth supports user data deletion

---

## 11. Testing Strategy (Overview)

### Unit Test Locations
- `lib/utils/analytics.ts` → Test trend calculation logic
- `lib/utils/parser.ts` → Test Gemini response parsing
- `lib/utils/validators.ts` → Test custom validators
- `lib/gemini/prompt.ts` → Test prompt generation

### Integration Test Locations
- `app/api/entries/route.ts` → Create entry, verify Firestore write
- `app/api/analyze/route.ts` → End-to-end: entry → Gemini → cache

### Component Tests (Optional/Low Priority)
- `components/forms/JournalForm.tsx` → Input validation
- `components/display/AnalysisResult.tsx` → Render with sample data

---

## 12. Deployment Architecture

### Frontend
```
Next.js (static export: output: 'export')
  ↓
Build → dist/ folder
  ↓
Firebase Hosting (serves static files)
```

### Backend
```
Next.js API routes (dynamic routes)
  ↓
Deployed on Firebase Hosting (with serverless functions)
  OR
Google Cloud Run (if needed)
```

### Database
```
Firestore (Multi-region, auto-scaling)
```

### External APIs
```
Gemini API (Google Cloud)
Firebase Auth (Google Cloud)
```

---

## Summary: Architecture Complete ✓

**What we've defined:**
- ✅ **Firebase Authentication** (signup, signin, session management via httpOnly cookies)
- ✅ 25+ React components with single responsibilities (added: SignupView, SigninView, SignupForm, SigninForm, ExamTypeSelect, ProtectedLayout)
- ✅ 21 utility modules (added: lib/firebase/client.ts, lib/firebase/auth.ts, lib/firebase/token.ts)
- ✅ 10 API endpoints (added: /api/auth/signup, /api/auth/signin, /api/auth/signout, /api/auth/me, /api/user)
- ✅ Firestore data model (3 collections with user profiles + auth integration)
- ✅ Gemini response schema (JSON guaranteed)
- ✅ Data flow diagrams (signup, signin, entry creation, dashboard, trends)
- ✅ Environment variables (Firebase config + server-side credentials)
- ✅ Key architectural decisions (why this stack)
- ✅ Testing strategy overview
- ✅ Deployment architecture

**Ready to code:** We can now write implementation code with confidence that:
- All component boundaries are clear
- Data flows are unambiguous (including auth flows)
- TypeScript types are pre-defined
- API contracts are locked
- Firebase Auth fully integrated
- Protected routes & middleware defined
- No surprises during implementation

