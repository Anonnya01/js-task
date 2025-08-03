/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.txt";

const fileNameArray = fileName.split(".");
const fileExtension = fileNameArray[fileNameArray.length - 1];

if (fileName[0] === "#" ||fileExtension === "pdf" || fileExtension === "docx"
) {
  console.log("Store");
} 
else {
  console.log("Delete");
}
