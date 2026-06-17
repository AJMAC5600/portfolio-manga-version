import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GithubUser, GithubRepo } from '../models/github.models';

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private readonly username = 'AJMAC5600';
  private readonly apiUrl = 'https://api.github.com';

  constructor(private http: HttpClient) {}

  getUser(): Observable<GithubUser> {
    return this.http.get<GithubUser>(`${this.apiUrl}/users/${this.username}`);
  }

  getRepos(): Observable<GithubRepo[]> {
    return this.http.get<GithubRepo[]>(
      `${this.apiUrl}/users/${this.username}/repos?sort=updated&per_page=20`
    );
  }
}
