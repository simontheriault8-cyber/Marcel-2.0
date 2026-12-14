import { Component, inject, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ReorientationCriteriaService } from "../../services/reorientation-criteria.service";
import { SharedStateService } from "../../services/shared-state.service";
import { AdminAuthService } from "../../services/admin-auth.service";
import { TranslationService } from "../i18n";
import { ManualCriterion } from "../data/reorientation-criteria.data";
import { SCOLARITE_EXPERIENCE_TEMPLATE } from "./scolarite-experience.template";
import { ExtraTestsPanelComponent } from "./shared/extra-tests-panel.component";

@Component({
  selector: "app-scolarite-experience",
  imports: [CommonModule, FormsModule, ExtraTestsPanelComponent],
  template: SCOLARITE_EXPERIENCE_TEMPLATE,
})
export class ScolariteExperienceComponent {
  criteriaService = inject(ReorientationCriteriaService);
  sharedState = inject(SharedStateService);
  adminAuth = inject(AdminAuthService);
  i18n = inject(TranslationService);

  selectedCriteriaIds = this.criteriaService.selectedCriteriaIds;
  activeScolariteTab = this.criteriaService.activeScolariteTab;
  selectedProvince = this.criteriaService.selectedProvince;
  PROVINCES = this.criteriaService.PROVINCES;

  mathCoursesForProvince = this.criteriaService.mathCoursesForProvince;
  criteriaAnneeScolaire = this.criteriaService.criteriaAnneeScolaire;
  criteriaHistoire = this.criteriaService.criteriaHistoire;
  criteriaLangue = this.criteriaService.criteriaLangue;
  criteriaScience = this.criteriaService.criteriaScience;
  criteriaInformatique = this.criteriaService.criteriaInformatique;
  criteriaCoursSpecialise = this.criteriaService.criteriaCoursSpecialise;
  criteriaUniversitaire1erCycleGenie = this.criteriaService.criteriaUniversitaire1erCycleGenie;
  criteriaUniversitaire1erCycleSciences = this.criteriaService.criteriaUniversitaire1erCycleSciences;
  criteriaUniversitaire1erCycleArts = this.criteriaService.criteriaUniversitaire1erCycleArts;
  criteriaUniversitaire1erCycleSante = this.criteriaService.criteriaUniversitaire1erCycleSante;
  criteriaUniversitaireCycleSuperieurMaitrise = this.criteriaService.criteriaUniversitaireCycleSuperieurMaitrise;
  criteriaUniversitaireCycleSuperieurDoctorat = this.criteriaService.criteriaUniversitaireCycleSuperieurDoctorat;
  criteriaExperience = this.criteriaService.criteriaExperience;

  // University degree search and filtering
  univDegreeSearchQuery = signal<string>("");

  private filterCriteriaByActiveLang(criteria: ManualCriterion[]): ManualCriterion[] {
    const q = this.univDegreeSearchQuery().trim().toLowerCase();
    if (!q) return criteria;
    const isEn = this.i18n.lang() === "en";
    return criteria.filter((c) => {
      const label = isEn ? (c.labelEn || c.label) : c.label;
      return label.toLowerCase().includes(q);
    });
  }

  filteredUnivGenie = computed(() =>
    this.filterCriteriaByActiveLang(this.criteriaUniversitaire1erCycleGenie())
  );
  filteredUnivSciences = computed(() =>
    this.filterCriteriaByActiveLang(this.criteriaUniversitaire1erCycleSciences())
  );
  filteredUnivArts = computed(() =>
    this.filterCriteriaByActiveLang(this.criteriaUniversitaire1erCycleArts())
  );
  filteredUnivSante = computed(() =>
    this.filterCriteriaByActiveLang(this.criteriaUniversitaire1erCycleSante())
  );
  filteredUnivMaitrise = computed(() =>
    this.filterCriteriaByActiveLang(this.criteriaUniversitaireCycleSuperieurMaitrise())
  );
  filteredUnivDoctorat = computed(() =>
    this.filterCriteriaByActiveLang(this.criteriaUniversitaireCycleSuperieurDoctorat())
  );

  criteriaUniversitaire1erCycle = computed(() => [
    ...this.criteriaUniversitaire1erCycleGenie(),
    ...this.criteriaUniversitaire1erCycleSciences(),
    ...this.criteriaUniversitaire1erCycleArts(),
    ...this.criteriaUniversitaire1erCycleSante(),
  ]);

  criteriaUniversitaireCycleSuperieur = computed(() => [
    ...this.criteriaUniversitaireCycleSuperieurMaitrise(),
    ...this.criteriaUniversitaireCycleSuperieurDoctorat(),
  ]);

  totalFiltered1erCycleCount = computed(
    () =>
      this.filteredUnivGenie().length +
      this.filteredUnivSciences().length +
      this.filteredUnivArts().length +
      this.filteredUnivSante().length
  );

  totalFilteredCycleSupCount = computed(
    () =>
      this.filteredUnivMaitrise().length +
      this.filteredUnivDoctorat().length
  );

  totalFilteredUnivCount = computed(
    () => this.totalFiltered1erCycleCount() + this.totalFilteredCycleSupCount()
  );

  setSelectedProvince(prov: string) {
    this.criteriaService.setSelectedProvince(prov);
  }

  clearUnivDegreeSearch() {
    this.univDegreeSearchQuery.set("");
  }

  resetEducationCriteria() {
    this.criteriaService.resetEducationCriteria();
    this.clearUnivDegreeSearch();
  }

  expandedDomaines = signal<Set<string>>(new Set<string>());

  toggleManualCriterion(id: string) {
    this.criteriaService.toggleManualCriterion(id);
  }

  isDomaineExpanded(domaine: string): boolean {
    if (this.univDegreeSearchQuery().trim().length > 0) {
      return true;
    }
    return this.expandedDomaines().has(domaine);
  }

  toggleDomaine(domaine: string) {
    const next = new Set(this.expandedDomaines());
    if (next.has(domaine)) {
      next.delete(domaine);
    } else {
      next.add(domaine);
    }
    this.expandedDomaines.set(next);
  }
}
