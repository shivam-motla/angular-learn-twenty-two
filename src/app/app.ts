import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-learn-twenty-two');

  constructor(private readonly router: Router) {}

  navigateToAbout(): Promise<boolean> {
    return this.router.navigate(['/About']);
  }

  navigateToWelcome(): Promise<boolean> {
    return this.router.navigate(['/Welcome']);
  }
}
