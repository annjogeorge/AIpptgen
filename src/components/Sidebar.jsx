import React from 'react';
import useStore from '../store/useStore';
import SlideThumbnail from './SlideThumbnail';
import { PlusIcon } from '@heroicons/react/24/outline';

const Sidebar = () => {
  const { 
    presentation, 
    currentSlideIndex, 
    addSlide,
    setCurrentSlide 
  } = useStore();

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      <div className="p-4 space-y-3">
        {presentation.slides.map((slide, index) => (
          <SlideThumbnail
            key={slide.id}
            slide={slide}
            index={index}
            isActive={index === currentSlideIndex}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
        
        {/* Add slide button */}
        <button
          onClick={addSlide}
          className="w-full h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-colors duration-200 group"
        >
          <div className="text-center">
            <PlusIcon className="h-6 w-6 text-gray-400 group-hover:text-blue-500 mx-auto mb-1" />
            <span className="text-sm text-gray-500 group-hover:text-blue-600">Add Slide</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
