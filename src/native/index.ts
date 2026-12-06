import { FilterDef } from "@core/FilterRegistry";
import edgeDetect from "./analysis/edgeDetect";
import pseudoDepth from "./analysis/pseudoDepth";
import box from "./blur/box";
import directional from "./blur/directional";
import gaussian from "./blur/gaussian";
import duotone from "./color/duotone";
import invert from "./color/invert";
import posterize from "./color/posterize";
import sepia from "./color/sepia";
import threshold from "./color/threshold";
import datamosh from "./noise/datamosh";
import filmGrain from "./noise/filmGrain";
import jpegArtifacts from "./noise/jpegArtifacts";
import buckshot from "./stylize/buckshot";
import hexPixelate from "./stylize/hexPixelate";
import kuwahara from "./stylize/kuwahara";
import oilPainting from "./stylize/oilPainting";
import pixelate from "./stylize/pixelate";
import prismTear from "./stylize/prismTear";
import psxHorror from "./stylize/psxHorror";
import trianglePixelate from "./stylize/trianglePixelate";

export const nativeFilters: FilterDef[] = [
  edgeDetect,
  pseudoDepth,
  box,
  directional,
  gaussian,
  duotone,
  invert,
  posterize,
  sepia,
  threshold,
  datamosh,
  filmGrain,
  jpegArtifacts,
  buckshot,
  hexPixelate,
  kuwahara,
  oilPainting,
  pixelate,
  prismTear,
  psxHorror,
  trianglePixelate,
];