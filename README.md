# AI Sous-Chef 🧑‍🍳

An intelligent cooking assistant powered by the Google Gemini API. AI Sous-Chef helps you transform ingredients into delicious recipes, create personalized meal plans, and reduce food waste, all through an intuitive and beautiful interface.

![AI Sous-Chef Screenshot](https://storage.googleapis.com/aip-dev-source-public/public/2024-07-26T17-57-55.074Z/ai-sous-chef-screenshot.png)

---

## ✨ Key Features

*   **Dynamic Recipe Generation**: 
    *   Input ingredients you have on hand manually.
    *   Use your device's camera to snap a photo of your ingredients.
    *   Select dietary preferences like Vegan, Gluten-Free, Keto, and more.
*   **Comprehensive Meal Planning**:
    *   Generate weekly or monthly meal plans tailored to your goals (e.g., Weight Loss, Muscle Gain, Balanced Diet).
    *   Specify allergies and ingredients to avoid for a truly custom plan.
    *   Automatically generates a consolidated shopping list for the entire plan.
*   **Interactive & User-Friendly UI**:
    *   Clean, responsive design built with React and Tailwind CSS.
    *   Separate, intuitive forms for creating recipes and plans.
    *   Beautifully formatted displays for the generated recipes and meal plans.
*   **PDF Export**: 
    *   Download your complete meal plan as a multi-page, professionally formatted PDF, including a calendar view, daily breakdowns, and a shopping list.

---

## 🛠️ Tech Stack

*   **Frontend**: [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/)
*   **AI Model**: [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash`)
*   **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
*   **Module Loading**: `importmap` for dependency management directly in the browser.

---

## ⚙️ How It Works

The application leverages the power of Google's Gemini API with structured JSON output to function as a reliable assistant.

1.  **User Input**: The user fills out a form, providing ingredients (text or image), dietary preferences, and/or meal plan goals.
2.  **Prompt Engineering**: The frontend constructs a detailed prompt for the Gemini API based on the user's input.
3.  **Structured Output**: The request specifies a strict JSON schema (`responseSchema`) that the AI model must follow, ensuring the data is predictable and easy to parse.
4.  **API Call**: The `geminiService.ts` handles the API call to Google.
5.  **Rendering**: The React frontend parses the structured JSON response and renders it into a user-friendly component (`RecipeDisplay` or `PlanDisplay`).
6.  **PDF Generation**: For meal plans, the `jsPDF` library is used to dynamically create a downloadable document from the generated data.

---

## 🚀 Running the Project

This project is designed to run directly in the browser without a complex build setup, thanks to `importmap`.

### Prerequisites

*   [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/)
*   A modern web browser that supports `importmap` (Chrome, Firefox, Safari, Edge).
*   An API key for the Google Gemini API.

### Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-sous-chef.git
    cd ai-sous-chef
    ```

2.  **Install dependencies:**
    This command will install the necessary development dependencies, like `live-server`.
    ```bash
    npm install
    ```

3.  **API Key Configuration:**
    The application is configured to use an API key from `process.env.API_KEY`. In a browser-based environment where `process.env` isn't available, this setup assumes the key is injected by the hosting environment.

4.  **Run the development server:**
    This command starts a local web server.
    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Open your browser and navigate to the URL provided by `live-server` (usually `http://127.0.0.1:8080` or `http://localhost:8080`).

---

## 📂 Project Structure

```
/
├── components/         # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── RecipeInputForm.tsx
│   ├── PlanInputForm.tsx
│   ├── RecipeDisplay.tsx
│   ├── PlanDisplay.tsx
│   └── ...
├── services/           # API service layer
│   └── geminiService.ts  # Handles all communication with the Gemini API
├── index.html          # Main HTML entry point with importmap
├── index.tsx           # React application root
├── App.tsx             # Main application component and state management
├── types.ts            # TypeScript interfaces and Gemini schemas
├── package.json        # Project configuration and scripts
└── README.md           # This file
```