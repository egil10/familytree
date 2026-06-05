import { useState } from 'react';
import { useFamilyStore } from '../store';
import PersonForm from '../components/PersonForm';
import GraphCanvas from '../components/GraphCanvas';
import { Person } from '../types';

const EditPage = () => {
  const { family, addPerson, updatePerson, deletePerson, addRelationship } = useFamilyStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);

  const handleAddPerson = (personData: Omit<Person, 'id'>) => {
    addPerson(personData);
    setShowAddForm(false);
  };

  const handleUpdatePerson = (personData: Omit<Person, 'id'>) => {
    if (editingPerson) {
      updatePerson(editingPerson.id, personData);
      setEditingPerson(null);
    }
  };

  const handleDeletePerson = (id: string) => {
    if (confirm('Are you sure you want to delete this person? This will also remove all their relationships.')) {
      deletePerson(id);
    }
  };

  const handleAddRelationship = (type: 'parent' | 'spouse', personId: string) => {
    const otherPersonId = prompt(`Enter the ID of the ${type === 'parent' ? 'child' : 'spouse'} for ${family.people.find(p => p.id === personId)?.firstName}:`);
    if (otherPersonId && family.people.find(p => p.id === otherPersonId)) {
      if (type === 'parent') {
        addRelationship({ type: 'parent', parentId: personId, childId: otherPersonId });
      } else {
        addRelationship({ type: 'spouse', aId: personId, bId: otherPersonId });
      }
    }
  };

  // const handleDeleteRelationship = (relationship: Relationship) => {
  //   if (confirm('Are you sure you want to delete this relationship?')) {
  //     deleteRelationship(relationship);
  //   }
  // };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Family Editor</h1>
        <p className="text-gray-600">
          Add, edit, and manage people and relationships in your family tree.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - People List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">People</h2>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
              >
                Add Person
              </button>
            </div>

            {showAddForm && (
              <div className="mb-4 p-4 border border-gray-200 rounded-lg">
                <PersonForm
                  onSubmit={handleAddPerson}
                  onCancel={() => setShowAddForm(false)}
                />
              </div>
            )}

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {family.people.map((person) => (
                <div
                  key={person.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedPerson === person.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPerson(person.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-gray-900">
                        {person.firstName} {person.lastName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {person.birthYear && `b. ${person.birthYear}`}
                        {person.deathYear && ` d. ${person.deathYear}`}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingPerson(person);
                        }}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeletePerson(person.id);
                        }}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Person Actions */}
          {selectedPerson && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {family.people.find(p => p.id === selectedPerson)?.firstName} - Actions
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleAddRelationship('parent', selectedPerson)}
                  className="w-full px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm"
                >
                  Add Parent
                </button>
                <button
                  onClick={() => handleAddRelationship('spouse', selectedPerson)}
                  className="w-full px-3 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors text-sm"
                >
                  Add Spouse
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Graph Preview */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Graph Preview</h2>
            <GraphCanvas />
          </div>
        </div>
      </div>

      {/* Edit Person Modal */}
      {editingPerson && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Edit {editingPerson.firstName}
            </h3>
            <PersonForm
              person={editingPerson}
              onSubmit={handleUpdatePerson}
              onCancel={() => setEditingPerson(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EditPage;
