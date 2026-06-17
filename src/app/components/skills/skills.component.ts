import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubRepo } from '../../models/github.models';

interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements OnInit {
  skills: Skill[] = [];
  loading = true;

  private langColors: Record<string, string> = {
    TypeScript: '#3178c6',
    JavaScript: '#f1e05a',
    Python: '#3572A5',
    Java: '#b07219',
    'C++': '#f34b7d',
    C: '#555555',
    'C#': '#178600',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#701516',
    PHP: '#4F5D95',
    HTML: '#e34c26',
    CSS: '#563d7c',
    SCSS: '#c6538c',
    Vue: '#41b883',
    Dart: '#00B4AB',
    Kotlin: '#A97BFF',
    Swift: '#F05138',
    Shell: '#89e051',
    Dockerfile: '#384d54',
  };

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getRepos().subscribe({
      next: (repos) => {
        this.buildSkillsFromRepos(repos);
        this.loading = false;
      },
      error: (err) => {
        console.error('GitHub API error:', err);
        this.loading = false;
      }
    });
  }

  private buildSkillsFromRepos(repos: GithubRepo[]) {
    const langMap = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        langMap.set(repo.language, (langMap.get(repo.language) || 0) + 1);
      }
    }

    const maxCount = Math.max(...langMap.values(), 1);

    this.skills = Array.from(langMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([lang, count]) => ({
        name: lang,
        level: Math.round((count / maxCount) * 100),
        color: this.langColors[lang] || '#8888aa',
        icon: this.getLangIcon(lang)
      }));
  }

  private getLangIcon(lang: string): string {
    const icons: Record<string, string> = {
      TypeScript: 'TS',
      JavaScript: 'JS',
      Python: 'PY',
      Java: 'JV',
      HTML: '</>',
      CSS: '{ }',
      SCSS: 'S#',
    };
    return icons[lang] || lang.substring(0, 2).toUpperCase();
  }
}
