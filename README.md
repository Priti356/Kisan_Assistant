# Kisan Voice AI (किसान वॉयस एआई) 🌾🗣️

**Kisan Voice AI** is a professional, full-stack, multilingual agricultural voice assistant engineered specifically for Indian farmers (*अन्नदाता*). The platform bridges literacy and digital divides by enabling farmers to speak in their regional language (Hindi, Punjabi, Marathi, Telugu, Tamil, Gujarati, Bengali, or English) to receive instant, agronomic-grade advice on crop diseases, pest remedies, fertilizer scheduling, weather guidelines, and real-time APMC Mandi commodity rates.

---

## 🛠️ Tech Stack Architecture

| Layer | Technology | Details |
|---|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS | Responsive SPA optimized for rural mobile and desktop devices |
| **Voice Engine** | Browser Web Speech API (W3C Standard) | Speech-to-Text (`SpeechRecognition`) and Text-to-Speech (`SpeechSynthesis`) |
| **HTTP Client** | Axios | Configured with interceptors, timeout handling, and user-friendly error normalization |
| **Backend** | Python 3.10+, FastAPI | High-performance asynchronous REST API with CORS middleware |
| **Database** | SQLite + SQLAlchemy 2.0 ORM | Local persistence for consultation logs, mandi records, and crop manuals |
| **AI Advisory** | Google Gemini API (`google-genai`) | System prompt tuned for Indian agronomy; fallback heuristic engine included |

---

## 📂 Monorepo Structure

