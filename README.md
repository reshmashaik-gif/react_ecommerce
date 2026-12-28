
# CartifyAI – AI E-commerce Frontend

CartifyAI is a React-based e-commerce frontend redesigned to demonstrate the frontend skills required for modern AI-commerce products.

## Features
- Responsive product discovery UI
- Product search and category filtering
- Product detail page
- REST-style API integration with Axios + JSON Server
- Loading, error, and empty states
- AI-style shopping assistant UI
- Budget-aware product recommendations using product data
- Accessible labels and keyboard-friendly controls
- Lazy-loaded product images
- Responsive layouts for desktop, tablet, and mobile
- Admin/product management flow retained from the original project

## Tech stack
React, Vite, React Router, Axios, JavaScript, CSS, JSON Server.

## Run locally

```bash
npm install
npm run server
```

In another terminal:

```bash
npm run dev
```

Open the Vite URL shown in the terminal.

## AI note
The assistant is currently a frontend/demo implementation. It uses product data and simple matching rules rather than a real LLM API. This keeps the project safe to run locally while demonstrating the UI/UX patterns used by AI shopping assistants: chat state, loading state, recommendation cards, and navigation to products.

## Frontend concepts demonstrated
- Component-based architecture
- React state and effects
- Controlled inputs
- Client-side filtering
- REST API consumption
- Async loading/error handling
- Responsive CSS
- Accessibility basics
- Reusable UI patterns
