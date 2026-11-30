import { Task, DocumentItem, RejectionReason } from '../../services/recruitment-data.service';
import { EMAILS_PFOR_FR, EMAILS_PFOR_EN } from '../i18n/dictionaries/emails-pfor.dict';
import { EMAILS_REJECTIONS_FR, EMAILS_REJECTIONS_EN } from '../i18n/dictionaries/emails-rejections.dict';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function joinHumanList(arr: string[], lang: 'fr' | 'en'): string {
  if (arr.length === 0) return '';
  if (arr.length === 1) return arr[0];
  const conj = lang === 'en' ? ' and ' : ' et ';
  if (arr.length === 2) return `${arr[0]}${conj}${arr[1]}`;
  return `${arr.slice(0, -1).join(', ')}${conj}${arr[arr.length - 1]}`;
}

function getDictTemplate(
  context: any,
  key: string,
  lang: 'fr' | 'en',
  params?: Record<string, string>
): string {
  let template: string;
  if (context?.i18n?.tLang) {
    template = context.i18n.tLang(key, lang, params);
    if (template && template !== key) return template;
  }
  const dict = lang === 'en' ? EMAILS_REJECTIONS_EN : EMAILS_REJECTIONS_FR;
  template = dict[key] || '';
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      template = template.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
  }
  return template;
}

export function formatGroupedRejectionLabels(
  doc: DocumentItem,
  docItems: { doc: DocumentItem; reason: RejectionReason }[],
  lang: 'fr' | 'en',
  customLabelMapper?: (item: { doc: DocumentItem; reason: RejectionReason }) => string
): string {
  const labels: string[] = [];
  const handledParents = new Set<string>();

  for (const item of docItems) {
    const parentId = item.reason.parentId;
    if (parentId) {
      if (handledParents.has(parentId)) continue;
      handledParents.add(parentId);
      const parent = doc.reasons.find((r) => r.id === parentId);
      const parentLabel = parent
        ? (lang === 'en' ? parent.labelEn || parent.labelFr : parent.labelFr)
        : '';
      const subLabels = docItems
        .filter((i) => i.reason.parentId === parentId)
        .map((i) => (lang === 'en' ? i.reason.labelEn || i.reason.labelFr : i.reason.labelFr));
      const subStr = joinHumanList(subLabels, lang);
      labels.push(parentLabel ? `${parentLabel} (${subStr})` : subStr);
    } else if (customLabelMapper) {
      labels.push(customLabelMapper(item));
    } else {
      labels.push(lang === 'en' ? item.reason.labelEn || item.reason.labelFr : item.reason.labelFr);
    }
  }

  return joinHumanList(labels, lang);
}

export function getRejectionInstructionText(
  context: any,
  reason: RejectionReason,
  lang: 'fr' | 'en',
  doc?: DocumentItem,
  isHtml: boolean = false
): string {
  if (
    reason.hasCustomReasonInput &&
    doc &&
    typeof context?.getCustomReasonNote === 'function'
  ) {
    const rawNote = (context.getCustomReasonNote(doc, reason) || '').trim();
    if (rawNote) {
      const hasPunct = /[.!?]$/.test(rawNote);
      const formattedReason = isHtml
        ? `<u style="text-decoration: underline;">${escapeHtml(rawNote)}</u>${hasPunct ? '' : '.'}`
        : (hasPunct ? rawNote : `${rawNote}.`);
      return getDictTemplate(context, 'secIncomp.withReason', lang, {
        reason: formattedReason,
      });
    }
  }

  const baseInstruction =
    lang === 'fr'
      ? reason.instructionFr
      : reason.instructionEn || reason.instructionFr;

  const isRecruiter =
    !context?.selectedRole || context.selectedRole() === 'recruiter';
  const isPfor =
    typeof context?.isPforDossier === 'function' && context.isPforDossier();

  if (isRecruiter && isPfor && reason.id === 'relev_inexist') {
    const pforNote = context?.i18n?.tLang
      ? context.i18n.tLang('pforEmail.relevInexistPforNote', lang)
      : lang === 'fr'
        ? EMAILS_PFOR_FR['pforEmail.relevInexistPforNote']
        : EMAILS_PFOR_EN['pforEmail.relevInexistPforNote'];

    return `${baseInstruction}\n\n${pforNote}`;
  }

  return baseInstruction;
}

const PORTAL_REPEAT_REGEX =
  /\s*(?:Veuillez (?:le compléter|compléter le formulaire) à nouveau dans votre portail\.|Please complete (?:it|the form) again in your portal\.)$/;

