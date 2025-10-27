import React from 'react';
import useStore from '../store/useStore';
import ElementProperties from './ElementProperties';

const SlidePreview = () => {
  const { 
    presentation, 
    currentSlideIndex, 
    selectedElementId 
  } = useStore();

  const currentSlide = presentation.slides[currentSlideIndex];
  const selectedElement = selectedElementId 
    ? currentSlide?.elements.find(el => el.id === selectedElementId)
    : null;

  if (!currentSlide) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        No slide selected
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Preview Header */}
      <div className="border-b border-gray-200 p-4">
        <h3 className="text-lg font-medium text-gray-900">
          Preview & Properties
        </h3>
      </div>

      {/* Slide Preview */}
      <div className="p-4 border-b border-gray-200">
        <div className="text-sm font-medium text-gray-700 mb-2">
          Slide {currentSlideIndex + 1} of {presentation.slides.length}
        </div>
        
        <div 
          className="w-full bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"
          style={{ aspectRatio: '16/9' }}
        >
          <div
            className="w-full h-full relative"
            style={{
              backgroundColor: currentSlide.background,
              transform: 'scale(0.25)',
              transformOrigin: 'top left',
              width: '800px',
              height: '450px'
            }}
          >
            {currentSlide.elements.map((element) => (
              <div
                key={element.id}
                style={{
                  position: 'absolute',
                  left: `${element.x}px`,
                  top: `${element.y}px`,
                  width: `${element.width}px`,
                  height: `${element.height}px`,
                  fontSize: `${element.fontSize || 16}px`,
                  fontWeight: element.fontWeight || 'normal',
                  color: element.color || '#000000',
                  textAlign: element.textAlign || 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: element.textAlign === 'center' ? 'center' : 
                               element.textAlign === 'right' ? 'flex-end' : 'flex-start',
                  overflow: 'hidden',
                  border: selectedElementId === element.id ? '2px solid #3b82f6' : 'none',
                }}
              >
                {element.type === 'text' && (
                  <span className="px-1">{element.content}</span>
                )}
                {element.type === 'image' && element.src && (
                  <img 
                    src={element.src} 
                    alt="Slide element" 
                    className="w-full h-full object-cover"
                  />
                )}
                {element.type === 'shape' && (
                  <div 
                    className="w-full h-full"
                    style={{ 
                      backgroundColor: element.backgroundColor || '#3b82f6',
                      borderRadius: element.shape === 'circle' ? '50%' : '0'
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Element Properties */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {selectedElement ? (
          <ElementProperties element={selectedElement} />
        ) : (
          <div className="p-4 text-center text-gray-500">
            <div className="mb-2">No element selected</div>
            <div className="text-sm">
              Click on an element in the editor to see its properties
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlidePreview;
