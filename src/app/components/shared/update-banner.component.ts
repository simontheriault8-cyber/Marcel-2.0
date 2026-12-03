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
        class="fixed bottom-4 left-1/2 -translate-x-1/2 z-[10000] w-[calc(100%-2rem)] max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-200"
      >
        <div class="flex items-start sm:items-center gap-3 p-3.5 sm:px-4 bg-slate-900 text-white rounded-2xl shadow-2xl border border-indigo-400/40 ring-1 ring-white/10">
          <div class="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0 text-indigo-300 mt-0.5 sm:mt-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>

          <div class="flex-1 min-w-0">
            <p class="text-xs sm:text-sm font-bold text-white leading-tight">
              {{ i18n.t('appUpdate.title') }}
            </p>
            <p class="text-[11px] sm:text-xs text-slate-300 mt-0.5 leading-snug">
              {{ i18n.t('appUpdate.message') }}
            </p>
          </div>

          <div class="flex items-center gap-1.5 shrink-0 self-center">
            <button
              type="button"
              (click)="versionCheck.reloadApp()"
              [disabled]="versionCheck.isReloading()"
              class="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer active:scale-95 whitespace-nowrap"
            >
              {{ i18n.t('appUpdate.refreshBtn') }}
            </button>
            <button
              type="button"
              (click)="versionCheck.dismiss()"
              [title]="i18n.t('appUpdate.dismissBtn')"
              [attr.aria-label]="i18n.t('appUpdate.dismissBtn')"
              class="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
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
