function square(num) {
  return function(n) { return n * n; };
}
let squareIt = square(8);
alert("The square of 8 = " + squareIt(8));
