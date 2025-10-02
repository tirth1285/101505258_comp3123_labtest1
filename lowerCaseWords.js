const lowerCaseWords = (inputArray) => {
    return new Promise((resolve, reject) => {
      if (!Array.isArray(inputArray)) {
        return reject(new Error("Input must be an array"));
      }
  
      const result = inputArray
        .filter(item => typeof item === "string")
        .map(str => str.toLowerCase());
  
      if (result.length === 0) {
        return reject(new Error("No string elements found in the array"));
      }
  
      resolve(result);
    });
  };
  
  // Export function
  module.exports = { lowerCaseWords };