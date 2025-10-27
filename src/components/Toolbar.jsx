import React, { useRef } from 'react';
import useStore from '../store/useStore';
import { 
  DocumentTextIcon,
  PhotoIcon,
  Squares2X2Icon,
  PlayIcon,
  DocumentArrowDownIcon,
  SparklesIcon,
  FolderOpenIcon,
  DocumentIcon
} from '@heroicons/react/24/outline';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Toolbar = () => {
  const { 
    addElement, 
    setPresenting, 
    setShowAIModal,
    presentation,
    savePresentation,
    loadPresentation 
  } = useStore();
  
  const fileInputRef = useRef(null);

  const handleAddText = () => {
    addElement({
      type: 'text',
      content: 'New Text',
      fontSize: 20,
      fontWeight: 'normal',
      color: '#000000',
      textAlign: 'left',
    });
  };

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        addElement({
          type: 'image',
          src: e.target.result,
          width: 300,
          height: 200,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddShape = () => {
    addElement({
      type: 'shape',
      shape: 'rectangle',
      backgroundColor: '#3b82f6',
      width: 200,
      height: 100,
    });
  };

  const handleExportPDF = async () => {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [800, 450]
    });

    for (let i = 0; i < presentation.slides.length; i++) {
      if (i > 0) pdf.addPage();
      
      // Create a temporary div to render the slide
      const slideDiv = document.createElement('div');
      slideDiv.style.width = '800px';
      slideDiv.style.height = '450px';
      slideDiv.style.position = 'absolute';
      slideDiv.style.left = '-9999px';
      slideDiv.style.backgroundColor = presentation.slides[i].background;
      
      presentation.slides[i].elements.forEach(element => {
        const elementDiv = document.createElement('div');
        elementDiv.style.position = 'absolute';
        elementDiv.style.left = `${element.x}px`;
        elementDiv.style.top = `${element.y}px`;
        elementDiv.style.width = `${element.width}px`;
        elementDiv.style.height = `${element.height}px`;
        
        if (element.type === 'text') {
          elementDiv.textContent = element.content;
          elementDiv.style.fontSize = `${element.fontSize}px`;
          elementDiv.style.fontWeight = element.fontWeight;
          elementDiv.style.color = element.color;
          elementDiv.style.textAlign = element.textAlign;
          elementDiv.style.display = 'flex';
          elementDiv.style.alignItems = 'center';
        } else if (element.type === 'image' && element.src) {
          const img = document.createElement('img');
          img.src = element.src;
          img.style.width = '100%';
          img.style.height = '100%';
          img.style.objectFit = 'cover';
          elementDiv.appendChild(img);
        } else if (element.type === 'shape') {
          elementDiv.style.backgroundColor = element.backgroundColor;
          if (element.shape === 'circle') {
            elementDiv.style.borderRadius = '50%';
          }
        }
        
        slideDiv.appendChild(elementDiv);
      });
      
      document.body.appendChild(slideDiv);
      
      try {
        const canvas = await html2canvas(slideDiv, {
          width: 800,
          height: 450,
          scale: 1
        });
        
        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', 0, 0, 800, 450);
      } catch (error) {
        console.error('Error generating slide:', error);
      }
      
      document.body.removeChild(slideDiv);
    }

    pdf.save(`${presentation.title}.pdf`);
  };

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center space-x-4">
        {/* Add Elements */}
        <div className="flex items-center space-x-2 border-r border-gray-200 pr-4">
          <button
            onClick={handleAddText}
            className="toolbar-button"
            title="Add Text"
          >
            <DocumentTextIcon className="h-5 w-5 mr-2" />
            Text
          </button>
          
          <button
            onClick={handleAddImage}
            className="toolbar-button"
            title="Add Image"
          >
            <PhotoIcon className="h-5 w-5 mr-2" />
            Image
          </button>
          
          <button
            onClick={handleAddShape}
            className="toolbar-button"
            title="Add Shape"
          >
            <Squares2X2Icon className="h-5 w-5 mr-2" />
            Shape
          </button>
        </div>

        {/* AI Features */}
        <div className="flex items-center space-x-2 border-r border-gray-200 pr-4">
          <button
            onClick={() => setShowAIModal(true)}
            className="toolbar-button bg-gradient-to-r from-purple-500 to-blue-600 text-white border-transparent hover:from-purple-600 hover:to-blue-700"
            title="AI Generate Content"
          >
            <SparklesIcon className="h-5 w-5 mr-2" />
            AI Generate
          </button>
        </div>

        {/* File Operations */}
        <div className="flex items-center space-x-2 border-r border-gray-200 pr-4">
          <button
            onClick={savePresentation}
            className="toolbar-button"
            title="Save Presentation"
          >
            <DocumentIcon className="h-5 w-5 mr-2" />
            Save
          </button>
          
          <button
            onClick={loadPresentation}
            className="toolbar-button"
            title="Load Presentation"
          >
            <FolderOpenIcon className="h-5 w-5 mr-2" />
            Load
          </button>
        </div>

        {/* Presentation Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setPresenting(true)}
            className="toolbar-button bg-green-600 text-white border-green-600 hover:bg-green-700"
            title="Start Presentation"
          >
            <PlayIcon className="h-5 w-5 mr-2" />
            Present
          </button>
          
          <button
            onClick={handleExportPDF}
            className="toolbar-button"
            title="Export to PDF"
          >
            <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Hidden file input for image upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </div>
  );
};

export default Toolbar;
