import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubRepo } from '../../models/github.models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  repos: GithubRepo[] = [];
  loading = true;

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getRepos().subscribe({
      next: (repos) => {
        this.repos = repos.filter(r => !r.fork);
        this.loading = false;
      },
      error: (err) => {
        console.error('GitHub API error:', err);
        this.loading = false;
      }
    });
  }

  getLanguageColor(lang: string | null): string {
    const colors: Record<string, string> = {
      TypeScript: '#3178c6',
      JavaScript: '#f1e05a',
      Python: '#3572A5',
      Java: '#b07219',
      HTML: '#e34c26',
      CSS: '#563d7c',
      SCSS: '#c6538c',
      Vue: '#41b883',
      Dart: '#00B4AB',
    };
    return colors[lang || ''] || '#8888aa';
  }
}
