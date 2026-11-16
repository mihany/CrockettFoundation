import type { SchemaTypeDefinition } from "sanity";
import { eventType } from "./event";
import { openingType } from "./opening";
import { programType } from "./program";

export const schemaTypes: SchemaTypeDefinition[] = [eventType, programType, openingType];
