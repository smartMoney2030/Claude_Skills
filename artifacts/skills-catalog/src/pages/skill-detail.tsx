import { useParams, Link } from "wouter";
import { useSkill } from "@/hooks/use-skills";
import { Layout } from "@/components/layout";
import { fetchSkillContent } from "@/lib/github";
import { Github, Copy, Download, ChevronLeft, Loader2, FileText, Folder, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

function formatName(name: string) {
  return name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export default function SkillDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: skill, isLoading, error } = useSkill(slug || "");
  const { toast } = useToast();
  
  const [isCopying, setIsCopying] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (error || !skill) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Skill not found</h2>
          <Link href="/" className="text-primary hover:underline">Return to catalog</Link>
        </div>
      </Layout>
    );
  }

  const handleCopy = async () => {
    if (isCopying) return;
    
    setIsCopying(true);
    try {
      const content = await fetchSkillContent(skill);
      await navigator.clipboard.writeText(content);
      
      setHasCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "The prompt has been copied to your clipboard.",
      });
      
      setTimeout(() => setHasCopied(false), 2000);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Failed to copy",
        description: "Could not fetch the skill content.",
      });
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 max-w-5xl">
        
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-white mb-8 transition-colors">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground border border-border">
                  {skill.category}
                </span>
                {skill.subcategory && (
                  <span className="inline-flex items-center rounded-full bg-card px-3 py-1 text-xs font-medium text-muted-foreground border border-border">
                    {skill.subcategory}
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                {formatName(skill.name)}
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                {skill.description}
              </p>
            </div>

            {/* Author info */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
              {skill.author_avatar ? (
                <img 
                  src={skill.author_avatar} 
                  alt={skill.author} 
                  className="w-12 h-12 rounded-full bg-secondary"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-lg font-bold text-muted-foreground">
                    {skill.author.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <p className="text-sm text-muted-foreground">Created by</p>
                <p className="text-base font-medium text-white">@{skill.author}</p>
              </div>
            </div>

            {/* Files List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Files</h3>
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="divide-y divide-border">
                  {skill.files.map((file, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 hover:bg-white/[0.02] transition-colors">
                      {file.type === 'dir' ? (
                        <Folder className="h-5 w-5 text-primary" />
                      ) : (
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      )}
                      <span className="text-sm font-medium text-white flex-1">{file.path}</span>
                      {file.size && file.type === 'file' && (
                        <span className="text-xs text-muted-foreground">
                          {(file.size / 1024).toFixed(1)} KB
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Actions */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border bg-card sticky top-24">
              <h3 className="text-lg font-bold text-white mb-6">Use this skill</h3>
              
              <div className="space-y-3">
                <button
                  onClick={handleCopy}
                  disabled={isCopying}
                  className="w-full flex items-center justify-center gap-2 h-12 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {hasCopied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                  {isCopying ? "Copying..." : hasCopied ? "Copied!" : "Copy Prompt"}
                </button>

                <a
                  href={skill.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 h-12 rounded-lg bg-secondary text-white font-medium hover:bg-secondary/80 border border-border transition-colors"
                >
                  <Github className="h-5 w-5" />
                  View on GitHub
                </a>

                {skill.zip_path && (
                  <a
                    href={skill.zip_path}
                    download
                    className="w-full flex items-center justify-center gap-2 h-12 rounded-lg bg-secondary text-white font-medium hover:bg-secondary/80 border border-border transition-colors"
                  >
                    <Download className="h-5 w-5" />
                    Download ZIP
                  </a>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Added</span>
                  <span className="text-white font-medium">
                    {new Date(skill.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
