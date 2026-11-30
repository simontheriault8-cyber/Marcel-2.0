import { Injectable, signal, WritableSignal } from "@angular/core";
import {
  JOBS_DATA,
  JobEntry,
  JobCategory,
  MilitaryElement,
  JOB_ELEMENTS_MAP,
  REGULAR_FORCE_NCM_PROGRAMS,
  REGULAR_FORCE_OFFICER_PROGRAMS,
  ALL_ENROLLMENT_PROGRAMS,
  REGULAR_FORCE_NCM_PROGRAMS_EN,
  REGULAR_FORCE_OFFICER_PROGRAMS_EN,
  ALL_ENROLLMENT_PROGRAMS_EN,
  PROGRAM_FR_TO_EN,
  PROGRAM_EN_TO_FR,
  ENTRY_PROGRAMS_DATABASE,
  EntryProgramsDatabase,
  RecruitmentCenter,
  RECRUITMENT_CENTERS,
  OFFICIAL_OFFICER_JOB_IDS,
  isOfficerJobId,
} from "./jobs-data";
import { JOBS_DICTIONARY } from "../app/i18n/dictionaries/jobs.dict";
import { PFOR_CIVIL_JOB_IDS, isPforCivilJobId } from "../app/data/reorientation-criteria/criteria.models";
import SIP_DATA from "../../SIP.json";

// Set of Canadian Citizen (CC) only jobs according to the official directive (21 trades: 14 MR + 7 Officers)
export const CC_JOB_IDS = new Set([
  // Militaires du rang (MR)
  "00099", "00109", "00114", "00115", "00120", "00238", "00299", "00324", "00366", "00378",
  "00383", "00384", "00385", "00394",
  // Officiers
  "00204", "00207", "00213", "00214", "00340", "00341", "00344",
]);

// Set of Permanent Resident (RP) eligible jobs according to the official directive (74 trades: 47 MR + 27 Officers)
export const RP_JOB_IDS = new Set([
  // Militaires du rang (MR)
  "00005", "00010", "00019", "00100", "00105", "00129", "00130", "00134", "00135", "00136",
  "00137", "00138", "00149", "00152", "00153", "00155", "00161", "00164", "00166", "00167",
  "00168", "00169", "00170", "00171", "00261", "00301", "00302", "00303", "00304", "00305",
  "00306", "00327", "00335", "00337", "00339", "00368", "00370", "00372", "00375", "00376",
  "00386", "00387", "00402", "00404", "00405", "00406", "00407",
  // Officiers
  "00178", "00179", "00180", "00181", "00182", "00183", "00184", "00185", "00187", "00189",
  "00190", "00191", "00194", "00195", "00197", "00198", "00203", "00208", "00211", "00328",
  "00345", "00349", "00374", "00389", "00390", "00393", "00398",
]);

@Injectable({
  providedIn: "root",
})
export class JobDatabaseService {
  // Recruitment centers in Quebec
  readonly RECRUITMENT_CENTERS: RecruitmentCenter[] = RECRUITMENT_CENTERS;
  // Official set of Officer Jobs (35 jobs according to official reference)
  readonly OFFICER_JOBS = OFFICIAL_OFFICER_JOB_IDS;
  readonly CC_JOBS = CC_JOB_IDS;
  readonly RP_JOBS = RP_JOB_IDS;

  // Database of regular force entry programs
  readonly entryProgramsDatabase: EntryProgramsDatabase = ENTRY_PROGRAMS_DATABASE;
  readonly REGULAR_FORCE_NCM_PROGRAMS = REGULAR_FORCE_NCM_PROGRAMS;
  readonly REGULAR_FORCE_OFFICER_PROGRAMS = REGULAR_FORCE_OFFICER_PROGRAMS;
  readonly ALL_ENROLLMENT_PROGRAMS = ALL_ENROLLMENT_PROGRAMS;
  readonly REGULAR_FORCE_NCM_PROGRAMS_EN = REGULAR_FORCE_NCM_PROGRAMS_EN;
  readonly REGULAR_FORCE_OFFICER_PROGRAMS_EN = REGULAR_FORCE_OFFICER_PROGRAMS_EN;
  readonly ALL_ENROLLMENT_PROGRAMS_EN = ALL_ENROLLMENT_PROGRAMS_EN;

