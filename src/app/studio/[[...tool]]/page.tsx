import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ fontFamily: "system-ui", padding: 32, maxWidth: 560, lineHeight: 1.6 }}>
        <h1>Sanity is not connected yet</h1>
        <p>
          Copy <code>.env.example</code> to <code>.env.local</code>, paste the Project ID from{" "}
          <a href="https://www.sanity.io/manage">sanity.io/manage</a>, then restart <code>npm run dev</code>.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
