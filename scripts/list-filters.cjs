const fs = require("fs");
const path = require("path");

const TARGET_DIR = path.resolve(__dirname, "../src/native");
const OUTPUT_FILE = path.join(TARGET_DIR, "index.ts");

function getFilterFiles(dir, baseDir = dir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  // Sort alphabetically
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(getFilterFiles(fullPath, baseDir));
    } else if (
      entry.isFile() &&
      entry.name.endsWith(".ts") &&
      entry.name !== "index.ts"
    ) {
      const relPath = path
        .relative(baseDir, fullPath)
        .replace(/\\/g, "/")
        .replace(/\.ts$/, "");
      const varName = path.basename(entry.name, ".ts");
      results.push({ varName, importPath: `./${relPath}` });
    }
  }

  return results;
}

const filters = getFilterFiles(TARGET_DIR);

const seen = new Set();
for (const f of filters) {
  if (seen.has(f.varName)) {
    throw new Error(
      `Duplicate filter variable name detected: "${f.varName}" (${f.importPath})`,
    );
  }
  seen.add(f.varName);
}

const imports = filters
  .map((f) => `import ${f.varName} from "${f.importPath}";`)
  .join("\n");

const arrayItems = filters.map((f) => `  ${f.varName},`).join("\n");

const content = `
import { FilterDef } from "@core/FilterRegistry";
${imports}

export const nativeFilters: FilterDef[] = [
${arrayItems}
];
`.trim();

fs.writeFileSync(OUTPUT_FILE, content, "utf8");
console.log(`Generated ${OUTPUT_FILE} with ${filters.length} filters.`);
