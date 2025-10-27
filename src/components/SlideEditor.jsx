import React, { useState, useRef, useCallback } from 'react';
import useStore from '../store/useStore';
import SlideElement from './SlideElement';
import { DndContext, closestCenter, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';

const SlideEditor = () => {
  const { 
    presentation, 
    currentSlideIndex, 
    selectedElementId, 
    setSelectedElement,
    updateElement 
  } = useStore();
  
  const [draggedElement, setDraggedElement] = useState(null);
  const canvasRef = useRef(null);
  
  const currentSlide = presentation.slides[currentSlideIndex];
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleCanvasClick = useCallback((e) => {
    // Deselect element if clicking on canvas
    if (e.target === canvasRef.current) {
      setSelectedElement(null);
    }
  }, [setSelectedElement]);

  const handleDragStart = (event) => {
    const { active } = event;
    const element = currentSlide.elements.find(el => el.id === active.id);
    setDraggedElement(element);
  };

  const handleDragEnd = (event) => {
    const { active, delta } = event;
    
    if (draggedElement && delta) {
      const newX = Math.max(0, Math.min(750, draggedElement.x + delta.x));
      const newY = Math.max(0, Math.min(400, draggedElement.y + delta.y));
      
      updateElement(active.id, {
        x: newX,
        y: newY
      });
    }
    
    setDraggedElement(null);
  };

  if (!currentSlide) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500">
        No slide selected
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div
          ref={canvasRef}
          className="slide-canvas relative cursor-default"
          style={{
            width: '800px',
            height: '450px',
            backgroundColor: currentSlide.background,
          }}
          onClick={handleCanvasClick}
        >
          {currentSlide.elements.map((element) => (
            <SlideElement
              key={element.id}
              element={element}
              isSelected={selectedElementId === element.id}
              onSelect={() => setSelectedElement(element.id)}
            />
          ))}
          
          {/* Grid overlay for alignment (optional) */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(to right, #ccc 1px, transparent 1px),
                linear-gradient(to bottom, #ccc 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px'
            }}
          />
        </div>
      </DndContext>
    </div>
  );
};

export default SlideEditor;
