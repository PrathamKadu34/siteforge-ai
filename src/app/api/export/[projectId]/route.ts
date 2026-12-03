import { NextResponse } from "next/server";
import JSZip from "jszip";
import { getProject, DEMO_USER_ID } from "@/lib/demo/storage";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ projectId: string }> },
) {
  const demoMode = process.env.DEMO_MODE === "true";
  const userId = DEMO_USER_ID;
  const { projectId } = await params;

  let websiteSchema: string | null = null;

  if (demoMode) {
    const project = getProject(projectId, userId);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    websiteSchema = project.website_schema;
  } else {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { data, error } = await supabase
      .from("projects")
      .select("website_schema")
      .eq("id", projectId)
      .eq("user_id", user.id)
      .single();
    if (error || !data) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    websiteSchema =
      typeof data.website_schema === "string"
        ? data.website_schema
        : JSON.stringify(data.website_schema);
  }

  let definition: any;
  try {
    definition = JSON.parse(websiteSchema || "{}");
  } catch {
    return NextResponse.json({ error: "Invalid website definition" }, { status: 500 });
  }

  const zip = new JSZip();

  // HTML
  const html = generateExportHTML(definition);
  zip.file("index.html", html);

  // CSS
  zip.file("style.css", generateExportCSS(definition));

  // JS (minimal interactivity for mobile menu, contact form)
  zip.file("script.js", generateExportJS());

  // README
  const readme = `# ${definition.name || "SiteForge AI Export"}\n\nExported from SiteForge AI.\n\n## Files\n- index.html - Main page\n- style.css - Styles\n- script.js - Interactivity\n\nOpen index.html in a browser to view your website.\n`;
  zip.file("README.md", readme);

  const buffer = await zip.generateAsync({ type: "uint8array" });

  return new NextResponse(buffer as unknown as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${(definition.name || "site").replace(/\s+/g, "_")}_siteforge_export.zip"`,
      "Cache-Control": "no-store",
    },
  });
}

