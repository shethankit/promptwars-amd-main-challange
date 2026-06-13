# PromptWars Master Playbook

Reusable prompt sequence for any PromptWars challenge.  
Based on learnings from the AMD Warmup Challenge (final score: **95.3/100**).

---

## Warmup Score Reference

| Criterion | Score | Impact | Gap |
|-----------|-------|--------|-----|
| Code Quality | 86 | 🔴 High | −14 |
| Problem Statement Alignment | 99 | 🔴 High | −1 |
| Security | 98 | 🟡 Medium | −2 |
| Efficiency | 100 | 🟡 Medium | ✅ |
| Testing | 95 | ⚪ Low | −5 |
| Accessibility | 96 | ⚪ Low | −4 |

**Code Quality is the highest-risk criterion — bake it in from day one, not as an afterthought.**

---

## Key Learnings from Warmup

- Dynamic routes (`/plan/[id]`) break `output: 'export'` — use query params (`/plan?id=`) instead
- Firebase Functions emulator reads from `functions/.env`, not root `.env.local`
- `import cors from 'cors'` not `import * as cors` (TypeScript CommonJS issue)
- Firebase Hosting port 5000 is often taken locally — use 5002
- Gemini `responseMimeType: "application/json"` eliminates all freeform parsing risk
- A single Gemini call for the full plan (meals + groceries + substitutions + budget) = perfect Efficiency score
- Store result in Firestore immediately — re-reads never call Gemini again
- `functions.config().gemini.api_key` for production + `process.env.GEMINI_API_KEY` for local emulator

---

## Confirmed Stack (reuse for all challenges)

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js (TypeScript, `output: 'export'`) |
| Styling | Tailwind CSS |
| Hosting | Firebase Hosting |
| Middleware | Firebase Functions (Node.js/TypeScript) |
| Database | Firestore |
| AI | Gemini 2.0 Flash (`responseMimeType: "application/json"`) |
| Validation | Zod |
| Testing | Jest + ts-jest |

---

## Prompt Sequence

Run these prompts in order. Each one builds on the previous.

---

### PROMPT 1 — Problem Analysis & Requirements

```
I am participating in PromptWars by Google for Developers.
Analyze this problem statement image and create two files:

1. REQUIREMENTS.md — with:
   - Problem statement summary
   - All required features (core + implied)
   - User input parameters
   - Expected outputs
   - User flow diagram
   - Success criteria

2. CLAUDE.md — starting with this exact evaluation criteria section
   (this is how our submission will be scored, HIGH IMPACT items must
   be prioritized first):

   ## Evaluation Criteria (PromptWars AI Scoring)

   ### HIGH IMPACT
   - Code Quality (86/100 in warmup — biggest risk): Clean, readable,
     well-structured. Functions under 25 lines. Single responsibility.
     Explicit TypeScript return types everywhere. Named constants for
     magic values. Zero dead code or TODOs. Consistent error handling pattern.
   - Problem Statement Alignment (99/100 in warmup): ALL listed features
     must be fully functional. No partial implementations.

   ### MEDIUM IMPACT
   - Security (98/100 in warmup): API keys only in server-side env.
     Input validation + sanitization on all user inputs. Zod schema
     validation. No sensitive data in logs. Proper CORS config.
   - Efficiency (100/100 in warmup): Minimize API calls. Cache results
     in Firestore. Single AI call per user action. Debounce inputs.

   ### LOW IMPACT (tiebreakers — don't leave points on the table)
   - Testing (95/100 in warmup): Unit tests for all business logic.
     Integration test for main flow. >80% coverage on core modules.
   - Accessibility (96/100 in warmup): Every input has <label htmlFor>.
     Fieldsets for checkbox groups. Status messages use role="status"
     aria-live="polite". Color + icon for status (never color alone).
     Full keyboard navigation. Semantic HTML throughout.

[ATTACH PROBLEM STATEMENT IMAGE]
```

---

### PROMPT 2 — Stack & Architecture Decision

