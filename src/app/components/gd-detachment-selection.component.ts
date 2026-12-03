import { ChangeDetectionStrategy, Component, EventEmitter, Output, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuebecDetachmentId } from '../models/quebec-detachment.models';
import { QuebecDetachmentService } from '../../services/quebec-detachment.service';
import { AorService } from '../../services/aor.service';
import { TranslationService } from '../i18n';

@Component({
  selector: 'app-gd-detachment-selection',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen w-full bg-slate-200 flex flex-col items-center justify-center p-4 relative">
      <!-- Top Right Controls: Language Switcher, Switch AOR, Switch Role -->
      <div class="absolute top-4 right-4 flex flex-wrap items-center justify-end gap-3 z-50">
        <!-- Language Switcher -->
        <div class="flex items-center bg-white border border-slate-300 rounded-xl p-1 shadow-sm">
          <button
            type="button"
            (click)="i18n.setLang('fr')"
            [class.bg-indigo-600]="i18n.lang() === 'fr'"
            [class.text-white]="i18n.lang() === 'fr'"
            [class.font-black]="i18n.lang() === 'fr'"
            [class.text-slate-600]="i18n.lang() !== 'fr'"
            class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer select-none"
          >
            FR
          </button>
          <button
            type="button"
            (click)="i18n.setLang('en')"
            [class.bg-indigo-600]="i18n.lang() === 'en'"
            [class.text-white]="i18n.lang() === 'en'"
            [class.font-black]="i18n.lang() === 'en'"
            [class.text-slate-600]="i18n.lang() !== 'en'"
            class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer select-none"
          >
            EN
          </button>
        </div>

        <!-- Switch AOR Button -->
        <button
          type="button"
          (click)="switchAor.emit()"
          class="bg-white border border-slate-300 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 h-10 px-4 rounded-xl shadow-sm transition-all font-sans flex items-center justify-center text-xs font-bold gap-2 cursor-pointer active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{{ i18n.t('header.switchAor') }}@if (currentAorLabel()) { ({{ currentAorLabel() }})}</span>
        </button>

        <!-- Switch Role Button -->
        <button
          type="button"
          (click)="switchRole.emit()"
          class="bg-white border border-slate-300 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 h-10 px-4 rounded-xl shadow-sm transition-all font-sans flex items-center justify-center text-xs font-bold gap-2 cursor-pointer active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 text-indigo-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
          <span>{{ i18n.t('header.switchRole') }}</span>
        </button>
      </div>

      <!-- Detachment Selection Card -->
      <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full text-center border border-white/50 relative z-0">
        <div class="mb-8">
          <div class="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-100">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-slate-800 mb-2">
            {{ i18n.t('intro.detachmentTitle') }}
          </h1>
          <p class="text-base text-slate-600">
            {{ i18n.t('intro.detachmentQuestion') }}
          </p>
        </div>

        <div class="flex flex-wrap justify-center gap-4 text-center">
          @for (det of detachmentService.detachmentList; track det.id) {
            @let isCurrent = detachmentService.selectedDetachment() === det.id;
            <button
              type="button"
              (click)="detachmentSelected.emit(det.id)"
              [class.border-indigo-500]="isCurrent"
              [class.bg-indigo-50/70]="isCurrent"
              [class.border-slate-200]="!isCurrent"
              [class.bg-slate-50]="!isCurrent"
              class="w-full sm:w-[calc(50%-0.5rem)] md:w-[calc((100%-2rem)/3)] group hover:bg-indigo-50/70 border-2 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex flex-col items-center justify-center space-y-2.5 active:scale-95 relative"
            >
              @if (isCurrent) {
                <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  {{ i18n.t('intro.detachmentCurrentBadge') }}
                </span>
              }
              <div
                [class.bg-indigo-600]="isCurrent"
                [class.text-white]="isCurrent"
                [class.border-indigo-600]="isCurrent"
                [class.bg-white]="!isCurrent"
                [class.text-indigo-600]="!isCurrent"
                [class.border-slate-200]="!isCurrent"
                class="w-11 h-11 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white border group-hover:border-indigo-600 flex items-center justify-center transition-colors shadow-xs"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <span class="text-lg font-extrabold text-slate-800 group-hover:text-indigo-900">
                {{ i18n.t(det.labelKey) }}
              </span>
            </button>
          }
        </div>
      </div>
    </div>
  `,
})
export class GdDetachmentSelectionComponent {
  public i18n = inject(TranslationService);
  public aorService = inject(AorService);
  public detachmentService = inject(QuebecDetachmentService);

  @Output() detachmentSelected = new EventEmitter<QuebecDetachmentId>();
  @Output() switchAor = new EventEmitter<void>();
  @Output() switchRole = new EventEmitter<void>();

  currentAorLabel = computed(() => {
    const aor = this.aorService.currentAor();
    return aor ? this.i18n.t(aor.labelKey) : '';
  });
}
