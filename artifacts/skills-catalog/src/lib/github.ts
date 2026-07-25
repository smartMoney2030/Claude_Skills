import { Skill } from "./supabase";

export async function fetchSkillContent(skill: Skill): Promise<string> {
  try {
    // Attempt to construct raw URL
    const githubUrl = skill.github_url;
    // e.g. "https://github.com/philschmid/claude-skills/tree/main/skills/developer/e2e-testing"
    
    // We expect tree URL pattern to extract parts
    // Regex to match github tree URL
    const regex = /github\.com\/([^/]+)\/([^/]+)\/tree\/([^/]+)\/(.+)/;
    const match = githubUrl.match(regex);
    
    if (!match) {
      // Fallback if not matching expected pattern
      return skill.description;
    }
    
    const [, user, repo, branch, path] = match;
    
    // Find the main markdown file if possible. Default to SKILL.md.
    const file = skill.files.find(f => f.type === 'file' && f.path.endsWith('.md')) || skill.files[0];
    const fileName = file ? file.path : 'SKILL.md';
    
    const rawUrl = `https://raw.githubusercontent.com/${user}/${repo}/refs/heads/${branch}/${path}/${fileName}`;
    
    const response = await fetch(rawUrl);
    if (!response.ok) {
      throw new Error("Failed to fetch raw file");
    }
    
    return await response.text();
  } catch (error) {
    console.error("Failed to fetch skill content:", error);
    return skill.description; // fallback to description
  }
}
