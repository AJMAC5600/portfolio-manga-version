import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubUser } from '../../models/github.models';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {
  user: GithubUser | null = null;

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getUser().subscribe({
      next: (data) => this.user = data,
      error: (err) => console.error('GitHub API error:', err)
    });
  }
}
