// globle scope
var a = 10;
function outer() {
  var b = 20; // local scope
  console.log(a);
  console.log(b);
}
outer();
{
  // block scope
  let c = 30;
  console.log(c);
}

// make by using function
var a = 50;
function outer() {
  var b = 60;
  function inner() {
    var c = 70;
    console.log(a);
    console.log(b);
    console.log(c);
  }
  inner();
  console.log(a);
  console.log(b);
  // console.log(c);   error
}
outer();
console.log(a);
// console.log(b);   error
// console.log(c);    error
