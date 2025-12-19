const fetchData = (input, delay, isSuccessful) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSuccessful) {
        resolve(input * 10);
      } else {
        reject(`Error in Request ${input}`);
      }
    }, delay);
  });
};

fetchData(11,100,true)
  .then((num) => {
    console.log("Received:", num);
    return num * 2; 
  })
  .then((processedNum) => {
    console.log("Processed: value", processedNum);
    return processedNum * 10;
  })
  .then((final) => {
    console.log(`Final Value:${final}`);
  })
  .catch((err) => {
    console.error(err);
  });

  const promises = [
  fetchData(1, 1000, true),
  fetchData(2, 2000, true),
  fetchData(3, 500, false) 
];

Promise.all(promises)
  .then((values) => {
    const sum = values.reduce((a, b) => a + b, 0);
    console.log("Total Sum:", sum);
  })
  .catch((err) => {
    console.error("Some promises not complete:", err);
  });

  Promise.any(promises)
  .then((firstValue) => {
    console.log("The first successful result:", firstValue);
  })
  .catch((err) => {
    console.error("All promises failed.");
  });

  Promise.allSettled(promises)
  .then((results) => {
    const successfulData = results
      .filter(res => res.status === 'fulfilled')
      .map(res => res.value);

    console.log("Successful Data:", successfulData);
  });