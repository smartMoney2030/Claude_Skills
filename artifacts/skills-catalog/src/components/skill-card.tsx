import { Skill } from "@/lib/supabase";
import { fetchSkillContent } from "@/lib/github";
import { useLocation } from "wouter";
import { Github, Copy, Download, FileText, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface SkillCardProps {
  skill: Skill;
  index: number;
}

function formatName(name: string) {
  return name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isCopying, setIsCopying] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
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
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to copy",
        description: "Could not fetch the skill content.",
      });
    } finally {
      setIsCopying(false);
    }
  };

  const handleCardClick = () => {
    setLocation(`/skill/${skill.slug}`);
  };

  const fileCount = skill.files.filter(f => f.type === 'file').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
    >
      <div 
        onClick={handleCardClick}
        className="group h-full flex flex-col rounded-xl bg-card border border-border p-5 hover:border-primary/50 transition-all hover-elevate cursor-pointer"
      >
        <div className="flex-1 space-y-4">
          
          {/* Header: Name and badges */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white leading-tight group-hover:text-primary transition-colors line-clamp-2">
              {formatName(skill.name)}
            </h3>
            
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground border border-border">
                {skill.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground border border-border">
                <FileText className="h-3 w-3" />
                {fileCount} {fileCount === 1 ? 'file' : 'files'}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {skill.description}
          </p>

          {/* Author */}
          <div className="flex items-center gap-2 pt-2">
            {skill.author_avatar ? (
              <img 
                src={skill.author_avatar} 
                alt={skill.author} 
                className="w-6 h-6 rounded-full bg-secondary"
                loading="lazy"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-[10px] font-bold text-muted-foreground">
                  {skill.author.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <span className="text-sm font-medium text-muted-foreground">
              @{skill.author}
            </span>
          </div>
        </div>

        {/* Action Row */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-border">
          <a 
            href={skill.github_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center justify-center w-10 h-10 rounded-md bg-secondary text-muted-foreground hover:text-white transition-colors border border-border"
            title="View on GitHub"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            onClick={handleCopy}
            disabled={isCopying}
            className="flex-1 flex items-center justify-center gap-2 h-10 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {hasCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {isCopying ? "Copying..." : hasCopied ? "Copied!" : "Copy Prompt"}
          </button>

          {skill.zip_path && (
            <a
              href={skill.zip_path}
              download
              onClick={e => e.stopPropagation()}
              className="flex items-center justify-center w-10 h-10 rounded-md bg-secondary text-muted-foreground hover:text-white transition-colors border border-border"
              title="Download ZIP"
            >
              <Download className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
