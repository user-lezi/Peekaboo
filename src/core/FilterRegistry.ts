import type { Filter, UniformValue } from "@core/FilterRenderer";
import { nativeFilters } from "../native";

/** also the order categories appear in the filter panel */
export const FILTER_CATEGORIES = [
  "stylize",
  "analysis",
  "blur",
  "noise",
  "color",
] as const;
export type FilterCategory = (typeof FILTER_CATEGORIES)[number];

/** how a uniform is edited in the settings UI */
export type Control =
  | {
      type: "range";
      label: string;
      min: number;
      max: number;
      step: number;
      unit?: string;
    }
  | { type: "color"; label: string } // vec3, each channel 0..1
  | { type: "toggle"; label: string }; // bool

export interface FilterDef extends Filter {
  id: string;
  name: string;
  description: string;
  category: FilterCategory;
  /** starting values for the uniforms declared in `uniforms` */
  values?: Record<string, UniformValue>;
  /** settings shown to the user, keyed by uniform name (omit = not tweakable) */
  controls?: Record<string, Control>;
}

export class FilterRegistry {
  private readonly filters = new Map<string, FilterDef>();
  private nativeLoaded = false;

  register(filter: FilterDef): this {
    if (this.filters.has(filter.id)) {
      throw new Error(`Filter "${filter.id}" is already registered`);
    }
    this.filters.set(filter.id, filter);
    return this;
  }

  loadNative(): this {
    if (this.nativeLoaded) return this;
    this.nativeLoaded = true;
    for (const filter of nativeFilters) this.register(filter);
    return this;
  }

  get(id: string): FilterDef | undefined {
    return this.filters.get(id);
  }

  has(id: string): boolean {
    return this.filters.has(id);
  }

  list(): FilterDef[] {
    return [...this.filters.values()];
  }
}

export const registry = new FilterRegistry();

registry.loadNative();
