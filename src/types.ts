export type Sex = "male" | "female" | "other";

export type Person = {
  id: string;
  firstName: string;
  lastName?: string;
  sex?: Sex;
  birthYear?: number;
  deathYear?: number;
  notes?: string;
};

export type Relationship = 
  | { type: "parent"; parentId: string; childId: string }
  | { type: "spouse"; aId: string; bId: string };

export type Family = {
  people: Person[];
  relationships: Relationship[];
};

export type Position = {
  x: number;
  y: number;
};

export type FamilyStore = {
  family: Family;
  positions: Record<string, Position>;
  focusedPersonId?: string;
  
  // Actions
  addPerson: (person: Omit<Person, "id">) => void;
  updatePerson: (id: string, updates: Partial<Person>) => void;
  deletePerson: (id: string) => void;
  
  addRelationship: (relationship: Relationship) => void;
  deleteRelationship: (relationship: Relationship) => void;
  
  setFocusedPerson: (id?: string) => void;
  updatePosition: (id: string, position: Position) => void;
  
  autoLayout: () => void;
  importFamily: (family: Family) => void;
  exportFamily: () => Family;
  
  // Validation
  validateFamily: () => { isValid: boolean; errors: string[] };
};
