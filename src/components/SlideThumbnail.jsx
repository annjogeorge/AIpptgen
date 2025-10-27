import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TrashIcon } from '@heroicons/react/24/outline';
import useStore from '../store/useStore';

const SlideThumbnail = ({ slide, index, isActive, onClick }) => {
  const { deleteSlide } = useStore();
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: slide.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteSlide(index);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`slide-thumbnail ${isActive ? 'active' : ''} relative group`}
      onClick={onClick}
    >
      {/* Thumbnail content */}
      <div className="w-full h-20 p-2 bg-white rounded overflow-hidden">
        <div 
          className="w-full h-full relative"
          style={{ 
            backgroundColor: slide.background,
            transform: 'scale(0.15)',
            transformOrigin: 'top left',
            width: '800px',
            height: '450px'
          }}
        >
          {slide.elements.map((element) => (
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
                justifyContent: element.textAlign === 'center' ? 'center' : 'flex-start',
                overflow: 'hidden',
              }}
            >
              {element.type === 'text' && (
                <span className="truncate">{element.content}</span>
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

      {/* Slide number */}
      <div className="absolute top-1 left-1 bg-gray-800 text-white text-xs px-1 rounded">
        {index + 1}
      </div>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 bg-red-500 text-white p-1 rounded hover:bg-red-600 transition-all duration-200"
      >
        <TrashIcon className="h-3 w-3" />
      </button>
    </div>
  );
};

export default SlideThumbnail;
