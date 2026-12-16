import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { TranslationService } from '../../i18n';
import { PostulantPapierControlsComponent } from '../shared/postulant-papier-controls.component';

export interface SgtInstructionItem {
  id: string;
  text: string;
  textEn?: string;
}

@Component({
  selector: 'app-recruiter-preview-panel',
  standalone: true,
  imports: [PostulantPapierControlsComponent],
  template: `
    <section
      class="flex-none min-h-[300px] mb-8 bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden border border-white/50 transition-all duration-500 ease-in-out"
    >
      <div
        class="p-4 bg-slate-50 border-b border-slate-200 flex-none z-10 flex justify-between items-center"
      >
        <h2
          class="font-bold text-slate-700 uppercase text-sm tracking-wider flex items-center gap-2"
        >
          {{
            allTasksCompliant ? "Instructions, Note & Courriel" : "Courriel & Note"
          }}
        </h2>

        <div class="flex items-center gap-3">
          <!-- @temporary-portal-offline -->
          @if (showPostulantPapierControls) {
            <app-postulant-papier-controls
              [matricule]="postulantPapierMatricule"
              [includeQdrogue]="postulantPapierIncludeQdrogue"
              (matriculeChange)="postulantPapierMatriculeChange.emit($event)"
              (toggleQdrogue)="togglePostulantPapierQdrogue.emit()"
            />
          }

          <button
            (click)="copyNote.emit()"
            class="text-xs bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-md shadow-sm border border-slate-300 font-semibold transition-all active:scale-95 flex items-center gap-1.5"
          >
            @if (copiedNote) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-3.5 w-3.5 text-green-600"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="text-green-700">Note Copiée!</span>
            } @else {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-3.5 w-3.5 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                />
              </svg>
              <span>Copier Note</span>
            }
          </button>

          @if (isPforCompliant) {
            <button
              (click)="exportToOutlookCaf101.emit()"
              class="text-xs text-white px-3.5 py-1.5 rounded-md shadow-md font-medium transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              [class.bg-slate-800]="!copiedEmailCaf101"
              [class.hover:bg-slate-700]="!copiedEmailCaf101"
              [class.bg-green-600]="copiedEmailCaf101"
            >
              @if (copiedEmailCaf101) {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                Copié ! Ouverture d'Outlook...
              } @else {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Exporter vers Outlook-CAF 101
              }
            </button>

            <button
              (click)="exportToOutlookLienPa.emit()"
              class="text-xs text-white px-3.5 py-1.5 rounded-md shadow-md font-medium transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              [class.bg-indigo-600]="!copiedEmailLienPa"
              [class.hover:bg-indigo-700]="!copiedEmailLienPa"
              [class.bg-green-600]="copiedEmailLienPa"
            >
              @if (copiedEmailLienPa) {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                Copié ! Ouverture d'Outlook...
              } @else {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Exporter vers Outlook-Lien PA
              }
            </button>
          } @else {
            <button
              (click)="exportToOutlook.emit()"
              class="text-xs text-white px-4 py-1.5 rounded-md shadow-md font-medium transition-all active:scale-95 flex items-center gap-2"
              [class.bg-slate-800]="!copiedEmail"
              [class.hover:bg-slate-700]="!copiedEmail"
              [class.bg-green-600]="copiedEmail"
            >
              @if (copiedEmail) {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                Copié ! Ouverture d'Outlook...
              } @else {
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Exporter vers Outlook
              }
            </button>
          }
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-8 bg-slate-50/30">
        @if (allTasksCompliant) {
          <!-- Instructions pour le recruteur -->
          <div
            class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            @let completedCount = getCompletedCount();
            @let isAllDone = completedCount === sgtInstructions.length && sgtInstructions.length > 0;

            <div
              class="bg-slate-100/80 px-4 py-3 border-b border-slate-200 flex justify-between items-center backdrop-blur-sm"
            >
              <h3
                class="font-bold text-slate-700 text-sm flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                {{ i18n.t('sgt.instructionsTitle') }}
              </h3>
              <div class="flex items-center gap-2.5">
                <span
                  class="text-xs px-2.5 py-1 rounded-full font-medium transition-colors"
                  [class.bg-emerald-100]="isAllDone"
                  [class.text-emerald-800]="isAllDone"
                  [class.bg-slate-200/80]="!isAllDone"
                  [class.text-slate-600]="!isAllDone"
                >
                  @if (isAllDone) {
                    ✓ {{ completedCount }}/{{ sgtInstructions.length }} {{ i18n.t('sgt.completed') }}
                  } @else {
                    {{ completedCount }}/{{ sgtInstructions.length }} {{ i18n.t('sgt.completed') }}
                  }
                </span>
                <button
                  type="button"
                  (click)="toggleAllSgtInstructions.emit(sgtInstructions)"
                  class="text-xs text-indigo-600 hover:text-indigo-800 font-medium px-2 py-1 rounded hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                  {{ isAllDone ? i18n.t('sgt.uncheckAll') : i18n.t('sgt.checkAll') }}
                </button>
              </div>
            </div>
            <div
              class="p-4 bg-white text-sm text-slate-800 font-sans border-none space-y-2"
            >
              @for (item of sgtInstructions; track item.id; let idx = $index) {
                @let isChecked = isInstructionChecked(item.id);
                <label
                  (click)="toggleSgtInstruction.emit(item.id)"
                  class="flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer select-none"
                  [class.bg-emerald-50/50]="isChecked"
                  [class.border-emerald-200]="isChecked"
                  [class.bg-slate-50/60]="!isChecked"
                  [class.border-slate-200]="!isChecked"
                  [class.hover:bg-slate-100/80]="!isChecked"
                >
                  <div class="pt-0.5 flex-shrink-0">
                    <input
                      type="checkbox"
                      [checked]="isChecked"
                      (click)="$event.stopPropagation()"
                      (change)="toggleSgtInstruction.emit(item.id)"
                      class="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                    />
                  </div>
                  <span
                    class="flex-1 text-sm leading-snug transition-colors"
                    [class.line-through]="isChecked"
                    [class.text-slate-400]="isChecked"
                    [class.text-slate-800]="!isChecked"
                    [class.font-medium]="!isChecked"
                  >
                    <span class="text-xs font-semibold mr-1.5 opacity-60">{{ idx + 1 }}.</span>{{ (i18n.currentLang() === 'en' ? (item.textEn || item.text) : item.text) }}
                  </span>
                </label>
              }
            </div>
          </div>
        }

        <!-- Note Section -->
        <div
          class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <div
            class="bg-slate-100/80 px-4 py-3 border-b border-slate-200 flex justify-between items-center backdrop-blur-sm"
          >
            <h3
              class="font-bold text-slate-700 text-sm flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Note au Registre (Interne)
              @if (hasMergedReoNote) {
                <span class="bg-indigo-100 text-indigo-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-200 shadow-xs flex items-center gap-1.5 font-sans normal-case tracking-normal">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"></span>
                  Fusionnée avec la réorientation
                </span>
              }
            </h3>
          </div>
          <div class="p-4 bg-slate-50">
            <div
              class="w-full bg-transparent text-sm font-mono text-slate-600 select-text leading-relaxed whitespace-pre-wrap break-words"
            >{{ displayedNote }}</div>
          </div>
        </div>

        <!-- Email Section -->
        @if (isPforCompliant) {
          <!-- Email 1: CAF 101 -->
          <div
            class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div
              class="bg-slate-100/80 px-4 py-3 border-b border-slate-200 flex justify-between items-center backdrop-blur-sm"
            >
              <h3
                class="font-bold text-slate-700 text-sm flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {{ i18n.t('pforEmails.caf101Header') }}
              </h3>

              <button
                (click)="exportToOutlookCaf101.emit()"
                class="text-xs text-white px-3 py-1 rounded shadow-sm font-medium transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                [class.bg-slate-800]="!copiedEmailCaf101"
                [class.hover:bg-slate-700]="!copiedEmailCaf101"
                [class.bg-green-600]="copiedEmailCaf101"
              >
                @if (copiedEmailCaf101) {
                  <span>{{ i18n.t('common.copied') }}</span>
                } @else {
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  <span>{{ i18n.t('pforEmails.caf101Export') }}</span>
                }
              </button>
            </div>
            <div
              class="p-8 bg-white text-sm text-slate-800 leading-relaxed font-sans border-none focus:outline-none"
              [innerHTML]="generatedPforCaf101EmailHtml"
            ></div>
          </div>

          <!-- Email 2: Lien PA -->
          <div
            class="bg-white rounded-xl border border-indigo-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div
              class="bg-indigo-50/80 px-4 py-3 border-b border-indigo-200 flex justify-between items-center backdrop-blur-sm"
            >
              <h3
                class="font-bold text-indigo-900 text-sm flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-indigo-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {{ i18n.t('pforEmails.lienPaHeader') }}
              </h3>

              <button
                (click)="exportToOutlookLienPa.emit()"
                class="text-xs text-white px-3 py-1 rounded shadow-sm font-medium transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                [class.bg-indigo-600]="!copiedEmailLienPa"
                [class.hover:bg-indigo-700]="!copiedEmailLienPa"
                [class.bg-green-600]="copiedEmailLienPa"
              >
                @if (copiedEmailLienPa) {
                  <span>{{ i18n.t('common.copied') }}</span>
                } @else {
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  <span>{{ i18n.t('pforEmails.lienPaExport') }}</span>
                }
              </button>
            </div>
            <div
              class="p-8 bg-white text-sm text-slate-800 leading-relaxed font-sans border-none focus:outline-none"
              [innerHTML]="generatedPforLienPaEmailHtml"
            ></div>
          </div>
        } @else {
          <div
            class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div
              class="bg-slate-100/80 px-4 py-3 border-b border-slate-200 flex justify-between items-center backdrop-blur-sm"
            >
              <h3
                class="font-bold text-slate-700 text-sm flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {{ i18n.t('preview.emailToApplicant') }}
                @if (hasMergedReoEmail) {
                  <span class="bg-indigo-100 text-indigo-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-200 shadow-xs flex items-center gap-1.5 font-sans normal-case tracking-normal">
                    <span class="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"></span>
                    {{ i18n.t('preview.mergedWithReo') }}
                  </span>
                }
              </h3>
            </div>
            <!-- Using innerHTML to render bold, yellow highlights and underlines -->
            <div
              class="p-8 bg-white text-sm text-slate-800 leading-relaxed font-sans border-none focus:outline-none"
              [innerHTML]="generatedEmailHtml"
            ></div>
          </div>
        }
      </div>
    </section>
  `,
})
export class RecruiterPreviewPanelComponent {
  public i18n = inject(TranslationService);

