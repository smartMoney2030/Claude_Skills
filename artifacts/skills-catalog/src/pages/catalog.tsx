import { useState } from "react";
import { useSkills } from "@/hooks/use-skills";
import { useDebounce } from "@/hooks/use-debounce";
import { Layout } from "@/components/layout";
import { SkillCard } from "@/components/skill-card";
import { Search, Loader2 } from "lucide-react";

const CATEGORIES = [
  "All",
  "Tools",
  "Business",
  "Development",
  "Testing & Security",
  "Data & AI",
  "DevOps",
  "Documentation",
  "Content & Media",
  "Research",
  "Lifestyle",
  "Databases",
  "Blockchain"
];

export default function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [category, setCategory] = useState("All");

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useSkills({ 
    category: category === "All" ? null : category, 
    search: debouncedSearch || null 
  });

  const skills = data?.pages.flatMap((page) => page.data) ?? [];
  const totalCount = data?.pages[0]?.count ?? 0;

  return (
    <Layout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 space-y-6">
          <div className="inline-flex items-center rounded-md bg-secondary/50 px-3 py-1 text-sm font-medium text-primary border border-primary/20">
            <span className="font-mono">{"<Claude Skills Library>"}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Skills Catalog
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse and discover ready-to-use skills for Claude — copy prompts or download full packages.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-xl relative mt-4">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full rounded-full border border-border bg-card/50 py-4 pl-12 pr-4 text-white placeholder-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all flex-shrink-0 border ${
                  category === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {status === "success" ? (
              <span>{totalCount} {totalCount === 1 ? 'skill' : 'skills'} found</span>
            ) : (
              <span>Loading...</span>
            )}
          </p>
        </div>

        {/* Grid */}
        {status === "pending" ? (
          <div className="py-24 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : skills.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-border rounded-xl bg-card/20">
            <p className="text-lg text-white font-medium mb-2">No skills found</p>
            <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
            <button 
              onClick={() => { setSearchTerm(""); setCategory("All"); }}
              className="mt-4 text-primary hover:underline text-sm font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </div>
        )}

        {/* Load More */}
        {hasNextPage && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="px-8 py-3 rounded-full bg-secondary text-white font-medium hover:bg-secondary/80 border border-border transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isFetchingNextPage && <Loader2 className="h-4 w-4 animate-spin" />}
              {isFetchingNextPage ? "Loading more..." : "Load more skills"}
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
