import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { TranslationService } from '../../i18n';

@Component({
  selector: 'app-postulant-papier-controls',
  standalone: true,
  template: `
    <div class="flex items-center gap-2 flex-wrap">
      <div class="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-xl shadow-2xs">
        <label class="text-[11px] font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
          {{ i18n.t('preview.serviceNumber') }}
        </label>
        <input
          type="text"
          [value]="matricule"
          (input)="matriculeChange.emit($any($event.target).value)"
          [placeholder]="i18n.t('preview.serviceNumberPlaceholder')"
          class="text-xs border border-slate-300 rounded-lg px-2 py-0.5 bg-white font-medium text-slate-800 shadow-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none w-32"
        />
      </div>
      <label
        class="flex items-center gap-2 bg-indigo-50/80 hover:bg-indigo-100/80 border border-indigo-200 px-3 py-1.5 rounded-xl shadow-2xs cursor-pointer select-none transition-colors"
      >
        <input
          type="checkbox"
          [checked]="includeQdrogue"
          (change)="toggleQdrogue.emit()"
          class="h-3.5 w-3.5 rounded border-indigo-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600"
        />
        <span class="text-xs font-bold text-indigo-900 whitespace-nowrap">
          {{ i18n.t('preview.includeQdrogue') }}
        </span>
      </label>
    </div>
  `,
})
export class PostulantPapierControlsComponent {
  public i18n = inject(TranslationService);

  @Input() matricule = '';
  @Input() includeQdrogue = false;

  @Output() matriculeChange = new EventEmitter<string>();
  @Output() toggleQdrogue = new EventEmitter<void>();
}
