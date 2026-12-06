# Chef Groq Recipe App

Chef Groq is a React recipe generator that helps users turn the ingredients they already have into recipe ideas. Users can add ingredients to a list and, after adding at least four ingredients, ask Groq to generate a recipe.

The generated response is returned in Markdown and rendered inside the application with formatted headings, lists, and other Markdown elements.

## Features

- Add ingredients through an interactive form
- View the list of available ingredients
- Generate a recipe using Groq's AI chat model
- Receive recipe suggestions in a readable Markdown format
- Smoothly scroll to the generated recipe
- Responsive, utility-first styling with Tailwind CSS

## Tech Stack

- **React 19** - Builds the user interface with components and state
- **Vite** - Provides the development server, build process, and hot module replacement
- **Tailwind CSS 4** - Handles layout, colors, spacing, and responsive styling
- **Groq SDK** - Sends the ingredient list to an AI model and receives a recipe
- **React Markdown** - Renders the generated recipe Markdown
- **Remark GFM** - Supports GitHub Flavored Markdown
- **ESLint** - Checks JavaScript and React code quality

## What I Learned

This project helped me learn and practice important React concepts, including:

- Creating reusable function components
- Passing props between components
- Managing application state with `useState`
- Handling form submissions and user input
- Updating lists from previous state
- Using `useRef` to reference elements in the page
- Using `useEffect` to respond to state changes
- Rendering dynamic lists and conditional UI
- Calling asynchronous APIs
- Handling API responses and errors
- Rendering generated content with React Markdown

I also learned how to use Tailwind CSS for fast, responsive interface styling, including flexbox layouts, spacing, typography, colors, borders, and custom CSS variables.

## Project Structure

```text
src/
├── App.jsx                 # Main application component
├── main.jsx                # React application entry point
├── index.css               # Tailwind import and theme variables
├── assets/                 # Images and icons
└── components/
    ├── Header.jsx          # Application header
    ├── MainContent.jsx     # Ingredient and recipe state management
    ├── IngredientsList.jsx # Ingredient list and recipe action
    └── ModelRecipe.jsx     # Markdown recipe output
ai.js                       # Groq API configuration and request
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A Groq API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/seyar1382/recipe-app.git
   cd recipe-app
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create an `.env` file in the project root and add your Groq API key:

   ```env
   VITE_GROQ_API_KEY=your_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## AI API Note

The Groq request is currently configured for a browser-based demo. The API key is provided through `VITE_GROQ_API_KEY`, so it will be included in the client bundle. For a production application, API calls should be moved to a secure backend so the API key is not exposed to users.
