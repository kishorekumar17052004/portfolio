const GITHUB_USERNAME = "kishorekumar17052004";

export async function fetchGitHubRepos() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
      }
    );
    if (!response.ok) {
      throw new Error(`GitHub API HTTP Error: ${response.status}`);
    }
    const repos = await response.json();
    return repos;
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return [
      {
        id: 1,
        name: "PaperMind-AI",
        full_name: `${GITHUB_USERNAME}/PaperMind-AI`,
        html_url: `https://github.com/${GITHUB_USERNAME}/PaperMind-AI`,
        description: "Evidence-grounded AI research workspace with page-aware PDF extraction, Atlas Vector Search, and Gemini RAG citations.",
        stargazers_count: 5,
        forks_count: 2,
        language: "JavaScript",
        updated_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        homepage: "https://papermind-ai-nine.vercel.app",
        fork: false,
        topics: ["react", "nodejs", "mongodb", "gemini-api"]
      },
      {
        id: 2,
        name: "AI-Based-Cyber-Attack-Detection-Project",
        full_name: `${GITHUB_USERNAME}/AI-Based-Cyber-Attack-Detection-Project`,
        html_url: `https://github.com/${GITHUB_USERNAME}/AI-Based-Cyber-Attack-Detection-Project`,
        description: "Real-time cyber threat detection using Random Forest ML model and REST API telemetry.",
        stargazers_count: 6,
        forks_count: 3,
        language: "JavaScript",
        updated_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        homepage: "https://ai-based-cyber-attack-detection-pro.vercel.app",
        fork: false,
        topics: ["machine-learning", "react", "cybersecurity"]
      },
      {
        id: 3,
        name: "QueueLess",
        full_name: `${GITHUB_USERNAME}/QueueLess`,
        html_url: `https://github.com/${GITHUB_USERNAME}/QueueLess`,
        description: "Full-stack hospital token management system with department-wise queues and JWT RBAC.",
        stargazers_count: 4,
        forks_count: 1,
        language: "Python",
        updated_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        homepage: "https://queue-less-peach.vercel.app",
        fork: false,
        topics: ["react", "nodejs", "mongodb", "jwt"]
      }
    ];
  }
}
