import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Person } from '../types';
import { labelRelation, getRelationColor } from '../utils/relations';
import { useFamilyStore } from '../store';

interface PersonNodeProps {
  data: {
    person: Person;
  };
  selected?: boolean;
}

const PersonNode = memo(({ data, selected }: PersonNodeProps) => {
  const { person } = data;
  const { family, focusedPersonId, setFocusedPerson } = useFamilyStore();
  
  const relationLabel = focusedPersonId 
    ? labelRelation(focusedPersonId, person.id, family.people, family.relationships)
    : null;
  
  const relationColor = relationLabel ? getRelationColor(relationLabel) : '';
  const isFocused = focusedPersonId === person.id;
  
  const displayName = `${person.firstName}${person.lastName ? ` ${person.lastName}` : ''}`;
  const yearRange = person.birthYear 
    ? `${person.birthYear}${person.deathYear ? `–${person.deathYear}` : ''}`
    : '';

  return (
    <div
      className={`relative bg-white border-2 rounded-lg shadow-md p-3 min-w-[120px] cursor-pointer transition-all ${
        selected ? 'border-blue-500 shadow-lg' : 'border-gray-300'
      } ${isFocused ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}
      onClick={() => setFocusedPerson(person.id)}
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2" />
      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
      
      <div className="text-center">
        <div className="font-medium text-gray-900 text-sm">{displayName}</div>
        {yearRange && (
          <div className="text-xs text-gray-500 mt-1">{yearRange}</div>
        )}
      </div>
      
      {relationLabel && relationLabel !== 'you' && (
        <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-medium text-white ${relationColor}`}>
          {relationLabel}
        </div>
      )}
      
      {isFocused && (
        <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 rounded-full"></div>
      )}
    </div>
  );
});

PersonNode.displayName = 'PersonNode';

export default PersonNode;
