const convertToCelsius = function (x) {
  let c = Math.round((x - 32) * (5 / 9) * 10) / 10;
  return c;
};

const convertToFahrenheit = function (x) {
  let C = Math.round((x * (9 / 5) + 32) * 10) / 10;
  return C;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
