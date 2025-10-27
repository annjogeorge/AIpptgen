import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import geminiService from '../services/geminiService';

const useStore = create((set, get) => ({
  // Presentation state
  presentation: {
    id: uuidv4(),
    title: 'Untitled Presentation',
    slides: [
      {
        id: uuidv4(),
        elements: [
          {
            id: uuidv4(),
            type: 'text',
            content: 'Welcome to AI Presentation Maker',
            x: 50,
            y: 100,
            width: 600,
            height: 80,
            fontSize: 32,
            fontWeight: 'bold',
            color: '#1f2937',
            textAlign: 'center',
          }
        ],
        background: '#ffffff',
        transition: 'fade',
      }
    ],
  },
  
  // UI state
  currentSlideIndex: 0,
  selectedElementId: null,
  isPresenting: false,
  showAIModal: false,
  draggedElement: null,
  
  // Actions
  addSlide: () => set((state) => ({
    presentation: {
      ...state.presentation,
      slides: [
        ...state.presentation.slides,
        {
          id: uuidv4(),
          elements: [],
          background: '#ffffff',
          transition: 'fade',
        }
      ]
    }
  })),
  
  deleteSlide: (slideIndex) => set((state) => {
    if (state.presentation.slides.length <= 1) return state;
    
    const newSlides = state.presentation.slides.filter((_, index) => index !== slideIndex);
    const newCurrentIndex = slideIndex >= newSlides.length ? newSlides.length - 1 : state.currentSlideIndex;
    
    return {
      presentation: {
        ...state.presentation,
        slides: newSlides
      },
      currentSlideIndex: newCurrentIndex
    };
  }),
  
  setCurrentSlide: (index) => set({ currentSlideIndex: index, selectedElementId: null }),
  
  addElement: (element) => set((state) => {
    const newElement = {
      id: uuidv4(),
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      ...element,
    };
    
    const updatedSlides = state.presentation.slides.map((slide, index) =>
      index === state.currentSlideIndex
        ? { ...slide, elements: [...slide.elements, newElement] }
        : slide
    );
    
    return {
      presentation: {
        ...state.presentation,
        slides: updatedSlides
      },
      selectedElementId: newElement.id
    };
  }),
  
  updateElement: (elementId, updates) => set((state) => {
    const updatedSlides = state.presentation.slides.map((slide, index) =>
      index === state.currentSlideIndex
        ? {
            ...slide,
            elements: slide.elements.map(element =>
              element.id === elementId ? { ...element, ...updates } : element
            )
          }
        : slide
    );
    
    return {
      presentation: {
        ...state.presentation,
        slides: updatedSlides
      }
    };
  }),
  
  deleteElement: (elementId) => set((state) => {
    const updatedSlides = state.presentation.slides.map((slide, index) =>
      index === state.currentSlideIndex
        ? {
            ...slide,
            elements: slide.elements.filter(element => element.id !== elementId)
          }
        : slide
    );
    
    return {
      presentation: {
        ...state.presentation,
        slides: updatedSlides
      },
      selectedElementId: state.selectedElementId === elementId ? null : state.selectedElementId
    };
  }),
  
  setSelectedElement: (elementId) => set({ selectedElementId: elementId }),
  
  moveSlide: (dragIndex, hoverIndex) => set((state) => {
    const dragSlide = state.presentation.slides[dragIndex];
    const newSlides = [...state.presentation.slides];
    newSlides.splice(dragIndex, 1);
    newSlides.splice(hoverIndex, 0, dragSlide);
    
    return {
      presentation: {
        ...state.presentation,
        slides: newSlides
      },
      currentSlideIndex: hoverIndex
    };
  }),
  
  updatePresentationTitle: (title) => set((state) => ({
    presentation: {
      ...state.presentation,
      title
    }
  })),
  
  setPresenting: (isPresenting) => set({ isPresenting }),
  
  setShowAIModal: (show) => set({ showAIModal: show }),
  
  generateAIContent: async (prompt, presentationType = 'general') => {
    try {
      const slideElements = await geminiService.generateSlideContent(prompt);
      return slideElements;
    } catch (error) {
      console.error('Error generating AI content:', error);
      // Fallback to mock content
      const mockContent = [
        {
          id: uuidv4(),
          type: 'text',
          content: `AI Generated: ${prompt}`,
          fontSize: 28,
          fontWeight: 'bold',
          color: '#1f2937',
        },
        {
          id: uuidv4(),
          type: 'text',
          content: 'This is AI-generated content based on your prompt. It demonstrates how AI can help create presentation content automatically.',
          fontSize: 16,
          color: '#4b5563',
        }
      ];
      return mockContent;
    }
  },

  generateFullPresentation: async (topic, slideCount = 5, presentationType = 'general') => {
    try {
      console.log('Store: Starting full presentation generation');
      
      // Test API connection first
      const testResult = await geminiService.testConnection();
      console.log('API test result:', testResult);
      
      if (!testResult.success) {
        console.warn('API test failed, using mock data:', testResult.error);
      }
      
      const presentationData = await geminiService.generatePresentation(topic, slideCount, presentationType);
      console.log('Received presentation data:', presentationData);
      
      set(() => ({
        presentation: {
          id: uuidv4(),
          title: presentationData.title,
          slides: presentationData.slides.map(slide => ({
            ...slide,
            id: slide.id || uuidv4(),
          }))
        },
        currentSlideIndex: 0,
        selectedElementId: null,
        showAIModal: false
      }));
      
      return presentationData;
    } catch (error) {
      console.error('Error generating full presentation:', error);
      throw error;
    }
  },
  
  addAIGeneratedSlide: async (prompt, presentationType = 'general') => {
    const content = await get().generateAIContent(prompt, presentationType);
    
    set((state) => {
      const newSlide = {
        id: uuidv4(),
        elements: content,
        background: '#ffffff',
        transition: 'fade',
      };
      
      return {
        presentation: {
          ...state.presentation,
          slides: [...state.presentation.slides, newSlide]
        },
        currentSlideIndex: state.presentation.slides.length,
        showAIModal: false
      };
    });
  },
  
  savePresentation: () => {
    const state = get();
    localStorage.setItem('aiPptPresentation', JSON.stringify(state.presentation));
  },
  
  loadPresentation: () => {
    const saved = localStorage.getItem('aiPptPresentation');
    if (saved) {
      const presentation = JSON.parse(saved);
      set({ 
        presentation,
        currentSlideIndex: 0,
        selectedElementId: null 
      });
    }
  },
}));

export default useStore;
