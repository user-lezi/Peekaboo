import { WebcamManager } from "@webcam/WebcamManager";
import { RenderPipeline } from "@webcam/RenderPipeline";
import { registry, FILTER_CATEGORIES } from "@core/FilterRegistry";
import { renderPreviews } from "@core/FilterPreviews";
import type { Control, FilterCategory, FilterDef } from "@core/FilterRegistry";
import type { UniformValue } from "@core/FilterRenderer";
import {
  captureFromCanvas,
  getCaptures,
  deleteCapture,
  clearCaptures,
} from "../gallery/storage";
import type { Capture } from "../gallery/storage";

const PREVIEW_IMAGES = ["img/cat.jpg"];
const SETTINGS_IDLE_MS = 5000;
const SETTINGS_FADE_MS = 200;

interface AspectOption {
  id: string;
  label: string;
  ratio: number | null; // null = same shape as the screen
}

const ASPECTS: AspectOption[] = [
  { id: "1:1", label: "1:1", ratio: 1 },
  { id: "full", label: "Full", ratio: null },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "3:4", label: "3:4", ratio: 3 / 4 },
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "9:16", label: "9:16", ratio: 9 / 16 },
];

const CATEGORY_LABELS: Record<FilterCategory, string> = {
  stylize: "Stylize",
  analysis: "Analysis",
  blur: "Blur",
  noise: "Noise",
  color: "Color",
};

const CHECK_ICON = `<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

// The order is fixed: category (as listed in FILTER_CATEGORIES), then name.
// There is no user-facing sort, the panel and the arrow keys both follow this.
function sortFilters(filters: FilterDef[]): FilterDef[] {
  return [...filters].sort(
    (a, b) =>
      FILTER_CATEGORIES.indexOf(a.category) -
        FILTER_CATEGORIES.indexOf(b.category) || a.name.localeCompare(b.name),
  );
}

type RangeControl = Extract<Control, { type: "range" }>;

function cloneValues(
  values: Record<string, UniformValue>,
): Record<string, UniformValue> {
  const copy: Record<string, UniformValue> = {};
  for (const [name, value] of Object.entries(values)) {
    copy[name] = Array.isArray(value) ? [...value] : value;
  }
  return copy;
}

// vec3 uniforms are 0..1 floats, <input type="color"> wants "#rrggbb"
function rgbToHex(rgb: number[]): string {
  return (
    "#" +
    rgb
      .slice(0, 3)
      .map((c) =>
        Math.round(Math.min(1, Math.max(0, c)) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function hexToRgb(hex: string): number[] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function formatRange(control: RangeControl, value: number): string {
  const decimals = (String(control.step).split(".")[1] ?? "").length;
  return `${value.toFixed(decimals)}${control.unit ?? ""}`;
}

interface CategoryRow {
  button: HTMLButtonElement;
  box: HTMLElement;
  label: HTMLElement;
  count: HTMLElement;
}

type Format = "jpg" | "png";
const FORMAT_KEY = "peekaboo:format";

function readFormat(): Format {
  try {
    return localStorage.getItem(FORMAT_KEY) === "png" ? "png" : "jpg";
  } catch {
    return "jpg";
  }
}

function convertImage(dataUrl: string, mime: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d")!.drawImage(image, 0, 0);
      canvas.toBlob(
        (blob) =>
          blob ? resolve(blob) : reject(new Error("Could not convert image")),
        mime,
        0.95,
      );
    };
    image.onerror = () => reject(new Error("Could not read image"));
    image.src = dataUrl;
  });
}

function el<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Element #${id} not found`);
  return found as T;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

class BoothApp {
  private readonly canvas = el<HTMLCanvasElement>("preview-canvas");
  private readonly captureBtn = el<HTMLButtonElement>("capture-btn");
  private readonly clearFilterBtn = el<HTMLButtonElement>("clear-filter-btn");
  private readonly galleryBtn = el<HTMLButtonElement>("gallery-btn");
  private readonly galleryModal = el("gallery-modal");
  private readonly galleryGrid = el("gallery-grid");
  private readonly galleryClose = el<HTMLButtonElement>("gallery-close");
  private readonly galleryClear = el<HTMLButtonElement>("gallery-clear");
  private readonly galleryEmpty = el("gallery-empty");
  private readonly galleryCount = el("gallery-count");
  private readonly cameraOverlay = el("camera-overlay");
  private readonly overlayLoading = el("overlay-loading");
  private readonly overlayError = el("overlay-error");
  private readonly cameraStatus = el("camera-status");
  private readonly faceReadout = el<HTMLElement>("face-readout");
  private readonly mobileSearchBtn = el<HTMLButtonElement>("mobile-search-btn");
  private readonly retryBtn = el<HTMLButtonElement>("retry-btn");
  private readonly captureFlash = el("capture-flash");
  private readonly fullscreenBtn = el<HTMLButtonElement>("fullscreen-btn");
  private readonly mirrorBtn = el<HTMLButtonElement>("mirror-btn");
  private readonly cameraSelect = el<HTMLSelectElement>("camera-select");
  private readonly cameraSelectStatus = el<HTMLElement>("camera-select-status");
  private readonly fullscreenHint = el("fullscreen-hint");
  private readonly aspectList = el("aspect-list");
  private readonly formatList = el("download-format");
  private readonly statsEl = el("stats");
  private readonly searchInput = el<HTMLInputElement>("filter-search");
  private readonly searchHint = el("search-hint");
  private readonly filterEmpty = el("filter-empty");
  private readonly categoryBtn = el<HTMLButtonElement>("category-btn");
  private readonly categoryLabel = el("category-label");
  private readonly categoryPanel = el("category-panel");
  private readonly categoryList = el("category-list");
  private readonly categorySelectAll = el<HTMLButtonElement>(
    "category-select-all",
  );
  private readonly settingsPanel = el("settings-panel");
  private readonly settingsList = el("settings-list");
  private readonly settingsTitle = el("settings-title");
  private readonly settingsReset = el<HTMLButtonElement>("settings-reset");
  private readonly settingsClose = el<HTMLButtonElement>("settings-close");

