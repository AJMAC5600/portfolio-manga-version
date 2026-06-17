import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';
import { GithubUser, GithubRepo } from '../../models/github.models';

@Component({
  selector: 'app-manga-pages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manga-pages.component.html',
  styleUrl: './manga-pages.component.scss'
})
export class MangaPagesComponent implements OnInit {
  user: GithubUser | null = null;
  repos: GithubRepo[] = [];
  topRepos: GithubRepo[] = [];

  constructor(private githubService: GithubService) {}

  ngOnInit() {
    this.githubService.getUser().subscribe(data => this.user = data);
    this.githubService.getRepos().subscribe(repos => {
      this.repos = repos.filter(r => !r.fork);
      this.topRepos = [...repos]
        .filter(r => !r.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 3);
    });
  }
}
