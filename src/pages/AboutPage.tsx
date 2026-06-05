const AboutPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">About Family Tree</h1>
        <p className="text-gray-600">
          A minimal but powerful family tree visualization tool.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">How It Works</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              This family tree application uses a simple but powerful data model to represent family relationships.
              Each person is connected to others through two types of relationships:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Parent-Child:</strong> Directed relationships showing family lineage</li>
              <li><strong>Spouse:</strong> Undirected relationships showing marriages/partnerships</li>
            </ul>
            <p>
              The application automatically computes complex relationships like grandparents, aunts/uncles,
              cousins, and in-laws based on these simple connections.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Features</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Interactive family tree visualization
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Click any person to see relationship badges
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Drag and drop to rearrange the tree
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Add, edit, and delete people and relationships
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Import and export JSON data
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Share family trees via URL
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Automatic layout and validation
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Local storage persistence
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Relationship Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-3 border border-gray-200 rounded-lg">
            <div className="font-medium text-gray-900 mb-2">Immediate Family</div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Parents (Father/Mother)</li>
              <li>• Children (Son/Daughter)</li>
              <li>• Siblings (Brother/Sister)</li>
              <li>• Spouse</li>
            </ul>
          </div>
          
          <div className="p-3 border border-gray-200 rounded-lg">
            <div className="font-medium text-gray-900 mb-2">Extended Family</div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Grandparents</li>
              <li>• Grandchildren</li>
              <li>• Aunts/Uncles</li>
              <li>• Nieces/Nephews</li>
              <li>• Cousins</li>
            </ul>
          </div>
          
          <div className="p-3 border border-gray-200 rounded-lg">
            <div className="font-medium text-gray-900 mb-2">In-Laws</div>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Parents-in-law</li>
              <li>• Children-in-law</li>
              <li>• Siblings-in-law</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-blue-900 mb-4">Technical Details</h2>
        <div className="space-y-3 text-blue-800">
          <p>
            <strong>Built with:</strong> React, TypeScript, Tailwind CSS, React Flow, Zustand, Zod
          </p>
          <p>
            <strong>Data Model:</strong> Directed Acyclic Graph (DAG) for parent-child relationships,
            with undirected edges for spouse relationships.
          </p>
          <p>
            <strong>Algorithm:</strong> Rule-based relationship classification using graph traversal
            with priority ordering for ambiguous cases.
          </p>
          <p>
            <strong>Layout:</strong> Automatic hierarchical layout using Dagre library with
            manual positioning support.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Getting Started</h2>
        <div className="space-y-3 text-gray-700">
          <p>
            1. <strong>View the Tree:</strong> Start on the main page to see the sample family tree
          </p>
          <p>
            2. <strong>Explore Relationships:</strong> Click on any person to see how everyone is related to them
          </p>
          <p>
            3. <strong>Edit Data:</strong> Go to the Editor to add, modify, or delete people and relationships
          </p>
          <p>
            4. <strong>Import/Export:</strong> Use the Data page to save your tree or load existing data
          </p>
          <p>
            5. <strong>Share:</strong> Generate a shareable URL to let others view your family tree
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
