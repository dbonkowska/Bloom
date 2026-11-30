import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1 class="text-2xl font-semibold">Page not found</h1>
    <a routerLink="/calendar" class="text-primary underline">Back to calendar</a>
  `,
})
export class NotFound {}
