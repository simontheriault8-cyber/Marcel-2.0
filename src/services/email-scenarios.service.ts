import { Injectable } from "@angular/core";
import { EmailScenario } from "../app/data/email-scenarios/email-scenario.models";
import { SCENARIO_PARENTAL_CONSENT_REQUIRED } from "../app/data/email-scenarios/scenario-parental-consent.data";
import { SCENARIO_GENERAL_REMINDER } from "../app/data/email-scenarios/scenario-general-reminder.data";
import { SCENARIO_EDUC_NON_ADMISSIBLE } from "../app/data/email-scenarios/scenario-educ-non-admissible.data";
import { SCENARIO_VERIFICATION_EDO_VS_PFOR } from "../app/data/email-scenarios/scenario-verification-edo-vs-pfor.data";
import { SCENARIO_DEMANDE_DOCS_PFOR_CIVIL } from "../app/data/email-scenarios/scenario-demande-docs-pfor-civil.data";
import { SCENARIO_INADMISSIBILITE_AGE_57 } from "../app/data/email-scenarios/scenario-inadmissibilite-age-57.data";
import { SCENARIO_INADMISSIBILITE_PR_3ANS } from "../app/data/email-scenarios/scenario-inadmissibilite-pr-3ans.data";
import { SCENARIO_INADMISSIBILITE_NON_CITOYEN_NI_PR } from "../app/data/email-scenarios/scenario-inadmissibilite-non-citoyen-ni-pr.data";
import { SCENARIO_INADMISSIBILITE_SCOLARITE } from "../app/data/email-scenarios/scenario-inadmissibilite-scolarite.data";
import { SCENARIO_VERIF_DEPOT_RELEVES_CMR } from "../app/data/email-scenarios/scenario-verif-depot-releves-cmr.data";
import { SCENARIO_INADMISSIBILITE_PFOR_TROP_JEUNE } from "../app/data/email-scenarios/scenario-inadmissibilite-pfor-trop-jeune.data";
import { SCENARIO_PFOR_TROP_JEUNE } from "../app/data/email-scenarios/scenario-pfor-trop-jeune.data";

export type { EmailScenario };

const ALL_SCENARIOS: EmailScenario[] = [
  SCENARIO_PARENTAL_CONSENT_REQUIRED,
  SCENARIO_GENERAL_REMINDER,
  SCENARIO_EDUC_NON_ADMISSIBLE,
  SCENARIO_VERIFICATION_EDO_VS_PFOR,
  SCENARIO_DEMANDE_DOCS_PFOR_CIVIL,
  SCENARIO_INADMISSIBILITE_AGE_57,
  SCENARIO_INADMISSIBILITE_PR_3ANS,
  SCENARIO_INADMISSIBILITE_NON_CITOYEN_NI_PR,
  SCENARIO_INADMISSIBILITE_SCOLARITE,
  SCENARIO_VERIF_DEPOT_RELEVES_CMR,
  SCENARIO_PFOR_TROP_JEUNE,
  SCENARIO_INADMISSIBILITE_PFOR_TROP_JEUNE,
];

@Injectable({
  providedIn: "root",
})
export class EmailScenariosService {
  private readonly scenarios: Map<string, EmailScenario> = new Map(
    ALL_SCENARIOS.map((scenario) => [scenario.id, scenario]),
  );

  getScenario(id: string): EmailScenario | undefined {
    return this.scenarios.get(id);
  }
}
