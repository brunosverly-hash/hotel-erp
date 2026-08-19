import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ErpService } from '../../core/services/erp.service';

@Component({
  selector: 'app-erp-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './erp-shell.html',
  styleUrl: './erp-shell.scss',
})
export class ErpShell {
  private readonly erp = inject(ErpService);
  private readonly breakpointObserver = inject(BreakpointObserver);

  readonly sectors = this.erp.sectors;

  /** True on handset-width viewports; drives the sidenav mode and default state. */
  readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );

  readonly sidenavOpened = signal(true);

  toggleSidenav(): void {
    this.sidenavOpened.update((open) => !open);
  }

  closeIfHandset(): void {
    if (this.isHandset()) {
      this.sidenavOpened.set(false);
    }
  }
}
