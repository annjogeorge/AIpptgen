import React, { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useStore from '../store/useStore';
import { TrashIcon } from '@heroicons/react/24/outline';

const SlideElement = ({ element, isSelected, onSelect }) => {
  const { updateElement, deleteElement } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(element.content || '');
  const inputRef = useRef(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: element.id,
    data: {
      type: 'element',
      element
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    if (element.type === 'text') {
      setIsEditing(true);
      setEditValue(element.content);
    }
  };

  const handleEditSubmit = () => {
    updateElement(element.id, { content: editValue });
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(element.content);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteElement(element.id);
  };

  const elementStyle = {
    position: 'absolute',
    left: `${element.x}px`,
    top: `${element.y}px`,
    width: `${element.width}px`,
    height: `${element.height}px`,
    ...style,
  };

  const renderElement = () => {
    switch (element.type) {
      case 'text':
        if (isEditing) {
          return (
            <input
              ref={inputRef}
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={handleKeyPress}
              className="w-full h-full bg-transparent border-none outline-none resize-none"
              style={{
                fontSize: `${element.fontSize}px`,
                fontWeight: element.fontWeight,
                color: element.color,
                textAlign: element.textAlign,
              }}
            />
          );
        }
        
        return (
          <div
            className="w-full h-full flex items-center px-2"
            style={{
              fontSize: `${element.fontSize}px`,
              fontWeight: element.fontWeight,
              color: element.color,
              textAlign: element.textAlign,
              justifyContent: element.textAlign === 'center' ? 'center' : 
                           element.textAlign === 'right' ? 'flex-end' : 'flex-start',
              wordWrap: 'break-word',
              overflow: 'hidden',
            }}
          >
            {element.content}
          </div>
        );

      case 'image':
        return element.src ? (
          <img 
            src={element.src} 
            alt="Slide element" 
            className="w-full h-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
            No Image
          </div>
        );

      case 'shape':
        return (
          <div 
            className="w-full h-full"
            style={{ 
              backgroundColor: element.backgroundColor || '#3b82f6',
              borderRadius: element.shape === 'circle' ? '50%' : '0'
            }}
          />
        );

      default:
        return <div className="w-full h-full bg-gray-200" />;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={elementStyle}
      {...attributes}
      {...listeners}
      className={`slide-element group ${isSelected ? 'selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={handleDoubleClick}
    >
      {renderElement()}
      
      {/* Selection handles */}
      {isSelected && !isEditing && (
        <>
          {/* Corner handles for resizing */}
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-nw-resize" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-ne-resize" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-sw-resize" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border border-white rounded-full cursor-se-resize" />
          
          {/* Delete button */}
          <button
            onClick={handleDelete}
            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors duration-200 opacity-0 group-hover:opacity-100"
          >
            <TrashIcon className="h-3 w-3" />
          </button>
        </>
      )}
    </div>
  );
};

export default SlideElement;
