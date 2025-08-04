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