  private readonly video: HTMLVideoElement;
  private readonly webcam: WebcamManager;
  private readonly pipeline: RenderPipeline;

  private readonly filters = sortFilters(registry.list());
  private visibleFilters: FilterDef[] = this.filters;
  private selectedCategories = new Set<FilterCategory>(FILTER_CATEGORIES);
  private categoryRows = new Map<FilterCategory, CategoryRow>();
  // current (tweaked) uniform values per filter, so they survive switching filters
  private filterValues = new Map<string, Record<string, UniformValue>>();
  private settingsFilter: FilterDef | null = null;
  private filterButtons = new Map<string, HTMLButtonElement>();
  private previewImages = new Map<string, HTMLImageElement>();
  private aspectButtons = new Map<string, HTMLButtonElement>();
  private aspectId = "full";
  private cameraStartSequence = 0;
  private hintTimer = 0;
  private statsTimer = 0;
  private settingsIdleTimer = 0;
  private settingsFadeTimer = 0;
  private format: Format = readFormat();
  private formatButtons = new Map<Format, HTMLButtonElement>();

  constructor() {
    this.video = document.createElement("video");
    this.video.playsInline = true;
    this.video.muted = true;

    this.webcam = new WebcamManager(this.video);
    this.pipeline = new RenderPipeline(this.video, this.canvas);
    this.pipeline.setAnalysisHandler((analysis) => {
      if (!analysis) {
        this.faceReadout.classList.add("hidden");
        return;
      }

      const { faces } = analysis;
      this.faceReadout.textContent = faces.length
        ? [
            "Approximate local guesses · may be wrong",
            ...faces.map((face, index) => {
              const details = [
                face.approximateAge === undefined
                  ? ""
                  : `~${face.approximateAge} years`,
                face.expressionGuess
                  ? `${face.expressionGuess.label} guess`
                  : "",
              ].filter(Boolean);
              return `Face ${index + 1}${details.length ? ` · ${details.join(" · ")}` : ""}`;
            }),
            "Gender not shown",
          ].join("\n")
        : "No faces detected";
      this.faceReadout.classList.remove("hidden");
    });

    this.buildFilterPanel();
    this.highlightFilter(null);
    this.buildCategoryPanel();
    this.refreshFilterList();
    this.buildAspectPanel();
    this.buildFormatPanel();
    this.bindEvents();
    this.updateGalleryCount();
    this.applyAspect();
    void this.loadPreviews();
  }

  async init(): Promise<void> {
    await this.startCamera();
  }

  private async startCamera(deviceId?: string): Promise<void> {
    const requestId = ++this.cameraStartSequence;
    this.showLoading();

    try {
      // renderer first, so a missing WebGL2 fails before the camera turns on
      this.pipeline.start();
      await this.webcam.start(deviceId);
      if (requestId !== this.cameraStartSequence) return;
      this.hideOverlay();
      this.captureBtn.disabled = false;
      await this.refreshCameraList(requestId);
    } catch (err) {
      if (requestId !== this.cameraStartSequence) return;
      this.pipeline.stop();
      this.webcam.stop();
      const message =
        err instanceof Error ? err.message : "Could not access camera";
      this.showError(message);
    }
  }

