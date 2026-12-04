import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VersionCheckService } from '../../../services/version-check.service';
import { TranslationService } from '../../i18n';

@Component({
  selector: 'app-update-banner',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (versionCheck.showBanner()) {
      <div
        role="status"
        aria-live="polite"
        class="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 z-[10000] w-[calc(100%-2rem)] max-w-xl"
      >
        <div class="flex items-start sm:items-center gap-3.5 p-4 sm:px-5 bg-gradient-to-r from-indigo-700 via-blue-700 to-indigo-800 text-white rounded-2xl shadow-[0_14px_38px_-6px_rgba(30,64,175,0.6)] border-2 border-amber-300 ring-4 ring-indigo-500/25">
          <div class="relative w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-md mt-0.5 sm:mt-0">
            <span class="absolute -top-1 -right-1 flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>

          <div class="flex-1 min-w-0">
            <p class="text-sm sm:text-base font-extrabold text-white leading-tight tracking-tight">
              {{ i18n.t('appUpdate.title') }}
            </p>
            <p class="text-xs sm:text-sm text-indigo-100 mt-0.5 leading-snug">
              {{ i18n.t('appUpdate.message') }}
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0 self-center">
            <button
              type="button"
              (click)="versionCheck.reloadApp()"
              [disabled]="versionCheck.isReloading()"
              class="px-4 py-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 rounded-xl text-xs sm:text-sm font-extrabold shadow-md transition-all cursor-pointer active:scale-95 whitespace-nowrap"
            >
              {{ i18n.t('appUpdate.refreshBtn') }}
            </button>
            <button
              type="button"
              (click)="versionCheck.dismiss()"
              [title]="i18n.t('appUpdate.dismissBtn')"
              [attr.aria-label]="i18n.t('appUpdate.dismissBtn')"
              class="p-1.5 text-indigo-100 hover:text-white hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.25">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class UpdateBannerComponent {
  readonly versionCheck = inject(VersionCheckService);
  readonly i18n = inject(TranslationService);
}
