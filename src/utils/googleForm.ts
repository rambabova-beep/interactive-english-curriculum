import { GoogleFormConfig } from '../types';

export const DEFAULT_GOOGLE_FORM_CONFIG: GoogleFormConfig = {
  formId: '1FAIpQLSfzLm138mfVgtLs3_mRd_ri_p6l6uX-GGTGSBdizeWqQYKf8A',
  unitTitle: 'Interactive English Lesson Submission',
  entries: {
    studentName: 'entry.1534423426',
    unitTitle: 'entry.170704677',
    task1Score: 'entry.549649767',
    task2Score: 'entry.924761987',
    productionText: 'entry.142533221',
  },
};

/**
 * Helper to extract clean form ID even if the user pastes a full URL such as:
 * https://docs.google.com/forms/d/e/1FAIpQLSfz.../viewform
 */
export function extractCleanFormId(formIdOrUrl: string): string {
  if (!formIdOrUrl) return DEFAULT_GOOGLE_FORM_CONFIG.formId;
  const match = formIdOrUrl.match(/\/d\/e\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return match[1];
  }
  return formIdOrUrl.replace(/^.*\/d\/e\//, '').replace(/\/.*$/, '').trim();
}

/**
 * Generates the live form submission URL and pre-fill viewing link based on a lesson's GoogleFormConfig
 */
export function getGoogleFormUrls(config?: GoogleFormConfig) {
  const activeConfig = config || DEFAULT_GOOGLE_FORM_CONFIG;
  const cleanId = extractCleanFormId(activeConfig.formUrl || activeConfig.formId);

  return {
    formId: cleanId,
    actionUrl: `https://docs.google.com/forms/d/e/${cleanId}/formResponse`,
    prefillUrl: `https://docs.google.com/forms/d/e/${cleanId}/viewform`,
    directFormUrl: activeConfig.formUrl || `https://docs.google.com/forms/d/e/${cleanId}/viewform`,
    entries: activeConfig.entries,
    unitTitle: activeConfig.unitTitle,
  };
}

/**
 * Generates a pre-filled view link with query parameters encoded
 */
export function buildGoogleFormPrefillLink(
  config: GoogleFormConfig | undefined,
  data: {
    studentName?: string;
    unitTitle?: string;
    task1Score?: string;
    task2Score?: string;
    productionText?: string;
    customEntries?: Record<string, string>;
  }
): string {
  const { prefillUrl, entries } = getGoogleFormUrls(config);
  const query = new URLSearchParams();
  query.set('usp', 'pp_url');

  if (data.customEntries) {
    Object.entries(data.customEntries).forEach(([k, v]) => {
      if (k && v !== undefined && v !== null) {
        query.set(k, v);
      }
    });
  } else {
    if (entries.studentName && data.studentName) query.set(entries.studentName, data.studentName);
    if (entries.unitTitle && data.unitTitle) query.set(entries.unitTitle, data.unitTitle);
    if (entries.task1Score && data.task1Score) query.set(entries.task1Score, data.task1Score);
    if (entries.task2Score && data.task2Score) query.set(entries.task2Score, data.task2Score);
    if (entries.productionText && data.productionText) query.set(entries.productionText, data.productionText);
  }

  return `${prefillUrl}?${query.toString()}`;
}
