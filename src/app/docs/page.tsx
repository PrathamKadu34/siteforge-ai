import Link from "next/link";
import { BookOpen, Zap, ArrowRight, Code } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MarketingNavbar } from "@/components/marketing/Navbar";
import { MarketingFooter } from "@/components/marketing/Footer";

export default function DocsPage() {
  return (
    <div className="flex flex-col min-h-svh">
      <MarketingNavbar />
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-1/4 flex-shrink-0 hidden lg:block">
              <div className="space-y-3">
                <Card className="p-4">
                  <CardHeader>
                    <CardTitle className="text-sm">SiteForge AI Docs</CardTitle>
                  </CardHeader>
                  <CardContent className="py-2">
                    <nav className="space-y-2 text-sm">
                      {[
                        "Getting started",
                        "AI generation",
                        "Editor",
                        "Publishing",
                        "Export",
                        "Pricing",
                        "FAQ",
                      ].map((item) => (
                        <Link
                          key={item}
                          href="#"
                          className={cn("block px-3 py-1.5 rounded-lg text-muted-foreground hover:bg-surface/50 hover:text-brand transition-colors")}
                        >
                          {item}
                        </Link>
                      ))}
                    </nav>
                  </CardContent>
                </Card>
              </div>
            </aside>
            <div className="flex-1">
              <div className="mb-8">
                <h1 className="text-3xl font-display font-bold mb-2">Help &amp; documentation</h1>
                <p className="text-muted-foreground">Everything you need to build, publish, and manage your websites.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Generating your first site",
                    body: "Describe your business and let SiteForge AI generate a complete website with content, images, and design.",
                    icon: Zap,
                  },
                  {
                    title: "Using the AI editor",
                    body: "Make conversational edits — change colors, text, sections, and layout by writing plain-language prompts.",
                    icon: MessageSquareIcon,
                  },
                  {
                    title: "Publishing your site",
                    body: "Publish your website to a public URL like siteforge.example/s/my-restaurant and share it with anyone.",
                    icon: ArrowRight,
                  },
                  {
                    title: "Exporting source code",
                    body: "Download your website as HTML/CSS/JS in a ZIP archive. Available on Pro and Business plans.",
                    icon: Code,
                  },
                ].map((item, i) => (
                  <Card key={i} className="premium-card p-6">
                    <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center text-brand mb-4">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
                    <CardFooter className="pt-4">
                      <Link href="#" className="text-xs font-medium text-brand flex items-center gap-1">
                        Read guide <ArrowRight className="h-3 w-3" />
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}

function MessageSquareIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
