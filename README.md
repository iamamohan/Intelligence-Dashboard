# ProgressIQ – AI-Powered Client Intelligence Dashboard

ProgressIQ is an AI-powered Client Intelligence Dashboard that transforms unstructured health coaching conversations into structured, evidence-based insights. Built using Google Gemini AI, the platform helps health coaches quickly understand client progress, identify risks, and make informed decisions while maintaining human oversight.

---

## Overview

Health coaches often spend considerable time reviewing lengthy client conversations to identify key information related to nutrition, exercise, sleep, hydration, stress, and overall wellness. ProgressIQ streamlines this process by automatically analyzing conversations and presenting meaningful insights in a structured dashboard.

The application follows a Human-in-the-Loop approach, ensuring every AI-generated insight can be reviewed, edited, approved, or rejected before use.

---

## Key Features

- AI-powered conversation analysis using Google Gemini
- Upload support for PDF, DOCX, and TXT files
- Structured client intelligence dashboard
- Weekly health summary generation
- Nutrition, Exercise, Sleep, and Water Intake analysis
- Symptoms and Stress detection
- Risk Flag identification
- Coach Recommendations
- Evidence-backed insights for every finding
- Classification of AI responses
- Human Review workflow (Approve, Edit, Reject)
- Structured JSON output for seamless integration

---

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB

### Artificial Intelligence
- Google Gemini API

---

## Application Workflow

```
Client Conversation
        │
        ▼
Document Upload
        │
        ▼
Text Extraction
        │
        ▼
Prompt Generation
        │
        ▼
Google Gemini AI
        │
        ▼
Structured JSON Response
        │
        ▼
Client Intelligence Dashboard
        │
        ▼
Human Review & Validation
```

---

## Dashboard Modules

The dashboard provides structured insights across multiple health dimensions, including:

- Weekly Summary
- Nutrition
- Exercise
- Sleep
- Water Intake
- Symptoms & Stress
- Engagement
- Key Barriers
- Pending Actions
- Risk Flags
- Coach Recommendations
- Supporting Evidence
- Classification Status

---

## AI Reliability

To improve the reliability of generated insights, the application follows these principles:

- Every important finding is supported by evidence from the original conversation.
- AI does not generate unsupported assumptions.
- Missing information is explicitly identified instead of inferred.
- Each response is categorized as:
  - Confirmed Fact
  - Client Reported
  - AI Inference
  - Missing Information
- Human review is required before final approval.

---

## Live Prototype

**Prototype:**  
https://intelligence-dashboard-self.vercel.app/

---

## Future Enhancements

Planned improvements include:

- Calorie Tracking
- Overall Health Progress Dashboard
- Previous vs Current Report Comparison
- PDF Report Generation
- User Authentication
- Conversation History
- Analytics Dashboard
- Notifications and Reminders
- Enhanced AI Validation
- Mobile Responsive Experience

---

## Project Structure

```
progressiq/
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── assets/
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   └── models/
│
└── README.md
```

---

## Local Installation

Clone the repository

```bash
git clone https://github.com/your-username/progressiq.git
```

Navigate to the project

```bash
cd progressiq
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

---

## Developed By

**Mohan Kumar**

Bachelor of Engineering – Computer Science & Engineering

Passionate about Full Stack Development, Artificial Intelligence, and Building Intelligent Web Applications.

---

## License

This project is developed for educational and demonstration purposes.
