import { z } from "zod";
import { compress, decompress } from "lz-string";
import { Family } from "../types";

// Zod schemas for validation
const SexSchema = z.enum(["male", "female", "other"]);
const PersonSchema = z.object({
  id: z.string(),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  sex: SexSchema.optional(),
  birthYear: z.number().int().min(1800).max(2100).optional(),
  deathYear: z.number().int().min(1800).max(2100).optional(),
  notes: z.string().optional(),
});

const RelationshipSchema = z.union([
  z.object({
    type: z.literal("parent"),
    parentId: z.string(),
    childId: z.string(),
  }),
  z.object({
    type: z.literal("spouse"),
    aId: z.string(),
    bId: z.string(),
  }),
]);

const FamilySchema = z.object({
  people: z.array(PersonSchema),
  relationships: z.array(RelationshipSchema),
});

export const validateFamily = (data: unknown): { isValid: boolean; errors: string[] } => {
  try {
    FamilySchema.parse(data);
    return { isValid: true, errors: [] };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        isValid: false,
        errors: (error as any).errors.map((e: any) => `${e.path.join(".")}: ${e.message}`),
      };
    }
    return { isValid: false, errors: ["Invalid data format"] };
  }
};

export const exportFamily = (family: Family): string => {
  return JSON.stringify(family, null, 2);
};

export const importFamily = (jsonString: string): Family => {
  const data = JSON.parse(jsonString);
  const validation = validateFamily(data);
  
  if (!validation.isValid) {
    throw new Error(`Invalid family data: ${validation.errors.join(", ")}`);
  }
  
  return data as Family;
};

export const compressFamily = (family: Family): string => {
  const jsonString = JSON.stringify(family);
  return compress(jsonString);
};

export const decompressFamily = (compressed: string): Family => {
  try {
    const jsonString = decompress(compressed);
    if (!jsonString) {
      throw new Error("Failed to decompress data");
    }
    return importFamily(jsonString);
  } catch (error) {
    throw new Error("Invalid compressed data");
  }
};

export const createShareUrl = (family: Family): string => {
  const compressed = compressFamily(family);
  const url = new URL(window.location.href);
  url.hash = `/data?state=${compressed}`;
  return url.toString();
};

export const loadFromUrl = (): Family | null => {
  const url = new URL(window.location.href);
  const stateParam = url.searchParams.get("state");
  
  if (!stateParam) return null;
  
  try {
    return decompressFamily(stateParam);
  } catch (error) {
    console.error("Failed to load state from URL:", error);
    return null;
  }
};

export const downloadJson = (family: Family, filename: string = "family-tree.json"): void => {
  const jsonString = exportFamily(family);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