```
Based on REQUIREMENTS.md, confirm our tech stack and define the full
architecture before writing any code.

Stack (pre-decided):
- Frontend: Next.js (TypeScript, static export via output:'export')
- Hosting: Firebase Hosting
- Middleware: Firebase Functions (Node.js/TypeScript)
- Database: Firestore
- AI: Gemini 2.0 Flash with responseMimeType:"application/json"
- Styling: Tailwind CSS
- Validation: Zod
- Testing: Jest + ts-jest

Define and output:
1. Full project folder structure
2. Firestore data model (exact document schema with field types)
3. Firebase Function API contract (endpoint, request body, response shape)
4. Gemini response JSON schema (what we will instruct Gemini to return)
5. List of all React components needed with their single responsibility
6. List of all utility modules needed (types.ts, parser.ts, etc.)

Do not write any code yet. Only architecture.
```

---

### PROMPT 3 — Project Scaffold

```
Scaffold the project with all quality, security, and testing
infrastructure in place from day one.

Run these in order:

1. npx create-next-app@latest . --typescript --tailwind --eslint
   --app --no-src-dir --import-alias "@/*" --yes
   IMPORTANT: if the directory has existing files (README, CLAUDE.md etc),
   move them to /tmp first, scaffold, then restore them — create-next-app
   refuses to run in a non-empty directory.

2. Install root deps: firebase

3. Create functions/ directory with:
   - package.json (scripts: build→tsc, test→jest; deps: firebase-admin,
     firebase-functions, @google/generative-ai, cors, zod;
     devDeps: @types/cors, @types/node, jest, ts-jest, @types/jest, typescript)
   - tsconfig.json (strict:true, target:es2020, module:commonjs,
     esModuleInterop:true, outDir:lib)
   - .env (GEMINI_API_KEY=placeholder — for local emulator, gitignored)

4. Create config files:
   - next.config.ts: output:'export', images:{unoptimized:true}
   - firebase.json: Hosting public→out/, Functions rewrite /api/**,
     emulator ports: functions:5001, firestore:8080, hosting:5002
     (NOT 5000 — commonly taken), ui:{enabled:true, port:4000}
   - .firebaserc with project ID
   - firestore.rules: mealPlans allow read:true, allow write:false
   - firestore.indexes.json: empty {indexes:[],fieldOverrides:[]}
   - .env.local with all NEXT_PUBLIC_FIREBASE_* placeholders
     + GEMINI_API_KEY=placeholder (never committed)

5. Update .gitignore to include:
   functions/lib/, functions/.env, functions/.env.*,
   .firebase/, firebase-debug.log, firestore-debug.log,
   functions-debug.log, hosting-debug.log, ui-debug.log,
   /out/, /coverage, functions/coverage

6. Create lib/types.ts with ALL TypeScript interfaces for the
   full data model defined in the architecture step.

Verify: npm run dev starts clean on localhost:3000.
Verify: cd functions && npm install succeeds.
```

---

### PROMPT 4 — Firebase Functions / AI Layer

```
Build the Firebase Functions layer. Strict code quality enforced from the start.

Rules for every file in this phase:
- Every function has explicit TypeScript return types
- No function longer than 25 lines — extract named helpers
- All magic values as named constants at top of file or in constants.ts
- Consistent error handling: typed catch blocks only, no silent catch {}
- Import cors as: import cors from 'cors' (NOT import * as cors)

Build these files in order:

1. functions/src/constants.ts
   All magic values: MAX_INPUT_LENGTH, MIN_BUDGET, GEMINI_MODEL,
   RETRY_LIMIT, budget split ratios, allowed enum values, etc.

2. functions/src/types.ts
   Mirror of lib/types.ts (all shared interfaces for the Functions layer).

3. functions/src/gemini.ts
   - Model: gemini-2.0-flash, responseMimeType: "application/json"
   - Single prompt call returns the ENTIRE plan (all sections at once)
   - One retry on JSON parse failure, then throw
   - System prompt defines exact JSON schema Gemini must return
   - Explicit return type: Promise<GeneratedPlan>

4. functions/src/parser.ts
   - Zod schema matching the Gemini output shape exactly
   - parsePlan(raw: unknown): GeneratedPlan
   - Throws descriptive error if schema fails — never silently returns null

5. functions/src/budget.ts
   - Pure functions only (no side effects, no I/O)
   - evaluateBudget(): recalculates total from grocery list, detects overage
   - All split ratios read from constants.ts

6. functions/src/index.ts
   - validateInput() as a separate named function (not inline)
   - GEMINI_API_KEY: process.env.GEMINI_API_KEY ||
     (functions.config().gemini && functions.config().gemini.api_key)
   - Writes to Firestore only after successful plan generation
   - Returns { planId, plan }
   - Error responses: generic user-facing message, detailed server-side log only

7. functions/src/__tests__/parser.test.ts
   - Valid plan accepted
   - Each required field missing → throws
   - Negative costs → throws
   - Null / non-object input → throws
   - Empty arrays for optional list fields → valid

8. functions/src/__tests__/budget.test.ts
   - Within budget → withinBudget: true
   - Over budget → withinBudget: false, overage tip prepended
   - Empty grocery list → falls back to AI estimate
   - Budget exactly at limit → withinBudget: true
   - Per-meal split ratios correct

Run: cd functions && npm test — all tests must pass before continuing.
```