  @Input() allTasksCompliant = false;
  @Input() isPforCompliant = false;

  @Input() showPostulantPapierControls = false;
  @Input() postulantPapierMatricule = '';
  @Input() postulantPapierIncludeQdrogue = false;

  @Input() copiedNote = false;
  @Input() copiedEmail = false;
  @Input() copiedEmailCaf101 = false;
  @Input() copiedEmailLienPa = false;

  @Input() sgtInstructions: SgtInstructionItem[] = [];
  @Input() sgtCheckedIds: Set<string> = new Set<string>();

  @Input() hasMergedReoNote = false;
  @Input() hasMergedReoEmail = false;
  @Input() displayedNote = '';
  @Input() generatedEmailHtml: SafeHtml = '';
  @Input() generatedPforCaf101EmailHtml: SafeHtml = '';
  @Input() generatedPforLienPaEmailHtml: SafeHtml = '';

  @Output() postulantPapierMatriculeChange = new EventEmitter<string>();
  @Output() togglePostulantPapierQdrogue = new EventEmitter<void>();

  @Output() copyNote = new EventEmitter<void>();
  @Output() exportToOutlook = new EventEmitter<void>();
  @Output() exportToOutlookCaf101 = new EventEmitter<void>();
  @Output() exportToOutlookLienPa = new EventEmitter<void>();

  @Output() toggleSgtInstruction = new EventEmitter<string>();
  @Output() toggleAllSgtInstructions = new EventEmitter<SgtInstructionItem[]>();

  isInstructionChecked(id: string): boolean {
    return this.sgtCheckedIds.has(id);
  }

  getCompletedCount(): number {
    return this.sgtInstructions.filter((item) => this.sgtCheckedIds.has(item.id)).length;
  }
}
