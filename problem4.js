/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
var lowerCaseFileName = fileName.toLowerCase();

if (lowerCaseFileName.endsWith('.pdf') || lowerCaseFileName.endsWith('.docx') || lowerCaseFileName.startsWith('#') ){
    console.log('Store');
}else {
    console.log('Delete');
}