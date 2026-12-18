import { StudentProfile } from '../types';

/**
 * Calculates the score for Lesson 9 Exercise 4 (Invitation Writing Studio & Register Checklist)
 * based on the saved student reflection data. Max points: 12.
 */
export function calculateLesson9InvitationScore(reflection?: StudentProfile['unit9Reflection']): number {
  if (!reflection) return 0;

  const informalWords = (reflection.informalText || '').trim().split(/\s+/).filter(Boolean).length;
  const formalWords = (reflection.formalText || '').trim().split(/\s+/).filter(Boolean).length;
  const checkedCriteriaCount = Object.values(reflection.checklistItems || {}).filter(Boolean).length;
  const hasPhoto = Boolean(reflection.photoUrl && reflection.photoUrl.trim().length > 0);
  const feedback = reflection.aiFeedback;

  let score = 0;

  // Informal draft: up to 3 pts
  if (informalWords >= 20 || hasPhoto) score += 3;
  else if (informalWords >= 10) score += 2;
  else if (informalWords > 0) score += 1;

  // Formal draft: up to 3 pts
  if (formalWords >= 25 || hasPhoto) score += 3;
  else if (formalWords >= 12) score += 2;
  else if (formalWords > 0) score += 1;

  // Self-evaluation register checklist: up to 4 pts
  score += Math.min(4, checkedCriteriaCount);

  // Handwritten notebook photo or formative evaluation: up to 2 pts
  if (hasPhoto || feedback) score += 2;

  // If evaluated with higher score, maintain highest achieved score
  if (feedback?.overallScore && typeof feedback.overallScore === 'number') {
    score = Math.max(score, feedback.overallScore);
  }

  return Math.min(12, score);
}
