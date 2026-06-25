import { Component, OnInit, signal, Inject, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { User, UserResponse } from './models/user';
import { EndpointConst } from './constant/endpoint';
import { groupUsersByDepartment } from './utils/user-grouping';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class App implements OnInit {
  protected readonly title = signal('grouping');
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly groups = signal<{ department: string; users: User[] }[]>([]);

  constructor(
    private readonly http: HttpClient,
    private readonly endpoint: EndpointConst,
    @Inject(PLATFORM_ID) private readonly platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.loadUsers();
    }
  }

  private loadUsers(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.http.get<UserResponse>(this.endpoint.USER_ENDPOINT).subscribe({
      next: (response) => {
        const grouped = groupUsersByDepartment(response.users);
        const nextGroups = Array.from(grouped.entries()).map(([department, users]) => ({ department, users }));
        this.groups.set(nextGroups);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load users right now.');
        this.isLoading.set(false);
      },
    });
  }

  trackGroup(index: number, group: { department: string; users: User[] }): string {
    return `${index}-${group.department}`;
  }

  trackUser(index: number, user: User): number {
    return user.id ?? index;
  }
}
