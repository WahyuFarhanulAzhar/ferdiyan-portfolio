import { defineArrayMember, defineField, defineType } from "sanity";
import { TagIcon } from "@sanity/icons/Tag";
import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: TagIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: "title",
      title: "Name",
      description: "Shown in the menu, e.g. Portrait.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL",
      description: "Click Generate. Becomes the page address, e.g. /portrait.",
      type: "slug",
      options: {
        source: "title",
        maxLength: 48,
        slugify: (input) =>
          input.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      },
      validation: (rule) =>
        rule.required().custom((value) =>
          !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)
            ? true
            : "Use only lowercase letters, numbers and dashes — no slashes (e.g. portrait)."
        ),
    }),
    defineField({
      name: "photos",
      title: "Photos",
      description: "Drop several photos at once. Drag to reorder.",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          fields: [
            defineField({ name: "title", title: "Title (optional)", type: "string" }),
          ],
        }),
      ],
    }),
    orderRankField({ type: "category" }),
  ],
  preview: {
    select: { title: "title", photos: "photos", media: "photos.0" },
    prepare: ({ title, photos, media }) => ({
      title,
      subtitle: `${photos?.length ?? 0} photos`,
      media,
    }),
  },
});
