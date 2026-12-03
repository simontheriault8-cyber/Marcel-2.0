export type ChangelogCategory = 'added' | 'changed' | 'fixed' | 'removed';

export type ChangelogScope = 'general' | 'recruiter' | 'gd';

export interface ChangelogEntry {
  id: string;
  /** Date in YYYY-MM-DD format */
  date: string;
  category: ChangelogCategory;
  scope: ChangelogScope;
  titleKey: string;
  summaryKey: string;
}
