import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      <strong>EcoHábitos</strong>
      <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Hábitos</a>
      <a routerLink="/dicas" routerLinkActive="ativo">Dicas</a>
    </nav>
    <main><router-outlet /></main>
  `,
  styles: `
    nav { display: flex; gap: 1.2rem; align-items: baseline; padding: .8rem 1rem; background: #2f6b4f; color: #fff; }
    nav a { color: #fff; }
    nav a.ativo { font-weight: bold; text-decoration: underline; }
    nav strong { margin-right: auto; }
  `,
})
export class App {}