function buildMergedEmpIncompInstruction(
  context: any,
  subItems: { doc: DocumentItem; reason: RejectionReason }[],
  lang: 'fr' | 'en'
): string {
  const partOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const sorted = [...subItems].sort((a, b) => {
    const partA = a.reason.id.replace('emp_incomp_', '').toUpperCase();
    const partB = b.reason.id.replace('emp_incomp_', '').toUpperCase();
    return partOrder.indexOf(partA) - partOrder.indexOf(partB);
  });

  if (sorted.length === 1) {
    return getRejectionInstructionText(context, sorted[0].reason, lang);
  }

  const parts = sorted.map((item) => item.reason.id.replace('emp_incomp_', '').toUpperCase());
  const partsList = joinHumanList(parts, lang);
  const intro = getDictTemplate(context, 'empIncomp.multiIntro', lang, { parts: partsList });

  const lines = sorted.map((item) => {
    const partUpper = item.reason.id.replace('emp_incomp_', '').toUpperCase();
    const partLower = partUpper.toLowerCase();
    const partLabel = getDictTemplate(context, 'empIncomp.partLabel', lang, { part: partUpper });
    const detail = getDictTemplate(context, `empIncomp.detail.${partLower}`, lang);
    const sep = lang === 'en' ? ': ' : ' : ';
    return `• ${partLabel}${sep}${detail}`;
  });

  return `${intro}\n${lines.join('\n')}`;
}

/**
 * Returns deduplicated, intelligently merged instructions for all selected reasons on a document.
 * - Merges multiple emp_incomp_* (Parts A–H) sub-reasons under a single intro without repetition.
 * - Deduplicates identical instructions and repeated trailing "complete in your portal" sentences.
 */
export function getDocumentRejectionInstructions(
  context: any,
  docItems: { doc: DocumentItem; reason: RejectionReason }[],
  lang: 'fr' | 'en',
  isHtml: boolean = false
): string[] {
  const instructions: string[] = [];
  const seen = new Set<string>();
  let handledEmpIncomp = false;

  for (const item of docItems) {
    if (item.reason.parentId === 'emp_incomp') {
      if (handledEmpIncomp) continue;
      handledEmpIncomp = true;
      const empSubItems = docItems.filter((i) => i.reason.parentId === 'emp_incomp');
      const merged = buildMergedEmpIncompInstruction(context, empSubItems, lang);
      if (merged && !seen.has(merged)) {
        seen.add(merged);
        instructions.push(merged);
      }
    } else {
      const instr = getRejectionInstructionText(context, item.reason, lang, item.doc, isHtml);
      if (instr && !seen.has(instr)) {
        seen.add(instr);
        instructions.push(instr);
      }
    }
  }

  // Avoid repeating the trailing "Veuillez compléter ... dans votre portail." sentence across
  // multiple instructions on the same document (keep it only on the last instruction that has it).
  const portalIndices: number[] = [];
  instructions.forEach((instr, idx) => {
    if (PORTAL_REPEAT_REGEX.test(instr)) {
      portalIndices.push(idx);
    }
  });

  if (portalIndices.length > 1) {
    const lastPortalIdx = portalIndices[portalIndices.length - 1];
    for (const idx of portalIndices) {
      if (idx !== lastPortalIdx) {
        instructions[idx] = instructions[idx].replace(PORTAL_REPEAT_REGEX, '').trim();
      }
    }
  }

  return instructions.filter(Boolean);
}

/**
 * Returns the headline and ordered instruction lines when a task is marked as not completed.
 * For the Recruiter Photo ID task, appends specific front/back + selfie photo instructions.
 */
export function getTaskNotCompletedInstructions(
  context: any,
  task: Task,
  lang: 'fr' | 'en'
): { headline: string; instructions: string[] } {
  const headline = getDictTemplate(context, 'taskNotCompleted.headline', lang);
  const instructions = [
    getDictTemplate(context, 'taskNotCompleted.defaultInstruction', lang),
  ];

  const isRecruiter =
    !context?.selectedRole || context.selectedRole() === 'recruiter';
  if (
    isRecruiter &&
    task.nameFr.startsWith("Pièce d'identité avec photo")
  ) {
    instructions.push(
      getDictTemplate(context, 'taskNotCompleted.photoIdInstruction', lang)
    );
  }

  return {
    headline,
    instructions: instructions.filter(Boolean),
  };
}
