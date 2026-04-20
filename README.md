# CodeHive — AI Resume Intelligence Platform

## Problem Statement

In modern recruitment systems, a large percentage of resumes are filtered out by Applicant Tracking Systems (ATS) before reaching human recruiters. Many candidates are unaware of how these systems evaluate resumes, leading to missed opportunities despite having relevant skills.

There is a lack of accessible tools that provide clear, actionable insights into resume quality and alignment with job requirements.

---

## Solution Overview

CodeHive is a web-based application designed to analyze resumes and provide structured feedback based on ATS-style evaluation. The platform enables users to upload resumes, receive a score, and understand areas of improvement.

The goal is to bridge the gap between candidate preparation and automated screening systems by offering an intuitive and intelligent analysis interface.

---

## Core Features

- User authentication using Firebase (signup, login, protected routes)
- Resume upload and processing
- AI-assisted evaluation and feedback generation
- ATS-style scoring system
- Structured and reusable component-based UI
- Responsive design for multiple screen sizes

---

## Tech Stack

Frontend:
- React
- TypeScript
- React Router

Styling:
- Tailwind CSS

State Management:
- Zustand

Backend Services:
- Firebase Authentication
- Firestore (optional)

AI Integration:
- Puter.js

---

## React Concepts Implemented

- Functional components  
- useState and useEffect  
- Conditional rendering  
- Routing  
- Controlled components  
- Global state management  

---

## Application Flow

1. User logs in  
2. User uploads resume  
3. Resume is analyzed  
4. Score and feedback displayed  

---

## Project Structure

- src/
- components/
- pages/
- services/
- context/
- utils/
- App.tsx
- main.tsx

---

## Key Design Considerations

- Modular components  
- Clean architecture  
- Responsive UI  

---

## Limitations

- AI output depends on external service  
- Scoring may vary  

---

## Future Improvements

- Resume comparison  
- Better analytics  