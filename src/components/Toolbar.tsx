import { useReactFlow } from 'reactflow';

interface ToolbarProps {
  onAutoLayout: () => void;
  onResetFocus: () => void;
  focusedPersonId?: string;
}

const Toolbar = ({ onAutoLayout, onResetFocus, focusedPersonId }: ToolbarProps) => {
  const { fitView } = useReactFlow();

  const handleFitView = () => {
    fitView({ padding: 0.1 });
  };

  return (
    <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-2">
        <div className="flex flex-col gap-1">
          <button
            onClick={onAutoLayout}
            className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            title="Auto-layout family tree"
          >
            Auto Layout
          </button>
          
          <button
            onClick={handleFitView}
            className="px-3 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            title="Fit view to all nodes"
          >
            Fit View
          </button>
          
          {focusedPersonId && (
            <button
              onClick={onResetFocus}
              className="px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              title="Clear focus"
            >
              Reset Focus
            </button>
          )}
        </div>
      </div>
      
      {/* Legend */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-3 text-xs">
        <div className="font-medium mb-2">Relationship Colors:</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span>You</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-rose-500 rounded-full"></div>
            <span>Spouse</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span>Parent/Child</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
            <span>Sibling</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span>Grandparent/Child</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
            <span>Aunt/Uncle/Niece/Nephew</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-500 rounded-full"></div>
            <span>In-laws</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
            <span>Cousin</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
