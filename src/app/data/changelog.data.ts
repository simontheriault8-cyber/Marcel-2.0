import { ChangelogEntry } from '../models/changelog.models';

/**
 * Chronological history of user-facing updates (newest entries first).
 * All visible strings are resolved through TranslationService using changelog.dict.ts.
 */
export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: '2026_12_04_update_banner_visibility_position',
    date: '2026-12-04',
    category: 'changed',
    scope: 'general',
    titleKey: 'changelog.entry.2026_12_04_update_banner_visibility_position.title',
    summaryKey: 'changelog.entry.2026_12_04_update_banner_visibility_position.summary',
  },
  {
    id: '2026_12_04_admin_update_banner_always_visible',
    date: '2026-12-04',
    category: 'changed',
    scope: 'general',
    titleKey: 'changelog.entry.2026_12_04_admin_update_banner_always_visible.title',
    summaryKey: 'changelog.entry.2026_12_04_admin_update_banner_always_visible.summary',
  },
  {
    id: '2026_12_03_00195_edo_standards',
    date: '2026-12-03',
    category: 'changed',
    scope: 'general',
    titleKey: 'changelog.entry.2026_12_03_00195_edo_standards.title',
    summaryKey: 'changelog.entry.2026_12_03_00195_edo_standards.summary',
  },
  {
    id: '2026_12_03_auto_update_banner',
    date: '2026-12-03',
    category: 'added',
    scope: 'general',
    titleKey: 'changelog.entry.2026_12_03_auto_update_banner.title',
    summaryKey: 'changelog.entry.2026_12_03_auto_update_banner.summary',
  },
  {
    id: '2026_12_03_id_invalide_autre_instr',
    date: '2026-12-03',
    category: 'changed',
    scope: 'recruiter',
    titleKey: 'changelog.entry.2026_12_03_id_invalide_autre_instr.title',
    summaryKey: 'changelog.entry.2026_12_03_id_invalide_autre_instr.summary',
  },
  {
    id: '2026_12_03_calendar_date_translation',
    date: '2026-12-03',
    category: 'fixed',
    scope: 'gd',
    titleKey: 'changelog.entry.2026_12_03_calendar_date_translation.title',
    summaryKey: 'changelog.entry.2026_12_03_calendar_date_translation.summary',
  },
  {
    id: '2026_12_03_changelog_ui',
    date: '2026-12-03',
    category: 'added',
    scope: 'general',
    titleKey: 'changelog.entry.2026_12_03_changelog_ui.title',
    summaryKey: 'changelog.entry.2026_12_03_changelog_ui.summary',
  },
  {
    id: '2026_12_03_cit_autres',
    date: '2026-12-03',
    category: 'added',
    scope: 'recruiter',
    titleKey: 'changelog.entry.2026_12_03_cit_autres.title',
    summaryKey: 'changelog.entry.2026_12_03_cit_autres.summary',
  },
  {
    id: '2026_12_03_photocopie_nb',
    date: '2026-12-03',
    category: 'changed',
    scope: 'recruiter',
    titleKey: 'changelog.entry.2026_12_03_photocopie_nb.title',
    summaryKey: 'changelog.entry.2026_12_03_photocopie_nb.summary',
  },
  {
    id: '2026_12_03_montreal_gd',
    date: '2026-12-03',
    category: 'changed',
    scope: 'gd',
    titleKey: 'changelog.entry.2026_12_03_montreal_gd.title',
    summaryKey: 'changelog.entry.2026_12_03_montreal_gd.summary',
  },
  {
    id: '2026_12_03_qc_detachments',
    date: '2026-12-03',
    category: 'added',
    scope: 'gd',
    titleKey: 'changelog.entry.2026_12_03_qc_detachments.title',
    summaryKey: 'changelog.entry.2026_12_03_qc_detachments.summary',
  },
  {
    id: '2026_12_03_tsd_pi_selfie',
    date: '2026-12-03',
    category: 'changed',
    scope: 'recruiter',
    titleKey: 'changelog.entry.2026_12_03_tsd_pi_selfie.title',
    summaryKey: 'changelog.entry.2026_12_03_tsd_pi_selfie.summary',
  },
];
