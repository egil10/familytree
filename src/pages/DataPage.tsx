import { useState } from 'react';
import { useFamilyStore } from '../store';
import { exportFamily, importFamily, downloadJson, createShareUrl, loadFromUrl } from '../utils/io';

const DataPage = () => {
  const { family, importFamily: importFamilyData, validateFamily } = useFamilyStore();
  const [importText, setImportText] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const [validationResult, setValidationResult] = useState<{ isValid: boolean; errors: string[] } | null>(null);

  const handleExport = () => {
    downloadJson(family);
  };

  const handleImport = () => {
    try {
      const importedFamily = importFamily(importText);
      importFamilyData(importedFamily);
      setImportText('');
      setValidationResult({ isValid: true, errors: [] });
      alert('Family data imported successfully!');
    } catch (error) {
      setValidationResult({ isValid: false, errors: [error instanceof Error ? error.message : 'Import failed'] });
    }
  };

  const handleValidate = () => {
    const result = validateFamily();
    setValidationResult(result);
  };

  const handleCreateShareUrl = () => {
    const url = createShareUrl(family);
    setShareUrl(url);
  };

  const handleLoadFromUrl = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const stateParam = urlParams.get('state');
    
    if (stateParam) {
      try {
        const importedFamily = loadFromUrl();
        if (importedFamily) {
          importFamilyData(importedFamily);
          alert('Family data loaded from URL successfully!');
        } else {
          alert('No valid data found in URL');
        }
      } catch (error) {
        alert('Failed to load data from URL');
      }
    } else {
      alert('No state parameter found in URL');
    }
  };

  const currentJson = exportFamily(family);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Data Management</h1>
        <p className="text-gray-600">
          Import, export, and share your family tree data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Export Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Export Data</h2>
          <div className="space-y-4">
            <button
              onClick={handleExport}
              className="w-full px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
            >
              Download JSON File
            </button>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Data (JSON)
              </label>
              <textarea
                value={currentJson}
                readOnly
                rows={10}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm font-mono"
              />
            </div>
          </div>
        </div>

        {/* Import Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Import Data</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paste JSON Data
              </label>
              <textarea
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono"
                placeholder="Paste your family tree JSON data here..."
              />
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={handleValidate}
                className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors"
              >
                Validate
              </button>
              <button
                onClick={handleImport}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                Import
              </button>
            </div>

            {validationResult && (
              <div className={`p-3 rounded-md ${
                validationResult.isValid 
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                <div className="font-medium">
                  {validationResult.isValid ? 'Valid' : 'Invalid'} Data
                </div>
                {validationResult.errors.length > 0 && (
                  <ul className="mt-2 text-sm list-disc list-inside">
                    {validationResult.errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Share Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Share Family Tree</h2>
        <div className="space-y-4">
          <div className="flex space-x-2">
            <button
              onClick={handleCreateShareUrl}
              className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
            >
              Generate Share URL
            </button>
            <button
              onClick={handleLoadFromUrl}
              className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors"
            >
              Load from URL
            </button>
          </div>
          
          {shareUrl && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Share URL
              </label>
              <div className="flex">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md bg-gray-50 text-sm"
                />
                <button
                  onClick={() => navigator.clipboard.writeText(shareUrl)}
                  className="px-4 py-2 bg-gray-500 text-white rounded-r-md hover:bg-gray-600 transition-colors"
                >
                  Copy
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                This URL contains your complete family tree data. Share it with others to let them view your tree.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Data Model Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Data Model</h3>
        <div className="text-sm text-blue-800 space-y-1">
          <p>• <strong>People:</strong> id, firstName, lastName, sex, birthYear, deathYear, notes</p>
          <p>• <strong>Relationships:</strong> parent (parentId → childId) or spouse (aId ↔ bId)</p>
          <p>• <strong>Validation:</strong> No cycles in parent-child relationships, no self-relationships</p>
          <p>• <strong>Sharing:</strong> Data is compressed and embedded in the URL hash</p>
        </div>
      </div>
    </div>
  );
};

export default DataPage;