---

### PROMPT 5 — Next.js Frontend

```
Build the Next.js frontend. Accessibility and code quality enforced
in every component from the start.

ACCESSIBILITY RULES (non-negotiable in every component):
- Every <input>, <select>, <textarea> has id + <label htmlFor="id">
- Checkbox/radio groups use <fieldset><legend>
- Error messages: role="alert"
- Success/loading states: role="status" aria-live="polite"
- Status badges: icon + text always — never color alone
- Semantic HTML: <main>, <header>, <section aria-label="">,
  <ul>/<li> for lists, <table> for tabular data
- Icon-only elements: aria-hidden="true" on the icon span
- No <a href="/"> for internal navigation — use Next.js <Link>
- Loading states: aria-busy="true" on the relevant container
- Focus rings: never suppress outline without a visible replacement

CODE QUALITY RULES (non-negotiable):
- No component longer than 80 lines — extract sub-components
- No fetch/API calls inside components — use lib/api.ts
- Props interfaces defined above each component
- No magic strings — use constants

Build in this order:

1. lib/firebase.ts
   Firebase client SDK init using singleton pattern with getApps().

2. lib/api.ts
   generateMealPlan(input: UserInput): Promise<{planId:string, plan:GeneratedPlan}>
   - Handles dev (localhost:5001) vs production URL via NODE_ENV
   - Throws typed errors with user-readable messages
   - This is the ONLY place fetch() is called in the frontend

3. app/components/InputForm.tsx
   All user input fields with full accessibility.
   Controlled inputs, aria-busy on submit button during loading.

4. app/components/MealPlanCard.tsx
   Single meal display (name, prep/cook time, ingredients, instructions).
   Use <article>, <ul><li> for ingredients, aria-hidden on icons.

5. app/components/GroceryList.tsx
   Grouped by category. Checkboxes to mark items on hand.
   id+htmlFor on every checkbox, aria-label="Mark X as on hand".

6. app/components/BudgetSummary.tsx
   Status badge with role="status" aria-live="polite" + icon + text.
   Cost breakdown as <table> with <thead><tbody><th scope="col">.
   Savings tips as <ul>.

7. app/components/SubstitutionList.tsx
   Accordion. Each toggle button has aria-expanded + aria-controls.

8. app/page.tsx
   Orchestration only — no business logic, no fetch() calls.
   Calls lib/api.ts. Two states: form / results.
   Error: role="alert". Share button: aria-live="polite" for copied state.

9. app/plan/page.tsx
   IMPORTANT: use useSearchParams() for ?id= param — NOT a dynamic
   route segment. Dynamic routes break static export.
   Wrap in <Suspense> (required when using useSearchParams).
   Client-side Firestore fetch via Firebase client SDK.
   Reuse the same result components — no duplication.

Run: npm run lint — must be 0 errors before continuing.
```

---

### PROMPT 6 — Security Audit

