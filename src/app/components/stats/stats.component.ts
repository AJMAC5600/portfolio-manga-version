import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubUser } from '../../models/github.models';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent implements OnInit {
  user: GithubUser | null = null;

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getUser().subscribe({
      next: (data) => this.user = data,
      error: (err) => console.error('GitHub API error:', err)
    });
  }

  getYearsActive(): number {
    if (!this.user?.created_at) return 0;
    const created = new Date(this.user.created_at);
    const now = new Date();
    return Math.floor((now.getTime() - created.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
  }
}
