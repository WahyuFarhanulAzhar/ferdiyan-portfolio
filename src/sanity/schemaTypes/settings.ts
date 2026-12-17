import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

export const settings = defineType({
  name: "settings",
  title: "Settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "instagram", title: "Instagram link", type: "url" }),
  ],
  preview: { prepare: () => ({ title: "Settings" }) },
});
