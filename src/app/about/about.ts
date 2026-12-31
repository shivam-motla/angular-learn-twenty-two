import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {}

  navigateToDeveloper(): Promise<boolean> {
    return this.router.navigate(['MoreAboutDeveloper'], { relativeTo: this.route });
  }

  navigateToWebsite(): Promise<boolean> {
    return this.router.navigate(['MoreAboutWebsite'], { relativeTo: this.route });
  }
}
