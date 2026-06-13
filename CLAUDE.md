# Mental Wellness Tracker - Development Guide

## Evaluation Criteria (PromptWars AI Scoring)

### HIGH IMPACT

#### Code Quality (86/100 in warmup — biggest risk)
- Clean, readable, well-structured code
- **Functions under 25 lines** (enforce strictly)
- Single responsibility principle
- **Explicit TypeScript return types everywhere** (no implicit `any`)
- Named constants for magic values
- **Zero dead code or TODOs** (delete before submitting)
- Consistent error handling pattern (try-catch with meaningful messages)
- No commented-out code blocks
- Imports organized and grouped

**Risk Area:** GenAI integration tends to have complex logic. Break into smaller, testable functions.

#### Problem Statement Alignment (99/100 in warmup)
- **ALL listed features must be fully functional** (no partial implementations)
- Journal entry + mood logging working end-to-end
- GenAI analysis identifying stress triggers and patterns
- Conversational support with personalized strategies
- Mindfulness exercises contextually appropriate
- User dashboard showing history and trends
- Entry management (edit/delete at minimum)
- Responsive across mobile, tablet, desktop

**Risk Area:** Feature creep — stick to REQUIREMENTS.md exactly. Implement core features first, then implied features.

---

### MEDIUM IMPACT

#### Security (98/100 in warmup)
- **API keys ONLY in server-side .env** (never hardcoded, never in frontend)
- Input validation on ALL user inputs (journal text, mood, dates)
- Zod schema validation for requests/responses
- No sensitive data in logs or console.logs
- Proper CORS configuration
- HTTPS enforced in production
- User authentication via Firebase Auth or JWT
- Rate limiting on API endpoints (to prevent abuse of GenAI calls)

**Implementation Focus:**
```typescript
// GOOD: Server-side API call with env-protected key
const genaiResponse = await fetch('https://api.google.com/generate', {
  headers: { 'Authorization': `Bearer ${process.env.GEMINI_API_KEY}` }
});

// BAD: Key visible in frontend code
const apiKey = 'sk-...'; // NEVER
```

