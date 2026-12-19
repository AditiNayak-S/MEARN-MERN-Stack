const os = require('os');

const report = {
  lab: 'CSE3018 - Lab 01: Environment Setup',
  nodeVersion: process.version,
  platform: `${os.platform()} (${os.arch()})`,
  workingDir: process.cwd(),
  timestamp: new Date().toISOString(),
  status: 'READY'
};

console.log(' Environment Verification ');
console.table(report);
