// Angular Import
import { Component, NgZone, OnDestroy, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';

// project import
import { SpinnerComponent } from '@shared/components/spinner/spinner.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SpinnerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private zone = inject(NgZone);

  /**
   * Los enlaces de acción de la plantilla (menú, barra superior) son `<a href="#" (click)=…>` que solo sirven de botón: sin esto el
   * navegador seguiría el `#`. No se usa `javascript:` en ningún enlace porque la CSP estricta (`script-src 'self'`) lo bloquea y deja un
   * error en la consola en cada clic. Se cancela en la fase de captura del documento: corre antes que cualquier otro manejador, no
   * depende de que alguien detenga la propagación y no frena los `(click)` de los enlaces (no se detiene el evento).
   */
  private readonly cancelHashLinks = (event: MouseEvent): void => {
    if ((event.target as Element | null)?.closest?.('a[href="#"]')) {
      event.preventDefault();
    }
  };

  // life cycle event
  ngOnInit() {
    // Fuera de la zona: un clic no necesita disparar la detección de cambios solo por esto.
    this.zone.runOutsideAngular(() => document.addEventListener('click', this.cancelHashLinks, true));
    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0);
    });
  }

  ngOnDestroy() {
    document.removeEventListener('click', this.cancelHashLinks, true);
  }
}