```
kisan/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                     # FastAPI app initialization, CORS, Lifespan DB seeding
│   │   ├── run.py                      # Uvicorn entrypoint runner script
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py               # Central environment and settings management
│   │   │   └── database.py             # SQLAlchemy SQLite engine & session dependency
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── consultation.py         # Farmer query history ORM model
│   │   │   ├── crop_record.py          # Seasonal crop guidelines ORM model
│   │   │   └── mandi_price.py          # APMC market rates ORM model
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── consultation.py         # Pydantic schemas for voice query requests/responses
│   │   │   ├── crop.py                 # Pydantic schemas for crop pest diagnosis
│   │   │   └── mandi.py                # Pydantic schemas for market rates
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── gemini_service.py       # Google Gemini API integration with agricultural prompt
│   │   │   └── mandi_service.py        # APMC market filtering and stats
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── api_router.py       # Unified API router
│   │   │       └── endpoints/
│   │   │           ├── voice_assistant.py  # /api/v1/assistant/query & /health
│   │   │           ├── mandi.py            # /api/v1/mandi/prices & /summary
│   │   │           ├── crops.py            # /api/v1/crops & /diagnose
│   │   │           └── history.py          # /api/v1/history (CRUD)
│   │   └── seed_data.py                # Initial database seed (21+ Mandis & Crop guides)
│   ├── .env.example
│   ├── .env
│   ├── requirements.txt
│   └── run.py
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.tsx          # Responsive navigation & mobile menu
│   │   │   │   ├── Footer.tsx          # National portals, Kisan Helpline (1551)
│   │   │   │   ├── LanguageSelector.tsx # Multilingual dropdown selector
│   │   │   │   ├── VoiceMicButton.tsx  # Animated voice recording button
│   │   │   │   ├── AlertBanner.tsx     # Advisory alerts & error dialogs
│   │   │   │   └── LoadingSpinner.tsx  # Accessible loading state
│   │   │   ├── layout/
│   │   │   │   └── AppLayout.tsx       # SaaS Dashboard layout with Sidebar & Header
│   │   │   └── assistant/
│   │   │       ├── ChatMessage.tsx     # Chat bubbles with audio TTS playback
│   │   │       ├── QuickPromptChips.tsx # Regional quick-prompt suggestions
│   │   │       └── AudioPlayer.tsx     # Voice playback controls
│   │   ├── context/
│   │   │   └── LanguageContext.tsx     # 8-language localization provider
│   │   ├── hooks/
│   │   │   ├── useSpeechRecognition.ts # Browser Speech-to-Text hook
│   │   │   └── useSpeechSynthesis.ts   # Browser Text-to-Speech hook
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx         # SaaS Landing page with hero & how-it-works
│   │   │   ├── Dashboard.tsx           # SaaS Dashboard with welcome & live cards
│   │   │   ├── VoiceAssistant.tsx      # Full-page voice chat with Gemini AI
│   │   │   ├── CropDoctor.tsx          # Leaf image upload & symptom diagnosis
│   │   │   ├── MandiPrices.tsx         # APMC rates filterable by state/commodity
│   │   │   ├── History.tsx             # Saved SQLite consultation logs with search
│   │   │   ├── Settings.tsx            # Language, voice, & profile preferences
│   │   │   └── NotFound.tsx            # 404 page
│   │   ├── services/
│   │   │   ├── api.ts                  # Axios client with interceptors
│   │   │   └── assistantService.ts     # Typed API methods
│   │   ├── types/
│   │   │   └── index.ts                # TypeScript interfaces
│   │   ├── App.tsx                     # Route definitions
│   │   ├── index.css                   # Tailwind styles
│   │   └── main.tsx                    # React DOM entry
│   ├── .env.example
│   ├── .env
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

---

## 📡 Core API Specification & Examples

The backend provides high-performance, asynchronous REST endpoints mounted under `/api` (and `/api/v1`):

### 1. `POST /api/chat`
**Request Body**:
```json
{
  "message": "सरसों में चेपा (माहू) का जैविक नियंत्रण कैसे करें?",
  "language": "hi",
  "conversation_id": "session_farmer_99"
}
```
**Response (200 OK)**:
```json
{
  "response": "सरसों में चेपा (माहू) नियंत्रण सलाह:\n1. जैविक उपाय: 5 मिलीलीटर नीम तेल (1500 PPM) प्रति लीटर पानी में मिलाकर छिड़कें।\n2. प्राथमिक सावधानी: छिड़काव सुबह 10 बजे से पहले या शाम को करें। मास्क अवश्य पहनें।",
  "detected_topic": "crop_disease",
  "conversation_id": "session_farmer_99",
  "created_at": "2026-11-29 16:41:15"
}
```

### 2. `POST /api/crop/analyze` (Multipart Form)
**Form Parameters**:
- `crop_image`: Binary file (JPG, PNG, WebP <= 10MB)
- `crop_name`: "Wheat" (optional)
- `language`: "hi" (default)

**Response (200 OK)**:
```json
{
  "possible_disease_or_symptoms": "Wheat: पत्तियों पर पीलापन, क्लोरोसिस अथवा रस चूसक कीटों के लक्षण परिलक्षित होते हैं।",
  "confidence_or_uncertainty_explanation": "यह एक विज़ुअल एआई अनुमान है। प्रकाश, कैमरे के कोण और खेत के वातावरण के कारण 100% निश्चितता संभव नहीं है।",
  "possible_causes": [
    "प्रारंभिक फफूंद संक्रमण (Early Fungal Blight)",
    "पत्तियों के नीचे रस चूसक कीट (Aphids / Whitefly)",
    "सिंचाई की कमी या जिंक/पोटाश असंतुलन"
  ],
  "safe_next_steps": [
    "खेत में अत्यधिक नमी या जलभराव न होने दें",
    "जैविक विकल्प: 5 मिली नीम तेल प्रति लीटर पानी का छिड़काव करें",
    "छिड़काव सुबह 10 बजे से पहले या शाम के समय करें"
  ],
  "recommendation_to_consult_expert": "यदि संक्रमण 15-20% से अधिक बढ़ रहा हो, तो तुरंत स्थानीय कृषि विज्ञान केंद्र (KVK) या किसान कॉल सेंटर 1551 (टोल-फ्री) पर संपर्क करें।",
  "is_live_ai": false
}
```

### 3. `GET /api/history`
**Query Parameters**: `limit=50&offset=0`

**Response (200 OK)**:
```json
[
  {
    "conversation_id": "session_farmer_99",
    "id": 1,
    "message": "सरसों में चेपा (माहू) का जैविक नियंत्रण कैसे करें?",
    "response": "सरसों में चेपा (माहू) नियंत्रण सलाह...",
    "language": "hi",
    "detected_topic": "crop_disease",
    "created_at": "2026-11-29 16:41:15"
  }
]
```

### 4. `DELETE /api/history/{conversation_id}`
**Response (200 OK)**:
```json
{
  "status": "success",
  "message": "Conversation 'session_farmer_99' deleted successfully.",
  "deleted_count": 1
}
```

### 5. `GET /api/health`
**Response (200 OK)**:
```json
{
  "status": "healthy",
  "service": "Kisan Voice AI Backend",
  "gemini_configured": false,
  "active_model": "gemini-2.5-flash",
  "database": "SQLite (SQLAlchemy 2.0)",
  "version": "1.0.0"
}
```

---

## 🎯 Feature Transparency: Implemented vs. Planned

To maintain strict product integrity, implemented active features are clearly distinguished from future roadmap items:

### ✅ Currently Implemented & Fully Functional (v1.0)
1. **Multilingual Voice Interaction (STT & TTS)**:
   - Voice input via browser Web Speech API in 8 Indian regional languages (`hi-IN`, `en-IN`, `pa-IN`, `mr-IN`, `te-IN`, `ta-IN`, `gu-IN`, `bn-IN`).
   - Spoken audio responses via browser `speechSynthesis` tailored to rural pacing.
2. **AI Advisory Engine (Backend-Secure Gemini)**:
   - Integrated with Google Gemini API (`gemini-2.5-flash`). API keys remain **exclusively on the backend**.
   - Built-in fallback agricultural heuristic engine ensuring complete functionality even when API key is not configured.
   - Transparent badge indicating whether a response was generated by Gemini Live or the offline knowledge base.
3. **APMC Mandi Market Price Explorer**:
   - Filter and search APMC rates across states (Punjab, Madhya Pradesh, Uttar Pradesh, Rajasthan, Maharashtra, Gujarat, Haryana, etc.) and commodities (Wheat, Mustard, Cotton, Basmati Paddy, Soybean, Potato, Tomato, Onion).
   - Trend tracking (`up`, `down`, `stable`) and Min/Max/Modal rates per Quintal.
4. **Crop Health & Disease Diagnostic Tool**:
   - Interactive diagnosis form accepting crop name and symptom descriptions.
   - Provides immediate scientific treatments, ICAR-recommended dosages, organic alternatives (Neem oil, bio-fungicides), and preventive steps.
5. **Consultation History in SQLite**:
   - Full persistence of farmer queries and AI responses using SQLAlchemy.
   - Ability to review past queries, listen via audio playback, or delete records.
6. **Responsive Design**:
   - Fully optimized layouts for mobile phones (large touch targets, voice mic floating bar), tablets, and desktops.

### 📋 Planned Roadmap Features (v2.0)
- **Satellite NDVI Vegetation Indexing**: Remote sensing satellite maps to detect crop water stress and nitrogen deficiencies.
- **FPO Drone Sprayer Booking**: Real-time integration with local Farmer Producer Organizations (FPOs) for automated pesticide spraying.
- **IoT Soil Sensor Telematics**: Telemetry hooks for NPK, pH, and soil moisture sensors installed in fields.
- **WhatsApp Audio Bot Gateway**: Twilio / Meta WhatsApp voice message integration for offline phone users.

---

## ⚙️ Environment Configuration

### Backend (`backend/.env`)
```ini
# Backend Configuration
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
DATABASE_URL=sqlite:///./kisan_ai.db
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000
ENVIRONMENT=development
PORT=8000
HOST=0.0.0.0
```
> **Security Notice**: Keep `GEMINI_API_KEY` on the backend only. If left empty, the application uses its built-in expert agricultural heuristic engine.

### Frontend (`frontend/.env`)
```ini
# Backend API Base URL
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

