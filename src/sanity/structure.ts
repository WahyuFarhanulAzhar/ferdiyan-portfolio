import type { StructureResolver } from "sanity/structure";
import { CogIcon } from "@sanity/icons/Cog";
import { TagIcon } from "@sanity/icons/Tag";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Portfolio")
    .items([
      // Drag to reorder — this order is the order of the menu.
      orderableDocumentListDeskItem({ type: "category", title: "Categories & photos", icon: TagIcon, S, context }),
      S.divider(),
      S.listItem()
        .title("Settings")
        .id("settings")
        .icon(CogIcon)
        .child(S.document().schemaType("settings").documentId("settings").title("Settings")),
    ]);
