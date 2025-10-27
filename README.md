# AI Presentation Maker

A powerful, modern presentation creation tool built with React.js that leverages AI to help create engaging presentations quickly and efficiently.

## 🚀 Features

### User Interface

- **Clean, Modern Design**: Intuitive interface with slide editor and preview panels
- **Responsive Layout**: Works seamlessly on different screen sizes
- **Slide Navigation**: Easy-to-use sidebar with thumbnail previews
- **Real-time Preview**: Live preview of your presentation as you edit

### Core Functionality

- **Drag & Drop**: Intuitive drag-and-drop for slide elements and slide reordering
- **Multiple Element Types**: Support for text, images, and shapes
- **Rich Text Formatting**: Font size, weight, color, and alignment options
- **Image Support**: Upload and position images with easy URL input
- **Shape Tools**: Add rectangles and circles with customizable colors

### AI Integration

- **Real AI Content Generation**: Powered by Google Gemini AI
- **Full Presentation Generation**: Create complete presentations from a single topic
- **Single Slide Generation**: Add individual AI-generated slides
- **Template System**: Choose from different presentation styles (business, educational, marketing, etc.)
- **Smart Content Structuring**: AI automatically organizes content with titles, bullet points, and layouts
- **Fallback Support**: Works with mock data when API key is not configured

### Presentation Features

- **Full-Screen Mode**: Professional presentation mode with navigation controls
- **Auto-Play**: Automatic slide progression with customizable timing
- **Keyboard Navigation**: Navigate with arrow keys and spacebar
- **Progress Tracking**: Visual progress indicator during presentations

### Export & Storage

- **PDF Export**: High-quality PDF generation for sharing and printing
- **Local Storage**: Save and load presentations locally
- **Cross-Session Persistence**: Your work is automatically saved

## 🛠️ Technology Stack

- **Frontend**: React 19 with Vite
- **Styling**: Tailwind CSS with custom components
- **State Management**: Zustand for efficient state handling
- **Drag & Drop**: @dnd-kit for smooth interactions
- **PDF Generation**: jsPDF with html2canvas
- **Icons**: Heroicons for consistent iconography
- **Color Picker**: react-colorful for element styling

## 📦 Installation & Setup

1. **Clone or navigate to the project directory**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up Gemini AI API** (Optional but recommended):
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the `.env.example` file to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Replace `your_gemini_api_key_here` with your actual API key in the `.env` file
   - **Note**: Without an API key, the app will use mock AI responses

4. **Start the development server**:
   ```bash
   npm run dev
   ```
5. **Open your browser** and navigate to `http://localhost:5173`

## 🎯 Usage

### Creating Your First Presentation

1. **Add Content**: Use the toolbar to add text, images, or shapes
2. **Customize Elements**: Select any element to modify its properties in the preview panel
3. **AI Generation**: Click "AI Generate" to create content automatically
4. **Organize Slides**: Drag slides in the sidebar to reorder them

### Editing Elements

- **Select**: Click on any element to select it
- **Edit Text**: Double-click text elements to edit content
- **Move**: Drag elements to reposition them
- **Resize**: Use corner handles to resize selected elements
- **Style**: Use the properties panel to customize appearance

### AI Features

- **Open AI Modal**: Click the "AI Generate" button in the toolbar
- **Choose Template**: Select from business, educational, marketing, or creative templates
- **Enter Prompt**: Describe what you want the slide to contain
- **Generate**: AI creates relevant content automatically

### Presentation Mode

- **Start Presenting**: Click the "Present" button to enter full-screen mode
- **Navigate**: Use arrow keys, spacebar, or on-screen controls
- **Auto-Play**: Enable automatic progression through slides
- **Exit**: Press Escape or click the exit button

### Exporting

- **PDF Export**: Click "Export PDF" to generate a downloadable PDF
- **Save/Load**: Use the save and load buttons to manage your presentations

## 🎨 Customization

The application uses a modular component structure that makes it easy to extend:

- **Add New Element Types**: Extend the element system in `SlideElement.jsx`
- **Custom Templates**: Add new AI templates in `AIModal.jsx`
- **Styling**: Modify Tailwind classes or add custom CSS in `index.css`
- **State Management**: Extend the Zustand store in `useStore.js`

## 🔧 Development

### Project Structure

```
src/
├── components/          # React components
│   ├── AIModal.jsx     # AI content generation interface
│   ├── ElementProperties.jsx  # Properties panel
│   ├── PresentationMode.jsx   # Full-screen presentation
│   ├── Sidebar.jsx     # Slide navigation
│   ├── SlideEditor.jsx # Main editing canvas
│   ├── SlideElement.jsx # Individual slide elements
│   ├── SlideThumbnail.jsx # Slide previews
│   └── Toolbar.jsx     # Main toolbar
├── store/
│   └── useStore.js     # Zustand state management
├── App.jsx             # Main application component
├── main.jsx           # Application entry point
└── index.css          # Global styles and Tailwind
```

### Key Dependencies

- `@dnd-kit/core` - Drag and drop functionality
- `@dnd-kit/sortable` - Sortable lists for slides
- `@heroicons/react` - Icon library
- `html2canvas` - Canvas-based screenshot generation
- `jspdf` - PDF generation
- `react-colorful` - Color picker component
- `uuid` - Unique ID generation
- `zustand` - State management

## 🤝 Contributing

This is a demonstration project showcasing modern React development practices and AI integration patterns. Feel free to extend it with:

- Real AI API integration (OpenAI, Claude, etc.)
- More element types (charts, tables, videos)
- Cloud storage integration
- Collaborative editing features
- Animation and transition effects

## 📄 License

This project is open source and available under the MIT License.