---

## 🚀 Installation and Execution Instructions

### Prerequisites
- **Python**: Version 3.10 or higher
- **Node.js**: Version 18.0 or higher
- **Browser**: Google Chrome, Microsoft Edge, or Safari (Chrome recommended for optimal Web Speech API recognition).

---

### Step 1: Run Backend (FastAPI)

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. (Optional but recommended) Create and activate a virtual environment:
   ```bash
   # On Windows:
   python -m venv venv
   .\venv\Scripts\activate

   # On Linux / macOS:
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Launch the FastAPI server:
   ```bash
   python run.py
   # Or using uvicorn directly:
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```

5. **Verify Backend**:
   - Root Status: `http://localhost:8000/`
   - Interactive Swagger API Docs: `http://localhost:8000/docs`
   - Health Check: `http://localhost:8000/api/v1/assistant/health`

---

### Step 2: Run Frontend (React + Vite)

1. Open a separate terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

5. (Production Build):
   ```bash
   npm run build
   npm run preview
   ```

---

## 🧪 Testing the Voice Assistant

1. Ensure your browser has **microphone permissions enabled** for `http://localhost:5173`.
2. Select your preferred regional language (e.g., *हिन्दी (Hindi)*, *English*, *ਪੰਜਾਬੀ*, *मराठी*, *తెలుగు*, etc.) from the top-right language selector.
3. Click the large green **Microphone Button** on the Dashboard or Voice Assistant page.
4. Speak a query, for example:
   - *"गेहूं की फसल में पीलापन आ रहा है, क्या उपाय करें?"*
   - *"What is the current Mandi price for wheat in Madhya Pradesh?"*
   - *"सरसों में माहू कीट नियंत्रण के लिए जैविक दवा बताएं?"*
5. The assistant will transcribe your speech, generate structured advice with actionable dosages, and **speak the response back to you automatically**.
6. Switch to the **Mandi Prices** tab to browse real-time APMC commodity rates, or the **Crop Advisory** tab to test the symptom diagnostic engine.

---

## 🛡️ License

This project is built under the MIT License for the empowerment of Indian farmers and rural agricultural communities.
