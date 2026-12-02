

const POINTS = {
  COMPLETE_MODULE: 20,
  COMPLETE_PATH: 50,
  TEACH_SESSION: 30,
  COMPLETE_SESSION: 20,
  HELP_STUDENT: 25,
  PASS_ASSESSMENT: 40,
  COMPLETE_PROJECT: 100
};

function levelForPoints(points) {
  return Math.floor(points / 100) + 1;
}

function xpIntoCurrentLevel(points) {
  return points % 100;
}

module.exports = { POINTS, levelForPoints, xpIntoCurrentLevel };
