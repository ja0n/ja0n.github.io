import { useState } from 'react'
import { DraggableWindow } from '../DraggableWindow'

export const MyWorldWindow = () => {
  const [activeTab, setActiveTab] = useState('bio')

  const tabs = [
    { id: 'bio', label: 'My computer (bio)' },
    { id: 'control-panel', label: 'Control panel' },
    { id: 'resume', label: 'Resume' },
    { id: 'projects', label: 'Projects' },
    { id: 'interests', label: 'Interests' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <DraggableWindow id="my-world">
      <div className="title-bar">
        <div className="title-bar-text">My World</div>
        <div className="title-bar-controls">
          <button aria-label="Minimize"></button>
          <button aria-label="Maximize"></button>
          <button aria-label="Close"></button>
        </div>
      </div>
      <div className="window-body">
        <p>Hello, world!</p>

        <menu role="tablist">
          {tabs.map(tab => (
            <li
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
            >
              <button
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  fontWeight: activeTab === tab.id ? 'bold' : 'normal'
                }}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </menu>

        <div className="window" role="tabpanel">
          <div className="window-body">
            {activeTab === 'bio' && (
              <>
                <p>Just tryna flow like water 😎</p>
                <iframe
                  className="youtube-video"
                  src="https://www.youtube.com/embed/APx2yFA0-B4"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ width: '100%', minHeight: '200px' }}
                ></iframe>
              </>
            )}
            {activeTab === 'control-panel' && (
              <p>Control panel settings coming soon...</p>
            )}
            {activeTab === 'resume' && (
              <p>Resume content coming soon...</p>
            )}
            {activeTab === 'projects' && (
              <p>Projects content coming soon...</p>
            )}
            {activeTab === 'interests' && (
              <p>Interests content coming soon...</p>
            )}
            {activeTab === 'contact' && (
              <p>Contact information coming soon...</p>
            )}
          </div>
        </div>
      </div>
    </DraggableWindow>
  )
}
