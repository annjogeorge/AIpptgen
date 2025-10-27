import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiService {
  constructor() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    console.log('Gemini API Key present:', !!apiKey);
    console.log('API Key starts with:', apiKey ? apiKey.substring(0, 10) + '...' : 'No key');
    
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      console.warn('Gemini API key not configured. Using mock responses.');
      this.genAI = null;
    } else {
      try {
        this.genAI = new GoogleGenerativeAI(apiKey);
        // Try different model names in case of API changes
        this.model = this.genAI.getGenerativeModel({ 
          model: 'gemini-1.5-flash'  // Updated model name
        });
        console.log('Gemini AI initialized successfully with gemini-1.5-flash');
      } catch (error) {
        console.error('Failed to initialize Gemini AI:', error);
        try {
          // Fallback to older model name
          this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
          console.log('Gemini AI initialized with fallback model gemini-pro');
        } catch (fallbackError) {
          console.error('Failed to initialize with fallback model:', fallbackError);
          this.genAI = null;
        }
      }
    }
  }

  async testConnection() {
    if (!this.genAI || !this.model) {
      console.error('Gemini AI not initialized');
      return { success: false, error: 'Gemini AI not initialized' };
    }

    try {
      console.log('Testing Gemini API connection...');
      const result = await this.model.generateContent('Test connection');
      const response = await result.response;
      const text = response.text();
      console.log('Test connection successful:', text);
      return { success: true, response: text };
    } catch (error) {
      console.error('Test connection failed:', error);
      
      // Provide more specific error information
      if (error.message?.includes('API key')) {
        return { success: false, error: 'Invalid API key' };
      } else if (error.message?.includes('403')) {
        return { success: false, error: 'API access forbidden - check API key permissions' };
      } else if (error.message?.includes('404')) {
        return { success: false, error: 'Model not found - check model name' };
      } else if (error.message?.includes('CORS')) {
        return { success: false, error: 'CORS error - API may not support browser requests' };
      } else {
        return { success: false, error: error.message || 'Unknown error' };
      }
    }
  }

  async generatePresentation(topic, slideCount = 5, presentationType = 'general') {
    console.log('Generating presentation for topic:', topic);
    console.log('Slide count:', slideCount, 'Type:', presentationType);
    console.log('GenAI available:', !!this.genAI);
    
    try {
      if (!this.genAI) {
        console.log('Using mock presentation - no AI available');
        return this.getMockPresentation(topic, slideCount);
      }

      const prompt = this.buildPrompt(topic, slideCount, presentationType);
      console.log('Generated prompt:', prompt.substring(0, 200) + '...');
      
      console.log('Calling Gemini API...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('Gemini response received:', text.substring(0, 200) + '...');
      
      return this.parseGeminiResponse(text);
    } catch (error) {
      console.error('Error generating presentation with Gemini:', error);
      console.log('Falling back to mock presentation');
      return this.getMockPresentation(topic, slideCount);
    }
  }

  buildPrompt(topic, slideCount, presentationType) {
    const typePrompts = {
      general: 'Create a comprehensive presentation',
      business: 'Create a professional business presentation',
      educational: 'Create an educational presentation suitable for learning',
      marketing: 'Create a marketing presentation with persuasive content',
      creative: 'Create a creative and visually engaging presentation'
    };

    return `${typePrompts[presentationType] || typePrompts.general} about "${topic}".

Create exactly ${slideCount} slides with the following structure:

For each slide, provide:
1. A clear, engaging title
2. Main content points (2-4 bullet points or paragraphs)
3. Suggested visual elements or layout hints

Format your response as JSON with this exact structure:
{
  "title": "${topic}",
  "slides": [
    {
      "title": "Slide Title",
      "content": [
        "Main point 1",
        "Main point 2",
        "Main point 3"
      ],
      "layout": "title-and-content",
      "visualHints": "Suggested visual elements or layout description"
    }
  ]
}

Available layouts: "title-only", "title-and-content", "two-column", "image-focus", "conclusion"

Make sure the content is:
- Clear and concise
- Appropriately structured for ${presentationType} presentation
- Engaging and informative
- Suitable for the topic "${topic}"

Return only the JSON, no additional text.`;
  }

  parseGeminiResponse(responseText) {
    try {
      // Clean the response to extract JSON
      let jsonText = responseText.trim();
      
      // Remove markdown code blocks if present
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/```json\n?/, '').replace(/\n?```$/, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```\n?/, '').replace(/\n?```$/, '');
      }
      
      const parsedResponse = JSON.parse(jsonText);
      
      // Validate the response structure
      if (!parsedResponse.slides || !Array.isArray(parsedResponse.slides)) {
        throw new Error('Invalid response structure');
      }
      
      return this.convertToSlideFormat(parsedResponse);
    } catch (error) {
      console.error('Error parsing Gemini response:', error);
      console.log('Raw response:', responseText);
      
      // Fallback to mock data if parsing fails
      return this.getMockPresentation(responseText.substring(0, 50), 5);
    }
  }

  convertToSlideFormat(geminiResponse) {
    const slides = geminiResponse.slides.map((slide, index) => {
      const elements = [];
      let yPosition = 80;
      
      // Add title
      elements.push({
        id: `title_${index}`,
        type: 'text',
        content: slide.title,
        x: 50,
        y: yPosition,
        width: 700,
        height: 60,
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1f2937',
        textAlign: 'center',
      });
      
      yPosition += 100;
      
      // Add content points
      if (slide.content && Array.isArray(slide.content)) {
        slide.content.forEach((point, pointIndex) => {
          elements.push({
            id: `content_${index}_${pointIndex}`,
            type: 'text',
            content: `• ${point}`,
            x: 80,
            y: yPosition,
            width: 640,
            height: 40,
            fontSize: 18,
            fontWeight: 'normal',
            color: '#374151',
            textAlign: 'left',
          });
          yPosition += 60;
        });
      }
      
      // Add visual hint as a note (if space allows)
      if (slide.visualHints && yPosition < 350) {
        elements.push({
          id: `hint_${index}`,
          type: 'text',
          content: `💡 Visual suggestion: ${slide.visualHints}`,
          x: 50,
          y: yPosition,
          width: 700,
          height: 40,
          fontSize: 14,
          fontWeight: 'normal',
          color: '#6b7280',
          textAlign: 'left',
        });
      }
      
      return {
        id: `slide_${index}`,
        elements,
        background: '#ffffff',
        transition: 'fade',
      };
    });
    
    return {
      title: geminiResponse.title || 'AI Generated Presentation',
      slides
    };
  }

  getMockPresentation(topic, slideCount) {
    const slides = [];
    
    // Title slide
    slides.push({
      id: 'slide_0',
      elements: [
        {
          id: 'title_0',
          type: 'text',
          content: topic,
          x: 50,
          y: 150,
          width: 700,
          height: 80,
          fontSize: 36,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center',
        },
        {
          id: 'subtitle_0',
          type: 'text',
          content: 'AI Generated Presentation',
          x: 50,
          y: 250,
          width: 700,
          height: 40,
          fontSize: 20,
          fontWeight: 'normal',
          color: '#6b7280',
          textAlign: 'center',
        }
      ],
      background: '#ffffff',
      transition: 'fade',
    });
    
    // Content slides
    for (let i = 1; i < slideCount; i++) {
      slides.push({
        id: `slide_${i}`,
        elements: [
          {
            id: `title_${i}`,
            type: 'text',
            content: `${topic} - Section ${i}`,
            x: 50,
            y: 80,
            width: 700,
            height: 60,
            fontSize: 28,
            fontWeight: 'bold',
            color: '#1f2937',
            textAlign: 'center',
          },
          {
            id: `content_${i}_1`,
            type: 'text',
            content: `• Key point about ${topic}`,
            x: 80,
            y: 180,
            width: 640,
            height: 40,
            fontSize: 18,
            fontWeight: 'normal',
            color: '#374151',
            textAlign: 'left',
          },
          {
            id: `content_${i}_2`,
            type: 'text',
            content: `• Important information related to the topic`,
            x: 80,
            y: 240,
            width: 640,
            height: 40,
            fontSize: 18,
            fontWeight: 'normal',
            color: '#374151',
            textAlign: 'left',
          },
          {
            id: `content_${i}_3`,
            type: 'text',
            content: `• Additional details and insights`,
            x: 80,
            y: 300,
            width: 640,
            height: 40,
            fontSize: 18,
            fontWeight: 'normal',
            color: '#374151',
            textAlign: 'left',
          }
        ],
        background: '#ffffff',
        transition: 'fade',
      });
    }
    
    return {
      title: `${topic} - Presentation`,
      slides
    };
  }

  async generateSlideContent(prompt, slideIndex = 0) {
    try {
      if (!this.genAI) {
        return this.getMockSlideContent(prompt);
      }

      const enhancedPrompt = `Create content for a single presentation slide about: "${prompt}"

Provide:
1. A clear, engaging title
2. 3-4 main content points
3. Keep it concise and presentation-friendly

Format as JSON:
{
  "title": "Slide Title",
  "content": [
    "Point 1",
    "Point 2", 
    "Point 3"
  ]
}

Return only the JSON, no additional text.`;

      const result = await this.model.generateContent(enhancedPrompt);
      const response = await result.response;
      const text = response.text();
      
      return this.parseSlideResponse(text, slideIndex);
    } catch (error) {
      console.error('Error generating slide content:', error);
      return this.getMockSlideContent(prompt);
    }
  }

  parseSlideResponse(responseText, slideIndex) {
    try {
      let jsonText = responseText.trim();
      
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/```json\n?/, '').replace(/\n?```$/, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```\n?/, '').replace(/\n?```$/, '');
      }
      
      const parsed = JSON.parse(jsonText);
      return this.convertSingleSlideToFormat(parsed, slideIndex);
    } catch (error) {
      console.error('Error parsing slide response:', error);
      return this.getMockSlideContent(responseText.substring(0, 50));
    }
  }

  convertSingleSlideToFormat(slideData, slideIndex) {
    const elements = [];
    let yPosition = 80;
    
    // Add title
    elements.push({
      id: `ai_title_${slideIndex}`,
      type: 'text',
      content: slideData.title,
      x: 50,
      y: yPosition,
      width: 700,
      height: 60,
      fontSize: 28,
      fontWeight: 'bold',
      color: '#1f2937',
      textAlign: 'center',
    });
    
    yPosition += 100;
    
    // Add content points
    if (slideData.content && Array.isArray(slideData.content)) {
      slideData.content.forEach((point, pointIndex) => {
        elements.push({
          id: `ai_content_${slideIndex}_${pointIndex}`,
          type: 'text',
          content: `• ${point}`,
          x: 80,
          y: yPosition,
          width: 640,
          height: 40,
          fontSize: 18,
          fontWeight: 'normal',
          color: '#374151',
          textAlign: 'left',
        });
        yPosition += 60;
      });
    }
    
    return elements;
  }

  getMockSlideContent(prompt) {
    return [
      {
        id: 'mock_title',
        type: 'text',
        content: `About ${prompt}`,
        x: 50,
        y: 80,
        width: 700,
        height: 60,
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1f2937',
        textAlign: 'center',
      },
      {
        id: 'mock_content_1',
        type: 'text',
        content: `• Key insight about ${prompt}`,
        x: 80,
        y: 180,
        width: 640,
        height: 40,
        fontSize: 18,
        fontWeight: 'normal',
        color: '#374151',
        textAlign: 'left',
      },
      {
        id: 'mock_content_2',
        type: 'text',
        content: '• Important considerations and implications',
        x: 80,
        y: 240,
        width: 640,
        height: 40,
        fontSize: 18,
        fontWeight: 'normal',
        color: '#374151',
        textAlign: 'left',
      },
      {
        id: 'mock_content_3',
        type: 'text',
        content: '• Future outlook and recommendations',
        x: 80,
        y: 300,
        width: 640,
        height: 40,
        fontSize: 18,
        fontWeight: 'normal',
        color: '#374151',
        textAlign: 'left',
      }
    ];
  }
}

export default new GeminiService();
