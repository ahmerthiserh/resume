import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { PROFILE_DATA, PROJECTS } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

/**
 * One page per portfolio project, mainly so a shared link (LinkedIn Services, Featured, posts)
 * shows the project's own screenshot instead of a stock picture. The preview images are
 * pre-rendered (screenshot + name band) in public/projects/og/<id>.jpg.
 */
const getProject = (id: string) => PROJECTS.find((p) => p.id === id);

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.image).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const project = getProject((await params).id);
  if (!project) return {};
  const title = `${project.title}: ${project.role}`;
  return {
    title,
    description: project.summary,
    authors: [{ name: PROFILE_DATA.name, url: SITE_URL }],
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/projects/${project.id}`,
      title,
      description: project.summary,
      images: [{ url: `${SITE_URL}/projects/og/${project.id}.jpg`, width: 1200, height: 630, alt: `${project.title} screenshot` }],
    },
    twitter: { card: "summary_large_image", images: [`${SITE_URL}/projects/og/${project.id}.jpg`] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const project = getProject((await params).id);
  if (!project || !project.image) notFound();
  const links = project.externalLinks ?? project.links ?? [{ label: project.actionText, url: project.live }];
  const stack = project.stack.length ? project.stack : (project.detailedStack ?? []).flatMap((s) => s.items);

  return (
    <PageShell>
      <article className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>
        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-blue-400">{project.role}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-slate-300">{project.summary}</p>
        <p className="mt-3 font-mono text-xs text-slate-500">{project.status}</p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <Image src={project.image} alt={`${project.title} screenshot`} width={1440} height={900} className="h-auto w-full" priority />
        </div>

        {project.architectureOverview && <p className="mt-8 text-slate-300">{project.architectureOverview}</p>}
        {project.highlights && (
          <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-300">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {stack.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span key={s} className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-slate-300">
                {s}
              </span>
            ))}
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.url + l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
            >
              {l.label}
            </a>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