#### Efficiency (100/100 in warmup)
- **Minimize API calls** (single GenAI call per user action when possible)
- Cache results in Firestore (store analysis results, don't re-analyze)
- Single AI call per user action (not multiple calls for patterns + strategies)
- Debounce input fields (journal textarea shouldn't call API on every keystroke)
- Query optimization (index Firestore collections on date, userId)

**Implementation Focus:**
- Store AI analysis results with the entry, don't regenerate
- Cache emotional pattern summaries (update on new entries, not every page load)
- Batch requests where possible

---

### LOW IMPACT (tiebreakers)

#### Testing (95/100 in warmup)
- Unit tests for all business logic (GenAI prompt construction, pattern detection)
- Integration test for main flow (entry → analysis → output)
- >80% coverage on core modules
- Test edge cases (empty input, very long text, invalid mood values)

**Focus on:**
- GenAI prompt generation (ensure prompts are well-formed)
- Data transformation logic
- Authentication flow

#### Accessibility (96/100 in warmup)
- Every input has `<label htmlFor>` (journal textarea, mood dropdown, etc.)
- Fieldsets for checkbox groups (if using checkboxes)
- Status messages use `role="status"` + `aria-live="polite"`
- **Color + icon for status** (never color alone)
- Full keyboard navigation (tab through entries, forms, buttons)
- Semantic HTML throughout (use `<button>`, `<form>`, `<section>`, not `<div>`)
- Focus outlines visible
- Alt text for any images/icons

**Quick Wins:**
```html
<!-- GOOD -->
<label htmlFor="journal">Your Journal Entry</label>
<textarea id="journal" required></textarea>

<!-- GOOD: Status with icon + text + aria -->
<div role="status" aria-live="polite" aria-atomic="true">
  ✓ Analysis complete
</div>

<!-- BAD: Color alone -->
<div style="color: green;">Done</div>
```

---

## Implementation Priorities (Ranked by Risk × Impact)

### Phase 1: Core MVP (Highest Risk, Highest Impact)
1. Project setup (Next.js + TypeScript + Firestore)
2. User authentication (Firebase Auth)
3. Journal entry form + submission
4. GenAI integration (single analysis endpoint)
5. Display analysis results
6. **Stop here and test thoroughly**

### Phase 2: Enhanced MVP
7. Mood logging UI
8. Dashboard with entry history
9. Basic trend visualization
10. Caching strategy implementation

### Phase 3: Polish (Only if time permits)
11. Advanced filtering/search
12. Accessibility audit & fixes
13. Test coverage cleanup
14. Responsive design refinements

---

## Key Implementation Patterns

### GenAI Prompt Structure
```typescript
// Keep prompts explicit and structured
const generateAnalysis = async (journalText: string, mood: number): Promise<Analysis> => {
  const prompt = `You are a supportive mental wellness companion for a student preparing for competitive exams.
  
Analyze this journal entry and provide:
1. 2-3 stress triggers (if any)
2. 1-2 emotional patterns
3. 1-2 personalized coping strategies
4. 1 mindfulness exercise
5. A motivational message

Journal Entry: "${journalText}"
Current Mood: ${mood}/10

Format response as JSON with keys: triggers, patterns, strategies, mindfulness, motivation`;

  const response = await callGeminiAPI(prompt);
  return parseAnalysisResponse(response);
};
```

### Error Handling Pattern
```typescript
// Consistent across all endpoints
try {
  const result = await riskyOperation();
  return { success: true, data: result };
} catch (error) {
  console.error('Operation failed:', error instanceof Error ? error.message : 'Unknown error');
  return { success: false, error: 'User-friendly message' };
}
```

### Firestore Caching
```typescript
const getOrAnalyzeEntry = async (entryId: string): Promise<AnalysisResult> => {
  // Check cache first
  const cached = await db.collection('analyses').doc(entryId).get();
  if (cached.exists) return cached.data() as AnalysisResult;
  
  // Generate if not cached
  const entry = await db.collection('entries').doc(entryId).get();
  const analysis = await generateAnalysis(entry.data().text);
  
  // Store for future use
  await db.collection('analyses').doc(entryId).set(analysis);
  return analysis;
};
```

---

## Scoring Strategy

**To maximize score:**

1. **Nail Code Quality First** (86 → 90+)
   - Functions under 25 lines (non-negotiable)
   - Full TypeScript types
   - This is the biggest gap from warmup

2. **Ensure 100% Feature Alignment** (99 → 100)
   - Checklist against REQUIREMENTS.md before submission
   - Every feature must work, no partial implementations

3. **Security & Efficiency** (98-100 → maintain)
   - API key management from day 1
   - Caching from day 1
   - Not something to fix at the end

4. **Testing & Accessibility** (use as tiebreaker)
   - Add after core features work
   - Focus on critical paths
   - Accessibility = quick wins with labels + semantic HTML

---

## What NOT to Do

- ❌ Hardcode API keys anywhere
- ❌ Make multiple GenAI calls for a single user action
- ❌ Use `any` types in TypeScript
- ❌ Leave console.logs or TODOs in submitted code
- ❌ Skip input validation
- ❌ Use vague prompts for GenAI (be specific, structured)
- ❌ Implement features not in REQUIREMENTS.md
- ❌ Ignore error handling ("it'll never fail")

---

## Pre-Submission Checklist

- [ ] All TypeScript types are explicit (no `any`)
- [ ] All functions are <25 lines
- [ ] No TODOs or commented-out code
- [ ] All API keys in .env only
- [ ] Input validation on all user-facing inputs
- [ ] GenAI integration tested end-to-end
- [ ] Journal entry flow works completely
- [ ] Mood logging works
- [ ] Analysis results display correctly
- [ ] Dashboard shows entry history
- [ ] Responsive on mobile, tablet, desktop
- [ ] >80% test coverage on core logic
- [ ] Accessibility: labels, semantic HTML, keyboard nav tested
- [ ] No dead code or unused imports
- [ ] Error handling consistent across endpoints
- [ ] REQUIREMENTS.md features checklist 100% complete

