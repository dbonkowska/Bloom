import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly navItems: NavItem[] = [
    { path: '/calendar', label: 'Calendar', icon: 'pi pi-calendar' },
    { path: '/workouts', label: 'Workouts', icon: 'pi pi-bolt' },
    { path: '/measurements', label: 'Measurements', icon: 'pi pi-chart-line' },
    { path: '/plans', label: 'Plans', icon: 'pi pi-list-check' },
  ];
}
