import { Person, Relationship } from "../types";
import {
  isSpouseOf,
  isParentOf,
  isChildOf,
  isSiblingOf,
  isGrandparentOf,
  isGrandchildOf,
  isAuntUncleOf,
  isNieceNephewOf,
  isParentInLawOf,
  isChildInLawOf,
  isSiblingInLawOf,
  isFirstCousinOf,
} from "./graph";

export const labelRelation = (
  focusId: string,
  targetId: string,
  people: Person[],
  relationships: Relationship[]
): string => {
  if (focusId === targetId) return "you";
  
  const focusPerson = people.find(p => p.id === focusId);
  const targetPerson = people.find(p => p.id === targetId);
  
  if (!focusPerson || !targetPerson) return "unknown";
  
  // Spouse
  if (isSpouseOf(focusId, targetId, relationships)) {
    return "spouse";
  }
  
  // Parent
  if (isParentOf(focusId, targetId, relationships)) {
    if (focusPerson.sex === "male") return "father";
    if (focusPerson.sex === "female") return "mother";
    return "parent";
  }
  
  // Child
  if (isChildOf(focusId, targetId, relationships)) {
    if (targetPerson.sex === "male") return "son";
    if (targetPerson.sex === "female") return "daughter";
    return "child";
  }
  
  // Sibling
  if (isSiblingOf(focusId, targetId, people, relationships)) {
    if (targetPerson.sex === "male") return "brother";
    if (targetPerson.sex === "female") return "sister";
    return "sibling";
  }
  
  // Grandparent
  if (isGrandparentOf(focusId, targetId, relationships)) {
    if (focusPerson.sex === "male") return "grandfather";
    if (focusPerson.sex === "female") return "grandmother";
    return "grandparent";
  }
  
  // Grandchild
  if (isGrandchildOf(focusId, targetId, relationships)) {
    if (targetPerson.sex === "male") return "grandson";
    if (targetPerson.sex === "female") return "granddaughter";
    return "grandchild";
  }
  
  // Aunt/Uncle
  if (isAuntUncleOf(focusId, targetId, people, relationships)) {
    if (focusPerson.sex === "male") return "uncle";
    if (focusPerson.sex === "female") return "aunt";
    return "aunt/uncle";
  }
  
  // Niece/Nephew
  if (isNieceNephewOf(focusId, targetId, people, relationships)) {
    if (targetPerson.sex === "male") return "nephew";
    if (targetPerson.sex === "female") return "niece";
    return "niece/nephew";
  }
  
  // Parent-in-law
  if (isParentInLawOf(focusId, targetId, people, relationships)) {
    if (focusPerson.sex === "male") return "father-in-law";
    if (focusPerson.sex === "female") return "mother-in-law";
    return "parent-in-law";
  }
  
  // Child-in-law
  if (isChildInLawOf(focusId, targetId, people, relationships)) {
    if (targetPerson.sex === "male") return "son-in-law";
    if (targetPerson.sex === "female") return "daughter-in-law";
    return "child-in-law";
  }
  
  // Sibling-in-law
  if (isSiblingInLawOf(focusId, targetId, people, relationships)) {
    if (targetPerson.sex === "male") return "brother-in-law";
    if (targetPerson.sex === "female") return "sister-in-law";
    return "sibling-in-law";
  }
  
  // First cousin
  if (isFirstCousinOf(focusId, targetId, people, relationships)) {
    return "cousin";
  }
  
  return "unrelated";
};

export const getRelationColor = (relation: string): string => {
  switch (relation) {
    case "you":
      return "bg-blue-500";
    case "spouse":
      return "bg-rose-500";
    case "father":
    case "mother":
    case "parent":
    case "son":
    case "daughter":
    case "child":
      return "bg-amber-500";
    case "brother":
    case "sister":
    case "sibling":
      return "bg-indigo-500";
    case "grandfather":
    case "grandmother":
    case "grandparent":
    case "grandson":
    case "granddaughter":
    case "grandchild":
      return "bg-emerald-500";
    case "uncle":
    case "aunt":
    case "aunt/uncle":
    case "nephew":
    case "niece":
    case "niece/nephew":
      return "bg-teal-500";
    case "father-in-law":
    case "mother-in-law":
    case "parent-in-law":
    case "son-in-law":
    case "daughter-in-law":
    case "child-in-law":
    case "brother-in-law":
    case "sister-in-law":
    case "sibling-in-law":
      return "bg-slate-500";
    case "cousin":
      return "bg-cyan-500";
    default:
      return "bg-gray-500";
  }
};
