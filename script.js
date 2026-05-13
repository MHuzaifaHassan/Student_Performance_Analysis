const form = document.getElementById('predictorForm');
const resetBtn = document.getElementById('resetBtn');
const predictedScoreEl = document.getElementById('predictedScore');
const strengthMessage = document.getElementById('strengthMessage');
const opportunityMessage = document.getElementById('opportunityMessage');
const attendanceCategoryEl = document.getElementById('attendanceCategory');
const studyCategoryEl = document.getElementById('studyCategory');
const midtermCategoryEl = document.getElementById('midtermCategory');

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const getCategory = (value, thresholds) => {
  if (value >= thresholds.high) return 'Excellent';
  if (value >= thresholds.medium) return 'Good';
  return 'Needs improvement';
};

const computePrediction = ({ attendance, studyHours, assignments, quizzes, midterm }) => {
  const attendanceScore = clamp(attendance, 0, 100) * 0.20;
  const midtermScore = clamp(midterm, 0, 100) * 0.40;
  const assignmentScore = clamp(assignments, 0, 100) * 0.16;
  const quizScore = clamp(quizzes, 0, 100) * 0.12;
  const studyScore = clamp(studyHours, 0, 12) * 1.7;
  const total = attendanceScore + midtermScore + assignmentScore + quizScore + studyScore;
  return clamp(Math.round(total * 1.02), 0, 100);
};

const createStrengthMessage = (midterm, attendance, studyHours) => {
  if (midterm >= 80) return 'Midterm performance is strong. Keep the current course and improve attendance for an even higher final score.';
  if (attendance >= 90 && studyHours >= 4) return 'Excellent attendance and study routine. Focus on assignment completion to raise the final score.';
  if (studyHours >= 5) return 'Your study routine is excellent. Maintain consistency and review midterm weak areas.';
  return 'Your midterm is a key driver. A small improvement there will yield larger gains in the final score.';
};

const createOpportunityMessage = (attendance, assignments, quizzes, midterm) => {
  const gaps = [];
  if (attendance < 80) gaps.push('attendance');
  if (assignments < 75) gaps.push('assignment results');
  if (quizzes < 75) gaps.push('quiz scores');
  if (midterm < 70) gaps.push('midterm performance');

  if (!gaps.length) return 'All key metrics are strong. Keep focusing on regular study and consistency to secure a top score.';
  return `Focus on ${gaps.join(' and ')} to move your predicted score upward.`;
};

const updateResult = () => {
  const age = Number(document.getElementById('age').value);
  const attendance = Number(document.getElementById('attendance').value);
  const studyHours = Number(document.getElementById('studyHours').value);
  const assignments = Number(document.getElementById('assignments').value);
  const quizzes = Number(document.getElementById('quizzes').value);
  const midterm = Number(document.getElementById('midterm').value);

  const score = computePrediction({ attendance, studyHours, assignments, quizzes, midterm });

  predictedScoreEl.textContent = `${score}%`;
  attendanceCategoryEl.textContent = getCategory(attendance, { high: 90, medium: 75 });
  studyCategoryEl.textContent = getCategory(studyHours, { high: 5, medium: 3 });
  midtermCategoryEl.textContent = getCategory(midterm, { high: 85, medium: 70 });
  strengthMessage.textContent = createStrengthMessage(midterm, attendance, studyHours);
  opportunityMessage.textContent = createOpportunityMessage(attendance, assignments, quizzes, midterm);
};

form.addEventListener('submit', event => {
  event.preventDefault();
  updateResult();
});

resetBtn.addEventListener('click', () => {
  form.reset();
  document.getElementById('age').value = 20;
  document.getElementById('attendance').value = 85;
  document.getElementById('studyHours').value = 3;
  document.getElementById('assignments').value = 78;
  document.getElementById('quizzes').value = 80;
  document.getElementById('midterm').value = 72;
  predictedScoreEl.textContent = '--';
  strengthMessage.textContent = 'Enter values and compute your prediction.';
  opportunityMessage.textContent = 'The tool will suggest high-impact improvements.';
  attendanceCategoryEl.textContent = '--';
  studyCategoryEl.textContent = '--';
  midtermCategoryEl.textContent = '--';
});

window.addEventListener('DOMContentLoaded', () => {
  updateResult();
});
