/** Problem -01 ( Divide the Asset ) */
// var area = 2060;

// if (area > 0 && area <= 10 ** 9) {
//   var asset = area / 2;
//   console.log(asset);
// } else {
//   console.log("invalid");
// }

/** Problem -02 ( Cycle or Laptop ) */
// var money = 9999;

// if (money >= 25000 && money <= 10 ** 9) {
//   console.log("Laptop");
// } else if (money >= 10000) {
//   console.log("Cycle");
// } else if (money <= 9999 && money > 0) {
//   console.log("Chocolate");
// } else {
//   console.log("SAD Montu");
// }

// var lastDay = 32;
// if (3 <= lastDay) {
//   for (i = 1; i <= lastDay; i++) {
//     if (i % 4 == 0) {
//       console.log(i, "- medicine");
//     } else {
//       console.log(i, "- rest");
//     }
//   }
// } else if (lastDay > 30) {
//   console.log("Invalid date");
// } else {
//   console.log("No Plan Today or Invalid");
// }

// /** Problem -03 ( Medicine Planner ) */
// var lastDay = 6;

// if (lastDay >3 && lastDay <= 30) {
//   for (i = 1; i <= lastDay; i++) {
//     if (i % 3 == 0) {
//       console.log(i, "- medicine");
//     } else {
//       console.log(i, "- rest");
//     }
//   }
// } else {
//   console.log("No Plan Today or Invalid");
// }

// /** Problem 04 - (Delete / Store) */
// var fileName = "docx.txt";

// if (
//   fileName[0] === "#" ||
//   fileName.includes(".pdf") ||
//   fileName.includes(".docx")
// ) {
//   console.log("Store");
// } else {
//   console.log("Delete");
// }

//  problem -4
// var fileName = "pdfData.pdf";

// const fileNameArray  = fileName.split(".")
// const fileExtensionName = fileNameArray[fileNameArray.length - 1] 


// if ( fileName[0] === "#" || fileExtensionName === 'pdf' || fileExtensionName === "docx") {
//   console.log("Store");
// } else{
//     console.log("Delete");
// }

/** Problem 05 - ( PH Email Generator )  */
// var student = { name: "mewo" , roll: 96 ,department: "cse"  };

// console.log(  student.name + student.roll + "." + student.department + "@ph.ac.bd");

// var experience = 30;
// var startingSalary = 45000;

// if (
//   startingSalary > 0 &&
//   startingSalary <= 10 ** 6 &&
//   experience > 0 &&
//   experience <= 50
// ) {
//   for (let n = 0; n < experience; n++) {
//     startingSalary += startingSalary * 0.05;
//   }
//   console.log(startingSalary.toFixed(2));
// } else {
//   console.log("invalid info");
// }

/** Problem -01 ( Divide the Asset ) */
var area = 800;

if (area > 0 && area <= 10 ** 9) {
  var asset = area / 2;
  console.log(asset);
} else {
  console.log("invalid");
}

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;

if (money >= 25000 && money <= 10 ** 9) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle");
} else if (money <= 9999 && money > 0) {
  console.log("Chocolate");
} else {
  console.log("SAD Montu");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;

if (lastDay > 3 && lastDay <= 30) {
  for (i = 1; i <= lastDay; i++) {

    if (i % 3 == 0) {
      console.log(i, "- medicine");
    } else {
      console.log(i, "- rest");
    }
  }
} else {
  console.log("No Plan Today or Invalid");
}

/** Problem 04 - (Delete / Store) */
var fileName = "result.pdf";

const fileNameArray = fileName.split(".");
const fileExtension = fileNameArray[fileNameArray.length - 1];

if ( fileName[0] === "#" || fileExtension === "pdf" || fileExtension === "docx")
   {
  console.log("Store");
} else {
  console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };

console.log(
  student.name + student.roll + "." + student.department + "@ph.ac.bd"
);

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
} 
else {
  console.log("invalid info");
}