function generateExportHTML(def: any): string {
  const esc = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const theme = def.theme || {};
  const sections = (def.sections || []).filter((s: any) => s.enabled !== false);
  const footer = def.footer || {};

  const head = `<title>${esc(def.seo?.title || def.name || "Website")}</title>
<meta name="description" content="${esc(def.seo?.description || def.description || "")}">
<style>${generateExportCSS(def)}</style>`;

  const bodySections = sections.map((s: any) => renderSection(s, theme)).join("\n");
  const footerHtml = renderSection({ ...footer, type: "footer" }, theme);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${head}
</head>
<body>
${bodySections}
${footerHtml}
<script src="script.js"></script>
</body>
</html>`;
}

function renderSection(s: any, theme: any): string {
  const esc = (v: string) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  switch (s.type) {
    case "navbar":
      return `<nav style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;display:flex;justify-content:space-between;align-items:center;">
<a href="#" style="font-weight:bold;font-size:1.25rem;color:inherit;text-decoration:none">${esc(s.logo?.text || "Site")}</a>
<div style="display:flex;gap:1.5rem;">
${(s.links || []).map((l: any) => `<a href="${esc(l.href)}" style="color:inherit;text-decoration:none;opacity:0.8">${esc(l.label)}</a>`).join("")}
${s.cta ? `<a href="${esc(s.cta.href)}" style="background:${theme.accent || "#f59e0b"};color:#000;padding:0.5rem 1rem;border-radius:0.5rem;text-decoration:none;font-weight:600">${esc(s.cta.label)}</a>` : ""}
</div></div></nav>`;
    case "hero":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:${s.alignment || "center"};">
${s.badge ? `<div style="display:inline-block;padding:0.25rem 0.75rem;border-radius:999px;border:1px solid currentColor;opacity:0.8;font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.05em">${esc(s.badge)}</div>` : ""}
<h1 style="font-size:2.75rem;font-weight:800;margin:1rem 0 0.5rem;line-height:1.1">${esc(s.heading || "")}</h1>
<p style="font-size:1.25rem;opacity:0.9;max-width:600px;margin:0 auto 1.5rem;">${esc(s.subheading || "")}</p>
${s.cta ? `<a href="${esc(s.cta.href)}" style="background:${theme.primary || "#0ea5e9"};color:#fff;padding:0.75rem 1.5rem;border-radius:0.75rem;text-decoration:none;font-weight:600;display:inline-block">${esc(s.cta.label)}</a>` : ""}
</div></section>`;
    case "about":
    case "services":
    case "features":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:${s.alignment || "center"};">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;">
${(s.services || s.features || []).map((item: any) => `<div style="border:1px solid rgba(255,255,255,0.1);padding:1.5rem;border-radius:0.75rem;background:rgba(255,255,255,0.03)"><h4 style="margin-bottom:0.5rem">${esc(item.title)}</h4><p style="opacity:0.8;font-size:0.95rem">${esc(item.desc)}</p>${item.price ? `<div style="margin-top:0.75rem;font-weight:700">${esc(item.price)}</div>` : ""}</div>`).join("")}
</div></div></section>`;
    case "pricing":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;">
${(s.plans || []).map((p: any) => `<div style="border:1px solid rgba(255,255,255,0.1);padding:2rem;border-radius:1rem;background:rgba(255,255,255,0.03)"><h3 style="margin-bottom:0.5rem">${esc(p.name)}</h3><div style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(p.price)}</div><p style="opacity:0.8;font-size:0.95rem;margin-bottom:1.5rem">${esc(p.description || "")}</p><ul style="list-style:none;padding:0;margin-bottom:1.5rem;font-size:0.95rem;opacity:0.8">${(p.features || []).map((f: string) => `<li style="margin-bottom:0.5rem">✓ ${esc(f)}</li>`).join("")}</ul><a href="${esc(p.cta?.href || "#")}" style="background:${theme.primary || "#0ea5e9"};color:#fff;padding:0.75rem 1.5rem;border-radius:0.75rem;text-decoration:none;font-weight:600;display:inline-block">${esc(p.cta?.label || "Choose")}</a></div>`).join("")}
</div></div></section>`;
    case "testimonials":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;">
${(s.testimonials || []).map((t: any) => `<div style="border:1px solid rgba(255,255,255,0.1);padding:1.5rem;border-radius:0.75rem;background:rgba(255,255,255,0.03)"><div style="color:#fbbf24;font-size:0.9rem;margin-bottom:1rem">${"★".repeat(t.rating || 5)}</div><p style="opacity:0.8;font-size:0.95rem;font-style:italic;margin-bottom:1rem">“${esc(t.text)}”</p><div style="font-weight:600;font-size:0.95rem">${esc(t.name)}</div>${t.role ? `<div style="font-size:0.85rem;opacity:0.7">${esc(t.role)}</div>` : ""}</div>`).join("")}
</div></div></section>`;
    case "gallery":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem;">
${(s.images || []).map((img: any) => `<div style="aspect-ratio:1;background:${theme.surface || "#1e293b"};border-radius:0.75rem;overflow-hidden;border:1px solid rgba(255,255,255,0.1)"><img src="${esc(img.src)}" alt="${esc(img.alt || "")}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`).join("")}
</div></div></section>`;
    case "team":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.5rem;text-align:center;">
${(s.members || []).map((m: any) => `<div><div style="width:80px;height:80px;border-radius:50%;background:${theme.surface || "#1e293b"};margin:0 auto 1rem;border:1px solid rgba(255,255,255,0.1)">${m.image ? `<img src="${esc(m.image.src)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;opacity:0.5">${esc(m.name.charAt(0))}</div>`}</div><div style="font-weight:600">${esc(m.name)}</div><div style="font-size:0.85rem;opacity:0.7">${esc(m.role)}</div></div>`).join("")}
</div></div></section>`;
    case "statistics":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:2rem;">
${(s.stats || []).map((st: any) => `<div><div style="font-size:2.5rem;font-weight:800">${esc(st.prefix || "")}${esc(st.value)}${esc(st.suffix || "")}</div><div style="font-size:0.9rem;opacity:0.8;text-transform:uppercase;letter-spacing:0.05em">${esc(st.label)}</div></div>`).join("")}
</div></div></section>`;
    case "faq":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:800px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;gap:1rem;">
${(s.faqs || []).map((f: any) => `<div style="border:1px solid rgba(255,255,255,0.1);border-radius:0.75rem;overflow-hidden;background:rgba(255,255,255,0.03)"><div style="padding:1rem;font-weight:600;cursor:pointer">${esc(f.question)}</div><div style="padding:1rem 1rem 1.5rem;opacity:0.8;font-size:0.95rem">${esc(f.answer)}</div></div>`).join("")}
</div></div></section>`;
    case "contact":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};">
<div style="max-width:800px;margin:0 auto;padding:0 1rem;text-align:center;">
${s.heading ? `<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading)}</h2>` : ""}
${s.subheading ? `<p style="opacity:0.8;margin-bottom:2rem">${esc(s.subheading)}</p>` : ""}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:2rem;">
${s.email ? `<div style="display:flex;align-items:flex-start;gap:1rem"><span style="opacity:0.7">✉</span><div><div style="font-weight:600">Email</div><a href="mailto:${esc(s.email)}" style="color:inherit;text-decoration:none;opacity:0.8">${esc(s.email)}</a></div></div>` : ""}
${s.phone ? `<div style="display:flex;align-items:flex-start;gap:1rem"><span style="opacity:0.7">☎</span><div><div style="font-weight:600">Phone</div><a href="tel:${esc(s.phone)}" style="color:inherit;text-decoration:none;opacity:0.8">${esc(s.phone)}</a></div></div>` : ""}
${s.address ? `<div style="display:flex;align-items:flex-start;gap:1rem"><span style="opacity:0.7">📍</span><div><div style="font-weight:600">Address</div><div style="opacity:0.8">${esc(s.address)}</div></div></div>` : ""}
${s.whatsapp ? `<div style="display:flex;align-items:flex-start;gap:1rem"><span style="opacity:0.7">💬</span><div><div style="font-weight:600">WhatsApp</div><a href="https://wa.me/${esc(String(s.whatsapp).replace(/\D/g,""))}" style="color:${theme.accent || "#f59e0b"};text-decoration:none;font-weight:600">${esc(s.whatsapp)}</a></div></div>` : ""}
</div></div></section>`;
    case "cta":
      return `<section style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};text-align:center;">
