export const APP_PREVIEW_MODALS_TEMPLATE = `
                                  }
                                </div>
                              }
                            </div>

                            <!-- Plaque IMM -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.plaqueImm') }}</label>
                              <input
                                type="text"
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all font-medium text-slate-800"
                                [placeholder]="i18n.t('offre.plaqueImmPlaceholder')"
                                [value]="notePlaqueImm()"
                                (input)="setNotePlaqueImm($any($event.target).value)"
                              />
                            </div>

                              <!-- Bris de bail -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.brisBail') }}</label>
                              <select
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all cursor-pointer font-medium text-slate-800"
                                [value]="noteBrisBail()"
                                (change)="setNoteBrisBail($any($event.target).value)"
                              >
                                @for (opt of brisBailOptions; track opt) {
                                  <option [value]="opt">{{ getBrisBailLabel(opt) }}</option>
                                }
                              </select>
                            </div>

                            <!-- Entreposage -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.entreposage') }}</label>
                              <select
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all cursor-pointer font-medium text-slate-800"
                                [value]="noteEntreposage()"
                                (change)="setNoteEntreposage($any($event.target).value)"
                              >
                                @for (opt of entreposageOptions; track opt) {
                                  <option [value]="opt">{{ getEntreposageLabel(opt) }}</option>
                                }
                              </select>
                            </div>

                            <!-- Serment / Déclaration -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.sermentDeclaration') }}</label>
                              <select
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all cursor-pointer font-medium text-slate-800"
                                [value]="noteSermentDeclaration()"
                                (change)="setNoteSermentDeclaration($any($event.target).value)"
                              >
                                @for (opt of sermentDeclarationOptions; track opt) {
                                  <option [value]="opt">{{ getSermentDeclarationLabel(opt) }}</option>
                                }
                              </select>
                            </div>

                            <!-- Invité mil -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.inviteMil') }}</label>
                              <select
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all cursor-pointer font-medium text-slate-800"
                                [value]="noteInviteMil()"
                                (change)="setNoteInviteMil($any($event.target).value)"
                              >
                                @for (opt of ouiNonOptions; track opt) {
                                  <option [value]="opt">{{ getOuiNonLabel(opt) }}</option>
                                }
                              </select>
                              @if (noteInviteMil() === 'oui') {
                                <input
                                  type="text"
                                  class="w-full p-2 mt-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all font-medium text-slate-800"
                                  [placeholder]="i18n.t('offre.inviteMilPlaceholder')"
                                  [value]="noteInviteMilTexte()"
                                  (input)="setNoteInviteMilTexte($any($event.target).value)"
                                />
                              }
                            </div>

                            <!-- Svc Mil ant -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.svcMilAnt') }}</label>
                              <select
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all cursor-pointer font-medium text-slate-800"
                                [value]="noteSvcMilAnt()"
                                (change)="setNoteSvcMilAnt($any($event.target).value)"
                              >
                                @for (opt of svcMilAntOptions; track opt) {
                                  <option [value]="opt">{{ getSvcMilAntLabel(opt) }}</option>
                                }
                              </select>
                            </div>

                            <!-- Bénéficiaire -->
                            <div>
                              <label class="block font-semibold text-slate-700 mb-1">{{ i18n.t('offre.beneficiaire') }}</label>
                              <input
                                type="text"
                                class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-slate-50 focus:bg-white transition-all font-medium text-slate-800"
                                [placeholder]="i18n.t('offre.beneficiairePlaceholder')"
                                [value]="noteBeneficiaire()"
                                (input)="setNoteBeneficiaire($any($event.target).value)"
                              />
                            </div>

                            <!-- Date courriel de confirmation -->
                            <div>
                              <app-calendar-picker
                                [label]="i18n.t('offre.dateCourrielConfirmation')"
                                [value]="getEffectiveNoteDateCourrielConfirmation()"
                                [placeholder]="i18n.t('common.selectDate')"
                                (dateSelected)="setNoteDateCourrielConfirmation($event)"
                                (cleared)="setNoteDateCourrielConfirmation('')"
                              ></app-calendar-picker>
                            </div>
                          </div>


                        </div>
                      }
                    </div>
                  } @else if (task.section === "Courriel enrôlement" || task.nameFr.includes("Rappel cérémonie")) {
                    <!-- Rappel cérémonie d'assermentation workspace panel -->
                    <div class="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300">
                      <div class="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between rounded-t-xl">
                        <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          <span>{{ i18n.t('ceremonie.infoTitle', { taskName: i18n.lang() === 'en' ? task.nameEn : task.nameFr }) }}</span>
                        </div>
                      </div>
                      <div class="p-4 bg-white space-y-3 rounded-b-xl">
                        <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                          <div class="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">{{ i18n.t('ceremonie.emailGenTitle') }}</div>
                          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <label class="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100/80 cursor-pointer transition-colors select-none">
                              <input
                                type="checkbox"
                                [checked]="rappelCeremonieChecked()"
                                (change)="toggleRappelCeremonie()"
                                class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                              />
                              <span class="text-xs font-bold text-slate-800">{{ i18n.t('ceremonie.genEmail') }}</span>
                            </label>
                            <label class="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100/80 cursor-pointer transition-colors select-none">
                              <input
                                type="checkbox"
                                [checked]="rappelCeremonieRalliementChecked()"
                                (change)="toggleRappelCeremonieRalliement()"
                                class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                              />
                              <span class="text-xs font-bold text-slate-800">{{ i18n.t('ceremonie.instructionRalliement') }}</span>
                            </label>
                          </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div>
                            <app-calendar-picker
                              [label]="i18n.t('ceremonie.date')"
                              [value]="rappelCeremonieDate()"
                              [placeholder]="i18n.t('common.selectDate')"
                              (dateSelected)="onRappelCeremonieDateSelected($event)"
                              (cleared)="onRappelCeremonieDateSelected('')"
                            ></app-calendar-picker>
                          </div>

                          <div class="flex items-center gap-2">
                            <div class="w-1/2">
                              <label class="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{{ i18n.t('ceremonie.heurePostulant') }}</span>
                              </label>
                              <select
                                class="w-full p-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer shadow-xs"
                                [value]="rappelCeremonieHeurePostulant()"
                                (change)="onRappelCeremonieHeurePostulantChange($any($event.target).value)"
                              >
                                @for (h of enrolmentHoursList; track h) {
                                  <option [value]="h" [selected]="h === rappelCeremonieHeurePostulant()">{{ h }}</option>
                                }
                              </select>
                            </div>
                            <div class="w-1/2">
                              <label class="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <span>{{ i18n.t('ceremonie.heureInvites') }}</span>
                              </label>
                              <select
                                class="w-full p-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer shadow-xs"
                                [value]="rappelCeremonieHeureInvites()"
                                (change)="onRappelCeremonieHeureInvitesChange($any($event.target).value)"
                              >
                                @for (h of enrolmentHoursList; track h) {
                                  <option [value]="h" [selected]="h === rappelCeremonieHeureInvites()">{{ h }}</option>
                                }
                              </select>
                            </div>
                          </div>

                          <div class="md:col-span-2">
                            <label class="block font-semibold text-slate-700 mb-1 text-xs">{{ i18n.t('ceremonie.centreRecrutement') }}</label>
                            <select
                              class="w-full p-2 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-slate-500 focus:outline-none bg-slate-50 focus:bg-white transition-all cursor-pointer font-medium text-slate-800"
                              [value]="rappelCeremonieLieu()"
                              (change)="onRappelCeremonieLieuChange($any($event.target).value)"
                            >
                              @for (center of recruitmentCentersList; track center.city) {
                                <option [value]="center.city" [selected]="center.city === rappelCeremonieLieu()">{{ center.city }} : {{ center.name }}</option>
                              }
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  } @else if (task.nameFr.includes("Documents Supplémentaires")) {
                    <!-- Header Banner for Dossier Jobs -->
                    <div class="mb-4 p-3 bg-blue-50/80 border border-blue-200 rounded-xl flex items-center justify-between text-xs text-blue-900 shadow-sm">
                      <div class="flex items-center gap-2.5">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                          <span class="font-bold">{{ i18n.t('taskWorkspace.jobsInFile') }}</span>
                          <span class="ml-1 font-medium">{{ i18n.lang() === 'en' ? getDossierJobsSummaryTextEn() : getDossierJobsSummaryTextFr() }}</span>
                        </div>
                      </div>
                    </div>

                    <!-- DOCUMENTS SUPPLÉMENTAIRES SELON LES TÂCHES (Toujours visible) -->
                    @if (hasVisibleTaskBasedDocs(task)) {
                      <div class="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300">
                        <div class="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between rounded-t-xl">
                          <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <span>{{ i18n.t('taskWorkspace.additionalDocsSituation') }}</span>
                          </div>
                        </div>

                        <div class="p-3 bg-white space-y-1 rounded-b-xl">
                          @for (doc of task.documents; track doc.nameFr) {
                            @if (isTaskBasedAdditionalDoc(doc) && shouldShowDoc(task, doc)) {
                              @for (reason of doc.reasons; track reason.id) {
                                @if (shouldShowReason(task, doc, reason)) {
                                  <label
                                    class="flex items-start gap-3 p-2.5 rounded-lg cursor-pointer transition-all select-none border border-transparent hover:bg-slate-50"
                                    [class.bg-blue-50]="isReasonSelected(doc, reason)"
                                    [class.border-blue-100]="isReasonSelected(doc, reason)"
                                  >
                                    <div class="relative flex items-center mt-0.5">
                                      <input
                                        type="checkbox"
                                        class="peer h-4 w-4 appearance-none rounded border-2 border-slate-300 bg-white checked:bg-blue-600 checked:border-blue-600 focus:outline-none transition-all"
                                        [checked]="isReasonSelected(doc, reason)"
                                        (change)="toggleReason(task, doc, reason)"
                                      />
                                      <svg
                                        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                      >
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                      </svg>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                      <span
                                        class="text-xs text-slate-700 leading-snug block transition-colors"
                                        [class.font-semibold]="isReasonSelected(doc, reason)"
                                        [class.text-blue-900]="isReasonSelected(doc, reason)"
                                      >
                                        <strong class="font-bold text-slate-800">{{ i18n.lang() === 'en' ? doc.nameEn : doc.nameFr }} :</strong> {{ i18n.lang() === 'en' ? (reason.labelEn || reason.labelFr) : reason.labelFr }}
                                      </span>
                                    </div>
                                  </label>
                                }
                              }
                            }
                          }
                        </div>
                      </div>
                    }

                    <!-- ÉTUDES SUBVENTIONNÉES (Toujours visible) -->
                    @if (hasVisibleSubsidizedDocs(task)) {
                      <div class="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300">
                        <div class="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between rounded-t-xl">
                          <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                            <span>{{ i18n.t('taskWorkspace.subsidizedStudies') }}</span>
                          </div>
                        </div>

                        <div class="p-3 bg-white space-y-1 rounded-b-xl">
                          @for (doc of task.documents; track doc.nameFr) {
                            @if (isSubsidizedDoc(doc) && shouldShowDoc(task, doc)) {
                              @for (reason of doc.reasons; track reason.id) {
                                @if (shouldShowReason(task, doc, reason)) {
                                  <label
                                    class="flex items-start gap-3 p-2.5 rounded-lg cursor-pointer transition-all select-none border border-transparent hover:bg-slate-50"
                                    [class.bg-blue-50]="isReasonSelected(doc, reason)"
                                    [class.border-blue-100]="isReasonSelected(doc, reason)"
                                  >
                                    <div class="relative flex items-center mt-0.5">
                                      <input
                                        type="checkbox"
                                        class="peer h-4 w-4 appearance-none rounded border-2 border-slate-300 bg-white checked:bg-blue-600 checked:border-blue-600 focus:outline-none transition-all"
                                        [checked]="isReasonSelected(doc, reason)"
                                        (change)="toggleReason(task, doc, reason)"
                                      />
                                      <svg
                                        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                      >
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                      </svg>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                      <span
                                        class="text-xs text-slate-700 leading-snug block transition-colors"
                                        [class.font-semibold]="isReasonSelected(doc, reason)"
                                        [class.text-blue-900]="isReasonSelected(doc, reason)"
                                      >
                                        <strong class="font-bold text-slate-800">{{ i18n.lang() === 'en' ? doc.nameEn : doc.nameFr }} :</strong> {{ i18n.lang() === 'en' ? (reason.labelEn || reason.labelFr) : reason.labelFr }}
                                      </span>
                                    </div>
                                  </label>
                                }
                              }
                            }
                          }
                        </div>
                      </div>
                    }

                    <!-- DOCUMENTS SUPPLÉMENTAIRES SELON LES MÉTIERS -->
                    @if (hasVisibleAdditionalDocs(task)) {
                      <div class="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300">
                        <div class="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between rounded-t-xl">
                          <div class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>{{ i18n.t('taskWorkspace.additionalDocsJobs') }}</span>
                          </div>

                          <button
                            (click)="toggleAdditionalJobDocsCompliant(task)"
                            class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
                            [class.bg-green-100]="isAdditionalJobDocsCompliant(task)"
                            [class.border-green-300]="isAdditionalJobDocsCompliant(task)"
                            [class.text-green-800]="isAdditionalJobDocsCompliant(task)"
                            [class.bg-white]="!isAdditionalJobDocsCompliant(task)"
                            [class.text-slate-500]="!isAdditionalJobDocsCompliant(task)"
                            [class.hover:bg-slate-100]="!isAdditionalJobDocsCompliant(task)"
                            [class.border-slate-300]="!isAdditionalJobDocsCompliant(task)"
                          >
                            {{ i18n.t('taskWorkspace.compliantStatus') }}
                          </button>
                        </div>

                        <div class="p-3 bg-white space-y-3 rounded-b-xl">
                          @for (job of getDossierJobObjects(); track job.id) {
                            @if (hasJobAdditionalDocs(task, job)) {
                              <div class="space-y-1 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200/80">
                                <div class="text-xs font-bold text-slate-800 pb-1.5 px-0.5 flex items-center gap-2 border-b border-slate-200/80 mb-1.5">
                                  <span class="inline-block w-2 h-2 rounded-full bg-blue-600"></span>
                                  <span>{{ i18n.t('taskWorkspace.forTrade', { trade: jobService.getJobDisplayLabel(job, i18n.lang()) }) }}</span>
                                </div>
                                @for (doc of task.documents; track doc.nameFr) {
                                  @if (!isSubsidizedDoc(doc) && !isTaskBasedAdditionalDoc(doc) && isAdditionalDocRequiredForJob(doc.nameFr, job.id) && shouldShowDoc(task, doc)) {
                                    @for (reason of doc.reasons; track reason.id) {
                                      @if (shouldShowReason(task, doc, reason)) {
                                        <label
                                          class="flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all select-none border border-transparent hover:bg-white bg-white/70 shadow-2xs"
                                          [class.bg-blue-50]="isJobReasonSelected(job, doc, reason)"
                                          [class.border-blue-200]="isJobReasonSelected(job, doc, reason)"
                                        >
                                          <div class="relative flex items-center mt-0.5">
                                            <input
                                              type="checkbox"
                                              class="peer h-4 w-4 appearance-none rounded border-2 border-slate-300 bg-white checked:bg-blue-600 checked:border-blue-600 focus:outline-none transition-all"
                                              [checked]="isJobReasonSelected(job, doc, reason)"
                                              (change)="toggleJobReason(task, job, doc, reason)"
                                            />
                                            <svg
                                              class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                              xmlns="http://www.w3.org/2000/svg"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="3"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                            >
                                              <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                          </div>
                                          <div class="flex-1 min-w-0">
                                            <span
                                              class="text-xs text-slate-700 leading-snug block transition-colors"
                                              [class.font-semibold]="isJobReasonSelected(job, doc, reason)"
                                              [class.text-blue-900]="isJobReasonSelected(job, doc, reason)"
                                            >
                                              <strong class="font-bold text-slate-800">{{ i18n.lang() === 'en' ? doc.nameEn : doc.nameFr }} :</strong> {{ getJobSpecificDocText(job.id, doc.nameFr, i18n.lang() === 'fr') }}
                                            </span>
                                          </div>
                                        </label>
                                      }
                                    }
                                  }
                                }
                              </div>
                            }
                          }
                        </div>
                      </div>
                    }
                  } @else {
                    @if (task.documents.length === 0) {
                      <div class="p-8 text-center text-slate-500 bg-white rounded-xl border border-slate-200 shadow-xs my-4">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-slate-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p class="font-semibold text-sm text-slate-700">{{ i18n.t('taskWorkspace.noDocsForTask') }}</p>
                        <p class="text-xs text-slate-400 mt-1">{{ i18n.t('taskWorkspace.noDocsForTaskDesc') }}</p>
                      </div>
                    }
                    @for (
                      doc of task.documents;
                      track doc.nameFr;
                      let isLastDoc = $last
                    ) {
                    <!-- Check dynamic visibility logic -->
                    @if (shouldShowDoc(task, doc)) {
                      <div
                        class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300"
                      >
                        <!-- Header: Name + Button side-by-side -->
                        <div
                          class="p-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center gap-3"
                        >
                          <div class="flex-1 min-w-0">
                            <!-- Conditional Document Name Display -->
                            <div
                              class="font-bold text-slate-700 text-sm leading-snug"
                            >
                              @if (
                                stage() === "minor-check" &&
                                doc.nameFr === "Certificat de naissance"
                              ) {
                                {{ i18n.t('taskWorkspace.birthCertLong') }}
                              } @else {
                                {{ i18n.lang() === 'en' ? doc.nameEn : doc.nameFr }}
                              }
                            </div>
                            <div
                              class="text-[10px] text-slate-500 leading-tight truncate"
                            >
                              {{ i18n.lang() === 'en' ? doc.nameFr : doc.nameEn }}
                            </div>
                          </div>

                          <!-- Compact Conforme Button -->
                          @if (!isLastDoc) {
                            <button
                              (click)="toggleCompliant(task, doc)"
                              class="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-sm active:scale-95 whitespace-nowrap"
                              [class.bg-green-100]="isCompliant(task, doc)"
                              [class.border-green-300]="isCompliant(task, doc)"
                              [class.text-green-800]="isCompliant(task, doc)"
                              [class.bg-white]="!isCompliant(task, doc)"
                              [class.text-slate-500]="!isCompliant(task, doc)"
                              [class.hover:bg-slate-100]="
                                !isCompliant(task, doc)
                              "
                              [class.border-slate-300]="!isCompliant(task, doc)"
                            >
                              {{ i18n.t('taskWorkspace.compliantStatus') }}
                            </button>
                          }
                        </div>

                        <!-- Rejection Reasons List -->
                        <div class="p-3 bg-white space-y-1">
                          @if (hasNormalReasons(doc)) {
                            <div
                              class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1"
                            >
                              {{ i18n.t('taskWorkspace.rejectionReasonsTitle') }}
                            </div>
                            @for (reason of doc.reasons; track reason.id) {
                              @if (
                                shouldShowReason(task, doc, reason) &&
                                !reason.isConfirmation &&
                                !reason.isAdditionalDoc
                              ) {
                                <label
                                  class="flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all select-none border border-transparent hover:bg-slate-50"
                                  [class.bg-red-50]="
                                    isReasonSelected(doc, reason)
                                  "
                                  [class.border-red-100]="
                                    isReasonSelected(doc, reason)
                                  "
                                >
                                  <div
                                    class="relative flex items-center mt-0.5"
                                  >
                                    <input
                                      type="checkbox"
                                      class="peer h-4 w-4 appearance-none rounded border-2 border-slate-300 bg-white checked:bg-slate-800 checked:border-slate-800 focus:outline-none transition-all"
                                      [checked]="isReasonSelected(doc, reason)"
                                      (change)="toggleReason(task, doc, reason)"
                                    />
                                    <svg
                                      class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      stroke-width="3"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    >
                                      <polyline
                                        points="20 6 9 17 4 12"
                                      ></polyline>
                                    </svg>
                                  </div>
                                  <span
                                    class="text-xs text-slate-600 leading-snug pt-0.5 transition-colors flex-1 flex items-center justify-between gap-2"
                                    [class.font-semibold]="
                                      isReasonSelected(doc, reason)
                                    "
                                    [class.text-slate-800]="
                                      isReasonSelected(doc, reason)
                                    "
                                  >
                                    <span>{{ i18n.lang() === 'en' ? (reason.labelEn || reason.labelFr) : reason.labelFr }}</span>
                                    @if (reason.subReasons && reason.subReasons.length > 0) {
                                      <span class="text-[10px] font-medium text-slate-400">
                                        ({{ i18n.t('taskWorkspace.subReasonsPartsHint') }})
                                      </span>
                                    }
                                  </span>
                                </label>
                                @if (reason.subReasons && reason.subReasons.length > 0 && isReasonSelected(doc, reason)) {
                                  <div class="ml-7 mt-1 mb-2 pl-3 border-l-2 border-red-200">
                                    <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                      {{ i18n.t('taskWorkspace.subReasonsMissingPartsTitle') }}
                                    </div>
                                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                      @for (subReason of reason.subReasons; track subReason.id) {
                                        <label
                                          class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer transition-all select-none border text-xs"
                                          [class.bg-red-50]="isReasonSelected(doc, subReason)"
                                          [class.border-red-200]="isReasonSelected(doc, subReason)"
                                          [class.text-red-900]="isReasonSelected(doc, subReason)"
                                          [class.font-semibold]="isReasonSelected(doc, subReason)"
                                          [class.bg-slate-50]="!isReasonSelected(doc, subReason)"
                                          [class.border-slate-200]="!isReasonSelected(doc, subReason)"
                                          [class.text-slate-600]="!isReasonSelected(doc, subReason)"
                                          [class.hover:bg-slate-100]="!isReasonSelected(doc, subReason)"
                                        >
                                          <input
                                            type="checkbox"
                                            class="h-3.5 w-3.5 rounded border-slate-300 text-slate-800 focus:ring-0 accent-slate-800 cursor-pointer"
                                            [checked]="isReasonSelected(doc, subReason)"
                                            (change)="toggleReason(task, doc, subReason, reason)"
                                          />
                                          <span>{{ i18n.lang() === 'en' ? (subReason.labelEn || subReason.labelFr) : subReason.labelFr }}</span>
                                        </label>
                                      }
                                    </div>
                                  </div>
                                }
                                @if (reason.hasCustomReasonInput && isReasonSelected(doc, reason)) {
                                  <div class="ml-7 mt-1 mb-2 pl-3 border-l-2 border-red-200">
                                    <label class="block text-[11px] font-semibold text-slate-600 mb-1.5">
                                      {{ i18n.t('taskWorkspace.customReasonLabel') }}
                                    </label>
                                    <textarea
                                      rows="2"
                                      class="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-red-300 focus:outline-none focus:ring-2 focus:ring-red-100 transition-all"
                                      [value]="getCustomReasonNote(doc, reason)"
                                      [placeholder]="i18n.t('taskWorkspace.customReasonPlaceholder')"
                                      (input)="setCustomReasonNote(doc, reason, $any($event.target).value)"
                                    ></textarea>
                                  </div>
                                }
                              }
                            }
                          }

                          @if (hasAdditionalDocReasons(doc)) {
                            <div
                              class="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2 ml-1 mt-4"
                            >
                              {{ i18n.t('taskWorkspace.additionalDocsTitle') }}
                            </div>
                            @for (reason of doc.reasons; track reason.id) {
                              @if (
                                shouldShowReason(task, doc, reason) &&
                                reason.isAdditionalDoc
                              ) {
                                <label
                                  class="flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all select-none border border-transparent hover:bg-slate-50"
                                  [class.bg-blue-50]="
                                    isReasonSelected(doc, reason)
                                  "
                                  [class.border-blue-100]="
                                    isReasonSelected(doc, reason)
                                  "
                                >
                                  <div
                                    class="relative flex items-center mt-0.5"
                                  >
                                    <input
                                      type="checkbox"
                                      class="peer h-4 w-4 appearance-none rounded border-2 border-slate-300 bg-white checked:bg-blue-600 checked:border-blue-600 focus:outline-none transition-all"
                                      [checked]="isReasonSelected(doc, reason)"
                                      (change)="toggleReason(task, doc, reason)"
                                    />
                                    <svg
                                      class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      stroke-width="3"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    >
                                      <polyline
                                        points="20 6 9 17 4 12"
                                      ></polyline>
                                    </svg>
                                  </div>
                                  <span
                                    class="text-xs text-slate-600 leading-snug pt-0.5 transition-colors"
                                    [class.font-semibold]="
                                      isReasonSelected(doc, reason)
                                    "
                                    [class.text-slate-800]="
                                      isReasonSelected(doc, reason)
                                    "
                                    >{{ i18n.lang() === 'en' ? (reason.labelEn || reason.labelFr) : reason.labelFr }}</span
                                  >
                                </label>
                              }
                            }
                          }
                        </div>
                      </div>
                    }
                  }
                }
                </div>
              } @else {
                <div
                  class="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center opacity-60"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-16 w-16 mb-4 text-slate-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.5"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  <p class="text-sm font-medium">{{ i18n.t('taskWorkspace.selectOptionToView') }}</p>
                </div>
              }
            </div>
          </section>
        </div>

        <!-- BOTTOM ROW: Panel 3 Recruteur (Email & Note) -->
        @if (
          selectedRole() !== 'gestionnaire' && (
            hasSelectedRejections() ||
            forceGeneralReminder() ||
            selectedEmailBankTemplate() !== '' ||
            allTasksCompliant() ||
            offreNormaleChecked() ||
            offreEtudesSubventionneesChecked()
          )
        ) {
          <app-recruiter-preview-panel
            [allTasksCompliant]="allTasksCompliant()"
            [isPforCompliant]="isPforCompliant()"
            [showPostulantPapierControls]="portalOfflineMode && aorService.selectedAor() === 'quebec' && selectedEmailBankTemplate() === 'postulant_papier'"
            [postulantPapierMatricule]="postulantPapierMatricule()"
            [postulantPapierIncludeQdrogue]="postulantPapierIncludeQdrogue()"
            [copiedNote]="copiedNote()"
            [copiedEmail]="copiedEmail()"
            [copiedEmailCaf101]="copiedEmailCaf101()"
            [copiedEmailLienPa]="copiedEmailLienPa()"
            [sgtInstructions]="isPforCompliant() ? sgtPforInstructions : sgtStandardInstructions"
            [sgtCheckedIds]="sgtCheckedInstructions()"
            [hasMergedReoNote]="!!(sharedState.includeLinkedEmail() && sharedState.reoMergedNote())"
            [hasMergedReoEmail]="!!(sharedState.includeLinkedEmail() && sharedState.reoMergedEmailHtml())"
            [displayedNote]="displayedNote()"
            [generatedEmailHtml]="generatedEmailHtml()"
            [generatedPforCaf101EmailHtml]="generatedPforCaf101EmailHtml()"
            [generatedPforLienPaEmailHtml]="generatedPforLienPaEmailHtml()"
            (postulantPapierMatriculeChange)="postulantPapierMatricule.set($event)"
            (togglePostulantPapierQdrogue)="togglePostulantPapierQdrogue()"
            (copyNote)="copyNote()"
            (exportToOutlook)="exportToOutlook()"
            (exportToOutlookCaf101)="exportToOutlookCaf101()"
            (exportToOutlookLienPa)="exportToOutlookLienPa()"
            (toggleSgtInstruction)="toggleSgtInstruction($event)"
            (toggleAllSgtInstructions)="toggleAllSgtInstructions($event)"
          />
        }

        <!-- BOTTOM ROW: Panel 3 GD (Courriel & Note - Volet GD) -->
        @if (
          selectedRole() === 'gestionnaire' && (
            isMedicalEvaluationActive() ||
            hasAnyGdSelection()
          )
        ) {
          <app-gd-preview-panel
            [hasAnyGdSelection]="hasAnyGdSelection()"
            [showPostulantPapierControls]="portalOfflineMode && aorService.selectedAor() === 'quebec' && selectedEmailBankTemplate() === 'postulant_papier'"
            [postulantPapierMatricule]="postulantPapierMatricule()"
            [postulantPapierIncludeQdrogue]="postulantPapierIncludeQdrogue()"
            [selectedEmailBankTemplate]="selectedEmailBankTemplate()"
            [testEsomRecruitmentCenterCity]="testEsomRecruitmentCenterCity()"
            [recruitmentCentersList]="recruitmentCentersList"
            [inapteMedicalAttemptedExport]="inapteMedicalAttemptedExport()"
            [inapteMedicalGender]="inapteMedicalGender()"
            [inapteMedicalName]="inapteMedicalName()"
            [inapteMedicalAlpha]="inapteMedicalAlpha()"
            [copiedNote]="copiedNote()"
            [copiedEmail]="copiedEmail()"
            [displayedNote]="displayedNote()"
            [generatedEmailPlain]="generatedEmailPlain()"
            [generatedEmailHtml]="generatedEmailHtml()"
            (postulantPapierMatriculeChange)="postulantPapierMatricule.set($event)"
            (togglePostulantPapierQdrogue)="togglePostulantPapierQdrogue()"
            (testEsomRecruitmentCenterCityChange)="testEsomRecruitmentCenterCity.set($event)"
            (inapteMedicalGenderChange)="setInapteMedicalGender($event)"
            (inapteMedicalNameChange)="setInapteMedicalName($event)"
            (inapteMedicalAlphaChange)="setInapteMedicalAlpha($event)"
            (copyNote)="copyNote()"
            (exportToOutlook)="exportToOutlook()"
          />
        }
      </div>
    }
  }

    <!-- Job Search Modal (always rendered, hidden when not shown) -->
    <app-job-search-modal
      [class.hidden]="!showJobSearch()"
      [showReorientationTab]="true"
      (closeModal)="showJobSearch.set(false)"
    ></app-job-search-modal>
    }
`;
