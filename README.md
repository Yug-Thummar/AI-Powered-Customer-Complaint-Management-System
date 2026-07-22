# AI-Powered Pharmaceutical Customer Complaint Management System (QMS)

An enterprise-grade Quality Management System (QMS) module designed for **Active Pharmaceutical Ingredient (API)** and **Finished Dosage Form (FDF)** pharmaceutical manufacturers. Fully compliant with **FDA 21 CFR Part 211.198**, **21 CFR Part 11** (electronic audit records), and **EU GMP Annex 11**.

---
https://ai-powered-customer-complaint-manag.vercel.app/
## 🌟 Key Features

1. **Intelligent Document Intake (AI Assistant)**:
   - Drag & drop complaint documents (`.pdf`, `.docx`, `.txt`, `.eml`) or paste raw complaint text.
   - Live extraction progress bar & AI status updates.

2. **LangGraph Multi-Node Workflow Agent**:
   - **Extraction Node**: Auto-populates 10+ form fields (Product Name, Batch/Lot #, Mfg/Exp Dates, Customer Name, Quantity Affected).
   - **Defect Classifier Node**: Categorizes defects into GxP classes (Packaging, Contamination, OOS Potency, Injectable Particulates).
   - **Risk Assessment Node**: Determines severity (**Critical / Major / Minor**) & flags 21 CFR health hazards.
   - **CAPA Recommender Node**: Generates 5-Why root cause analysis and actionable Corrective and Preventive Action (CAPA) steps.

3. **21 CFR Part 11 Compliant Audit Trail**:
   - Immutable log of all record creations, status updates, user IPs, timestamps, and previous/new states.

4. **Groq API & `gemma2-9b-it` LLM Engine**:
   - Ultra-fast AI completion with rule-based fallback handlers.

---

## 🏗️ Technology Stack

- **Frontend**: React 18, TypeScript, Redux Toolkit, React Router v6, Tailwind CSS, shadcn/ui style components, Google Inter font, React Hook Form, Zod.
- **Backend**: Python 3.11, FastAPI, SQLAlchemy 2.0, PostgreSQL / SQLite, LangGraph, Groq API SDK (`gemma2-9b-it`).
- **DevOps**: Docker, Docker Compose, Axios.

---

## 🚀 Quick Start (Local Development)

### 1. Backend Setup
```bash
cd server
python -m venv venv
# On Windows:
venv\Scripts\activate

pip install -r requirements.txt
python seed.py
python main.py
```
Backend server will run at: `http://localhost:8000` (OpenAPI Swagger Docs at `http://localhost:8000/docs`).

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```
Frontend app will run at: `http://localhost:5173`.

---

## 🐳 Docker Deployment

To launch the full system with PostgreSQL in Docker:
```bash
docker-compose up --build
```
- **Frontend App**: `http://localhost:3000`
- **FastAPI Backend**: `http://localhost:8000`
- **PostgreSQL Database**: `localhost:5432`
