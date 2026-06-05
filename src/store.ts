import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { FamilyStore, Family, Person } from "./types";
import { detectCycles } from "./utils/graph";
import { autoLayout } from "./utils/layout";
import { validateFamily } from "./utils/io";

// Sample dataset
const sampleFamily: Family = {
  people: [
    { id: "p_egil", firstName: "Egil", sex: "male", birthYear: 2000 },
    { id: "p_anna", firstName: "Anna", sex: "female", birthYear: 2001 },
    { id: "p_olav", firstName: "Olav", sex: "male", birthYear: 1970 },
    { id: "p_kari", firstName: "Kari", sex: "female", birthYear: 1972 },
    { id: "p_mats", firstName: "Mats", sex: "male", birthYear: 1998 },
    { id: "p_liv", firstName: "Liv", sex: "female", birthYear: 1995 },
    { id: "p_sara", firstName: "Sara", sex: "female", birthYear: 2024 },
    { id: "p_jens", firstName: "Jens", sex: "male", birthYear: 1968 },
    { id: "p_ida", firstName: "Ida", sex: "female", birthYear: 1969 }
  ],
  relationships: [
    { type: "spouse", aId: "p_egil", bId: "p_anna" },
    { type: "spouse", aId: "p_olav", bId: "p_kari" },
    { type: "spouse", aId: "p_mats", bId: "p_liv" },
    { type: "spouse", aId: "p_jens", bId: "p_ida" },

    { type: "parent", parentId: "p_olav", childId: "p_mats" },
    { type: "parent", parentId: "p_kari", childId: "p_mats" },
    { type: "parent", parentId: "p_olav", childId: "p_egil" },
    { type: "parent", parentId: "p_kari", childId: "p_egil" },

    { type: "parent", parentId: "p_mats", childId: "p_sara" },
    { type: "parent", parentId: "p_liv", childId: "p_sara" },

    { type: "parent", parentId: "p_jens", childId: "p_kari" },
    { type: "parent", parentId: "p_ida", childId: "p_kari" }
  ]
};

export const useFamilyStore = create<FamilyStore>()(
  persist(
    (set, get) => ({
      family: sampleFamily,
      positions: {},
      focusedPersonId: undefined,

      addPerson: (personData) => {
        const newPerson: Person = {
          id: nanoid(),
          ...personData,
        };
        
        set((state) => ({
          family: {
            ...state.family,
            people: [...state.family.people, newPerson],
          },
        }));
      },

      updatePerson: (id, updates) => {
        set((state) => ({
          family: {
            ...state.family,
            people: state.family.people.map((person) =>
              person.id === id ? { ...person, ...updates } : person
            ),
          },
        }));
      },

      deletePerson: (id) => {
        set((state) => ({
          family: {
            people: state.family.people.filter((person) => person.id !== id),
            relationships: state.family.relationships.filter(
              (rel) =>
                !(
                  (rel.type === "parent" && (rel.parentId === id || rel.childId === id)) ||
                  (rel.type === "spouse" && (rel.aId === id || rel.bId === id))
                )
            ),
          },
          positions: Object.fromEntries(
            Object.entries(state.positions).filter(([personId]) => personId !== id)
          ),
          focusedPersonId: state.focusedPersonId === id ? undefined : state.focusedPersonId,
        }));
      },

      addRelationship: (relationship) => {
        set((state) => ({
          family: {
            ...state.family,
            relationships: [...state.family.relationships, relationship],
          },
        }));
      },

      deleteRelationship: (relationship) => {
        set((state) => ({
          family: {
            ...state.family,
            relationships: state.family.relationships.filter(
              (rel) =>
                !(
                  (rel.type === relationship.type &&
                    rel.type === "parent" &&
                    'parentId' in rel && 'parentId' in relationship &&
                    rel.parentId === relationship.parentId &&
                    'childId' in rel && 'childId' in relationship &&
                    rel.childId === relationship.childId) ||
                  (rel.type === relationship.type &&
                    rel.type === "spouse" &&
                    'aId' in rel && 'aId' in relationship &&
                    'bId' in rel && 'bId' in relationship &&
                    ((rel.aId === relationship.aId && rel.bId === relationship.bId) ||
                     (rel.aId === relationship.bId && rel.bId === relationship.aId)))
                )
            ),
          },
        }));
      },

      setFocusedPerson: (id) => {
        set({ focusedPersonId: id });
      },

      updatePosition: (id, position) => {
        set((state) => ({
          positions: {
            ...state.positions,
            [id]: position,
          },
        }));
      },

      autoLayout: () => {
        const { family } = get();
        const positions = autoLayout(family);
        set({ positions });
      },

      importFamily: (family) => {
        const validation = validateFamily(family);
        if (!validation.isValid) {
          throw new Error(`Invalid family data: ${validation.errors.join(", ")}`);
        }
        
        const positions = autoLayout(family);
        set({ family, positions, focusedPersonId: undefined });
      },

      exportFamily: () => {
        return get().family;
      },

      validateFamily: () => {
        const { family } = get();
        const validation = validateFamily(family);
        const cycles = detectCycles(family.relationships);
        
        const errors = [...validation.errors];
        if (cycles.length > 0) {
          errors.push(`Found ${cycles.length} cycle(s) in parent-child relationships`);
        }
        
        return {
          isValid: validation.isValid && cycles.length === 0,
          errors,
        };
      },
    }),
    {
      name: "family-tree-storage",
      partialize: (state) => ({
        family: state.family,
        positions: state.positions,
      }),
    }
  )
);
