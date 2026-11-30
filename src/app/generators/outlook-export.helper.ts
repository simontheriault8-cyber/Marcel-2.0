async function copyHtmlAndTextToClipboard(htmlContent: string, textContent: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.write) {
    const typeHtml = "text/html";
    const typeText = "text/plain";

    const blobHtml = new Blob([htmlContent], { type: typeHtml });
    const blobText = new Blob([textContent], { type: typeText });

    const data = [
      new ClipboardItem({
        [typeHtml]: blobHtml,
        [typeText]: blobText,
      }),
    ];

    await navigator.clipboard.write(data);
  } else {
    await navigator.clipboard.writeText(textContent);
  }
}

export async function exportToOutlook(this: any) {
  if (this.selectedEmailBankTemplate() === 'inapte_medical_omr') {
    const gender = this.inapteMedicalGender?.();
    const name = this.inapteMedicalName?.()?.trim();
    const alpha = this.inapteMedicalAlpha?.()?.trim();
    if (!gender || !name || !alpha) {
      this.inapteMedicalAttemptedExport?.set(true);
      return;
    }
    this.inapteMedicalAttemptedExport?.set(false);
  }

  try {
    const htmlContent = this.getCombinedRawHtmlString();
    const textContent = this.getCombinedPlainString();
    const subject = this.getEmailSubject();

    await copyHtmlAndTextToClipboard(htmlContent, textContent);

    this.copiedEmail.set(true);
    setTimeout(() => this.copiedEmail.set(false), 3000);

    if (this.selectedEmailBankTemplate() === 'verification_dossier_cadet') {
      const mailtoLink = `mailto:MDN.CJRURSCEstJ1RH-CJRRCSUEasternJ1HR.DND@forces.gc.ca?subject=${encodeURIComponent('(Vérification Dossier Cadet)')}`;
      window.location.href = mailtoLink;
      return;
    }
    if (this.selectedEmailBankTemplate() === 'demande_nav_tan') {
      const mailtoLink = `mailto:CRFCQcReclamations@forces.gc.ca?subject=${encodeURIComponent(subject)}`;
      window.location.href = mailtoLink;
      return;
    }
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}`;
    window.location.href = mailtoLink;
  } catch (err) {
    console.error("Failed to copy", err);
  }
}

export async function exportToOutlookCaf101(this: any) {
  try {
    const htmlContent = this.getCompliantPforEmailHtml();
    const textContent = this.getCompliantPforEmailPlain();
    const subject = this.i18n?.t
      ? this.i18n.t('subject.pfor_caf101')
      : "(1/2) Collège militaire canadien - Séance d'information virtuelle/Canadian Military College - Virtual information session";

    await copyHtmlAndTextToClipboard(htmlContent, textContent);

    this.copiedEmailCaf101.set(true);
    setTimeout(() => this.copiedEmailCaf101.set(false), 3000);

    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}`;
    window.location.href = mailtoLink;
  } catch (err) {
    console.error("Failed to copy CAF 101 email", err);
  }
}

export async function exportToOutlookLienPa(this: any) {
  try {
    const htmlContent = this.getCompliantPforLienPaEmailHtml();
    const textContent = this.getCompliantPforLienPaEmailPlain();
    const subject = this.i18n?.t
      ? this.i18n.t('subject.pfor_lien_pa')
      : "(2/2) Collège militaire canadien - Portail d'admission/Canadian Military College - Admission Portal";

    await copyHtmlAndTextToClipboard(htmlContent, textContent);

    this.copiedEmailLienPa.set(true);
    setTimeout(() => this.copiedEmailLienPa.set(false), 3000);

    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}`;
    window.location.href = mailtoLink;
  } catch (err) {
    console.error("Failed to copy Lien PA email", err);
  }
}

export async function copyNote(this: any) {
  try {
    await navigator.clipboard.writeText(this.displayedNote());
    this.copiedNote.set(true);
    setTimeout(() => this.copiedNote.set(false), 2000);
  } catch (err) {
    console.error("Failed to copy", err);
  }
}