```
Perform a full security audit and fix every issue found.

Check each item:

1. API key exposure:
   - GEMINI_API_KEY must exist ONLY in functions/.env and
     functions.config() — never in any NEXT_PUBLIC_ variable
   - Grep all source files for any hardcoded key patterns
   - Confirm .gitignore covers .env*, functions/.env, functions/.env.*

2. Input validation in functions/src/index.ts:
   - All strings: trimmed, max length enforced via named constant
   - All numbers: isNaN check + explicit min/max range
   - Arrays: each element validated against a string allowlist
   - Reject payloads missing required fields with a 400 response

3. Output safety:
   - Gemini response always goes through Zod parser before any use
   - Parsed data is never used in eval() or dangerouslySetInnerHTML

4. Firestore rules (firestore.rules):
   - mealPlans: allow read: if true (for shareable links)
   - mealPlans: allow write: if false (Functions only)
   - No wildcard rules that expose other collections

5. CORS:
   - cors({ origin: true }) applied at the top of the HTTPS function,
     before any validation or business logic runs

6. Security headers in firebase.json hosting config:
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - X-XSS-Protection: 1; mode=block

7. Error response hygiene:
   - console.error() for server-side detail (acceptable)
   - HTTP response body: generic user-facing message only
   - No stack traces, file paths, or internal details in API responses

Fix everything. Run npm run lint and cd functions && npm test after.
```

---

### PROMPT 7 — Testing Coverage Boost

```
Improve test coverage to push the Testing score toward 100.

Existing tests cover: parser schema validation, budget math.
Add the following:

1. functions/src/__tests__/gemini.test.ts (mock @google/generative-ai):
   - generatePlan() returns a valid GeneratedPlan on success
   - generatePlan() retries once on invalid JSON, then succeeds
   - generatePlan() throws after retry if JSON is still invalid

2. functions/src/__tests__/index.test.ts (mock firebase-admin + gemini):
   - validateInput() rejects budget below MIN_BUDGET constant
   - validateInput() rejects unrecognised dayType values
   - validateInput() rejects unrecognised cookingTimeMinutes values
   - validateInput() truncates pantryItems to MAX_INPUT_LENGTH
   - validateInput() accepts a fully valid input without throwing

3. Additional edge cases in budget.test.ts:
   - Budget exactly equal to total cost → withinBudget: true
   - Budget of 0 → withinBudget: false, overage tip present
   - All items have estimatedCost: 0 → totalEstimated: 0

4. Additional edge cases in parser.test.ts:
   - Extra unexpected fields → still parses (Zod strips unknowns)
   - Empty groceryList array → valid
   - Empty substitutions array → valid
   - prepTime: 0 → valid

Run: cd functions && npm test -- --coverage
Report coverage % per file. Target: >85% on all core modules.
All tests must pass before marking this done.
```

---

### PROMPT 8 — Accessibility Final Audit

```
Final accessibility pass. Fix every unchecked item.

InputForm:
- [ ] Every input/select/textarea has id + matching <label htmlFor>
- [ ] Dietary restriction checkboxes inside <fieldset><legend>
- [ ] Submit button has aria-busy={isLoading}
- [ ] <form> has aria-label

MealPlanCard:
- [ ] Uses <article> tag
- [ ] Icon spans have aria-hidden="true"
- [ ] Ingredients rendered as <ul><li>
- [ ] Heading inside article uses h3

GroceryList:
- [ ] Each checkbox: id={`grocery-${index}`} + htmlFor match
- [ ] Each checkbox: aria-label="Mark [item] as on hand"
- [ ] Section has aria-label="Grocery list"

BudgetSummary:
- [ ] Status container has role="status" aria-live="polite"
- [ ] Status shows icon AND text — not color alone
- [ ] Cost table uses <table><thead><tbody><th scope="col">
- [ ] Section has aria-label="Budget summary"

SubstitutionList:
- [ ] Toggle buttons have aria-expanded={boolean}
- [ ] aria-controls pointing to the expanded panel id
- [ ] Section has aria-label="Ingredient substitutions"

app/page.tsx:
- [ ] Error message uses role="alert"
- [ ] Share button uses aria-live="polite" for "Copied!" feedback
- [ ] <main> wraps all page content
- [ ] <header> tag for the app header

app/plan/page.tsx:
- [ ] Loading state has aria-busy="true" + aria-live="polite"
- [ ] Not-found state has descriptive text (not just an emoji)

Global:
- [ ] No bare <a href="/"> — all internal links use <Link>
- [ ] Tab order is logical (top to bottom, left to right)
- [ ] Focus rings visible on all interactive elements

Run npm run lint after — 0 errors.
```

