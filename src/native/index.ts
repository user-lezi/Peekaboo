import { FilterDef } from "@core/FilterRegistry";
import invert from "./color/invert";
import sepia from "./color/sepia";
import datamosh from "./noise/datamosh";
import filmGrain from "./noise/filmGrain";
import directional from "./blur/directional";
import gaussian from "./blur/gaussian";
import duotone from "./color/duotone";
import kuwahara from "./stylize/kuwahara";
import buckshot from "./stylize/buckshot";
import psxHorror from "./stylize/psxHorror";
import jpegArtifacts from "./noise/jpegArtifacts";
import threshold from "./color/threshold";
import oilPainting from "./stylize/oilPainting";
import edgeDetect from "./analysis/edgeDetect";
import pseudoDepth from "./analysis/pseudoDepth";

export const nativeFilters: FilterDef[] = [
  edgeDetect,
  pseudoDepth,
  buckshot,
  kuwahara,
  oilPainting,
  psxHorror,
  invert,
  threshold,
  sepia,
  duotone,
  datamosh,
  filmGrain,
  jpegArtifacts,
  directional,
  gaussian,
];
