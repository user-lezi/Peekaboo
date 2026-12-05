import { FilterRenderer } from "@core/FilterRenderer";
import type { FilterDef } from "@core/FilterRegistry";

const SIZE = 160;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}

// center-crops the image into a SIZE x SIZE canvas so previews are strictly 1:1
function toSquare(image: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;

  const side = Math.min(image.naturalWidth, image.naturalHeight);
  const sx = (image.naturalWidth - side) / 2;
  const sy = (image.naturalHeight - side) / 2;
  canvas
    .getContext("2d")!
    .drawImage(image, sx, sy, side, side, 0, 0, SIZE, SIZE);
  return canvas;
}

/** Applies every filter to a random image from `images`, returns filter id -> data url. */
export async function renderPreviews(
  filters: FilterDef[],
  images: string[],
): Promise<Map<string, string>> {
  const previews = new Map<string, string>();
  if (images.length === 0) return previews;

  const squares = new Map<string, HTMLCanvasElement>();
  const output = document.createElement("canvas");
  let renderer: FilterRenderer | null = null;

  for (const filter of filters) {
    const src = images[Math.floor(Math.random() * images.length)]!;
    try {
      let square = squares.get(src);
      if (!square) {
        square = toSquare(await loadImage(src));
        squares.set(src, square);
      }

      if (renderer) renderer.setSource(square);
      else renderer = new FilterRenderer(output, square);

      renderer.setFilter(filter);
      for (const [name, value] of Object.entries(filter.values ?? {})) {
        renderer.setUniform(name, value);
      }
      renderer.renderOnce();
      previews.set(filter.id, output.toDataURL("image/jpeg", 0.85));
    } catch (err) {
      console.warn(`Preview for "${filter.id}" failed:`, err);
    }
  }

  // done with this context, free it
  output
    .getContext("webgl2")
    ?.getExtension("WEBGL_lose_context")
    ?.loseContext();
  return previews;
}
