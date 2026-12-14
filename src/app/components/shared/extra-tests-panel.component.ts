import { Component, Input, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SharedStateService } from "../../../services/shared-state.service";
import { ReorientationCriteriaService } from "../../../services/reorientation-criteria.service";
import { TranslationService } from "../../i18n";

@Component({
  selector: "app-extra-tests-panel",
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (hasAnyExtraTest()) {
      <div [class]="marginClass + ' p-3 bg-indigo-50/80 border border-indigo-200 rounded-xl space-y-2.5'">
        <div class="flex items-center justify-between pb-1.5 border-b border-indigo-100">
          <div class="flex items-center gap-2">
            <span class="p-0.5 px-1.5 rounded bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
              Test
            </span>
            <h4 class="text-xs font-bold text-indigo-950 uppercase tracking-wide">
              {{ i18n.t('scolExp.testSupplementaire') }}
            </h4>
          </div>
          <span class="text-[11px] text-indigo-700 font-medium">
            {{ i18n.t('scolExp.cocherReussi') }}
          </span>
        </div>

        <div class="space-y-2">
          <!-- Test ECE (00203) -->
          @if (hasEceJob()) {
            <div class="p-2.5 bg-white border border-indigo-100 rounded-lg shadow-2xs">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <label class="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    [checked]="testEcePassed()"
                    (change)="onEceMainToggle($any($event.target).checked)"
                    class="mt-0.5 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold text-slate-800">ECE</span>
                      <span
                        class="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                        [class.bg-emerald-100]="testEcePassed()"
                        [class.text-emerald-800]="testEcePassed()"
                        [class.bg-amber-100]="testEceNotCompleted()"
                        [class.text-amber-800]="testEceNotCompleted()"
                        [class.bg-slate-100]="!testEcePassed() && !testEceNotCompleted()"
                        [class.text-slate-600]="!testEcePassed() && !testEceNotCompleted()"
                      >
                        {{ testEcePassed() ? i18n.t('scolExp.reussiAdmissible') : (testEceNotCompleted() ? i18n.t('scolExp.pasEncoreCompleteInadmissible') : i18n.t('scolExp.nonCocheInadmissible')) }}
                      </span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5">
                      {{ i18n.t('scolExp.eceDesc') }}
                    </p>
                  </div>
                </label>

                <label class="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50/90 border border-amber-200 rounded-md cursor-pointer hover:bg-amber-100/80 select-none transition-colors">
                  <input
                    type="checkbox"
                    [checked]="testEceNotCompleted()"
                    (change)="onEceNotCompletedToggle($any($event.target).checked)"
                    class="w-3.5 h-3.5 text-amber-600 border-amber-300 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span class="text-xs font-medium text-amber-900">{{ i18n.t('scolExp.pasEncoreComplete') }}</span>
                </label>
              </div>
            </div>
          }

          <!-- Test ESOM (00207) -->
          @if (hasEsomJob()) {
            <div class="p-2.5 bg-white border border-indigo-100 rounded-lg shadow-2xs">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <label class="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    [checked]="testEsomPassed()"
                    (change)="onEsomMainToggle($any($event.target).checked)"
                    class="mt-0.5 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold text-slate-800">ESOM</span>
                      <span
                        class="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                        [class.bg-emerald-100]="testEsomPassed()"
                        [class.text-emerald-800]="testEsomPassed()"
                        [class.bg-amber-100]="testEsomNotCompleted()"
                        [class.text-amber-800]="testEsomNotCompleted()"
                        [class.bg-slate-100]="!testEsomPassed() && !testEsomNotCompleted()"
                        [class.text-slate-600]="!testEsomPassed() && !testEsomNotCompleted()"
                      >
                        {{ testEsomPassed() ? i18n.t('scolExp.reussiAdmissible') : (testEsomNotCompleted() ? i18n.t('scolExp.pasEncoreCompleteInadmissible') : i18n.t('scolExp.nonCocheInadmissible')) }}
                      </span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5">
                      {{ i18n.t('scolExp.esomDesc') }}
                    </p>
                  </div>
                </label>

                <label class="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50/90 border border-amber-200 rounded-md cursor-pointer hover:bg-amber-100/80 select-none transition-colors">
                  <input
                    type="checkbox"
                    [checked]="testEsomNotCompleted()"
                    (change)="onEsomNotCompletedToggle($any($event.target).checked)"
                    class="w-3.5 h-3.5 text-amber-600 border-amber-300 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span class="text-xs font-medium text-amber-900">{{ i18n.t('scolExp.pasEncoreComplete') }}</span>
                </label>
              </div>
            </div>
          }

          <!-- Test CEOPM (00214) -->
          @if (hasCeopmJob()) {
            <div class="p-2.5 bg-white border border-indigo-100 rounded-lg shadow-2xs">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <label class="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    [checked]="testCeopmPassed()"
                    (change)="onCeopmMainToggle($any($event.target).checked)"
                    class="mt-0.5 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold text-slate-800">CEOPM</span>
                      <span
                        class="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                        [class.bg-emerald-100]="testCeopmPassed()"
                        [class.text-emerald-800]="testCeopmPassed()"
                        [class.bg-amber-100]="testCeopmNotCompleted()"
                        [class.text-amber-800]="testCeopmNotCompleted()"
                        [class.bg-slate-100]="!testCeopmPassed() && !testCeopmNotCompleted()"
                        [class.text-slate-600]="!testCeopmPassed() && !testCeopmNotCompleted()"
                      >
                        {{ testCeopmPassed() ? i18n.t('scolExp.reussiAdmissible') : (testCeopmNotCompleted() ? i18n.t('scolExp.pasEncoreCompleteInadmissible') : i18n.t('scolExp.nonCocheInadmissible')) }}
                      </span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5">
                      {{ i18n.t('scolExp.ceopmDesc') }}
                    </p>
                  </div>
                </label>

                <label class="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50/90 border border-amber-200 rounded-md cursor-pointer hover:bg-amber-100/80 select-none transition-colors">
                  <input
                    type="checkbox"
                    [checked]="testCeopmNotCompleted()"
                    (change)="onCeopmNotCompletedToggle($any($event.target).checked)"
                    class="w-3.5 h-3.5 text-amber-600 border-amber-300 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span class="text-xs font-medium text-amber-900">{{ i18n.t('scolExp.pasEncoreComplete') }}</span>
                </label>
              </div>
            </div>
          }

          <!-- Test CSPN (00182, 00183, 00184) -->
          @if (hasCspnJob()) {
            <div class="p-2.5 bg-white border border-indigo-100 rounded-lg shadow-2xs space-y-2">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <label class="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    [checked]="testCspnPassed()"
                    (change)="onCspnMainToggle($any($event.target).checked)"
                    class="mt-0.5 w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold text-slate-800">CSPN</span>
                      <span
                        class="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                        [class.bg-emerald-100]="testCspnPassed()"
                        [class.text-emerald-800]="testCspnPassed()"
                        [class.bg-amber-100]="testCspnNotCompleted()"
                        [class.text-amber-800]="testCspnNotCompleted()"
                        [class.bg-slate-100]="!testCspnPassed() && !testCspnNotCompleted()"
                        [class.text-slate-600]="!testCspnPassed() && !testCspnNotCompleted()"
                      >
                        {{ testCspnPassed() ? i18n.t('scolExp.testReussi') : (testCspnNotCompleted() ? i18n.t('scolExp.pasEncoreCompleteInadmissible') : i18n.t('scolExp.nonCocheInadmissible')) }}
                      </span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-0.5">
                      {{ i18n.t('scolExp.cspnDesc') }}
                    </p>
                  </div>
                </label>

                <label class="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50/90 border border-amber-200 rounded-md cursor-pointer hover:bg-amber-100/80 select-none transition-colors">
                  <input
                    type="checkbox"
                    [checked]="testCspnNotCompleted()"
                    (change)="onCspnNotCompletedToggle($any($event.target).checked)"
                    class="w-3.5 h-3.5 text-amber-600 border-amber-300 rounded focus:ring-amber-500 cursor-pointer"
                  />
                  <span class="text-xs font-medium text-amber-900">{{ i18n.t('scolExp.pasEncoreComplete') }}</span>
                </label>
              </div>

              @if (testCspnPassed()) {
                <div class="mt-2 pl-6 pt-2 border-t border-slate-100 space-y-1.5">
                  <p class="text-[11px] font-semibold text-slate-700 mb-1">
                    {{ i18n.t('scolExp.metiersTestReussi') }}
                  </p>
                  <div class="grid grid-cols-1 gap-1.5">
                    <label class="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-50 cursor-pointer border border-slate-100 select-none">
                      <input
                        type="checkbox"
                        [checked]="testCspn00182Passed()"
                        (change)="testCspn00182Passed.set($any($event.target).checked)"
                        class="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                      <span class="text-xs text-slate-800">
                        <span class="font-bold text-indigo-700">00182</span> - {{ i18n.t('scolExp.combatSystems') }}
                      </span>
                    </label>

                    <label class="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-50 cursor-pointer border border-slate-100 select-none">
                      <input
                        type="checkbox"
                        [checked]="testCspn00183Passed()"
                        (change)="testCspn00183Passed.set($any($event.target).checked)"
                        class="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                      <span class="text-xs text-slate-800">
                        <span class="font-bold text-indigo-700">00183</span> - {{ i18n.t('scolExp.pilot') }}
                      </span>
                    </label>

                    <label class="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-50 cursor-pointer border border-slate-100 select-none">
                      <input
                        type="checkbox"
                        [checked]="testCspn00184Passed()"
                        (change)="testCspn00184Passed.set($any($event.target).checked)"
                        class="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                      />
                      <span class="text-xs text-slate-800">
                        <span class="font-bold text-indigo-700">00184</span> - {{ i18n.t('scolExp.aerospaceControl') }}
                      </span>
                    </label>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class ExtraTestsPanelComponent {
  @Input() marginClass = "mb-4";

  sharedState = inject(SharedStateService);
  criteriaService = inject(ReorientationCriteriaService);
  i18n = inject(TranslationService);

  hasEceJob = this.criteriaService.hasEceJob;
  hasEsomJob = this.criteriaService.hasEsomJob;
  hasCeopmJob = this.criteriaService.hasCeopmJob;
  hasCspnJob = this.criteriaService.hasCspnJob;
  hasAnyExtraTest = this.criteriaService.hasAnyExtraTest;

  testEcePassed = this.sharedState.testEcePassed;
  testEceNotCompleted = this.sharedState.testEceNotCompleted;
  testEsomPassed = this.sharedState.testEsomPassed;
  testEsomNotCompleted = this.sharedState.testEsomNotCompleted;
  testCeopmPassed = this.sharedState.testCeopmPassed;
  testCeopmNotCompleted = this.sharedState.testCeopmNotCompleted;
  testCspnPassed = this.sharedState.testCspnPassed;
  testCspnNotCompleted = this.sharedState.testCspnNotCompleted;
  testCspn00182Passed = this.sharedState.testCspn00182Passed;
  testCspn00183Passed = this.sharedState.testCspn00183Passed;
  testCspn00184Passed = this.sharedState.testCspn00184Passed;

  onEceMainToggle(checked: boolean) {
    this.testEcePassed.set(checked);
    if (checked) {
      this.testEceNotCompleted.set(false);
    }
  }

  onEceNotCompletedToggle(checked: boolean) {
    this.testEceNotCompleted.set(checked);
    if (checked) {
      this.testEcePassed.set(false);
    }
  }

  onEsomMainToggle(checked: boolean) {
    this.testEsomPassed.set(checked);
    if (checked) {
      this.testEsomNotCompleted.set(false);
    }
  }

  onEsomNotCompletedToggle(checked: boolean) {
    this.testEsomNotCompleted.set(checked);
    if (checked) {
      this.testEsomPassed.set(false);
    }
  }

  onCeopmMainToggle(checked: boolean) {
    this.testCeopmPassed.set(checked);
    if (checked) {
      this.testCeopmNotCompleted.set(false);
    }
  }

  onCeopmNotCompletedToggle(checked: boolean) {
    this.testCeopmNotCompleted.set(checked);
    if (checked) {
      this.testCeopmPassed.set(false);
    }
  }

  onCspnMainToggle(checked: boolean) {
    this.testCspnPassed.set(checked);
    if (checked) {
      this.testCspnNotCompleted.set(false);
    } else {
      this.testCspn00182Passed.set(false);
      this.testCspn00183Passed.set(false);
      this.testCspn00184Passed.set(false);
    }
  }

  onCspnNotCompletedToggle(checked: boolean) {
    this.testCspnNotCompleted.set(checked);
    if (checked) {
      this.testCspnPassed.set(false);
      this.testCspn00182Passed.set(false);
      this.testCspn00183Passed.set(false);
      this.testCspn00184Passed.set(false);
    }
  }
}
