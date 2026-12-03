import { Injectable, computed, signal } from '@angular/core';
import {
  QUEBEC_DETACHMENTS,
  QuebecDetachmentDefinition,
  QuebecDetachmentId,
} from '../app/models/quebec-detachment.models';

const QUEBEC_DETACHMENT_STORAGE_KEY = 'marcel_qc_gd_detachment';
const VALID_DETACHMENT_IDS = new Set<string>(QUEBEC_DETACHMENTS.map((d) => d.id));

@Injectable({
  providedIn: 'root',
})
export class QuebecDetachmentService {
  readonly detachmentList: readonly QuebecDetachmentDefinition[] = QUEBEC_DETACHMENTS;

  selectedDetachment = signal<QuebecDetachmentId | null>(this.loadInitialDetachment());

  currentDetachment = computed<QuebecDetachmentDefinition | null>(() => {
    const id = this.selectedDetachment();
    if (!id) return null;
    return this.detachmentList.find((d) => d.id === id) ?? null;
  });

  private loadInitialDetachment(): QuebecDetachmentId | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = window.localStorage.getItem(QUEBEC_DETACHMENT_STORAGE_KEY);
        if (saved && VALID_DETACHMENT_IDS.has(saved)) {
          return saved as QuebecDetachmentId;
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return null;
  }

  selectDetachment(detachmentId: QuebecDetachmentId): void {
    this.selectedDetachment.set(detachmentId);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(QUEBEC_DETACHMENT_STORAGE_KEY, detachmentId);
      }
    } catch {
      // Ignore storage access errors
    }
  }

  clearDetachment(): void {
    this.selectedDetachment.set(null);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(QUEBEC_DETACHMENT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors
    }
  }
}