  // Elements map
  readonly JOB_ELEMENTS_MAP = JOB_ELEMENTS_MAP;

  private jobs: JobEntry[] = [...JOBS_DATA]
    .map((job) => {
      const isOff = this.OFFICER_JOBS.has(job.id);
      const category: JobCategory = isOff ? 'officier' : 'mr';
      const element = JOB_ELEMENTS_MAP[job.id] || undefined;
      const isCMP = element === 'CMP';
      const allowPR = this.isJobRp(job.id);
      const dictEntry = JOBS_DICTIONARY[job.id];
      const titleEn = dictEntry?.titleEn || job.titleEn || undefined;
      return {
        ...job,
        titleEn,
        category,
        element,
        isCMP,
        allowPR,
        entryPrograms: isOff ? REGULAR_FORCE_OFFICER_PROGRAMS : REGULAR_FORCE_NCM_PROGRAMS,
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));

  /**
   * Returns localized trade title
   */
  getJobTitle(jobIdOrEntry: string | JobEntry, lang: 'fr' | 'en' = 'fr'): string {
    const id = typeof jobIdOrEntry === 'string' ? jobIdOrEntry.trim().padStart(5, '0') : jobIdOrEntry.id;
    const dictEntry = JOBS_DICTIONARY[id];
    if (lang === 'en') {
      if (dictEntry?.titleEn) return dictEntry.titleEn;
      if (typeof jobIdOrEntry !== 'string' && jobIdOrEntry.titleEn) return jobIdOrEntry.titleEn;
    }
    if (dictEntry?.titleFr) return dictEntry.titleFr;
    if (typeof jobIdOrEntry !== 'string' && jobIdOrEntry.title) return jobIdOrEntry.title;
    return id;
  }

  /**
   * Returns formatted label for dropdowns: "<id> - <title>"
   */
  getJobDisplayLabel(jobIdOrEntry: string | JobEntry, lang: 'fr' | 'en' = 'fr'): string {
    const id = typeof jobIdOrEntry === 'string' ? jobIdOrEntry.trim().padStart(5, '0') : jobIdOrEntry.id;
    const title = this.getJobTitle(jobIdOrEntry, lang);
    return `${id} - ${title}`;
  }

  // Signal for active SIP phase ('admission' for normal reorientations, 'traitement' for processing reorientations, 'both' for admission & traitement)
  sipPhase = signal<'admission' | 'traitement' | 'both'>('admission');

  // Signal for sip programs status
  sipStatus: WritableSignal<Record<string, Record<string, any>>> = signal(
    (SIP_DATA as any).programs || {}
  );

  // Date when SIP was last updated
  sipDate = signal<string>(SIP_DATA.date || "");

  // Signal for jobs in gestion des attentes from SIP.json
  gestionDesAttentes: WritableSignal<string[]> = signal(
    (
      (SIP_DATA as any).gestionDesAttentes ||
      (SIP_DATA as any).gestion_des_attentes ||
      (SIP_DATA as any)["gestion des attentes"] ||
      []
    ).map((id: any) => String(id).trim().padStart(5, "0"))
  );

  isJobInGestionDesAttentes(jobId: string): boolean {
    if (!jobId) return false;
    const padded = jobId.trim().padStart(5, "0");
    return this.gestionDesAttentes().includes(padded);
  }

  // Signal for highly competitive ("Très Contingenté*") jobs from SIP.json
  tresContingentes: WritableSignal<string[]> = signal(
    (
      (SIP_DATA as any).tresContingentes ||
      (SIP_DATA as any).tres_contingentes ||
      []
    ).map((id: any) => String(id).trim().padStart(5, "0"))
  );

  isJobHighlyCompetitive(jobId: string): boolean {
    if (!jobId) return false;
    const padded = jobId.trim().padStart(5, "0");
    return this.tresContingentes().includes(padded);
  }

  setJobHighlyCompetitive(jobId: string, isHighlyCompetitive: boolean): void {
    if (!jobId) return;
    const padded = jobId.trim().padStart(5, "0");
    this.tresContingentes.update((list) => {
      const exists = list.includes(padded);
      if (isHighlyCompetitive && !exists) {
        return [...list, padded].sort();
      }
      if (!isHighlyCompetitive && exists) {
        return list.filter((id) => id !== padded);
      }
      return list;
    });
  }

  toggleJobHighlyCompetitive(jobId: string): void {
    this.setJobHighlyCompetitive(jobId, !this.isJobHighlyCompetitive(jobId));
  }

  getJobPforStatus(jobId: string): { admission: "o" | "f"; traitement: "o" | "f" } | null {
    const padded = jobId.trim().padStart(5, "0");
    const raw = this.sipStatus()[padded] || {};
    const pfor = raw["PFOR"];
    if (!pfor) return null;
    const norm = (val: any): "o" | "f" => (val === "limité" ? "o" : val);
    if (typeof pfor === "string") {
      const normalized = norm(pfor);
      return { admission: normalized, traitement: normalized };
    }
    return {
      admission: norm(pfor.admission || "o"),
      traitement: norm(pfor.traitement || "o"),
    };
  }

  isOfficerJob(jobId: string): boolean {
    return this.OFFICER_JOBS.has(jobId);
  }

  getJobById(jobId: string): JobEntry | undefined {
    const paddedId = jobId.padStart(5, "0");
    return this.jobs.find(j => j.id === paddedId);
  }

  getJobElement(jobId: string): MilitaryElement | null {
    const padded = jobId.padStart(5, '0');
    return JOB_ELEMENTS_MAP[padded] || null;
  }

  isCMPJob(jobId: string): boolean {
    return this.getJobElement(jobId) === 'CMP';
  }

  detectJobElement(jobQueryOrId: string): MilitaryElement | null {
    if (!jobQueryOrId || !jobQueryOrId.trim()) return null;
    const trimmed = jobQueryOrId.trim();

    // 1. Check if contains job ID (3 to 5 digits)
    const match = trimmed.match(/\b(\d{3,5})\b/);
    if (match) {
      const paddedId = match[1].padStart(5, '0');
      const elem = this.getJobElement(paddedId);
      if (elem) return elem;
    }

    // 2. Exact or partial match on job title or abbreviation
    const lower = trimmed.toLowerCase();
    const foundJob = this.jobs.find((j) =>
      j.title.toLowerCase() === lower ||
      j.abbreviation.toLowerCase() === lower ||
      `${j.id} - ${j.title}`.toLowerCase() === lower ||
      lower.includes(j.title.toLowerCase())
    );
    if (foundJob && foundJob.element) {
      return foundJob.element;
    }

    return null;
  }

  getJobCategory(jobId: string): JobCategory {
    return this.isOfficerJob(jobId) ? 'officier' : 'mr';
  }

  getProgramsForJobType(jobCategory: JobCategory | null, lang: 'fr' | 'en' = 'fr'): string[] {
    if (lang === 'en') {
      if (jobCategory === 'officier') {
        return this.REGULAR_FORCE_OFFICER_PROGRAMS_EN;
      }
      if (jobCategory === 'mr') {
        return this.REGULAR_FORCE_NCM_PROGRAMS_EN;
      }
      return this.ALL_ENROLLMENT_PROGRAMS_EN;
    }
    if (jobCategory === 'officier') {
      return this.REGULAR_FORCE_OFFICER_PROGRAMS;
    }
    if (jobCategory === 'mr') {
      return this.REGULAR_FORCE_NCM_PROGRAMS;
    }
    return this.ALL_ENROLLMENT_PROGRAMS;
  }

  translateProgram(program: string, targetLang: 'fr' | 'en'): string {
    if (!program) return '';
    if (targetLang === 'en') {
      return PROGRAM_FR_TO_EN[program] || program;
    }
    return PROGRAM_EN_TO_FR[program] || program;
  }

  isProgramValidForCategory(program: string, jobCategory: JobCategory | null): boolean {
    if (!program) return false;
    const fr = this.translateProgram(program, 'fr');
    const en = this.translateProgram(program, 'en');
    return (
      this.getProgramsForJobType(jobCategory, 'fr').includes(fr) ||
      this.getProgramsForJobType(jobCategory, 'en').includes(en)
    );
  }

  detectJobType(jobQueryOrId: string): JobCategory | null {
    if (!jobQueryOrId || !jobQueryOrId.trim()) return null;
    const trimmed = jobQueryOrId.trim();

    // 1. Check if contains job ID (3 to 5 digits)
    const match = trimmed.match(/\b(\d{3,5})\b/);
    if (match) {
      const paddedId = match[1].padStart(5, '0');
      const job = this.jobs.find((j) => j.id === paddedId);
      if (job) {
        return this.isOfficerJob(job.id) ? 'officier' : 'mr';
      }
    }

    // 2. Exact or partial match on job title or abbreviation
    const lower = trimmed.toLowerCase();
    const foundJob = this.jobs.find((j) =>
      j.title.toLowerCase() === lower ||
      (j.titleEn && j.titleEn.toLowerCase() === lower) ||
      j.abbreviation.toLowerCase() === lower ||
      `${j.id} - ${j.title}`.toLowerCase() === lower ||
      (j.titleEn && `${j.id} - ${j.titleEn}`.toLowerCase() === lower) ||
      lower.includes(j.title.toLowerCase()) ||
      (j.titleEn && lower.includes(j.titleEn.toLowerCase()))
    );
    if (foundJob) {
      return this.isOfficerJob(foundJob.id) ? 'officier' : 'mr';
    }

    // 3. Heuristics based on keywords
    if (lower.includes('officier') || lower.includes('officer') || lower.includes('offr')) {
      return 'officier';
    }
    if (lower.includes('militaire du rang') || lower.includes('mr') || lower.includes('ncm')) {
      return 'mr';
    }

    return null;
  }

  getProgramsForJob(jobQueryOrId: string, lang: 'fr' | 'en' = 'fr'): string[] {
    const jobType = this.detectJobType(jobQueryOrId);
    return this.getProgramsForJobType(jobType, lang);
  }

  constructor() {}

  isJobRp(jobId: string): boolean {
    return this.RP_JOBS.has(jobId);
  }

  getJobStatusTags(jobId: string): ("CC" | "RP")[] {
    if (this.RP_JOBS.has(jobId)) {
      return ["CC", "RP"];
    } else {
      return ["CC"];
    }
  }

  getJobPrograms(jobId: string, phase?: 'admission' | 'traitement' | 'both'): Record<string, string> {
    const raw = this.sipStatus()[jobId] || {};
    const targetPhase = phase || this.sipPhase();
    const norm = (s: any): string => (s === 'limité' ? 'o' : s);
    const result: Record<string, string> = {};
    for (const [prog, val] of Object.entries(raw)) {
      if (typeof val === 'string') {
        result[prog] = norm(val);
      } else if (val && typeof val === 'object') {
        if (targetPhase === 'both') {
          const adm = norm((val as any)['admission']);
          const trt = norm((val as any)['traitement']);
          if (adm === 'o' || trt === 'o') {
            result[prog] = 'o';
          } else if (adm === 'f' && trt === 'f') {
            result[prog] = 'f';
          } else {
            result[prog] = trt || adm || 'o';
          }
        } else {
          result[prog] = norm((val as any)[targetPhase] || (val as any)['admission'] || 'o');
        }
      }
    }
    return result;
  }

  isJobClosed(jobId: string, phase?: 'admission' | 'traitement' | 'both'): boolean {
    const jobPrograms = this.getJobPrograms(jobId, phase);
    if (!jobPrograms || Object.keys(jobPrograms).length === 0) return false;

    if (this.isOfficerJob(jobId)) {
      if (jobPrograms['EDO'] === 'f') return true;
      // If EDO is missing but there are other programs, assume open if not explicitly 'f'
      // Based on instructions, we only check EDO
    } else {
      if (jobPrograms['Non Qual'] === 'f') return true;
      // Some jobs like 00003 have "aucun" instead of "Non Qual"
      if (jobPrograms['aucun'] === 'f') return true;
    }

    return false;
  }

  isPforCivilJob(jobId: string): boolean {
    return isPforCivilJobId(jobId);
  }

  isPforJobClosed(jobId: string, phase?: 'admission' | 'traitement' | 'both'): boolean {
    const jobPrograms = this.getJobPrograms(jobId, phase);
    if (!jobPrograms || !jobPrograms['PFOR']) {
      if (this.isPforCivilJob(jobId)) {
        return false;
      }
      return true;
    }
    return jobPrograms['PFOR'] === 'f';
  }

  hasPforProgram(jobId: string, phase?: 'admission' | 'traitement' | 'both'): boolean {
    const jobPrograms = this.getJobPrograms(jobId, phase);
    if (jobPrograms && jobPrograms['PFOR']) return true;
    if (this.isPforCivilJob(jobId)) return true;
    return false;
  }

  isPforJob(jobIdOrEntry: string | JobEntry, phase?: 'admission' | 'traitement' | 'both'): boolean {
    const job = typeof jobIdOrEntry === 'string' ? this.getJobById(jobIdOrEntry) : jobIdOrEntry;
    if (!job) return false;
    if (this.isPforCivilJob(job.id)) return true;
    if (this.hasPforProgram(job.id, phase)) return true;
    if (job.contracts && job.contracts.some(c => (c.program || '').toUpperCase() === 'PFOR')) return true;
    return false;
  }

  searchJobs(query: string): JobEntry[] {
    if (!query || query.trim() === "") {
      return this.jobs;
    }

    let searchString = query.toLowerCase().trim();
    let mathResolvedId: string | null = null;

    // Check if the query is a mathematical expression (only digits, operators, spaces)
    if (/^[\d\s+\-*/()]+$/.test(searchString)) {
      try {
        // Safe evaluation
        const result = new Function(`return ${searchString}`)();
        if (
          typeof result === "number" &&
          Number.isFinite(result) &&
          result >= 0
        ) {
          mathResolvedId = result.toString().padStart(5, "0");
        }
      } catch (e) {
        // Ignore math evaluation errors
      }
    }

    // Split query into terms
    let searchTerms = searchString.split(/\s+/);

    // Aliases mapping for common specific requests
    const aliases: { [key: string]: string[] } = {
      "officier des transmissions": ["transmissions"],
      "officier de la logistique": ["logistique"],
      "officier blindé": ["blindés", "blindes"],
      "officier d'infanterie": ["infanterie"],
      "officier du génie": ["génie", "genie"],
    };

    for (const [key, mapping] of Object.entries(aliases)) {
      if (searchString.includes(key)) {
        searchTerms.push(...mapping);
      }
    }

    // Ignore common words to loosen the search, including 'officier' to prevent it from filtering out jobs without 'officier' in the title
    const ignoreWords = new Set([
      "des",
      "de",
      "la",
      "le",
      "les",
      "d",
      "l",
      "un",
      "une",
      "et",
      "en",
      "officier",
      "d'",
    ]);
    const significantTerms = searchTerms.filter((t) => !ignoreWords.has(t));

    // Fallback if all terms were ignored
    const finalTerms =
      significantTerms.length > 0 ? significantTerms : searchTerms;

    return this.jobs.filter((job) => {
      // 1. Math exact match
      if (mathResolvedId && job.id === mathResolvedId) {
        return true;
      }

      // 2. Term-based matching
      const jobTextStrict =
        `${job.id} ${job.title} ${job.titleEn || ''} ${job.abbreviation}`.toLowerCase();
      const jobTextLoose =
        `${job.id} ${job.title} ${job.titleEn || ''} ${job.abbreviation} ${job.requirements}`.toLowerCase();

      // We want to make sure EVERY significant term is present in the jobText
      // Except for the math exact expression itself which won't be in the text like "5+5",
      // but if we had mathResolvedId, it would have returned true above unless it was a partial match.
      // If it's a math expression and we didn't return true, let's just make it check if the expression string is in the text (e.g. maybe literally "10").

      // Remove the raw math expression from terms if it was resolved to avoid failing the text search
      const termsToCheck = finalTerms.filter(
        (term) => !/^[\d\s+\-*/()]+$/.test(term) || !mathResolvedId,
      );

      if (termsToCheck.length === 0 && mathResolvedId) {
        // It was purely a math expression, and it didn't match the exact ID above.
        // Maybe it matches partially?
        return (
          job.id.includes(mathResolvedId.replace(/^0+/, "")) ||
          jobTextStrict.includes(Number(mathResolvedId).toString())
        );
      }

      // Instead of failing strict, require it in strict unless they type a really weird word.
      // Easiest fix for "trop permissive" is to just use jobTextStrict
      return termsToCheck.every((term) => jobTextStrict.includes(term));
    });
  }

  getAllJobs(): JobEntry[] {
    return this.jobs;
  }
}
