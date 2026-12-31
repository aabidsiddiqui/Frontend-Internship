// Day 07: named exports for practising JavaScript modules.

export const makeGreeting = (name = "Student") => `Welcome, ${name}!`;

export const makeStudent = (name, course = "Frontend Development") => ({
  id: Date.now() + Math.random(),
  name,
  course
});

// Rest parameter: gathers any number of scores into an array.
export const calculateAverage = (...scores) => {
  if (scores.length === 0) return 0;
  return scores.reduce((total, score) => total + score, 0) / scores.length;
};
