import { FilterDef } from "@core/FilterRegistry";
import edgeDetect from "./analysis/edgeDetect";
import faceDetect from "./analysis/faceDetect";
import pseudoDepth from "./analysis/pseudoDepth";
import box from "./blur/box";
import directional from "./blur/directional";
import gaussian from "./blur/gaussian";
import disposableCam from "./color/disposableCam";
import duotone from "./color/duotone";
import invert from "./color/invert";
import polaroid from "./color/polaroid";
import posterize from "./color/posterize";
import sepia from "./color/sepia";
import threshold from "./color/threshold";
import datamosh from "./noise/datamosh";
import filmGrain from "./noise/filmGrain";
import jpegArtifacts from "./noise/jpegArtifacts";
import angelCore from "./stylize/angelCore";
import buckshot from "./stylize/buckshot";
import digiCam from "./stylize/digiCam";
import faceGlow from "./stylize/faceGlow";
import facePixelate from "./stylize/facePixelate";
import faceSpotlight from "./stylize/faceSpotlight";
import gameBoy from "./stylize/gameBoy";
import hexPixelate from "./stylize/hexPixelate";
import kuwahara from "./stylize/kuwahara";
import oilPainting from "./stylize/oilPainting";
import pixelate from "./stylize/pixelate";
import prismTear from "./stylize/prismTear";
import psxHorror from "./stylize/psxHorror";
import retro16Bit from "./stylize/retro16Bit";
import trianglePixelate from "./stylize/trianglePixelate";

export const nativeFilters: FilterDef[] = [
  edgeDetect,
  faceDetect,
  pseudoDepth,
  box,
  directional,
  gaussian,
  disposableCam,
  duotone,
  invert,
  polaroid,
  posterize,
  sepia,
  threshold,
  datamosh,
  filmGrain,
  jpegArtifacts,
  angelCore,
  buckshot,
  digiCam,
  faceGlow,
  facePixelate,
  faceSpotlight,
  gameBoy,
  hexPixelate,
  kuwahara,
  oilPainting,
  pixelate,
  prismTear,
  psxHorror,
  retro16Bit,
  trianglePixelate,
];