"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "default",
  title: "Ferdiyan Aditya",
  basePath: "/studio",
  projectId: projectId || "not-configured",
  dataset,
  schema: {
    types: schemaTypes,
    // Settings is a single document, so hide it from "Create new".
    templates: (templates) => templates.filter((t) => t.schemaType !== "settings"),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === "settings"
        ? actions.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? ""))
        : actions,
  },
  plugins: [structureTool({ structure })],
});
