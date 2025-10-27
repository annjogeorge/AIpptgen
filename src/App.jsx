import React, { useEffect } from 'react';
import useStore from './store/useStore';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import SlideEditor from './components/SlideEditor';
import SlidePreview from './components/SlidePreview';
import PresentationMode from './components/PresentationMode';
import AIModal from './components/AIModal';
import AIDebugPanel from './components/AIDebugPanel';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

function App() {
  const { 
    isPresenting, 
    loadPresentation,
    presentation,
    showAIModal,
    moveSlide 
  } = useStore();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadPresentation();
  }, [loadPresentation]);

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = presentation.slides.findIndex(slide => slide.id === active.id);
      const newIndex = presentation.slides.findIndex(slide => slide.id === over.id);
      moveSlide(oldIndex, newIndex);
    }
  };

  if (isPresenting) {
    return <PresentationMode />;
  }

  return (
    <div className="h-screen flex bg-gray-50">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        {/* Sidebar with slide thumbnails */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-900">
              {presentation.title}
            </h1>
          </div>
          <SortableContext 
            items={presentation.slides.map(slide => slide.id)} 
            strategy={verticalListSortingStrategy}
          >
            <Sidebar />
          </SortableContext>
        </div>

        {/* Main content area */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <Toolbar />

          {/* Editor and preview */}
          <div className="flex-1 flex">
            {/* Slide editor */}
            <div className="flex-1 p-6">
              <SlideEditor />
            </div>

            {/* Preview panel */}
            <div className="w-80 bg-white border-l border-gray-200 p-4">
              <SlidePreview />
            </div>
          </div>
        </div>
      </DndContext>

      {/* AI Modal */}
      {showAIModal && <AIModal />}

      {/* Debug Panel - Remove in production */}
      <AIDebugPanel />
    </div>
  );
}

export default App;
