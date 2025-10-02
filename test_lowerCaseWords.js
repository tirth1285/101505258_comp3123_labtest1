const { lowerCaseWords } = require('./lowerCaseWords');

const mixedArray = ['PIZZA', 10, true, 'PASTA', null, 'BURGER'];

lowerCaseWords(mixedArray)
  .then(res => {
    console.log("Resolved:", res);
  })
  .catch(err => {
    console.error("Rejected:", err.message);
  });