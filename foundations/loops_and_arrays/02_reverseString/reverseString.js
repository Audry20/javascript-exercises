const reverseString = function (a) {
  let x = "";
  for (let i = a.length - 1; i >= 0; i--) {
    x += a[i];
  }
  return x;
};

// Do not edit below this line
module.exports = reverseString;
