import React, { useState, useEffect, useCallback } from 'react';
import useStore from '../store/useStore';
import { 
  XMarkIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  PlayIcon,
  PauseIcon 
} from '@heroicons/react/24/outline';

const PresentationMode = () => {
  const { 
    presentation, 
    setPresenting,
    currentSlideIndex,
    setCurrentSlide 
  } = useStore();
  
  const [presentationSlideIndex, setPresentationSlideIndex] = useState(currentSlideIndex);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoPlayInterval, setAutoPlayInterval] = useState(null);

  const currentSlide = presentation.slides[presentationSlideIndex];

  const goToNextSlide = useCallback(() => {
    if (presentationSlideIndex < presentation.slides.length - 1) {
      setPresentationSlideIndex(prev => prev + 1);
    }
  }, [presentationSlideIndex, presentation.slides.length]);

  const goToPrevSlide = useCallback(() => {
    if (presentationSlideIndex > 0) {
      setPresentationSlideIndex(prev => prev - 1);
    }
  }, [presentationSlideIndex]);

  const handleKeyPress = useCallback((e) => {
    switch (e.key) {
      case 'Escape':
        setPresenting(false);
        break;
      case 'ArrowRight':
      case ' ':
        e.preventDefault();
        goToNextSlide();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        goToPrevSlide();
        break;
      case 'Home':
        e.preventDefault();
        setPresentationSlideIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setPresentationSlideIndex(presentation.slides.length - 1);
        break;
      default:
        break;
    }
  }, [setPresenting, goToNextSlide, goToPrevSlide, presentation.slides.length]);

  const toggleAutoPlay = () => {
    setIsAutoPlaying(prev => !prev);
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setPresentationSlideIndex(prev => {
          if (prev >= presentation.slides.length - 1) {
            setIsAutoPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 5000); // 5 seconds per slide
      
      setAutoPlayInterval(interval);
    } else {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        setAutoPlayInterval(null);
      }
    }

    return () => {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
      }
    };
  }, [isAutoPlaying, presentation.slides.length]);

  const exitPresentation = () => {
    setCurrentSlide(presentationSlideIndex);
    setPresenting(false);
  };

  if (!currentSlide) {
    return (
      <div className="presentation-mode">
        <div className="text-white text-center">
          <div className="text-2xl mb-4">No slides available</div>
          <button
            onClick={() => setPresenting(false)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Exit Presentation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="presentation-mode">
      {/* Control bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <div className="flex items-center space-x-4">
          <span className="text-white text-sm">
            {presentationSlideIndex + 1} / {presentation.slides.length}
          </span>
          <button
            onClick={toggleAutoPlay}
            className="text-white hover:text-gray-300 transition-colors"
            title={isAutoPlaying ? "Pause auto-play" : "Start auto-play"}
          >
            {isAutoPlaying ? (
              <PauseIcon className="h-6 w-6" />
            ) : (
              <PlayIcon className="h-6 w-6" />
            )}
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={goToPrevSlide}
            disabled={presentationSlideIndex === 0}
            className="text-white hover:text-gray-300 disabled:text-gray-600 transition-colors"
            title="Previous slide (←)"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          
          <button
            onClick={goToNextSlide}
            disabled={presentationSlideIndex === presentation.slides.length - 1}
            className="text-white hover:text-gray-300 disabled:text-gray-600 transition-colors"
            title="Next slide (→)"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
          
          <button
            onClick={exitPresentation}
            className="text-white hover:text-gray-300 transition-colors"
            title="Exit presentation (Esc)"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Main slide content */}
      <div className="presentation-slide">
        <div
          className="relative"
          style={{
            width: '90vw',
            height: '90vh',
            maxWidth: '1200px',
            maxHeight: '675px',
            backgroundColor: currentSlide.background,
            aspectRatio: '16/9',
          }}
        >
          {currentSlide.elements.map((element) => {
            const scaleX = window.innerWidth * 0.9 / 800;
            const scaleY = window.innerHeight * 0.9 / 450;
            const scale = Math.min(scaleX, scaleY, 1.5); // Max scale of 1.5

            return (
              <div
                key={element.id}
                style={{
                  position: 'absolute',
                  left: `${(element.x / 800) * 100}%`,
                  top: `${(element.y / 450) * 100}%`,
                  width: `${(element.width / 800) * 100}%`,
                  height: `${(element.height / 450) * 100}%`,
                  fontSize: `${(element.fontSize || 16) * scale}px`,
                  fontWeight: element.fontWeight || 'normal',
                  color: element.color || '#000000',
                  textAlign: element.textAlign || 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: element.textAlign === 'center' ? 'center' : 
                               element.textAlign === 'right' ? 'flex-end' : 'flex-start',
                  overflow: 'hidden',
                  animation: 'fadeIn 0.5s ease-in-out',
                }}
              >
                {element.type === 'text' && (
                  <span style={{ wordBreak: 'break-word', padding: '0 8px' }}>
                    {element.content}
                  </span>
                )}
                {element.type === 'image' && element.src && (
                  <img 
                    src={element.src} 
                    alt="Slide element" 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                )}
                {element.type === 'shape' && (
                  <div 
                    style={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: element.backgroundColor || '#3b82f6',
                      borderRadius: element.shape === 'circle' ? '50%' : '0'
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="w-full bg-gray-700 h-1 rounded-full">
          <div 
            className="bg-blue-500 h-1 rounded-full transition-all duration-300"
            style={{ 
              width: `${((presentationSlideIndex + 1) / presentation.slides.length) * 100}%` 
            }}
          />
        </div>
      </div>

      {/* Help text */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-sm opacity-70">
        Use ← → arrows or space to navigate • Press Esc to exit
      </div>
    </div>
  );
};

export default PresentationMode;
