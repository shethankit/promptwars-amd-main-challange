# Mental Wellness Tracker - Requirements

## Problem Statement Summary

Build a generative AI-powered mental wellness tracker that helps students monitor and improve their mental well-being during preparation for high-stakes competitive exams (NEET, JEE, CUET, CAT, GATE, UPSC, board exams).

**Target Users:** Students facing severe stress, burnout, and self-doubt during exam preparation

**Core Value Proposition:** 
- Analyze open-ended daily journaling and mood logs using GenAI
- Uncover hidden stress triggers and emotional patterns that standard trackers miss
- Provide hyper-personalized, conversational wellness support as an empathetic digital companion

---

## Required Features

### CORE FEATURES (Must-Have)
1. **Daily Journal Entry Input**
   - Text area for open-ended journaling
   - Allow students to freely express thoughts, emotions, and daily experiences
   - Timestamp each entry automatically

2. **Mood Logging**
   - Simple mood input mechanism (scale/emotional state)
   - Paired with journal entries for context

3. **AI-Powered Analysis**
   - GenAI analyzes journal entries to identify patterns
   - Extract stress triggers and emotional patterns
   - Provide insights that standard trackers miss

4. **Personalized Wellness Support (Conversational)**
   - Real-time tailored coping strategies
   - Adaptive mindfulness exercises (context-aware)
   - Motivational encouragement based on student's situation
   - Act as empathetic, always-available digital companion

5. **User Dashboard/History**
   - View past entries and analyses
   - Track emotional patterns over time
   - View recommended coping strategies and exercises

### IMPLIED FEATURES (Strongly Suggested)
6. **Entry Management**
   - Edit/delete past entries
   - Filter entries by date range
   - Search through journal entries

7. **Progress Tracking**
   - Emotional trend visualization (mood over time)
   - Stress level trends
   - Most common stress triggers identification

8. **User Authentication**
   - User signup/login
   - Secure session management
   - Personal data privacy

9. **Responsive Design**
   - Mobile-friendly interface
   - Works on tablet and desktop

---

## User Input Parameters

### Primary Inputs
| Input | Type | Required | Validation |
|-------|------|----------|-----------|
| Journal Entry Text | Text (textarea) | Yes | Min 10 chars, Max 5000 chars |
| Mood/Emotional State | Select (scale 1-10 or emotion keywords) | Yes | Valid emotion/number |
| Entry Date/Time | DateTime | Auto | System timestamp |
| Exam Type (optional) | Select | No | NEET, JEE, CUET, CAT, GATE, UPSC, Board Exams |
| Stress Level | Scale 1-10 | Optional | 1-10 integer |

### Secondary Inputs
- Coping strategy preferences (if applicable)
- Mindfulness exercise difficulty level
- AI response tone preference (supportive, motivational, practical)

---

## Expected Outputs

### 1. AI Analysis Output
- **Stress Trigger Identification:** List of identified stress triggers with severity
- **Emotional Pattern Analysis:** Key emotional patterns detected in journal
- **Hidden Insights:** Non-obvious connections and patterns standard trackers miss

### 2. Personalized Wellness Support
- **Coping Strategies:** 2-3 tailored coping techniques for identified stress triggers
- **Mindfulness Exercises:** 1-2 adaptive exercises (breathing, meditation) suited to current state
- **Motivational Message:** Personalized encouragement acknowledging student's journey

### 3. Dashboard/History Outputs
- Past entries list with dates
- Mood trend chart (week/month view)
- Stress trigger frequency chart
- Most helpful strategies summary

### 4. Conversational Interface
- Chat-like responses from AI
- Follow-up capability for deeper discussions
- Ability to ask clarifying questions about recommendations

---

## User Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Mental Wellness Tracker                 │
└─────────────────────────────────────────────────────────────┘

    ┌──────────────┐
    │   Start      │
    └──────┬───────┘
           │
           ▼
    ┌─────────────────────────┐
    │  User Authentication    │
    │ (Login/Signup/Continue) │
    └──────────┬──────────────┘
               │
               ▼
    ┌────────────────────────────────┐
    │   Dashboard/Home Screen        │
    │ • View past entries            │
    │ • View trends & insights       │
    │ • Start new entry button       │
    └──────────┬─────────────────────┘
               │
         ┌─────┴─────┐
         │           │
         ▼           ▼
    ┌─────────┐  ┌──────────────┐
    │ View    │  │ New Entry    │
    │ History │  └──────┬───────┘
    └─────────┘         │
                        ▼
                 ┌──────────────────┐
                 │ Entry Form       │
                 │ • Journal text   │
                 │ • Mood/Emotion   │
                 │ • Exam type      │
                 │ • Stress level   │
                 └────────┬─────────┘
                          │
                          ▼
                 ┌──────────────────┐
                 │ Submit & Wait    │
                 │ (GenAI Analysis) │
                 └────────┬─────────┘
                          │
                          ▼
                 ┌──────────────────────┐
                 │ AI Response/Output   │
                 │ • Stress triggers    │
                 │ • Pattern insights   │
                 │ • Coping strategies  │
                 │ • Mindfulness ex.    │
                 │ • Motivation msg     │
                 └────────┬─────────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    ┌─────────┐    ┌──────────────┐  ┌─────────┐
    │ Ask      │    │ Save Entry   │  │ New     │
    │ Follow   │    │ & Return to  │  │ Entry   │
    │ Up Q's   │    │ Dashboard    │  │         │
    └─────────┘    └──────────────┘  └─────────┘
         │
         └────────────────────┐
                              │
                              ▼
                         ┌──────────┐
                         │ Dashboard│
                         │ (updated)│
                         └──────────┘
```

---

## Success Criteria

### Functional Success
- [ ] Students can create journal entries with mood logging
- [ ] GenAI accurately identifies stress triggers from journal text
- [ ] GenAI detects emotional patterns across multiple entries
- [ ] System provides relevant, personalized coping strategies
- [ ] System generates adaptive mindfulness exercises
- [ ] Conversational interface allows follow-up questions
- [ ] User can view complete entry history with timestamps
- [ ] Mood trends are visualized over time

### User Experience Success
- [ ] Interface is intuitive and engaging
- [ ] Load times for AI analysis are <5 seconds
- [ ] Mobile responsive on phones, tablets, desktops
- [ ] Users feel genuinely supported (empathetic AI tone)
- [ ] Clear call-to-action for journal entries
- [ ] Easy navigation between entry creation and history

### Data & Privacy Success
- [ ] User data is securely stored (encrypted)
- [ ] API keys never exposed in frontend
- [ ] User authentication prevents unauthorized access
- [ ] No sensitive data in logs or console

### Code Quality Success
- [ ] All functions <25 lines
- [ ] Explicit TypeScript return types
- [ ] Zero dead code or TODOs
- [ ] Consistent error handling across app
- [ ] Input validation on all user inputs
- [ ] Clear separation of concerns (UI, API, business logic)

### Alignment Success
- [ ] ALL features listed above are fully functional
- [ ] No partial implementations
- [ ] GenAI integration working end-to-end
- [ ] Personalization evident in responses (not generic)

---

## Technical Stack Recommendations

- **Frontend:** React/Next.js with TypeScript
- **Backend:** Node.js/Express or Firebase Cloud Functions
- **Database:** Firestore (NoSQL) or PostgreSQL
- **AI/GenAI:** Google Gemini API or Claude API
- **Authentication:** Firebase Auth or JWT
- **Deployment:** Firebase Hosting, Vercel, or Cloud Run
- **Styling:** Tailwind CSS (for accessibility)

