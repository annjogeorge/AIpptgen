import React from 'react';
import useStore from '../store/useStore';
import { HexColorPicker } from 'react-colorful';

const ElementProperties = ({ element }) => {
  const { updateElement } = useStore();

  const handleUpdate = (property, value) => {
    updateElement(element.id, { [property]: value });
  };

  const renderTextProperties = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <textarea
          value={element.content || ''}
          onChange={(e) => handleUpdate('content', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Font Size
        </label>
        <input
          type="range"
          min="8"
          max="72"
          value={element.fontSize || 16}
          onChange={(e) => handleUpdate('fontSize', parseInt(e.target.value))}
          className="w-full"
        />
        <div className="text-sm text-gray-500 mt-1">
          {element.fontSize || 16}px
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Font Weight
        </label>
        <select
          value={element.fontWeight || 'normal'}
          onChange={(e) => handleUpdate('fontWeight', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
          <option value="lighter">Light</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Text Alignment
        </label>
        <div className="flex space-x-1">
          {['left', 'center', 'right'].map((align) => (
            <button
              key={align}
              onClick={() => handleUpdate('textAlign', align)}
              className={`px-3 py-1 text-sm border rounded ${
                element.textAlign === align
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {align.charAt(0).toUpperCase() + align.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Text Color
        </label>
        <HexColorPicker
          color={element.color || '#000000'}
          onChange={(color) => handleUpdate('color', color)}
        />
        <input
          type="text"
          value={element.color || '#000000'}
          onChange={(e) => handleUpdate('color', e.target.value)}
          className="w-full mt-2 px-3 py-1 text-sm border border-gray-300 rounded"
        />
      </div>
    </div>
  );

  const renderShapeProperties = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Shape Type
        </label>
        <div className="flex space-x-1">
          {['rectangle', 'circle'].map((shape) => (
            <button
              key={shape}
              onClick={() => handleUpdate('shape', shape)}
              className={`px-3 py-1 text-sm border rounded ${
                element.shape === shape
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {shape.charAt(0).toUpperCase() + shape.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Background Color
        </label>
        <HexColorPicker
          color={element.backgroundColor || '#3b82f6'}
          onChange={(color) => handleUpdate('backgroundColor', color)}
        />
        <input
          type="text"
          value={element.backgroundColor || '#3b82f6'}
          onChange={(e) => handleUpdate('backgroundColor', e.target.value)}
          className="w-full mt-2 px-3 py-1 text-sm border border-gray-300 rounded"
        />
      </div>
    </div>
  );

  const renderImageProperties = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image Source
        </label>
        <input
          type="text"
          value={element.src || ''}
          onChange={(e) => handleUpdate('src', e.target.value)}
          placeholder="Enter image URL"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      {element.src && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Preview
          </label>
          <img 
            src={element.src} 
            alt="Element preview" 
            className="w-full h-32 object-cover border border-gray-300 rounded"
          />
        </div>
      )}
    </div>
  );

  const renderCommonProperties = () => (
    <div className="space-y-4 border-t border-gray-200 pt-4">
      <h4 className="font-medium text-gray-900">Position & Size</h4>
      
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            X Position
          </label>
          <input
            type="number"
            value={element.x || 0}
            onChange={(e) => handleUpdate('x', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Y Position
          </label>
          <input
            type="number"
            value={element.y || 0}
            onChange={(e) => handleUpdate('y', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Width
          </label>
          <input
            type="number"
            value={element.width || 0}
            onChange={(e) => handleUpdate('width', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Height
          </label>
          <input
            type="number"
            value={element.height || 0}
            onChange={(e) => handleUpdate('height', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4">
      <h4 className="font-medium text-gray-900 mb-4">
        {element.type.charAt(0).toUpperCase() + element.type.slice(1)} Properties
      </h4>
      
      {element.type === 'text' && renderTextProperties()}
      {element.type === 'shape' && renderShapeProperties()}
      {element.type === 'image' && renderImageProperties()}
      
      {renderCommonProperties()}
    </div>
  );
};

export default ElementProperties;
