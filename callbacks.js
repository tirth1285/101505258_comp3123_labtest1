// Promise that resolves after 500ms
function resolvedPromise() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("Resolved: Delayed success!");
      }, 500);
    });
  }
  
  // Promise that rejects after 500ms
  function rejectedPromise() {
    return new Promise((_, reject) => {
      setTimeout(() => {
        reject("Rejected: Delayed error!");
      }, 500);
    });
  }
  
  // Call both promises
  resolvedPromise()
    .then(result => console.log(result))
    .catch(err => console.error(err));
  
  rejectedPromise()
    .then(result => console.log(result))
    .catch(err => console.error(err));