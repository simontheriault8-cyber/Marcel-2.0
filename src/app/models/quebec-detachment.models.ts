export type QuebecDetachmentId = 'quebec' | 'montreal' | 'sherbrooke' | 'chicoutimi' | 'rimouski';

export interface QuebecDetachmentDefinition {
  id: QuebecDetachmentId;
  labelKey: string;
}

export const QUEBEC_DETACHMENTS: readonly QuebecDetachmentDefinition[] = [
  { id: 'quebec', labelKey: 'detachment.quebec' },
  { id: 'montreal', labelKey: 'detachment.montreal' },
  { id: 'sherbrooke', labelKey: 'detachment.sherbrooke' },
  { id: 'chicoutimi', labelKey: 'detachment.chicoutimi' },
  { id: 'rimouski', labelKey: 'detachment.rimouski' },
];
