# Image2React

AI-powered tool that converts UI screenshots into ready-to-use React components.

## Screenshots

[![Screenshot](public/screenshot.png)](public/screenshot.png)
[![Screenshot2](public/screenshot2.png)](public/screenshot2.png)


## Demo

<video src="public/screencast.webm" width="100%" controls></video>

## Features

- Upload up to 3 UI screenshots
- Configure output options:
    - TypeScript or JavaScript
    - Tailwind CSS or inline styles
    - Single or multiple component files
    - Include comments or not
    - Add props when applicable
- Light/Dark mode support
- Copy code with one click
- Syntax highlighting with PrismJS

## Setup

1. Install dependencies:

    ```bash
    bun install
    ```

2. Create a `.env` file with your Gemini API key:

    ```
    GEMINI_API_KEY=your_api_key_here
    ```

3. Start the development server:

    ```bash
    bun run dev
    ```

4. Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- [TanStack Start](https://tanstack.com/start) - Full-stack React framework
- [TanStack Router](https://tanstack.com/router) - Type-safe routing
- [Tailwind CSS v4](https://tailwindcss.com) - Styling
- [shadcn/ui](https://ui.shadcn.com) - UI components
- [Google Gemini API](https://ai.google.dev) - AI model
- [PrismJS](https://prismjs.com) - Syntax highlighting

## Project Structure

```
src/
├── components/       # React components
│   ├── ui/          # shadcn UI components
│   ├── ImageUpload.tsx
│   ├── OptionsPanel.tsx
│   ├── CodeViewer.tsx
│   └── ThemeToggle.tsx
├── lib/             # Utilities and AI integration
│   ├── gemini.ts    # Server function for Gemini API
│   ├── prompt.ts    # Prompt builder
│   └── utils.ts     # Utility functions
├── routes/          # TanStack Router pages
├── types/           # TypeScript type definitions
└── styles.css       # Global styles
```