<div style="max-width:800px;margin:0 auto;padding:0 1rem;">
<h2 style="font-size:2rem;font-weight:800;margin-bottom:1rem">${esc(s.heading || "")}</h2>
${s.subheading ? `<p style="opacity:0.8;margin-bottom:1.5rem">${esc(s.subheading)}</p>` : ""}
<a href="${esc(s.cta.href)}" style="background:${theme.primary || "#0ea5e9"};color:#fff;padding:1rem 2rem;border-radius:0.75rem;text-decoration:none;font-weight:700;display:inline-block">${esc(s.cta.label || "")}</a>
</div></section>`;
    case "footer":
    default:
      return `<footer style="padding:${pad(s)};background:${bg(s, theme)};color:${text(s, theme)};border-top:1px solid rgba(255,255,255,0.1);margin-top:auto;">
<div style="max-width:1200px;margin:0 auto;padding:0 1rem;display:flex;flex-direction:column;gap:1.5rem;align-items:center;justify-content:space-between;text-align:center;">
<div>
${s.heading ? `<div style="font-weight:700;font-size:1.125rem">${esc(s.heading)}</div>` : ""}
${s.subheading ? `<div style="opacity:0.8;font-size:0.9rem">${esc(s.subheading)}</div>` : ""}
</div>
<div style="display:flex;gap:1rem;">
${(s.links || []).map((l: any) => `<a href="${esc(l.href)}" style="color:inherit;text-decoration:none;opacity:0.8;font-size:0.9rem">${esc(l.label)}</a>`).join("")}
</div>
${s.copyright ? `<div style="opacity:0.6;font-size:0.8rem">${esc(s.copyright)}</div>` : ""}
</div></footer>`;
  }
}

function pad(s: any): string {
  const m: Record<string, string> = { none: "0", small: "2rem", medium: "3rem", large: "4rem", xlarge: "6rem" };
  return m[s.padding || "medium"];
}
function bg(s: any, theme: any): string {
  const m: Record<string, (g: any) => string> = {
    none: () => "transparent",
    primary: (g) => g.primary || "#0ea5e9",
    secondary: (g) => g.surface || "#1e293b",
    dark: (g) => g.background || "#0f172a",
    light: () => "#ffffff",
    accent: (g) => g.accent || "#f59e0b",
  };
  const fn = m[s.background || "none"];
  return fn ? fn(theme || {}) : "transparent";
}
function text(s: any, theme: any): string {
  const isDark = ["dark", "primary", "accent"].includes(s.background || "");
  return isDark ? (theme?.text || "#ffffff") : (theme?.textMuted || "#94a3b8");
}

function generateExportCSS(def: any): string {
  const theme = def.theme || {};
  return `
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: ${theme.background || "#0f172a"}; color: ${theme.text || "#ffffff"}; line-height: 1.6; }
nav { position: sticky; top: 0; z-index: 50; border-bottom: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(8px); background: ${theme.background || "#0f172a"}cc; }
a { color: inherit; }
section { position: relative; }
@media (max-width: 768px) { body { font-size: 14px; } h1 { font-size: 2rem !important; } h2 { font-size: 1.5rem !important; } }
`;
}

function generateExportJS(): string {
  return `
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.querySelector('form');
  if (contactForm) contactForm.addEventListener('submit', (e) => { e.preventDefault(); alert('Thank you for your message!'); });
});
`;
}
