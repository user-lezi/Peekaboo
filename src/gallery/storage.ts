const GALLERY_KEY = "peekaboo_gallery";
const MAX_CAPTURES = 50;
const MAX_STORAGE_MB = 20;

export interface Capture {
  id: string;
  dataUrl: string;
  timestamp: number;
  filterId: string | null;
}

function loadCaptures(): Capture[] {
  try {
    const raw = localStorage.getItem(GALLERY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Capture[];
  } catch {
    return [];
  }
}

function saveCaptures(captures: Capture[]): boolean {
  try {
    const json = JSON.stringify(captures);
    const bytes = new Blob([json]).size;
    if (bytes > MAX_STORAGE_MB * 1024 * 1024) return false;
    localStorage.setItem(GALLERY_KEY, json);
    return true;
  } catch {
    return false;
  }
}

export function addCapture(dataUrl: string, filterId: string | null): Capture | null {
  const captures = loadCaptures();
  if (captures.length >= MAX_CAPTURES) {
    captures.splice(0, captures.length - MAX_CAPTURES + 1);
  }

  const capture: Capture = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    dataUrl,
    timestamp: Date.now(),
    filterId,
  };

  captures.push(capture);
  if (!saveCaptures(captures)) return null;
  return capture;
}

export function getCaptures(): Capture[] {
  return loadCaptures();
}

export function deleteCapture(id: string): void {
  const captures = loadCaptures().filter((c) => c.id !== id);
  saveCaptures(captures);
}

export function clearCaptures(): void {
  localStorage.removeItem(GALLERY_KEY);
}

export function captureFromCanvas(canvas: HTMLCanvasElement, filterId: string | null): Capture | null {
  try {
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    return addCapture(dataUrl, filterId);
  } catch {
    return null;
  }
}

