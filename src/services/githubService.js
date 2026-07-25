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
        name: "skillswap",
        full_name: `${GITHUB_USERNAME}/skillswap`,
        html_url: `https://github.com/${GITHUB_USERNAME}/skillswap`,
        description: "A modern skill-sharing platform built with React, Firebase, and Tailwind CSS.",
        stargazers_count: 5,
        forks_count: 2,
        language: "JavaScript",
        updated_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        homepage: "https://skillswap-six-psi.vercel.app/",
        fork: false,
        topics: ["react", "firebase", "tailwindcss", "vite"]
      },
      {
        id: 2,
        name: "DevFlow",
        full_name: `${GITHUB_USERNAME}/DevFlow`,
        html_url: `https://github.com/${GITHUB_USERNAME}/DevFlow`,
        description: "Developer productivity & workflow platform with modular UI architecture.",
        stargazers_count: 4,
        forks_count: 1,
        language: "JavaScript",
        updated_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        homepage: "https://dev-flow-pi.vercel.app/",
        fork: false,
        topics: ["react", "javascript", "context-api"]
      },
      {
        id: 3,
        name: "AI-Based-Cyber-Attack-Detection",
        full_name: `${GITHUB_USERNAME}/AI-Based-Cyber-Attack-Detection`,
        html_url: `https://github.com/${GITHUB_USERNAME}/AI-Based-Cyber-Attack-Detection`,
        description: "Real-time cyber threat detection using Random Forest ML model and Flask REST API.",
        stargazers_count: 6,
        forks_count: 3,
        language: "Python",
        updated_at: new Date().toISOString(),
        pushed_at: new Date().toISOString(),
        homepage: "https://ai-based-cyber-attack-detection-pro.vercel.app/",
        fork: false,
        topics: ["machine-learning", "flask", "react", "cybersecurity"]
      }
    ];
  }
}
