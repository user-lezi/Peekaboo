import { registry } from "@core/FilterRegistry";
import type { Control, FilterDef } from "@core/FilterRegistry";
import { FilterRenderer } from "@core/FilterRenderer";
import type { UniformValue } from "@core/FilterRenderer";

const PASSTHROUGH = { body: "" };

function el<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Element #${id} not found`);
  return found as T;
}

function cloneValues(
  values: Record<string, UniformValue>,
): Record<string, UniformValue> {
  const copy: Record<string, UniformValue> = {};
  for (const [name, value] of Object.entries(values)) {
    copy[name] = Array.isArray(value) ? [...value] : value;
  }
  return copy;
}

function rgbToHex(rgb: number[]): string {
  return (
    "#" +
    rgb
      .slice(0, 3)
      .map((channel) =>
        Math.round(Math.min(1, Math.max(0, channel)) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function hexToRgb(hex: string): number[] {
  const value = Number.parseInt(hex.slice(1), 16);
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ];
}

type RangeControl = Extract<Control, { type: "range" }>;

function formatRange(control: RangeControl, value: number): string {
  const decimals = (String(control.step).split(".")[1] ?? "").length;
  return `${value.toFixed(decimals)}${control.unit ?? ""}`;
}

export class ImageEditor {
  private readonly canvas = el<HTMLCanvasElement>("edit-canvas");
  private readonly emptyState = el("edit-empty");
  private readonly fileInput = el<HTMLInputElement>("image-input");
  private readonly status = el<HTMLElement>("edit-status");
  private readonly filterSelect = el<HTMLSelectElement>("edit-filter");
  private readonly settingsPanel = el("edit-settings");
  private readonly settingsTitle = el("edit-settings-title");
  private readonly settingsList = el("edit-settings-list");
  private readonly resetButton = el<HTMLButtonElement>("edit-reset");
  private readonly downloadJpg = el<HTMLButtonElement>("download-jpg");
  private readonly downloadPng = el<HTMLButtonElement>("download-png");
  private readonly filters = registry
    .list()
    .sort((a, b) => a.name.localeCompare(b.name));
  private readonly valuesByFilter = new Map<
    string,
    Record<string, UniformValue>
  >();
  private renderer: FilterRenderer | null = null;
  private currentFilter: FilterDef | null = null;
  private currentImage: HTMLImageElement | null = null;
  private currentObjectUrl: string | null = null;
  private currentFilename = "image";
  private loadSequence = 0;

  constructor() {
    this.buildFilterSelect();
    this.bindEvents();
  }

  private buildFilterSelect(): void {
    for (const filter of this.filters) {
      const option = document.createElement("option");
      option.value = filter.id;
      option.textContent = filter.name;
      this.filterSelect.appendChild(option);
    }
  }

  private bindEvents(): void {
    this.fileInput.addEventListener("change", () => {
      const file = this.fileInput.files?.[0];
      if (file) void this.loadFile(file);
      this.fileInput.value = "";
    });

    this.filterSelect.addEventListener("change", () => {
      const filter =
        this.filters.find((item) => item.id === this.filterSelect.value) ??
        null;
      this.selectFilter(filter);
    });

    this.resetButton.addEventListener("click", () => {
      const filter = this.currentFilter;
      if (!filter) return;
      this.valuesByFilter.delete(filter.id);
      this.applyFilter(filter);
      this.showSettings(filter);
    });

    this.downloadJpg.addEventListener("click", () => {
      void this.download("image/jpeg", "jpg");
    });
    this.downloadPng.addEventListener("click", () => {
      void this.download("image/png", "png");
    });

    window.addEventListener("pagehide", () => {
      this.renderer?.stop();
      if (this.currentObjectUrl) URL.revokeObjectURL(this.currentObjectUrl);
    });
  }

  private async loadFile(file: File): Promise<void> {
    if (!file.type.startsWith("image/")) {
      this.status.textContent = "Choose an image file to continue.";
      return;
    }

    const sequence = ++this.loadSequence;
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      if (sequence !== this.loadSequence) {
        URL.revokeObjectURL(objectUrl);
        return;
      }

      if (this.currentObjectUrl) URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = objectUrl;
      this.currentImage = image;
      this.currentFilename = file.name.replace(/\.[^.]+$/, "") || "image";
      this.canvas.classList.remove("hidden");
      this.canvas.classList.add("block");
      this.emptyState.classList.add("hidden");
      this.downloadJpg.disabled = false;
      this.downloadPng.disabled = false;
      this.status.textContent = `${image.naturalWidth} × ${image.naturalHeight} · Image stays on this device.`;

      try {
        if (!this.renderer) {
          this.renderer = new FilterRenderer(this.canvas, image);
          this.applyFilter(this.currentFilter);
          this.renderer.start();
        } else {
          this.renderer.setSource(image);
          this.applyFilter(this.currentFilter);
        }
      } catch (error) {
        console.error("Could not initialize image rendering:", error);
        this.renderer?.stop();
        this.renderer = null;
        this.currentImage = null;
        URL.revokeObjectURL(objectUrl);
        this.currentObjectUrl = null;
        this.canvas.classList.add("hidden");
        this.canvas.classList.remove("block");
        this.emptyState.classList.remove("hidden");
        this.downloadJpg.disabled = true;
        this.downloadPng.disabled = true;
        this.status.textContent =
          error instanceof Error && error.message.includes("WebGL2")
            ? "WebGL 2 is unavailable. Try a browser or device that supports it."
            : "Could not render this image. Try another image or filter.";
      }
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      if (sequence === this.loadSequence) {
        this.status.textContent =
          "Could not open that image. Try another file.";
      }
    };
    image.src = objectUrl;
  }

  private selectFilter(filter: FilterDef | null): void {
    this.currentFilter = filter;
    this.applyFilter(filter);
    if (filter) this.showSettings(filter);
    else {
      this.settingsPanel.classList.add("hidden");
      this.status.textContent = this.currentImage
        ? `${this.currentImage.naturalWidth} × ${this.currentImage.naturalHeight} · Original image`
        : "Choose an image to begin. Your image stays on this device.";
    }
  }

  private applyFilter(filter: FilterDef | null): void {
    if (!this.renderer) return;

    try {
      this.renderer.setFilter(filter ?? PASSTHROUGH);
      if (filter) {
        for (const [name, value] of Object.entries(this.valuesFor(filter))) {
          this.renderer.setUniform(name, value);
        }
        this.status.textContent = `${filter.name} · Changes are previewed locally.`;
      }
    } catch (error) {
      console.error("Could not apply image filter:", error);
      this.currentFilter = null;
      this.filterSelect.value = "";
      this.renderer.setFilter(PASSTHROUGH);
      this.settingsPanel.classList.add("hidden");
      this.status.textContent = "That filter could not be applied.";
    }
  }

  private valuesFor(filter: FilterDef): Record<string, UniformValue> {
    let values = this.valuesByFilter.get(filter.id);
    if (!values) {
      values = cloneValues(filter.values ?? {});
      this.valuesByFilter.set(filter.id, values);
    }
    return values;
  }

  private showSettings(filter: FilterDef): void {
    const controls = Object.entries(filter.controls ?? {});
    this.settingsList.replaceChildren();
    this.settingsTitle.textContent = filter.name;
    this.settingsPanel.classList.toggle("hidden", controls.length === 0);
    if (controls.length === 0) return;

    const values = this.valuesFor(filter);
    for (const [name, control] of controls) {
      this.settingsList.appendChild(
        control.type === "range"
          ? this.createRangeControl(filter, name, control, values)
          : control.type === "color"
            ? this.createColorControl(filter, name, control, values)
            : this.createToggleControl(filter, name, control, values),
      );
    }
  }

  private createRangeControl(
    filter: FilterDef,
    name: string,
    control: RangeControl,
    values: Record<string, UniformValue>,
  ): HTMLElement {
    const row = document.createElement("label");
    row.className = "flex flex-col gap-2";
    const header = document.createElement("span");
    header.className =
      "flex items-center justify-between gap-3 text-sm text-neutral-300";
    const label = document.createElement("span");
    label.textContent = control.label;
    const output = document.createElement("span");
    output.className = "text-xs text-neutral-500 tabular-nums";
    const input = document.createElement("input");
    input.type = "range";
    input.min = String(control.min);
    input.max = String(control.max);
    input.step = String(control.step);
    input.value = String(Number(values[name] ?? control.min));
    input.className = "w-full accent-rose-500";

    const update = () => {
      const value = Number(input.value);
      values[name] = value;
      output.textContent = formatRange(control, value);
      this.renderer?.setUniform(name, value);
      this.status.textContent = `${filter.name} · Changes are previewed locally.`;
    };
    update();
    input.addEventListener("input", update);
    header.append(label, output);
    row.append(header, input);
    return row;
  }

  private createColorControl(
    _filter: FilterDef,
    name: string,
    control: Extract<Control, { type: "color" }>,
    values: Record<string, UniformValue>,
  ): HTMLElement {
    const row = document.createElement("label");
    row.className =
      "flex items-center justify-between text-sm text-neutral-300";
    const label = document.createElement("span");
    label.textContent = control.label;
    const input = document.createElement("input");
    input.type = "color";
    const colorValue = values[name];
    input.value = rgbToHex(Array.isArray(colorValue) ? colorValue : [0, 0, 0]);
    input.setAttribute("aria-label", control.label);
    input.addEventListener("input", () => {
      const value = hexToRgb(input.value);
      values[name] = value;
      this.renderer?.setUniform(name, value);
    });
    row.append(label, input);
    return row;
  }

  private createToggleControl(
    _filter: FilterDef,
    name: string,
    control: Extract<Control, { type: "toggle" }>,
    values: Record<string, UniformValue>,
  ): HTMLElement {
    const row = document.createElement("label");
    row.className =
      "flex items-center justify-between text-sm text-neutral-300";
    const label = document.createElement("span");
    label.textContent = control.label;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = Boolean(values[name]);
    input.className = "h-4 w-4 accent-rose-500";
    input.addEventListener("change", () => {
      values[name] = input.checked;
      this.renderer?.setUniform(name, input.checked);
    });
    row.append(label, input);
    return row;
  }

  private async download(mime: string, extension: string): Promise<void> {
    if (!this.currentImage) return;

    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        this.canvas.toBlob(
          (result) =>
            result
              ? resolve(result)
              : reject(new Error("Could not export the image")),
          mime,
          0.95,
        );
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${this.currentFilename}-peekaboo.${extension}`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.status.textContent = `Downloaded ${extension.toUpperCase()} image.`;
    } catch (error) {
      console.error("Could not download edited image:", error);
      this.status.textContent = "Could not export this image.";
    }
  }
}
