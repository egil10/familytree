import GraphCanvas from '../components/GraphCanvas';

const GraphPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Family Tree</h1>
        <p className="text-gray-600">
          Click on any person to see how everyone is related to them. Drag nodes to rearrange the tree.
        </p>
      </div>
      
      <GraphCanvas />
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">How to use:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Click any person to focus on them and see relationship badges</li>
          <li>• Drag people to rearrange the tree</li>
          <li>• Use the toolbar to auto-layout or fit the view</li>
          <li>• Go to the Editor to add or edit people and relationships</li>
        </ul>
      </div>
    </div>
  );
};

export default GraphPage;
