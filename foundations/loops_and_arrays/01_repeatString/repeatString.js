const repeatString = function (name, n) {
  let a = "";
  if (n < 0) return "ERROR";
  for (let x = 0; x < n; x++) {
    a += name;
  }
  return a;
};

// Do not edit below this line
module.exports = repeatString;
