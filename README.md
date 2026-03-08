# 🎓 HackNova — Accessible Classroom Management Platform

> An inclusive, AI-powered classroom management app built for **HackNova**, designed with accessibility-first principles for students with ADHD, visual, and auditory needs.

---

## 🌟 Overview

HackNova is a full-stack web application that reimagines the classroom experience for neurodiverse and differently-abled learners. It provides teachers with powerful tools to create and manage assignments, and students with an accessible, voice-guided learning environment.

**Built with:** React + Vite + Firebase

---

## ✨ Key Features

### 👩‍🏫 Teacher Side
- **Dashboard** — Manage classrooms, view enrolled students, and track assignment progress
- **Classroom Management** — Create classrooms and invite students via code or email
- **Assignment Builder** — Create MCQ and written assignments with per-question point values
- **Submission Grader** — Review student submissions with audio/image attachments and assign scores with feedback
- **Study Material Upload** — Upload PDFs, PowerPoint files, and audio for AI processing
- **Notification System** — Real-time alerts for new submissions

### 👨‍🎓 Student Side
- **Voice-Guided Login & Signup** — Full voice flow using Web Speech API (no clicking required)
- **ADHD-Friendly Dashboard** — Clean, minimal UI that respects attention spans
- **MCQ Assignment Interface** — Voice-command answer selection ("Say A, B, C, or D")
- **Written Assignment Interface** — Multi-modal answering: text typing, voice recording, or image upload
- **AI Study Assistant** — Chat with an AI about uploaded study materials
- **Mind Map Generator** — AI-powered visual concept maps from study content
- **Text-to-Speech** — All instructions and questions are read aloud for blind/low-vision students

### 🤖 AI Features
- **Document Analysis** — PDF and PPTX text extraction for AI Q&A context
- **AI Chat** — Powered by Google Gemini to answer questions about study materials
- **Mind Map Generation** — Structured concept extraction for visual learners
- **Voice Command Integration** — Voice-guided flows for login, signup, classroom joining, and MCQ answering

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Framer Motion |
| Styling | Custom CSS with CSS Variables |
| Auth | Firebase Authentication (Email + Google OAuth) |
| Database | Firebase Firestore |
| File Storage | Cloudinary |
| AI | Google Gemini (via `@google/genai`) |
| PDF Processing | PDF.js |
| PPTX Processing | JSZip |
| Voice | Web Speech API (SpeechRecognition + SpeechSynthesis) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Firebase project
- A Cloudinary account
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/HackNova.git
cd HackNova
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
# Firebase
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Google AI (Gemini)
VITE_GEMINI_API_KEY=your_gemini_api_key

# Cloudinary
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### 3. Firebase Setup

In your Firebase project:
1. Enable **Authentication** with Email/Password and Google providers
2. Enable **Firestore Database** (start in test mode or use the rules below)
3. Set Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── assignment/          # MCQ & Written assignment UI components
│   ├── common/              # Shared components (VoiceRecorder, etc.)
│   ├── ChatInterface.jsx    # AI study chat UI
│   ├── CreateAssignmentModal.jsx
│   ├── CreateClassroomModal.jsx
│   ├── MindMapModal.jsx     # AI mind map visualizer
│   ├── NotificationListener.jsx
│   └── UploadMaterialModal.jsx
├── contexts/
│   └── AuthContext.jsx      # Firebase auth context + user data
├── hooks/
│   ├── useTTS.js            # Text-to-Speech hook
│   ├── useVoiceLogin.js     # Voice-guided login flow
│   ├── useVoiceSignup.js    # Voice-guided signup flow
│   ├── useVoiceMCQ.js       # Voice MCQ answering
│   ├── useVoiceWritten.js   # Voice written answer recording
│   └── useVoiceClassroom.js # Voice classroom management
├── pages/
│   ├── Dashboard.jsx        # Main routing hub (teacher/student)
│   ├── TeacherDashboard.jsx # Teacher classroom management
│   ├── ClassroomPage.jsx    # Classroom detail & materials
│   ├── TakeAssignmentPage.jsx
│   ├── TeacherAssignmentView.jsx # Grading interface
│   ├── StudyMaterialViewer.jsx
│   ├── JoinClassroomPage.jsx
│   ├── Login.jsx
│   └── Signup.jsx
└── services/
    ├── aiService.js         # Gemini AI integration
    ├── assignmentService.js
    ├── enrollmentService.js
    ├── materialService.js
    ├── notificationService.js
    ├── processingService.js # PDF/PPTX parsing, TTS generation
    ├── questionService.js
    └── submissionService.js
```

---

## ♿ Accessibility Features

| Feature | Disability Addressed |
|---------|---------------------|
| Full voice login/signup | Blind / Motor Impaired |
| Text-to-Speech for all instructions | Blind / Low Vision |
| Voice MCQ answering ("Say A, B, C, or D") | Blind / Motor Impaired |
| Voice written answer recording | Mute / Motor Impaired |
| ADHD-optimized minimal UI | ADHD |
| High-contrast warm color palette | Visual Processing |
| Audio notifications with mute toggle | Deaf-friendly |

---

## 🗃️ Firestore Data Model

```
users/{uid}
  ├── uid, email, name, role (TEACHER/STUDENT), disability

classrooms/{classroomId}
  ├── name, teacherId, enrolledCount, inviteCodes[]

enrollments/{enrollmentId}
  ├── studentId, classroomId, status

assignments/{assignmentId}
  ├── title, type (MCQ/WRITTEN), status, totalMarks, dueDate
  └── questions/{questionId}
        ├── text, marks, options[], allowedInputMethods[]

materials/{materialId}
  ├── title, classroomId, cloudinaryUrl, extractedText, audioUrl

submissions/{submissionId}
  ├── assignmentId, studentId, answers/textResponse, score, status

notifications/{notificationId}
  ├── userId, message, read, type
```

---

## 🧪 Development

```bash
# Run development server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📝 Known Limitations

- **Audio Transcription** — Currently mocked. Production would use a cloud Speech-to-Text API (e.g., Google Cloud STT or Whisper)
- **TTS Generation** — Currently mocked. Production would use Google Cloud TTS
- **File Processing** — Client-side; long processing may fail if the tab is closed
- **PPTX Extraction** — Regex-based heuristic; may not work for all PPTX structures

---

## 🤝 Team

Built with ❤️ for **HackNova** — a hackathon focused on creating tech solutions for accessibility and inclusion.

---

## 📄 License

MIT License — feel free to use, modify, and build upon this project.
