import { ImageResponse } from "next/og";
import { PROJECTS } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

/** Link preview for a project page: its screenshot with the title on a dark band. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project by Ahmad Isah";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  // Files in public/ are not bundled with the server function on Vercel, so the screenshot is
  // fetched from the live site rather than read from disk.
  let shot: string | null = null;
  if (project?.image) {
    const res = await fetch(new URL(project.image, SITE_URL)).catch(() => null);
    if (res?.ok) shot = `data:image/jpeg;base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
  }

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#030712" }}>
        {shot && (
          <img src={shot} width={1200} height={630} style={{ objectFit: "cover", objectPosition: "top" }} alt="" />
        )}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            padding: "28px 48px",
            background: "linear-gradient(180deg, rgba(3,7,18,0) 0%, rgba(3,7,18,0.92) 45%)",
          }}
        >
          <div style={{ fontSize: 52, fontWeight: 700, color: "#ffffff" }}>{project?.title ?? "Ahmad Isah"}</div>
          <div style={{ fontSize: 26, color: "#93c5fd", marginTop: 6 }}>{project?.role ?? ""} · ahmadisah.com.ng</div>
        </div>
      </div>
    ),
    size,
  );
}
