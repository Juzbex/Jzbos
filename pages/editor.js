import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getCurrentUser } from '../lib/auth';
import DashboardLayout from '../components/DashboardLayout';
import { PlusIcon, TrashIcon, EditIcon, CopyIcon, LinkIcon } from '../components/Icons';

export default function Editor() {
  const [user, setUser] = useState(null);
  const [elements, setElements] = useState([
    { id: '1', type: 'header', content: 'Welcome to Your New Website', x: 50, y: 50 },
    { id: '2', type: 'paragraph', content: 'Start building your website by adding elements from the toolbar.', x: 50, y: 120 },
  ]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [websiteName, setWebsiteName] = useState('Untitled Website');
  const [subdomain, setSubdomain] = useState('');
  const [availableSubdomain, setAvailableSubdomain] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);
    
    // Set initial subdomain based on user email
    if (currentUser.email) {
      const baseName = currentUser.email.split('@')[0];
      setSubdomain(baseName);
    }
  }, []);

  const addElement = (type) => {
    const newElement = {
      id: Date.now().toString(),
      type,
      content: getDefaultContent(type),
      x: 100,
      y: 100 + elements.length * 70
    };
    setElements([...elements, newElement]);
  };

  const getDefaultContent = (type) => {
    switch (type) {
      case 'header':
        return 'New Header';
      case 'paragraph':
        return 'This is a paragraph. You can edit this text.';
      case 'button':
        return 'Click Me';
      case 'image':
        return 'Image Placeholder';
      default:
        return 'New Element';
    }
  };

  const updateElement = (id, updates) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const deleteElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedElement && selectedElement.id === id) {
      setSelectedElement(null);
    }
  };

  const checkSubdomainAvailability = async (domain) => {
    // In a real application, this would be an API call to check availability
    // For now, we'll simulate the check
    const isAvailable = Math.random() > 0.3; // 70% chance of being available
    setAvailableSubdomain(isAvailable);
  };

  const handleSubdomainChange = (e) => {
    const value = e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '');
    setSubdomain(value);
    if (value.length > 0) {
      checkSubdomainAvailability(value);
    }
  };

  const publishWebsite = () => {
    if (!availableSubdomain) {
      alert('Please select an available subdomain');
      return;
    }
    alert(`Website published to: ${subdomain}.webbuilder.org`);
    // In a real app, this would trigger the publishing process
  };

  if (!user) {
    return null; // Render nothing until we verify the user is authenticated
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-120px)]">
        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            value={websiteName}
            onChange={(e) => setWebsiteName(e.target.value)}
            className="text-xl font-bold border-b border-gray-300 focus:outline-none focus:border-blue-500"
          />
          <div className="flex space-x-2">
            <div className="flex items-center">
              <label htmlFor="subdomain" className="mr-2 text-sm text-gray-600">Your site:</label>
              <input
                id="subdomain"
                type="text"
                value={subdomain}
                onChange={handleSubdomainChange}
                className={`px-2 py-1 text-sm border rounded ${
                  subdomain && !availableSubdomain ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="your-site"
              />
              <span className="ml-1 text-sm text-gray-500">.webbuilder.org</span>
            </div>
            <button
              onClick={publishWebsite}
              disabled={!availableSubdomain || !subdomain}
              className={`px-4 py-2 text-sm rounded ${
                availableSubdomain && subdomain
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Publish
            </button>
          </div>
        </div>

        <div className="flex flex-1">
          {/* Toolbar */}
          <div className="w-48 bg-gray-100 p-4 border-r border-gray-200 overflow-y-auto">
            <h3 className="font-medium text-gray-700 mb-2">Add Elements</h3>
            <div className="space-y-2">
              {['header', 'paragraph', 'button', 'image', 'form'].map((type) => (
                <button
                  key={type}
                  onClick={() => addElement(type)}
                  className="w-full text-left px-3 py-2 text-sm bg-white rounded border hover:bg-gray-50"
                >
                  Add {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            <h3 className="font-medium text-gray-700 mt-6 mb-2">AI Website Generator</h3>
            <div className="space-y-2">
              <textarea
                placeholder="Describe your website..."
                className="w-full p-2 text-sm border rounded resize-none"
                rows="3"
              ></textarea>
              <button className="w-full px-3 py-2 text-sm bg-purple-600 text-white rounded hover:bg-purple-700">
                Generate with AI
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 relative bg-gray-50 overflow-auto">
            <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px]"></div>
            
            {elements.map((element) => (
              <div
                key={element.id}
                className={`absolute border-2 p-2 bg-white shadow-md cursor-move ${
                  selectedElement && selectedElement.id === element.id
                    ? 'border-blue-500'
                    : 'border-transparent hover:border-gray-300'
                }`}
                style={{ left: element.x, top: element.y }}
                onClick={() => setSelectedElement(element)}
              >
                {renderElement(element)}
                
                {selectedElement && selectedElement.id === element.id && (
                  <div className="absolute -top-8 left-0 flex space-x-1 bg-white border rounded shadow-sm">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateElement(element.id, { 
                          x: element.x - 10, 
                          y: element.y 
                        });
                      }}
                      className="p-1 text-xs text-gray-500 hover:text-gray-700"
                    >
                      ←
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateElement(element.id, { 
                          x: element.x + 10, 
                          y: element.y 
                        });
                      }}
                      className="p-1 text-xs text-gray-500 hover:text-gray-700"
                    >
                      →
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateElement(element.id, { 
                          x: element.x, 
                          y: element.y - 10 
                        });
                      }}
                      className="p-1 text-xs text-gray-500 hover:text-gray-700"
                    >
                      ↑
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateElement(element.id, { 
                          x: element.x, 
                          y: element.y + 10 
                        });
                      }}
                      className="p-1 text-xs text-gray-500 hover:text-gray-700"
                    >
                      ↓
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteElement(element.id);
                      }}
                      className="p-1 text-xs text-red-500 hover:text-red-700"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {selectedElement && (
              <div className="absolute top-4 right-4 bg-white p-4 border rounded shadow-lg w-64">
                <h3 className="font-medium text-gray-700 mb-2">Edit Element</h3>
                <textarea
                  value={selectedElement.content}
                  onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                  className="w-full p-2 text-sm border rounded mb-2"
                  rows="3"
                ></textarea>
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setSelectedElement(null)}
                    className="px-3 py-1 text-sm border rounded"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

// Helper function to render different element types
const renderElement = (element) => {
  switch (element.type) {
    case 'header':
      return <h2 className="text-xl font-bold">{element.content}</h2>;
    case 'paragraph':
      return <p>{element.content}</p>;
    case 'button':
      return <button className="px-4 py-2 bg-blue-500 text-white rounded">{element.content}</button>;
    case 'image':
      return <div className="w-32 h-24 bg-gray-200 flex items-center justify-center border border-dashed"><span className="text-gray-500 text-xs">IMG</span></div>;
    case 'form':
      return <div className="p-2 border rounded bg-gray-100"><span className="text-sm">Form Element</span></div>;
    default:
      return <div>{element.content}</div>;
  }
};