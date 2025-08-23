# 🚀 AI Business Pitch Generator

## 📖 Overview
**AI Business Pitch Generator** is a web application that helps students and entrepreneurs quickly craft professional business pitches. By providing a startup idea in simple bullet points, the system automatically generates:

- 📝 Elevator Pitch
- 🎯 Tagline
- 💡 Value Proposition
- 📊 Competitor Suggestions
- 💰 Revenue Models

It’s designed for **hackathons, pitch fests, and startup ideation sessions**, enabling users to save time and focus on refining their ideas.

🔗 **Live Demo:** [AI Business Pitch Generator](https://pitch-bnb.pages.dev/)

---

## ⚙️ Tech Stack
- **Frontend:** React + Vite + TypeScript
- **Styling:** Tailwind CSS
- **AI Integration:** Google Gemini API
- **Build Tool:** Vite
- **Language:** TypeScript

---

## ✨ Features
✅ Generate full startup pitches from minimal input  
✅ AI-powered **taglines and value propositions**  
✅ Auto-suggests **competitors & revenue models**  
✅ Modern UI with **React + Tailwind**  
✅ Fast builds with **Vite**  
✅ Deployed on **Cloudflare Pages**

---

## 📂 Project Structure
```
pitch/                         # Root folder (React + Vite + TS project)
│
├── components/                # Reusable UI components
│   ├── ErrorMessage.tsx       # Component to display error messages
│   ├── Header.tsx             # Top navigation/header component
│   ├── IdeaInputForm.tsx      # Form where users enter startup bullet points
│   ├── LoadingSpinner.tsx     # Spinner shown while fetching AI response
│   ├── PitchDisplay.tsx       # Displays generated pitch results
│   ├── SectionCard.tsx        # UI card for displaying sections
│   ├── SlideDeck.tsx          # Displays generated slide-style output
│   └── WelcomeMessage.tsx     # Welcome/intro message
│
├── services/                  # API & utility services
│   └── geminiService.ts       # Service to call Google Gemini API
│
├── App.tsx                    # Main React component (app entry point)
├── index.tsx                  # React DOM entry point
├── index.html                 # HTML template for Vite
│
├── metadata.json              # Project metadata
├── package.json               # Dependencies and scripts
├── package-lock.json          # Locked dependency versions
├── README.md                  # Project documentation
│
├── tsconfig.json              # TypeScript configuration
├── types.ts                   # Custom TypeScript types/interfaces
└── vite.config.ts             # Vite configuration
```

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/AI-Business-Pitch-Generator.git
cd AI-Business-Pitch-Generator
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Set Up Environment Variables
Create a `.env` file in the root folder:
```env
VITE_GEMINI_API_KEY=your_api_key_here
```

### 4️⃣ Run the Development Server
```bash
npm run dev
```
👉 App runs at: `http://localhost:5173`

---

## 📸 Screenshots
### 🔹 Home Page
_Users enter startup bullet points here._

### 🔹 Generated Pitch
_AI-generated pitch with tagline, competitors, and revenue models._

---

## 📊 Example Input & Output

**Input:**
```
• Food delivery for students
• Affordable meals
• Fast service
```

**Output (Generated):**
- Elevator Pitch: "We deliver affordable, nutritious meals tailored for students, ensuring quick service and accessible pricing."
- Tagline: "Fast, Affordable, Student-Friendly Meals."
- Competitors: Swiggy, Zomato, Uber Eats
- Revenue Models: Subscription plans, delivery charges, partnerships with local messes

---

## 🤝 Contributing
We welcome contributions!

1. Fork the repo
2. Create a new branch
```bash
git checkout -b feature-new
```
3. Commit your changes
```bash
git commit -m "Added new feature"
```
4. Push and open a Pull Request

---

## 📜 License
This project is licensed under the **MIT License** – free to use, modify, and distribute with attribution.

---

## 🔮 Future Roadmap
- 🌍 Multi-language pitch generation
- 📑 Export pitch to **PDF/PowerPoint**
- 📊 AI-powered competitor analysis
- 🔑 User authentication for saved pitches


## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
