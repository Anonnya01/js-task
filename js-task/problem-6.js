// /** Problem 06 :  (Current Salary )  */

var experience = 30;
var startingSalary = 45000;

if (
  startingSalary > 0 &&
  startingSalary <= 10 ** 6 &&
  experience > 0 &&
  experience <= 50
) {
  for (let n = 0; n < experience; n++) {
    startingSalary += startingSalary * 0.05;
  }
  console.log(startingSalary.toFixed(2));
} else {
  console.log("invalid info");
}
