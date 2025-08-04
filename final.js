/** Problem -01 ( Divide the Asset ) */
var area = 100;
//write your code here
var result = area / 2;
console.log(result);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if (money >= 45000){
    console.log('Laptop');
}else if (money >= 10000){
    console.log('Cycle');
    }else {
        console.log('Chocolate');
    }


    /** Problem -03 ( Medicine Planner ) */

var lastDay = 11 ;

//write your code here

for (let day = 1; day <= lastDay; day++){
    if(day % 3 !== 0){
        console.log(day + ' - ' + 'rest');
    }else {
         console.log(day + ' - ' + 'medicine');
    }
}


/** Problem 04 - (Delete / Store) */

var fileName= "pdfData.jpg";

//write your code here

var lowerCaseFileName = fileName.toLowerCase();

if (lowerCaseFileName.endsWith('.pdf') || lowerCaseFileName.endsWith('.docx') || lowerCaseFileName.startsWith('#') ){
    console.log('Store');
}else {
    console.log('Delete');
}


/** Problem 05 - ( PH Email Generator )  */

var student= { 
        name: "jhankar" , 
        roll: 1014 ,
        department: "cse" 
    };

//write your code here

var nam = student.name.toLowerCase();
var roll = student.roll;
var department = student.department.toLowerCase();
var lastPart = '@ph.ac.bd';
var email = nam + roll + '.' + department + lastPart;

console.log(email);


/** Problem 06 :  (Current Salary )  */

var experience = 30;
var startingSalary = 45000;

//write your code here

for (var i =1; i<= experience; i++){
   var increment = startingSalary * 5 /100 ;
    startingSalary = startingSalary + increment;
}
var finalSalary = startingSalary.toFixed(2);

console.log(finalSalary);