  private async refreshCameraList(requestId: number): Promise<void> {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      if (requestId !== this.cameraStartSequence) return;
      const cameras = devices.filter((device) => device.kind === "videoinput");
      const activeId = this.webcam.settings?.deviceId ?? "";
      this.cameraSelect.replaceChildren();

      for (const [index, camera] of cameras.entries()) {
        const option = document.createElement("option");
        option.value = camera.deviceId;
        option.textContent = camera.label || `Camera ${index + 1}`;
        this.cameraSelect.appendChild(option);
      }

      if (activeId && cameras.some((camera) => camera.deviceId === activeId)) {
        this.cameraSelect.value = activeId;
      }
      this.cameraSelect.disabled = cameras.length < 2;
      this.cameraSelectStatus.textContent =
        cameras.length === 0 ? "No cameras found" : "";
    } catch (err) {
      if (requestId !== this.cameraStartSequence) return;
      console.error("Could not list cameras:", err);
      this.cameraSelect.disabled = true;
      this.cameraSelectStatus.textContent = "Could not list cameras";
    }
  }

  private showLoading(): void {
    this.cameraOverlay.classList.remove("hidden");
    this.overlayLoading.classList.remove("hidden");
    this.overlayError.classList.add("hidden");
    this.overlayError.classList.remove("flex");
    this.captureBtn.disabled = true;
  }

  private showError(message: string): void {
    this.cameraStatus.textContent = message;
    this.cameraOverlay.classList.remove("hidden");
    this.overlayLoading.classList.add("hidden");
    this.overlayError.classList.remove("hidden");
    this.overlayError.classList.add("flex");
  }

  private hideOverlay(): void {
    this.cameraOverlay.classList.add("hidden");
  }

  private buildFilterPanel(): void {
    const list = el("filter-list");
    const noFilter = document.createElement("button");
    noFilter.type = "button";
    noFilter.className = "mobile-default-filter hidden";
    noFilter.setAttribute("aria-label", "No filter");
    noFilter.innerHTML = `
      <img src="${PREVIEW_IMAGES[0]}" alt="" />
      <span>No filter</span>
    `;
    noFilter.addEventListener("click", () => this.clearFilter());
    list.appendChild(noFilter);
    this.filterButtons.set("none", noFilter);

    for (const filter of this.filters) {
      list.appendChild(this.createFilterButton(filter));
    }
  }

  private createFilterButton(filter: FilterDef): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.dataset["filterId"] = filter.id;
    btn.className = [
      "text-left px-3 py-2.5 rounded-lg border transition-colors",
      "border-neutral-800 hover:border-neutral-700 hover:bg-neutral-800/50",
      "focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500",
    ].join(" ");

    btn.innerHTML = `
      <img alt="" class="block w-full aspect-square object-cover rounded-md bg-neutral-800 mb-2 opacity-0 transition-opacity duration-300" />
      <span class="block text-sm text-neutral-200 leading-snug">${filter.name}</span>
      <span class="block text-xs text-neutral-500 leading-snug mt-0.5">${filter.description}</span>
    `;

    const preview = btn.querySelector("img");
    if (preview) this.previewImages.set(filter.id, preview);

    btn.addEventListener("click", () => {
      this.selectFilter(filter);
      btn.blur(); // so Space doesn't "click" it again
    });
    this.filterButtons.set(filter.id, btn);
    return btn;
  }

  private selectFilter(filter: FilterDef): void {
    // clicking the active filter again turns it off
    if (this.pipeline.currentFilter?.id === filter.id) {
      this.clearFilter();
      return;
    }
    this.applyFilter(filter);
  }

  private applyFilter(filter: FilterDef): void {
    try {
      this.pipeline.setFilter(filter);
    } catch (err) {
      console.error(`Filter "${filter.id}" failed:`, err);
      this.highlightFilter(null);
      this.hideSettings();
      return;
    }
    this.highlightFilter(filter.id);
    this.pushValues(filter);
    this.showSettings(filter);
    this.hint(filter.name);
  }

  private stepFilter(direction: 1 | -1): void {
    const filters = this.visibleFilters;
    if (filters.length === 0) return;

    const current = filters.findIndex(
      (f) => f.id === this.pipeline.currentFilter?.id,
    );
    let next: number;
    if (current === -1) {
      next = direction === 1 ? 0 : filters.length - 1;
    } else {
      next = (current + direction + filters.length) % filters.length;
    }
    this.applyFilter(filters[next]!);
  }

  private clearFilter(): void {
    this.pipeline.setFilter(null);
    this.highlightFilter(null);
    this.hideSettings();
    this.hint("No filter");
  }

  private highlightFilter(activeId: string | null): void {
    for (const [id, btn] of this.filterButtons) {
      const active = id === activeId || (id === "none" && activeId === null);
      btn.classList.toggle("border-rose-600", active);
      btn.classList.toggle("bg-rose-950/30", active);
      btn.classList.toggle("border-neutral-800", !active);
      if (active) btn.scrollIntoView({ block: "nearest" });
    }
  }

  // ---- filter settings --------------------------------------------------

  private valuesFor(filter: FilterDef): Record<string, UniformValue> {
    let values = this.filterValues.get(filter.id);
    if (!values) {
      values = cloneValues(filter.values ?? {});
      this.filterValues.set(filter.id, values);
    }
    return values;
  }

  /** sends every stored value of the filter to the renderer */
  private pushValues(filter: FilterDef): void {
    for (const [name, value] of Object.entries(this.valuesFor(filter))) {
      this.pipeline.setUniform(name, value);
    }
  }

  private hideSettings(): void {
    window.clearTimeout(this.settingsIdleTimer);
    window.clearTimeout(this.settingsFadeTimer);
    this.settingsFilter = null;
    this.settingsPanel.classList.remove("settings-fading");
    this.settingsPanel.classList.add("hidden");
    this.settingsList.innerHTML = "";
  }

  private scheduleSettingsFade(): void {
    window.clearTimeout(this.settingsIdleTimer);
    window.clearTimeout(this.settingsFadeTimer);
    if (
      !this.settingsFilter ||
      this.settingsPanel.classList.contains("hidden")
    ) {
      return;
    }

    this.settingsPanel.classList.remove("settings-fading");
    this.settingsIdleTimer = window.setTimeout(() => {
      this.settingsPanel.classList.add("settings-fading");
      this.settingsFadeTimer = window.setTimeout(
        () => this.hideSettings(),
        SETTINGS_FADE_MS,
      );
    }, SETTINGS_IDLE_MS);
  }

  private showSettings(filter: FilterDef): void {
    const controls = Object.entries(filter.controls ?? {});
    if (controls.length === 0) {
      this.hideSettings();
      return;
    }

    this.settingsFilter = filter;
    this.settingsTitle.textContent = filter.name;
    this.settingsList.innerHTML = "";
    const values = this.valuesFor(filter);

    for (const [name, control] of controls) {
      let row: HTMLElement;
      if (control.type === "range") {
        row = this.createRangeRow(name, control, values);
      } else if (control.type === "color") {
        row = this.createColorRow(name, control, values);
      } else {
        row = this.createToggleRow(name, control, values);
      }
      this.settingsList.appendChild(row);
    }
    this.settingsPanel.classList.remove("hidden");
    this.scheduleSettingsFade();
  }

  private createRangeRow(
    name: string,
    control: RangeControl,
    values: Record<string, UniformValue>,
  ): HTMLElement {
    const row = document.createElement("div");
    row.className = "flex flex-col gap-1.5";

    const head = document.createElement("div");
    head.className = "flex items-baseline justify-between";
    const label = document.createElement("span");
    label.className = "text-sm text-neutral-300";
    label.textContent = control.label;
    const readout = document.createElement("span");
    readout.className = "text-xs text-neutral-500 tabular-nums";
    head.append(label, readout);

    const current = Number(values[name] ?? control.min);
    readout.textContent = formatRange(control, current);

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = String(control.min);
    slider.max = String(control.max);
    slider.step = String(control.step);
    slider.value = String(current);
    slider.className = "peek-range";
    slider.setAttribute("aria-label", control.label);

    // the rose part of the track is drawn with a css variable
    const paintFill = () => {
      const span = control.max - control.min || 1;
      const pct = ((Number(slider.value) - control.min) / span) * 100;
      slider.style.setProperty("--fill", `${pct}%`);
    };
    paintFill();

    slider.addEventListener("input", () => {
      const value = Number(slider.value);
      values[name] = value;
      this.pipeline.setUniform(name, value);
      readout.textContent = formatRange(control, value);
      paintFill();
    });
    // after a mouse drag, give Space back to "capture"
    slider.addEventListener("pointerup", () => slider.blur());

    row.append(head, slider);
    return row;
  }

  private createColorRow(
    name: string,
    control: Extract<Control, { type: "color" }>,
    values: Record<string, UniformValue>,
  ): HTMLElement {
    const row = document.createElement("div");
    row.className = "flex items-center justify-between";

    const label = document.createElement("span");
    label.className = "text-sm text-neutral-300";
    label.textContent = control.label;

    const current = values[name];
    const swatch = document.createElement("input");
    swatch.type = "color";
    swatch.value = rgbToHex(Array.isArray(current) ? current : [0, 0, 0]);
    swatch.className = "peek-swatch";
    swatch.setAttribute("aria-label", control.label);

    swatch.addEventListener("input", () => {
      const rgb = hexToRgb(swatch.value);
      values[name] = rgb;
      this.pipeline.setUniform(name, rgb);
    });
    swatch.addEventListener("change", () => swatch.blur());

    row.append(label, swatch);
    return row;
  }

  private createToggleRow(
    name: string,
    control: Extract<Control, { type: "toggle" }>,
    values: Record<string, UniformValue>,
  ): HTMLElement {
    const row = document.createElement("div");
    row.className = "flex items-center justify-between";

    const label = document.createElement("span");
    label.className = "text-sm text-neutral-300";
    label.textContent = control.label;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "peek-switch";
    toggle.setAttribute("role", "switch");
    toggle.setAttribute("aria-label", control.label);
    toggle.setAttribute("aria-checked", String(Boolean(values[name])));

    toggle.addEventListener("click", (e) => {
      const on = toggle.getAttribute("aria-checked") !== "true";
      toggle.setAttribute("aria-checked", String(on));
      values[name] = on;
      this.pipeline.setUniform(name, on);
      if (e.detail > 0) toggle.blur(); // mouse click: give Space back to "capture"
    });

    row.append(label, toggle);
    return row;
  }

  private resetSettings(): void {
    const filter = this.settingsFilter;
    if (!filter) return;
    this.filterValues.delete(filter.id); // back to the filter's defaults
    this.pushValues(filter);
    this.showSettings(filter); // rebuilds the inputs with the default values
  }

  // ---- search + category filtering --------------------------------------

  /**
   * Relevance of a filter for the search terms, 0 = no match. Every term has to
   * match the name or the description. Per term, a name hit always beats a
   * description hit, and "starts with" beats "word starts with" beats "contains".
   * Category is not searched, the dropdown handles that.
   */
  private matchScore(filter: FilterDef, terms: string[]): number {
    const name = filter.name.toLowerCase();
    const description = filter.description.toLowerCase();
    const nameWords = name.split(/[^a-z0-9]+/);
    const descriptionWords = description.split(/[^a-z0-9]+/);

    let total = 0;
    for (const term of terms) {
      let score = 0;
      if (name.startsWith(term)) score = 100;
      else if (nameWords.some((w) => w.startsWith(term))) score = 60;
      else if (name.includes(term)) score = 30;
      else if (descriptionWords.some((w) => w.startsWith(term))) score = 15;
      else if (description.includes(term)) score = 5;

      if (score === 0) return 0;
      total += score;
    }
    return total;
  }

  /** re-applies the search text and selected categories to the filter grid */
  private refreshFilterList(): void {
    const terms = this.searchInput.value
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    const searching = terms.length > 0;

    const counts = new Map<FilterCategory, number>();
    const matched: { filter: FilterDef; score: number }[] = [];

    for (const filter of this.filters) {
      const score = searching ? this.matchScore(filter, terms) : 1;
      if (score === 0) {
        this.filterButtons.get(filter.id)?.classList.add("hidden");
        continue;
      }
      counts.set(filter.category, (counts.get(filter.category) ?? 0) + 1);

      const show = this.selectedCategories.has(filter.category);
      this.filterButtons.get(filter.id)?.classList.toggle("hidden", !show);
      if (show) matched.push({ filter, score });
    }

    // Typing ranks by relevance. Array.sort is stable, so equal scores keep
    // the fixed category > name order. No search = the fixed order untouched.
    if (searching) matched.sort((a, b) => b.score - a.score);

    this.visibleFilters = matched.map((m) => m.filter);
    matched.forEach(({ filter }, index) => {
      const btn = this.filterButtons.get(filter.id);
      if (btn) btn.style.order = searching ? String(index) : "";
    });

    this.filterEmpty.classList.toggle("hidden", matched.length > 0);
    this.updateCategoryPanel(counts);
  }

  private buildCategoryPanel(): void {
    for (const category of FILTER_CATEGORIES) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "checkbox");
      button.className = [
        "w-full flex items-center gap-3 py-2 text-left rounded-md",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500",
        "disabled:cursor-default",
      ].join(" ");

      const box = document.createElement("span");
      box.className =
        "flex items-center justify-center w-6 h-6 rounded-md bg-neutral-800 text-neutral-100 shrink-0 transition-colors";

      const text = document.createElement("span");
      text.className = "flex items-baseline gap-1.5";

      const label = document.createElement("span");
      label.className = "text-sm";
      label.textContent = CATEGORY_LABELS[category];

      const count = document.createElement("span");
      count.className = "text-xs text-neutral-500";

      text.append(label, count);
      button.append(box, text);
      button.addEventListener("click", () => {
        if (this.selectedCategories.has(category)) {
          this.selectedCategories.delete(category);
        } else {
          this.selectedCategories.add(category);
        }
        this.refreshFilterList();
      });

      this.categoryRows.set(category, { button, box, label, count });
      this.categoryList.appendChild(button);
    }
  }

  private updateCategoryPanel(counts: Map<FilterCategory, number>): void {
    let enabled = 0;
    let enabledChecked = 0;

    for (const [category, row] of this.categoryRows) {
      const total = counts.get(category) ?? 0;
      const disabled = total === 0;
      // a category with nothing to show is greyed out and never counts as ticked
      const checked = !disabled && this.selectedCategories.has(category);

      row.button.disabled = disabled;
      row.button.setAttribute("aria-checked", String(checked));
      row.button.classList.toggle("opacity-40", disabled);
      row.label.classList.toggle("text-neutral-200", !disabled);
      row.label.classList.toggle("text-neutral-500", disabled);
      row.count.textContent = `(${total})`;
      row.box.innerHTML = checked ? CHECK_ICON : "";

      if (!disabled) {
        enabled++;
        if (checked) enabledChecked++;
      }
    }

    const allChecked = enabled > 0 && enabledChecked === enabled;
    this.categorySelectAll.textContent = allChecked
      ? "Clear all"
      : "Select all";
    this.categorySelectAll.disabled = enabled === 0;

    const selected = FILTER_CATEGORIES.filter((c) =>
      this.selectedCategories.has(c),
    );
    this.categoryLabel.textContent =
      selected.length === FILTER_CATEGORIES.length
        ? "All categories"
        : selected.length === 0
          ? "No categories"
          : selected.map((c) => CATEGORY_LABELS[c]).join(", ");
  }

  private toggleAllCategories(): void {
    const everySelected = FILTER_CATEGORIES.every((c) =>
      this.selectedCategories.has(c),
    );
    // "Select all" when anything is off, otherwise the button flips to "Clear all"
    this.selectedCategories = new Set<FilterCategory>(
      everySelected ? [] : FILTER_CATEGORIES,
    );
    this.refreshFilterList();
  }

  private get isCategoryPanelOpen(): boolean {
    return !this.categoryPanel.classList.contains("hidden");
  }

  private setCategoryPanel(open: boolean): void {
    this.categoryPanel.classList.toggle("hidden", !open);
    this.categoryBtn.setAttribute("aria-expanded", String(open));

    if (open) {
      // move focus into the panel so Space / Tab work on the checkboxes
      const first = [...this.categoryRows.values()].find(
        (row) => !row.button.disabled,
      );
      (first?.button ?? this.categorySelectAll).focus();
    } else {
      // so Space goes back to "capture" instead of re-clicking a button
      const active = document.activeElement as HTMLElement | null;
      if (active && this.categoryPanel.parentElement?.contains(active)) {
        active.blur();
      }
    }
  }

  private focusSearch(): void {
    this.searchInput.focus();
    this.searchInput.select();
  }

  private async loadPreviews(): Promise<void> {
    try {
      const previews = await renderPreviews(registry.list(), PREVIEW_IMAGES);
      for (const [id, url] of previews) {
        const img = this.previewImages.get(id);
        if (!img) continue;
        img.src = url;
        img.classList.remove("opacity-0");
      }
    } catch (err) {
      console.warn("Could not build filter previews:", err);
    }
  }

  private buildAspectPanel(): void {
    for (const option of ASPECTS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = option.label;
      btn.className = [
        "text-xs text-neutral-300 px-3 py-1.5 rounded-lg border transition-colors",
        "hover:bg-neutral-800/50",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500",
      ].join(" ");
      btn.addEventListener("click", () => {
        this.aspectId = option.id;
        this.applyAspect();
        btn.blur();
      });
      this.aspectButtons.set(option.id, btn);
      this.aspectList.appendChild(btn);
    }
  }

  private applyAspect(): void {
    const option = ASPECTS.find((a) => a.id === this.aspectId) ?? ASPECTS[0]!;
    this.pipeline.setAspect(option.ratio ?? screen.width / screen.height);

    for (const [id, btn] of this.aspectButtons) {
      const active = id === option.id;
      btn.classList.toggle("border-rose-600", active);
      btn.classList.toggle("bg-rose-950/30", active);
      btn.classList.toggle("border-neutral-800", !active);
    }
  }

  private buildFormatPanel(): void {
    for (const format of ["jpg", "png"] as const) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = format.toUpperCase();
      btn.className = [
        "text-xs text-neutral-300 px-2.5 py-1 rounded-md border transition-colors",
        "hover:bg-neutral-800/50",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500",
      ].join(" ");
      btn.addEventListener("click", () => {
        this.format = format;
        try {
          localStorage.setItem(FORMAT_KEY, format);
        } catch {
          // storage blocked, the choice just won't be remembered
        }
        this.highlightFormat();
      });
      this.formatButtons.set(format, btn);
      this.formatList.appendChild(btn);
    }
    this.highlightFormat();
  }

  private highlightFormat(): void {
    for (const [format, btn] of this.formatButtons) {
      const active = format === this.format;
      btn.classList.toggle("border-rose-600", active);
      btn.classList.toggle("bg-rose-950/30", active);
      btn.classList.toggle("border-neutral-800", !active);
    }
  }

  private async downloadCapture(capture: Capture): Promise<void> {
    const mime = this.format === "png" ? "image/png" : "image/jpeg";
    let url = capture.dataUrl;
    let objectUrl: string | null = null;

    try {
      // already in the right format? use it as is
      if (!capture.dataUrl.startsWith(`data:${mime}`)) {
        objectUrl = URL.createObjectURL(
          await convertImage(capture.dataUrl, mime),
        );
        url = objectUrl;
      }
    } catch (err) {
      console.error(err);
      return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.download = `peekaboo-${capture.id}.${this.format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    if (objectUrl) {
      const toFree = objectUrl;
      setTimeout(() => URL.revokeObjectURL(toFree), 10_000);
    }
  }

  private toggleStats(): void {
    const show = this.statsEl.classList.contains("hidden");
    this.statsEl.classList.toggle("hidden", !show);
    window.clearInterval(this.statsTimer);
    if (show) {
      this.updateStats();
      this.statsTimer = window.setInterval(() => this.updateStats(), 500);
    }
  }

  private updateStats(): void {
    const aspect = ASPECTS.find((a) => a.id === this.aspectId);
    const cam = this.webcam.settings;
    const camText = cam
      ? `${cam.width ?? "?"}×${cam.height ?? "?"} @ ${Math.round(cam.frameRate ?? 0) || "?"}`
      : "-";
    this.statsEl.textContent = [
      `FPS     ${Math.round(this.pipeline.fps)}`,
      `Camera  ${camText}`,
      `Frames  ${Math.round(this.pipeline.sourceFps) || "-"} in / ${Math.round(this.pipeline.fps)} drawn`,
      `Draw    ${this.pipeline.drawMs.toFixed(1)}ms`,
      `Size    ${this.canvas.width}×${this.canvas.height}`,
      `Ratio   ${aspect?.label ?? "-"}`,
      `Filter  ${this.pipeline.currentFilter?.name ?? "none"}`,
    ].join("\n");
  }

  private get isFullLayout(): boolean {
    return document.body.classList.contains("booth-full");
  }

  private toggleFullLayout(): void {
    if (this.isFullLayout) this.exitFullLayout();
    else this.enterFullLayout();
  }

  private enterFullLayout(): void {
    document.body.classList.add("booth-full");
    document.documentElement.requestFullscreen?.()?.catch(() => {});
    this.hint("Esc to exit · Space to capture · ← → filters");
  }

  private exitFullLayout(): void {
    document.body.classList.remove("booth-full");
    if (document.fullscreenElement) void document.exitFullscreen();
  }

  private toggleMirror(): void {
    const mirrored = this.canvas.classList.toggle("mirrored");
    this.mirrorBtn.setAttribute("aria-pressed", String(mirrored));
    this.hint(mirrored ? "Mirror on" : "Mirror off");
  }

  // small message at the bottom, only used in the full screen layout
  private hint(text: string): void {
    if (!this.isFullLayout) return;
    this.fullscreenHint.textContent = text;
    this.fullscreenHint.classList.remove("hidden");
    window.clearTimeout(this.hintTimer);
    this.hintTimer = window.setTimeout(
      () => this.fullscreenHint.classList.add("hidden"),
      2500,
    );
  }

  private onKey(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, [contenteditable]")) return;

    const galleryOpen = !this.galleryModal.classList.contains("hidden");

    if (e.key === "Escape") {
      if (this.isCategoryPanelOpen) this.setCategoryPanel(false);
      else if (galleryOpen) this.closeGallery();
      else if (this.isFullLayout) this.exitFullLayout();
      return;
    }
    if (galleryOpen) return;
    // inside the dropdown / settings panel, Space / Enter belong to its controls
    if (target?.closest("#category-panel, #settings-panel")) return;

    switch (e.key) {
      case "/":
        if (this.isFullLayout) break; // sidebar is hidden there
        e.preventDefault(); // keeps "/" from being typed into the input
        this.focusSearch();
        break;
      case " ":
        e.preventDefault();
        if (!e.repeat && !this.captureBtn.disabled) void this.capture();
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        this.stepFilter(-1);
        break;
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        this.stepFilter(1);
        break;
      case "f":
      case "F":
        if (!e.repeat) this.toggleFullLayout();
        break;
      case "m":
      case "M":
        if (!e.repeat) this.toggleMirror();
        break;
      case "n":
      case "N":
        if (!e.repeat) this.toggleStats();
        break;
    }
  }

  private async capture(): Promise<void> {
    const capture = captureFromCanvas(
      this.canvas,
      this.pipeline.currentFilter?.id ?? null,
    );

    if (!capture) {
      this.cameraStatus.textContent =
        "Storage full — delete some captures first";
      return;
    }

    this.flashCapture();
    this.updateGalleryCount();
    this.hint("Saved to gallery");
  }

  private flashCapture(): void {
    this.captureFlash.classList.remove("hidden");
    this.captureFlash.style.opacity = "0.7";
    requestAnimationFrame(() => {
      this.captureFlash.style.transition = "opacity 300ms ease";
      this.captureFlash.style.opacity = "0";
      setTimeout(() => {
        this.captureFlash.classList.add("hidden");
        this.captureFlash.style.transition = "";
        this.captureFlash.style.opacity = "";
      }, 300);
    });
  }

  private updateGalleryCount(): void {
    const count = getCaptures().length;
    if (count > 0) {
      this.galleryCount.textContent = String(count);
      this.galleryCount.classList.remove("hidden");
    } else {
      this.galleryCount.classList.add("hidden");
    }
  }

  private openGallery(): void {
    this.galleryModal.classList.remove("hidden");
    this.renderGallery();
    document.body.style.overflow = "hidden";
    document.body.classList.add("gallery-open");
  }

  private closeGallery(): void {
    this.galleryModal.classList.add("hidden");
    document.body.style.overflow = "";
    document.body.classList.remove("gallery-open");
  }

  private renderGallery(): void {
    const captures = getCaptures().slice().reverse();
    this.galleryGrid.innerHTML = "";

    if (captures.length === 0) {
      this.galleryEmpty.classList.remove("hidden");
      this.galleryEmpty.classList.add("flex");
      this.galleryClear.disabled = true;
    } else {
      this.galleryEmpty.classList.add("hidden");
      this.galleryEmpty.classList.remove("flex");
      this.galleryClear.disabled = false;

      for (const capture of captures) {
        this.galleryGrid.appendChild(this.createCaptureTile(capture));
      }
    }
  }

  private createCaptureTile(capture: Capture): HTMLElement {
    const tile = document.createElement("div");
    tile.className =
      "relative group rounded-lg overflow-hidden bg-neutral-900 aspect-video";

    const img = document.createElement("img");
    img.src = capture.dataUrl;
    img.alt = formatDate(capture.timestamp);
    img.className = "w-full h-full object-cover";
    img.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = [
      "gallery-tile-overlay absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
      "transition-opacity flex flex-col items-end justify-between p-2",
    ].join(" ");

    const dateLabel = document.createElement("span");
    dateLabel.className =
      "text-xs text-neutral-300 w-full text-left leading-snug";
    dateLabel.textContent = formatDate(capture.timestamp);

    const actions = document.createElement("div");
    actions.className = "flex gap-1";

    const downloadBtn = document.createElement("button");
    downloadBtn.type = "button";
    downloadBtn.addEventListener(
      "click",
      () => void this.downloadCapture(capture),
    );
    downloadBtn.className =
      "p-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors";
    downloadBtn.setAttribute("aria-label", "Download photo");
    downloadBtn.innerHTML = `<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className =
      "p-1.5 rounded-md bg-neutral-800 hover:bg-rose-700 text-neutral-300 hover:text-white transition-colors";
    deleteBtn.setAttribute("aria-label", "Delete photo");
    deleteBtn.innerHTML = `<svg class="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;
    deleteBtn.addEventListener("click", () => {
      deleteCapture(capture.id);
      tile.remove();
      this.updateGalleryCount();
      if (getCaptures().length === 0) {
        this.galleryEmpty.classList.remove("hidden");
        this.galleryEmpty.classList.add("flex");
        this.galleryClear.disabled = true;
      }
    });

    actions.appendChild(downloadBtn);
    actions.appendChild(deleteBtn);
    overlay.appendChild(dateLabel);
    overlay.appendChild(actions);
    tile.appendChild(img);
    tile.appendChild(overlay);

    return tile;
  }

  private bindEvents(): void {
    this.captureBtn.addEventListener("click", () => void this.capture());

    this.clearFilterBtn.addEventListener("click", () => this.clearFilter());

    this.settingsReset.addEventListener("click", () => {
      this.resetSettings();
      this.settingsReset.blur();
    });
    this.settingsClose.addEventListener("click", () => this.hideSettings());

    const settingsActivity = () => this.scheduleSettingsFade();
    document.addEventListener("pointermove", settingsActivity);
    document.addEventListener("pointerdown", settingsActivity);
    document.addEventListener("keydown", settingsActivity);
    document.addEventListener("wheel", settingsActivity, { passive: true });
    document.addEventListener("input", settingsActivity);
    document.addEventListener("change", settingsActivity);

    this.searchInput.addEventListener("input", () => this.refreshFilterList());
    this.searchInput.addEventListener("focus", () =>
      this.searchHint.classList.add("hidden"),
    );
    this.searchInput.addEventListener("blur", () => {
      this.searchHint.classList.toggle("hidden", this.searchInput.value !== "");
      document.body.classList.remove("mobile-search-open");
    });
    this.mobileSearchBtn.addEventListener("click", () => {
      const open = document.body.classList.toggle("mobile-search-open");
      if (open) this.focusSearch();
      else this.searchInput.blur();
    });
    this.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        // first Esc clears the text, second one leaves the field
        e.stopPropagation();
        if (this.searchInput.value) {
          this.searchInput.value = "";
          this.refreshFilterList();
        } else {
          this.searchInput.blur();
        }
      } else if (e.key === "Enter") {
        const first = this.visibleFilters[0];
        if (first) this.applyFilter(first);
        this.searchInput.blur(); // hands Space back to "capture"
      }
    });

    this.categoryBtn.addEventListener("click", () =>
      this.setCategoryPanel(!this.isCategoryPanelOpen),
    );
    this.categorySelectAll.addEventListener("click", () =>
      this.toggleAllCategories(),
    );
    // click outside closes the dropdown
    document.addEventListener("pointerdown", (e) => {
      if (!this.isCategoryPanelOpen) return;
      const target = e.target as Node;
      if (
        !this.categoryPanel.contains(target) &&
        !this.categoryBtn.contains(target)
      ) {
        this.setCategoryPanel(false);
      }
    });

    this.galleryBtn.addEventListener("click", () => this.openGallery());
    this.galleryClose.addEventListener("click", () => this.closeGallery());

    this.galleryClear.addEventListener("click", () => {
      if (confirm("Delete all captures?")) {
        clearCaptures();
        this.updateGalleryCount();
        this.renderGallery();
      }
    });

    this.retryBtn.addEventListener("click", () => void this.startCamera());
    this.cameraSelect.addEventListener("change", () => {
      const deviceId = this.cameraSelect.value;
      if (deviceId) void this.startCamera(deviceId);
    });

    document.addEventListener("keydown", (e) => this.onKey(e));
    // stops a focused button from also "clicking" when Space is released
    document.addEventListener("keyup", (e) => {
      if (
        e.key === " " &&
        !(e.target as HTMLElement | null)?.closest(
          "input, textarea, select, #category-panel, #settings-panel",
        )
      ) {
        e.preventDefault();
      }
    });

    this.fullscreenBtn.addEventListener("click", () => this.toggleFullLayout());
    this.mirrorBtn.addEventListener("click", () => this.toggleMirror());

    // leaving browser full screen (Esc) also leaves the full screen layout
    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement) {
        document.body.classList.remove("booth-full");
      }
    });

    window.addEventListener("resize", () => {
      if (this.aspectId === "full") this.applyAspect();
    });

    this.galleryModal.addEventListener("click", (e) => {
      if (e.target === this.galleryModal) this.closeGallery();
    });
  }
}

const app = new BoothApp();
void app.init();
