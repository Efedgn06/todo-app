import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-ana-menu',
  templateUrl: './ana-menu.html',
  styleUrl: './ana-menu.scss',
  imports: []
})
export class AnaMenu {

  constructor(private router: Router, public themeService: ThemeService) {}

  uygulamayaGit() {
    this.router.navigate(['/gorevler']);
  }
}