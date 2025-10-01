
import React from 'react';
import { CalendarPanel } from './components/CalendarPanel';
import { ChatPanel } from './components/ChatPanel';
import { SettingsPanel } from './components/SettingsPanel';
import { EventModal } from './components/EventModal';
import { useSmartCalendar } from './hooks/useSmartCalendar';
import { MicIcon, MicOffIcon, SettingsIcon } from './components/icons';

const App: React.FC = () => {
  const {
    state,
    dispatch,
    selectedEvent,
    setSelectedEvent,
    isEventModalOpen,
    setIsEventModalOpen,
    handleSaveEvent,
    handleDeleteEvent,
  } = useSmartCalendar();

  const [isSettingsPanelOpen, setIsSettingsPanelOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="flex flex-col h-screen">
        <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 flex justify-between items-center z-20">
          <div className="flex items-center space-x-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/>
            </svg>
            <h1 className="text-xl font-bold tracking-tight">Gemini Smart Calendar</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-yellow-400 bg-yellow-900/50 px-3 py-1.5 rounded-full">
              {state.voiceStatus === 'listening' ? <MicIcon className="h-5 w-5 animate-pulse" /> : <MicOffIcon className="h-5 w-5 text-gray-400" />}
              <span>{state.voiceStatus.toUpperCase()}: {state.wakeWord}</span>
            </div>
            <button
              onClick={() => setIsSettingsPanelOpen(!isSettingsPanelOpen)}
              className="p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Toggle settings"
            >
              <SettingsIcon className="h-6 w-6" />
            </button>
          </div>
        </header>

        <main className="flex-grow flex overflow-hidden">
          <div className="flex-grow flex flex-col p-4 md:p-6 lg:p-8 space-y-6 overflow-y-auto">
            <CalendarPanel 
              events={state.events}
              onAddEvent={() => setIsEventModalOpen(true)}
              onEditEvent={(event) => {
                setSelectedEvent(event);
                setIsEventModalOpen(true);
              }}
            />
          </div>

          <aside className="w-full md:w-1/3 xl:w-1/4 flex-shrink-0 bg-gray-800/70 border-l border-gray-700 flex flex-col">
            <ChatPanel messages={state.chatMessages} />
          </aside>
        </main>
      </div>

      <SettingsPanel
        isOpen={isSettingsPanelOpen}
        onClose={() => setIsSettingsPanelOpen(false)}
        settings={state}
        dispatch={dispatch}
      />
      
      <EventModal
        isOpen={isEventModalOpen}
        onClose={() => {
          setIsEventModalOpen(false);
          setSelectedEvent(null);
        }}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        event={selectedEvent}
      />
    </div>
  );
};

export default App;
