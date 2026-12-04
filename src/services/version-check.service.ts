import { Injectable, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { AdminAuthService } from './admin-auth.service';

declare const __APP_BUILD_ID__: string;

const CHECK_INTERVAL_MS = 3 * 60 * 1000; // 3 minutes
const INITIAL_DELAY_MS = 3 * 1000; // 3 seconds after startup
const FOCUS_THROTTLE_MS = 30 * 1000; // Avoid spamming checks on rapid tab switches

@Injectable({
  providedIn: 'root',
})
export class VersionCheckService implements OnDestroy {
  private readonly adminAuth = inject(AdminAuthService);

  readonly currentVersion: string =
    typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : 'dev-local';

  readonly updateAvailable = signal<boolean>(false);
  readonly latestRemoteVersion = signal<string | null>(null);
  readonly dismissedForVersion = signal<string | null>(null);
  readonly adminPreviewDismissed = signal<boolean>(false);
  readonly isReloading = signal<boolean>(false);

  readonly showBanner = computed(() => {
    const hasPendingUpdate =
      this.updateAvailable() &&
      this.latestRemoteVersion() !== null &&
      this.dismissedForVersion() !== this.latestRemoteVersion();

    const isAdminVisible =
      this.adminAuth.isAdminUnlocked() && !this.adminPreviewDismissed();

    return hasPendingUpdate || isAdminVisible;
  });

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private initialTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private lastCheckAt = 0;

  private readonly onVisibilityOrFocus = () => {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
      return;
    }
    const now = Date.now();
    if (now - this.lastCheckAt >= FOCUS_THROTTLE_MS) {
      void this.checkForUpdate();
    }
  };

  constructor() {
    effect(() => {
      if (this.adminAuth.isAdminUnlocked()) {
        untracked(() => this.adminPreviewDismissed.set(false));
      }
    });

    if (typeof window === 'undefined' || this.currentVersion === 'dev-local') {
      return;
    }

    this.initialTimeoutId = setTimeout(() => {
      void this.checkForUpdate();
    }, INITIAL_DELAY_MS);

    this.intervalId = setInterval(() => {
      void this.checkForUpdate();
    }, CHECK_INTERVAL_MS);

    window.addEventListener('focus', this.onVisibilityOrFocus);
    document.addEventListener('visibilitychange', this.onVisibilityOrFocus);
  }

  ngOnDestroy(): void {
    if (this.initialTimeoutId !== null) {
      clearTimeout(this.initialTimeoutId);
      this.initialTimeoutId = null;
    }
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('focus', this.onVisibilityOrFocus);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityOrFocus);
    }
  }

  async checkForUpdate(): Promise<void> {
    if (typeof window === 'undefined' || this.currentVersion === 'dev-local') {
      return;
    }

    this.lastCheckAt = Date.now();

    try {
      const versionUrl = new URL('version.json', document.baseURI);
      versionUrl.searchParams.set('t', String(Date.now()));

      const response = await fetch(versionUrl.toString(), {
        method: 'GET',
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          Pragma: 'no-cache',
        },
      });

      if (!response.ok) {
        return;
      }

      const data = (await response.json()) as { version?: unknown };
      const remoteVersion =
        typeof data?.version === 'string' ? data.version.trim() : '';

      if (
        remoteVersion &&
        remoteVersion !== 'dev-local' &&
        remoteVersion !== this.currentVersion
      ) {
        this.latestRemoteVersion.set(remoteVersion);
        this.updateAvailable.set(true);
      }
    } catch {
      // Ignore transient network / offline errors silently
    }
  }

  dismiss(): void {
    const remote = this.latestRemoteVersion();
    if (remote) {
      this.dismissedForVersion.set(remote);
    }
    if (this.adminAuth.isAdminUnlocked()) {
      this.adminPreviewDismissed.set(true);
    }
  }

  resetAdminPreviewDismissed(): void {
    this.adminPreviewDismissed.set(false);
  }

  async reloadApp(): Promise<void> {
    if (typeof window === 'undefined' || this.isReloading()) {
      return;
    }
    this.isReloading.set(true);
    try {
      // Refresh cached HTML shell before triggering reload so GitHub Pages updates load immediately
      await fetch(document.baseURI, { cache: 'reload' }).catch(() => {});
    } finally {
      window.location.reload();
    }
  }
}
