import { source } from "@/lib/source";
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from "fumadocs-ui/page";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import Link from "next/link";
import {
  ComponentIcon,
  PaletteIcon,
  GitBranchIcon,
  ArrowRightIcon,
  BookIcon,
  RocketIcon,
} from "@/components/icons";

function DocsHubPage() {
  const sections = [
    {
      icon: ComponentIcon,
      title: "Platform",
      description:
        "Core concepts, Virtual DOM architecture, components, and API reference.",
      href: "/platform",
      pages: [
        { name: "Getting Started", slug: "getting-started" },
        { name: "Virtual DOM", slug: "virtual-dom" },
        { name: "Components", slug: "components" },
        { name: "Theme System", slug: "theme-system" },
        { name: "API Reference", slug: "api-reference" },
      ],
    },
    {
      icon: PaletteIcon,
      title: "Editor",
      description:
        "Visual editor with canvas, layers, AI generation, and shortcuts.",
      href: "/editor",
      pages: [
        { name: "Canvas", slug: "canvas" },
        { name: "Layers", slug: "layers" },
        { name: "AI Generation", slug: "ai-generation" },
        { name: "Shortcuts", slug: "shortcuts" },
        { name: "Inspector Panel", slug: "inspector-panel" },
      ],
    },
    {
      icon: GitBranchIcon,
      title: "Version Control",
      description:
        "Branching, commits, collaboration, and conflict resolution.",
      href: "/version-control",
      pages: [
        { name: "Branches", slug: "branches" },
        { name: "Commits", slug: "commits" },
        { name: "Collaboration", slug: "collaboration" },
        { name: "History & Timeline", slug: "history-and-timeline" },
        { name: "Merge Conflicts", slug: "merge-conflicts" },
      ],
    },
    {
      icon: BookIcon,
      title: "Guides",
      description:
        "Practical guides, tutorials, and best practices for workflows.",
      href: "/guides",
      pages: [
        { name: "First Project", slug: "first-project" },
        { name: "AI Prompts", slug: "ai-prompts" },
        { name: "Responsive Design", slug: "responsive-design" },
        { name: "Design System", slug: "design-system" },
        { name: "Collaboration", slug: "collaboration" },
      ],
    },
  ];

  return (
    <div
      className="flex flex-col py-8 px-2 sm:px-4 max-w-4xl"
      style={{ letterSpacing: "-0.01em" }}
    >
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          Nokuva Documentation
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
          Everything you need to build with Nokuva — from core platform concepts
          and the visual editor to version control, collaboration, and practical
          guides for real-world workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div
              key={section.title}
              className="group rounded-[4px] border border-border bg-card p-5 transition-all duration-200 hover:border-[#2a2a2f] hover:bg-[#0a0a0c]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="rounded-[4px] bg-accent p-2 text-foreground">
                  <Icon className="w-5 h-5" />
                </div>
                <Link
                  href={section.href}
                  className="text-lg font-semibold text-foreground hover:underline underline-offset-4 decoration-muted-foreground"
                >
                  {section.title}
                </Link>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {section.description}
              </p>

              <ul className="flex flex-col gap-1.5">
                {section.pages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`${section.href}/${page.slug}`}
                      className="group/link inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
                    >
                      <ArrowRightIcon className="w-3 h-3 opacity-0 -translate-x-1 transition-all duration-150 group-hover/link:opacity-100 group-hover/link:translate-x-0" />
                      <span className="transition-transform duration-150 group-hover/link:translate-x-1">
                        {page.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <Link
        href="/platform/getting-started"
        className="group flex items-center gap-4 rounded-[4px] border border-border bg-accent p-5 transition-all duration-200 hover:border-[#2a2a2f] hover:bg-[#0e0e11]"
      >
        <div className="rounded-[4px] bg-card p-2.5 text-foreground shrink-0">
          <RocketIcon className="w-5 h-5" />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-base font-semibold text-foreground">
            Getting Started
          </span>
          <span className="text-sm text-muted-foreground">
            New to Nokuva? Start here to set up your first project and learn the
            fundamentals.
          </span>
        </div>
        <ArrowRightIcon className="w-5 h-5 text-muted-foreground shrink-0 ml-auto transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;

  if (!params.slug || params.slug.length === 0) {
    return <DocsHubPage />;
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;

  if (!params.slug || params.slug.length === 0) {
    return {
      title: "Nokuva Documentation",
      description:
        "AI-powered design tool that transforms ideas into production-ready UI components with Virtual DOM architecture.",
    };
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
