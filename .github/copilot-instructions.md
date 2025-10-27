<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# AI Presentation Maker - Copilot Instructions

This is a React.js application for creating AI-powered presentations with the following key features:

## Project Structure

- **React 19** with **Vite** as the build tool
- **Zustand** for state management (no Redux)
- **Tailwind CSS** for styling
- **@dnd-kit** for drag-and-drop functionality
- **jsPDF** and **html2canvas** for PDF export
- **Heroicons** for icons

## Key Components

- `App.jsx` - Main application layout with DnD context
- `useStore.js` - Zustand store for application state
- `SlideEditor.jsx` - Main slide editing canvas
- `Sidebar.jsx` - Slide navigation and thumbnails
- `Toolbar.jsx` - Main toolbar with tools and actions
- `SlideElement.jsx` - Individual slide elements (text, image, shape)
- `ElementProperties.jsx` - Properties panel for selected elements
- `PresentationMode.jsx` - Full-screen presentation mode
- `AIModal.jsx` - AI content generation interface

## State Management

- Use Zustand store for all application state
- Store includes presentation data, UI state, and actions
- Elements have properties like position (x, y), size (width, height), styling

## Styling Guidelines

- Use Tailwind CSS classes exclusively
- Custom CSS classes are defined in `index.css` using `@layer components`
- Consistent color scheme with blue primary colors
- Responsive design patterns

## Element Types

1. **Text Elements**: content, fontSize, fontWeight, color, textAlign
2. **Image Elements**: src (base64 or URL), width, height
3. **Shape Elements**: shape type (rectangle/circle), backgroundColor

## Drag and Drop

- Uses @dnd-kit for both slide reordering and element positioning
- Elements can be dragged within the slide canvas
- Slides can be reordered in the sidebar

## AI Integration

- Mock AI responses for content generation
- Template-based content creation
- Should be easily extensible for real AI API integration

## Code Conventions

- Use functional components with React hooks
- Prefer async/await over Promises
- Use proper TypeScript-style prop destructuring
- Include proper error handling
- Use semantic HTML and accessibility attributes

When working on this project, prioritize:

1. Maintaining the existing architecture
2. Following the established patterns
3. Ensuring proper state management through Zustand
4. Maintaining responsive design
5. Keeping drag-and-drop functionality intact
