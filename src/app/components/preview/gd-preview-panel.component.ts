import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SafeHtml } from '@angular/platform-browser';
import { TranslationService } from '../../i18n';
import { RecruitmentCenter } from '../../../services/jobs-data';
import { PostulantPapierControlsComponent } from '../shared/postulant-papier-controls.component';

@Component({
  selector: 'app-gd-preview-panel',
  standalone: true,
  imports: [FormsModule, PostulantPapierControlsComponent],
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
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          @if (generatedEmailPlain.trim().length === 0) {
            {{ i18n.t('preview.gdNoteOnly') }}
          } @else {
            {{ i18n.t('preview.gdEmailAndNote') }}
          }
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

          @if (selectedEmailBankTemplate === 'test_esom_confirmation') {
            <div class="flex items-center gap-2 bg-indigo-50/70 border border-indigo-200 px-3 py-1 rounded-xl shadow-2xs">
              <label class="text-xs font-bold text-indigo-900 flex items-center gap-1.5 whitespace-nowrap">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {{ i18n.t('preview.testLocation') }}
              </label>
              <select
                [ngModel]="testEsomRecruitmentCenterCity"
                (ngModelChange)="testEsomRecruitmentCenterCityChange.emit($event)"
                class="text-xs border border-indigo-300 rounded-lg px-2.5 py-1 bg-white font-semibold text-slate-800 shadow-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer"
              >
                @for (center of recruitmentCentersList; track center.city) {
                  <option [value]="center.city">{{ center.city }} ({{ center.name }})</option>
                }
              </select>
            </div>
          }

          @if (selectedEmailBankTemplate === 'inapte_medical_omr') {
            <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <!-- Genre du postulant -->
              <div
                class="flex items-center gap-1.5 bg-slate-50 border px-2.5 py-1 rounded-xl shadow-2xs transition-all"
                [class.border-red-400]="inapteMedicalAttemptedExport && !inapteMedicalGender"
                [class.bg-red-50]="inapteMedicalAttemptedExport && !inapteMedicalGender"
                [class.ring-2]="inapteMedicalAttemptedExport && !inapteMedicalGender"
                [class.ring-red-400]="inapteMedicalAttemptedExport && !inapteMedicalGender"
                [class.border-slate-200]="!inapteMedicalAttemptedExport || !!inapteMedicalGender"
              >
                <label class="text-[11px] font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                  {{ i18n.t('preview.applicantGender') }} :
                </label>
                <select
                  [value]="inapteMedicalGender"
                  (change)="inapteMedicalGenderChange.emit($any($event.target).value)"
                  class="text-xs border rounded-lg px-2 py-0.5 bg-white font-semibold text-slate-800 shadow-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer"
                  [class.border-red-300]="inapteMedicalAttemptedExport && !inapteMedicalGender"
                  [class.border-slate-300]="!inapteMedicalAttemptedExport || !!inapteMedicalGender"
                >
                  <option value="">-- {{ i18n.t('preview.applicantGender') }} --</option>
                  <option value="F">{{ i18n.t('preview.genderFemale') }}</option>
                  <option value="M">{{ i18n.t('preview.genderMale') }}</option>
                </select>
              </div>

              <!-- Nom du postulant -->
              <div
                class="flex items-center gap-1.5 bg-slate-50 border px-2.5 py-1 rounded-xl shadow-2xs transition-all"
                [class.border-red-400]="inapteMedicalAttemptedExport && !inapteMedicalName.trim()"
                [class.bg-red-50]="inapteMedicalAttemptedExport && !inapteMedicalName.trim()"
                [class.ring-2]="inapteMedicalAttemptedExport && !inapteMedicalName.trim()"
                [class.ring-red-400]="inapteMedicalAttemptedExport && !inapteMedicalName.trim()"
                [class.border-slate-200]="!inapteMedicalAttemptedExport || !!inapteMedicalName.trim()"
              >
                <label class="text-[11px] font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                  {{ i18n.t('preview.applicantName') }} :
                </label>
                <input
                  type="text"
                  [value]="inapteMedicalName"
                  (input)="inapteMedicalNameChange.emit($any($event.target).value)"
                  [placeholder]="i18n.t('preview.applicantNamePlaceholder')"
                  class="text-xs border rounded-lg px-2.5 py-0.5 bg-white font-medium text-slate-800 shadow-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none w-44 transition-all"
                  [class.border-red-300]="inapteMedicalAttemptedExport && !inapteMedicalName.trim()"
                  [class.border-slate-300]="!inapteMedicalAttemptedExport || !!inapteMedicalName.trim()"
                />
              </div>

              <!-- Alpha du postulant -->
              <div
                class="flex items-center gap-1.5 bg-slate-50 border px-2.5 py-1 rounded-xl shadow-2xs transition-all"
                [class.border-red-400]="inapteMedicalAttemptedExport && !inapteMedicalAlpha.trim()"
                [class.bg-red-50]="inapteMedicalAttemptedExport && !inapteMedicalAlpha.trim()"
                [class.ring-2]="inapteMedicalAttemptedExport && !inapteMedicalAlpha.trim()"
                [class.ring-red-400]="inapteMedicalAttemptedExport && !inapteMedicalAlpha.trim()"
                [class.border-slate-200]="!inapteMedicalAttemptedExport || !!inapteMedicalAlpha.trim()"
              >
                <label class="text-[11px] font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
                  {{ i18n.t('preview.applicantAlpha') }} :
                </label>
                <input
                  type="text"
                  [value]="inapteMedicalAlpha"
                  (input)="inapteMedicalAlphaChange.emit($any($event.target).value)"
                  [placeholder]="i18n.t('preview.applicantAlphaPlaceholder')"
                  class="text-xs border rounded-lg px-2.5 py-0.5 bg-white font-mono font-medium text-slate-800 shadow-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none w-28 uppercase transition-all"
                  [class.border-red-300]="inapteMedicalAttemptedExport && !inapteMedicalAlpha.trim()"
                  [class.border-slate-300]="!inapteMedicalAttemptedExport || !!inapteMedicalAlpha.trim()"
                />
              </div>
            </div>
          }

          <button
            (click)="copyNote.emit()"
            class="text-xs bg-white hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-md shadow-sm border border-slate-300 font-semibold transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            @if (copiedNote) {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              <span class="text-green-700">{{ i18n.t('preview.noteCopied') }}</span>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              <span>{{ i18n.t('preview.copyNote') }}</span>
            }
          </button>

          @if (generatedEmailPlain.trim().length > 0) {
            <button
              (click)="exportToOutlook.emit()"
              class="text-xs text-white px-4 py-1.5 rounded-md shadow-md font-medium transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              [class.bg-slate-800]="!copiedEmail"
              [class.hover:bg-slate-700]="!copiedEmail"
              [class.bg-green-600]="copiedEmail"
            >
              @if (copiedEmail) {
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                {{ i18n.t('preview.copiedOpeningOutlook') }}
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {{ i18n.t('preview.exportToOutlook') }}
              }
            </button>
          }
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
        @if (!hasAnyGdSelection) {
          <div class="p-6 bg-indigo-50/50 border border-indigo-100 rounded-xl text-sm text-indigo-900 flex items-center gap-3 shadow-xs">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-indigo-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ i18n.t('preview.checkGdOptionsPrompt') }}</span>
          </div>
        } @else {
          <!-- Alerte si champs obligatoires inaptitude médicale OMR manquants lors de la tentative d'exportation -->
          @if (selectedEmailBankTemplate === 'inapte_medical_omr' && inapteMedicalAttemptedExport && (!inapteMedicalGender || !inapteMedicalName.trim() || !inapteMedicalAlpha.trim())) {
            <div class="bg-red-50 border-2 border-red-400 rounded-xl p-3.5 shadow-sm flex items-center gap-3 text-red-800 text-xs font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{{ i18n.t('preview.fieldsRequiredPrompt') }}</span>
            </div>
          }

          <!-- Instructions pour le GD (Demande NAV/TAN) -->
          @if (selectedEmailBankTemplate === 'demande_nav_tan') {
            <div class="bg-amber-50 border border-amber-200/90 rounded-xl p-4 shadow-xs">
              <div class="flex items-start gap-3">
                <div class="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="flex-1">
                  <h4 class="font-bold text-amber-900 text-xs uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    {{ i18n.t('preview.gdInstructionsTitle') }}
                  </h4>
                  <ul class="text-xs text-amber-900/90 space-y-1 font-medium list-disc list-inside">
                    <li>{{ i18n.t('preview.navTanInstruction1') }}</li>
                    <li>{{ i18n.t('preview.navTanInstruction2') }}</li>
                  </ul>
                </div>
              </div>
            </div>
          }

          <!-- Instructions pour le GD (Test ESOM) -->
          @if (selectedEmailBankTemplate === 'test_esom_confirmation') {
            <div class="bg-amber-50 border border-amber-200/90 rounded-xl p-4 shadow-xs">
              <div class="flex items-start gap-3">
                <div class="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="flex-1">
                  <h4 class="font-bold text-amber-900 text-xs uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    {{ i18n.t('preview.gdInstructionsTitle') }}
                  </h4>
                  <ul class="text-xs text-amber-900/90 space-y-1 font-medium list-disc list-inside">
                    <li>{{ i18n.t('preview.esomInstruction1') }}</li>
                    <li>{{ i18n.t('preview.esomInstruction2') }}</li>
                  </ul>
                </div>
              </div>
            </div>
          }

          <!-- 1. Note Section (Single unified note) -->
          <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div class="bg-slate-100/80 px-4 py-2.5 border-b border-slate-200 flex justify-between items-center backdrop-blur-sm">
              <div class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 class="font-bold text-slate-700 text-xs uppercase tracking-wider">{{ i18n.t('preview.registryNoteTitle') }}</h3>
              </div>
            </div>
            <div class="p-4 bg-slate-50">
              @if (displayedNote.trim().length > 0) {
                <div
                  class="w-full bg-transparent text-xs font-mono text-slate-600 select-text leading-relaxed whitespace-pre-wrap break-words"
                >{{ displayedNote }}</div>
              } @else {
                <p class="text-xs italic text-slate-400">{{ i18n.t('followUpNote.emptyNoteHint') }}</p>
              }
            </div>
          </div>

          <!-- 2. Email Section (Single unified email) -->
          @if (generatedEmailPlain.trim().length > 0) {
            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
              <div class="bg-slate-100/80 px-4 py-2.5 border-b border-slate-200 flex justify-between items-center backdrop-blur-sm">
                <div class="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <h3 class="font-bold text-slate-700 text-xs uppercase tracking-wider">
                    @if (selectedEmailBankTemplate === 'demande_nav_tan') {
                      {{ i18n.t('preview.emailRecipientCrfcQc') }}
                    } @else if (selectedEmailBankTemplate === 'verification_dossier_cadet') {
                      {{ i18n.t('preview.emailRecipientCadet') }}
                    } @else if (selectedEmailBankTemplate === 'demande_sdpm_conjoint_militaire') {
                      {{ i18n.t('preview.emailRecipientSdpm') }}
                    } @else if (selectedEmailBankTemplate === 'demande_autorisation_cspn') {
                      {{ i18n.t('preview.emailDemandeAutorisationCspn') }}
                    } @else {
                      {{ i18n.t('preview.emailApplicantBilingual') }}
                    }
                  </h3>
                </div>
              </div>
              <div
                class="p-6 bg-white text-xs text-slate-800 leading-relaxed font-sans border-none focus:outline-none"
                [innerHTML]="generatedEmailHtml"
              ></div>
            </div>
          }
        }
      </div>
    </section>
  `,
})
export class GdPreviewPanelComponent {
  public i18n = inject(TranslationService);

  @Input() hasAnyGdSelection = false;
  @Input() showPostulantPapierControls = false;
  @Input() postulantPapierMatricule = '';
  @Input() postulantPapierIncludeQdrogue = false;

  @Input() selectedEmailBankTemplate = '';
  @Input() testEsomRecruitmentCenterCity = '';
  @Input() recruitmentCentersList: RecruitmentCenter[] = [];

  @Input() inapteMedicalAttemptedExport = false;
  @Input() inapteMedicalGender: 'F' | 'M' | '' = '';
  @Input() inapteMedicalName = '';
  @Input() inapteMedicalAlpha = '';

  @Input() copiedNote = false;
  @Input() copiedEmail = false;
  @Input() displayedNote = '';
  @Input() generatedEmailPlain = '';
  @Input() generatedEmailHtml: SafeHtml = '';

  @Output() postulantPapierMatriculeChange = new EventEmitter<string>();
  @Output() togglePostulantPapierQdrogue = new EventEmitter<void>();
  @Output() testEsomRecruitmentCenterCityChange = new EventEmitter<string>();
  @Output() inapteMedicalGenderChange = new EventEmitter<'F' | 'M' | ''>();
  @Output() inapteMedicalNameChange = new EventEmitter<string>();
  @Output() inapteMedicalAlphaChange = new EventEmitter<string>();
  @Output() copyNote = new EventEmitter<void>();
  @Output() exportToOutlook = new EventEmitter<void>();
}
