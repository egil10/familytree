import dagre from "dagre";
import { Family, Position } from "../types";
import { childrenOf, parentsOf } from "./graph";

export const autoLayout = (family: Family): Record<string, Position> => {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "TB", nodesep: 80, ranksep: 100 });

  // Add nodes
  family.people.forEach(person => {
    g.setNode(person.id, { width: 150, height: 60 });
  });

  // Add parent-child edges for dagre layout
  family.relationships
    .filter(r => r.type === "parent")
    .forEach(rel => {
      g.setEdge(rel.parentId, rel.childId);
    });

  // Calculate layout
  dagre.layout(g);

  // Extract positions
  const positions: Record<string, Position> = {};
  family.people.forEach(person => {
    const node = g.node(person.id);
    positions[person.id] = {
      x: node.x - node.width / 2,
      y: node.y - node.height / 2,
    };
  });

  return positions;
};

export const getGenerations = (family: Family): string[][] => {
  const generations: string[][] = [];
  const visited = new Set<string>();
  
  // Find root nodes (people with no parents)
  const rootNodes = family.people.filter(person => 
    parentsOf(person.id, family.relationships).length === 0
  );
  
  if (rootNodes.length === 0) {
    // If no root nodes, just return all people in one generation
    return [family.people.map(p => p.id)];
  }
  
  const queue: { personId: string; generation: number }[] = 
    rootNodes.map(p => ({ personId: p.id, generation: 0 }));
  
  while (queue.length > 0) {
    const { personId, generation } = queue.shift()!;
    
    if (visited.has(personId)) continue;
    visited.add(personId);
    
    // Ensure generation array exists
    if (!generations[generation]) {
      generations[generation] = [];
    }
    generations[generation].push(personId);
    
    // Add children to next generation
    const children = childrenOf(personId, family.relationships);
    children.forEach(childId => {
      if (!visited.has(childId)) {
        queue.push({ personId: childId, generation: generation + 1 });
      }
    });
  }
  
  // Add any remaining people (orphans) to the last generation
  const remainingPeople = family.people
    .filter(p => !visited.has(p.id))
    .map(p => p.id);
  
  if (remainingPeople.length > 0) {
    if (generations.length === 0) {
      generations.push(remainingPeople);
    } else {
      generations[generations.length - 1].push(...remainingPeople);
    }
  }
  
  return generations;
};
