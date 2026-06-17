import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubUser } from '../../models/github.models';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit {
  user: GithubUser | null = null;

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getUser().subscribe({
      next: (data) => this.user = data,
      error: (err) => console.error('GitHub API error:', err)
    });
  }
}
