/**
 * Count complete questionnaire answers and report categories close to the highest score.
 * @param {('vata'|'pitta'|'kapha')[]} answers
 */
export function score(answers) {
  if (!Array.isArray(answers) || answers.length === 0) {
    throw new TypeError("Expected a non-empty array of answers");
  }

  const scores = { vata: 0, pitta: 0, kapha: 0 };
  for (const answer of answers) {
    if (typeof answer !== "string" || !Object.hasOwn(scores, answer)) {
      throw new TypeError("Each answer must be vata, pitta, or kapha");
    }
    scores[answer] += 1;
  }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const highestScore = sorted[0][1];
  const leaders = sorted.filter(([, count]) => highestScore - count <= 2)
    .map(([type]) => type);
  return { scores, leaders };
}