---

### PROMPT 9 — Code Quality Final Refactor

```
Final code quality pass targeting 100/100.
Do not change any functionality — pure quality improvements only.

Audit every file in app/, lib/, and functions/src/:

1. Function length — every function ≤25 lines.
   Extract named helper functions where needed.

2. Naming — every name must immediately reveal intent:
   BAD:  data, result, info, temp, val, d, res (in non-Express context)
   GOOD: parsedPlan, groceryTotal, budgetOverage, userDayType

3. Return types — every function and React component has explicit
   TypeScript return types. No implicit void, any, or unknown leaking out.

4. Constants — extract every magic value:
   - Hardcoded numbers (ratios, limits, timeouts, min values)
   - Strings used more than once
   - Collect in functions/src/constants.ts and lib/constants.ts

5. Dead code — remove everything that is not used:
   - Unused imports (ESLint catches these)
   - Variables assigned but never read
   - Commented-out code blocks
   - console.log statements (console.error in Functions is OK)

6. Error handling — every async function follows this exact pattern:
   try {
     ...
   } catch (err) {
     const message = err instanceof Error ? err.message : 'Unknown error';
     // use message
   }
   No empty catch blocks. No catch (e) without using e.

7. Duplication — identical logic in 2+ places must be extracted
   to lib/utils.ts with a descriptive function name.

8. Component responsibility — one component, one job:
   - Data fetching logic must not live inside rendering components
   - Form state management must not be mixed with results display

After refactoring:
- npm run lint → 0 errors, 0 warnings
- cd functions && npm test → all pass
- npm run build → exits 0, out/ directory created
```

---

### PROMPT 10 — Pre-Submission Checklist

```
Run the full pre-submission checklist before deploying.

1. Build verification:
   - npm run lint → 0 errors
   - cd functions && npm test → all tests pass
   - npm run build → exits 0, out/ directory populated

2. .gitignore check — confirm these are NOT tracked:
   .env*, functions/.env, functions/lib/, .firebase/,
   *-debug.log, /out/, /coverage

3. Manual smoke test (with firebase emulators:start running):
   - Submit form with valid inputs → plan generates successfully
   - Firestore emulator shows new document in mealPlans collection
   - Share Plan button → URL copied contains ?id=
   - Visit /plan?id=... → loads the saved plan from Firestore
   - Submit with minimum budget → does not crash, returns a plan
   - Submit with a dietary restriction → all meals respect it
   - Submit with no pantry items → full grocery list generated

4. Deploy:
   firebase functions:config:set gemini.api_key="PRODUCTION_KEY"
   npm run build
   firebase deploy

5. Post-deploy smoke test on the live Firebase Hosting URL:
   - Generate a plan end-to-end
   - Check Firebase Console → Firestore → mealPlans → document exists
   - Shareable /plan?id= link works from the live URL

Report any failure with the exact error message.
```

---

## Quick Reference — Common Gotchas

| Issue | Fix |
|-------|-----|
| `create-next-app` refuses non-empty dir | Move existing files to `/tmp`, scaffold, restore |
| Firebase Hosting emulator port conflict | Use port 5002 in firebase.json, not 5000 |
| `cors` TypeScript error | `import cors from 'cors'` not `import * as cors` |
| Dynamic route breaks static export | Use `/plan?id=` query param, not `/plan/[id]` |
| `useSearchParams` build error | Wrap consuming component in `<Suspense>` |
| Functions can't find Gemini API key | Put key in `functions/.env`, not root `.env.local` |
| Gemini returns unparseable text | Always use `responseMimeType: "application/json"` |
| Re-reads calling Gemini again | Write to Firestore on first generate; read from there |
