const htmlCss = require('./modules/htmlCss');
const javascript = require('./modules/javascript');
const react = require('./modules/react');
const nodeExpress = require('./modules/nodeExpress');
const mongodb = require('./modules/mongodb');
const git = require('./modules/git');
const python = require('./modules/python');
const dataAnalysis = require('./modules/dataAnalysis');
const machineLearning = require('./modules/machineLearning');
const dataStructures = require('./modules/dataStructures');
const coreJava = require('./modules/coreJava');
const sql = require('./modules/sql');

const ordered = (modules) => modules.map((m, i) => ({ ...m, order: i + 1 }));

module.exports = [
  {
    title: 'Full Stack Developer',
    description: 'Complete roadmap for becoming a full stack developer using the MERN stack.',
    category: 'Web Development',
    targetRole: 'Full Stack Developer',
    modules: ordered([htmlCss, javascript, react, nodeExpress, mongodb, git])
  },
  {
    title: 'Data Scientist',
    description: 'Roadmap covering Python, data analysis, and machine learning fundamentals.',
    category: 'Data & AI',
    targetRole: 'Data Scientist',
    modules: ordered([
      python,
      dataAnalysis,
      machineLearning,
      { ...dataStructures, title: 'Data Structures for Data Science' }
    ])
  },
  {
    title: 'Java Backend Developer',
    description: 'Java, SQL, and backend fundamentals for enterprise applications.',
    category: 'Programming',
    targetRole: 'Java Backend Developer',
    modules: ordered([coreJava, sql, dataStructures, git])
  }
];
