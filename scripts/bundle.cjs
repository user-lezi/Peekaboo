const { join } = require("node:path");
const { build } = require("esbuild");
const { readFileSync, writeFileSync } = require("node:fs");
const { minify } = require("uglify-js");

const tabs = ["home", "404", "app", "edit", "lab"];
const tabFiles = tabs.map((tab) => ({
  in: join(process.cwd(), "src/tabs", `${tab}.ts`),
  out: join(process.cwd(), "public/bundle", `${tab}.js`),
}));
const bundleTabs = async () => {
  const removeCwd = (path) =>
    path.slice(process.cwd().length + 1).replace(/\\/g, "/");

  console.clear();
  console.log("\x1b[1m\x1b[35m⚡ Starting esbuild...\x1b[0m\n");

  for (let i = 0; i < tabFiles.length; i++) {
    const tabFile = tabFiles[i];

    await build({
      entryPoints: [tabFile.in],
      bundle: true,
      minify: true,
      platform: "browser",
      target: "esnext",
      format: "iife",
      outfile: tabFile.out,
      treeShaking: true,
    });
    let bundledCode = readFileSync(tabFile.out, "utf8");
    let minified = minify(bundledCode, {
      toplevel: true,
      compress: true,
      mangle: {
        toplevel: true,
      },
    });

    if (minified.error) {
      console.error("Unable to minify source code", minified.error);
      process.exit(1);
    }
    // wrap iife
    minified.code = `(()=>{${minified.code}})()`;

    writeFileSync(tabFile.out, minified.code);

    let size = Buffer.byteLength(minified.code);
    console.log(
      `\x1b[36m✓ Bundled \x1b[1m${removeCwd(tabFile.out)}\x1b[0m\x1b[1m\x1b[32m (${(
        size / 1024
      ).toFixed(2)} KB)\x1b[0m`,
    );
  }
};

bundleTabs();
