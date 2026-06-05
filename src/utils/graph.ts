import { Person, Relationship } from "../types";

export const parentsOf = (id: string, relationships: Relationship[]): string[] => {
  return relationships
    .filter(r => r.type === "parent" && 'childId' in r && r.childId === id)
    .map(r => 'parentId' in r ? r.parentId : '');
};

export const childrenOf = (id: string, relationships: Relationship[]): string[] => {
  return relationships
    .filter(r => r.type === "parent" && 'parentId' in r && r.parentId === id)
    .map(r => 'childId' in r ? r.childId : '');
};

export const spousesOf = (id: string, relationships: Relationship[]): string[] => {
  return relationships
    .filter(r => r.type === "spouse" && 'aId' in r && 'bId' in r && (r.aId === id || r.bId === id))
    .map(r => 'aId' in r && 'bId' in r ? (r.aId === id ? r.bId : r.aId) : '');
};

export const siblingsOf = (id: string, _people: Person[], relationships: Relationship[]): string[] => {
  const parents = parentsOf(id, relationships);
  if (parents.length === 0) return [];
  
  const siblings = new Set<string>();
  parents.forEach(parentId => {
    childrenOf(parentId, relationships).forEach(childId => {
      if (childId !== id) {
        siblings.add(childId);
      }
    });
  });
  
  return Array.from(siblings);
};

export const isParentOf = (a: string, b: string, relationships: Relationship[]): boolean => {
  return relationships.some(r => r.type === "parent" && r.parentId === a && r.childId === b);
};

export const isChildOf = (a: string, b: string, relationships: Relationship[]): boolean => {
  return isParentOf(b, a, relationships);
};

export const isSpouseOf = (a: string, b: string, relationships: Relationship[]): boolean => {
  return relationships.some(r => r.type === "spouse" && 
    ((r.aId === a && r.bId === b) || (r.aId === b && r.bId === a)));
};

export const isSiblingOf = (a: string, b: string, people: Person[], relationships: Relationship[]): boolean => {
  return siblingsOf(a, people, relationships).includes(b);
};

export const isGrandparentOf = (a: string, b: string, relationships: Relationship[]): boolean => {
  const children = childrenOf(a, relationships);
  return children.some(childId => isParentOf(childId, b, relationships));
};

export const isGrandchildOf = (a: string, b: string, relationships: Relationship[]): boolean => {
  return isGrandparentOf(b, a, relationships);
};

export const isAuntUncleOf = (a: string, b: string, people: Person[], relationships: Relationship[]): boolean => {
  const siblings = siblingsOf(a, people, relationships);
  return siblings.some(siblingId => isParentOf(siblingId, b, relationships));
};

export const isNieceNephewOf = (a: string, b: string, people: Person[], relationships: Relationship[]): boolean => {
  return isAuntUncleOf(b, a, people, relationships);
};

export const isParentInLawOf = (a: string, b: string, _people: Person[], relationships: Relationship[]): boolean => {
  const spouses = spousesOf(a, relationships);
  return spouses.some(spouseId => isParentOf(spouseId, b, relationships));
};

export const isChildInLawOf = (a: string, b: string, people: Person[], relationships: Relationship[]): boolean => {
  return isParentInLawOf(b, a, people, relationships);
};

export const isSiblingInLawOf = (a: string, b: string, people: Person[], relationships: Relationship[]): boolean => {
  const spouses = spousesOf(a, relationships);
  return spouses.some(spouseId => isSiblingOf(spouseId, b, people, relationships));
};

export const isFirstCousinOf = (a: string, b: string, people: Person[], relationships: Relationship[]): boolean => {
  const aParents = parentsOf(a, relationships);
  const bParents = parentsOf(b, relationships);
  
  return aParents.some(aParent => 
    bParents.some(bParent => isSiblingOf(aParent, bParent, people, relationships))
  );
};

export const detectCycles = (relationships: Relationship[]): string[][] => {
  const cycles: string[][] = [];
  const visited = new Set<string>();
  const recursionStack = new Set<string>();
  
  const parentEdges = relationships.filter(r => r.type === "parent");
  const graph = new Map<string, string[]>();
  
  // Build adjacency list
  parentEdges.forEach(edge => {
    if (!graph.has(edge.parentId)) {
      graph.set(edge.parentId, []);
    }
    graph.get(edge.parentId)!.push(edge.childId);
  });
  
  const dfs = (node: string, path: string[]): void => {
    if (recursionStack.has(node)) {
      const cycleStart = path.indexOf(node);
      cycles.push(path.slice(cycleStart));
      return;
    }
    
    if (visited.has(node)) return;
    
    visited.add(node);
    recursionStack.add(node);
    path.push(node);
    
    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      dfs(neighbor, [...path]);
    }
    
    recursionStack.delete(node);
  };
  
  for (const node of graph.keys()) {
    if (!visited.has(node)) {
      dfs(node, []);
    }
  }
  
  return cycles;
};
