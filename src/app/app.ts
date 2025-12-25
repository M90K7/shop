import { isPlatformServer, JsonPipe } from "@angular/common";
import { Component, inject, OnInit, PendingTasks, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { IProduct } from "./models";
import { DbContext } from "./services/db-context";

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  // #region Injects
  private readonly _platformId = inject(PLATFORM_ID);
  private readonly _pendingTasks = inject(PendingTasks);
  private readonly _dbContext = inject(DbContext);
  // #endregion

  // #region Signals
  protected readonly title = signal('shop');
  protected readonly products = signal<IProduct[]>([]);
  private readonly _isServer = signal(isPlatformServer(this._platformId));
  // #endregion

  constructor() {
    // afterNextRender(async () => {
    // });
  }

  async ngOnInit() {
    console.log('ngOnInit>isServer:', this._isServer());
    this.run();
  }
  run() {
    const cleanupTask = this._pendingTasks.add();
    this._dbContext.products.getAll().subscribe({
      next: (products) => {
        this.products.set(products);
      },
      error: (error) => {
        cleanupTask();
      },
      complete: () => {
        cleanupTask();
      }
    });
  }
}
