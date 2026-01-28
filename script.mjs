// import { CuraEngineWeb } from "../node_modules/curaengine-wasm-wrapper/dist/index.js";
import { CuraEngineWeb, getDefs } from "curaengine-wasm-wrapper";
import fs from "node:fs";
// import { getDefs } from "../node_modules/curaengine-wasm-wrapper/dist/definitions/index.js";

const defaultDefinition = await getDefs();
console.log("default definition ", defaultDefinition);
async function getSTLBytesFromPath(path) {
  const file = fs.readFileSync(path);

  const buffer = file.buffer;

  return buffer;

  // const response = await fetch(path);
  // if (!response.ok) {
  //   throw new Error(`Failed to load STL file: ${response.statusText}`);
  // }

  // return await response.arrayBuffer();
}
//
async function sliceModel(file) {
  const slicer = await CuraEngineWeb();

  slicer.on("progress", (percent) => {
    console.log("Progress:", percent);
  });

  slicer.on("gcodeHeader", (header) => {
    console.log("GCode Header:", header);
  });

  slicer.on("sliceInfo", (info) => {
    console.log("Slice Info:", info);
  });

  slicer.on("engineInfo", (info) => {
    console.log("Engine Info:", info);
  });
  slicer.slicingConfig({
    definition: defaultDefinition,
    verbose: true,
    overrides: [],
    command: null,
  });
  const gcode = slicer.slice(file);

  if (gcode instanceof Error) {
    throw gcode;
  }

  return gcode;
}
const bytes = await getSTLBytesFromPath("utils/cube(1).stl");

const gcode = await sliceModel(bytes);
console.log("gcode: ", gcode);
