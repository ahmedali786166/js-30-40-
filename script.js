// // // chap # 31 - 34 


// // // task 01 

var todayDate = new Date();
document.write(todayDate);
// // task 02  
var month = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
var todayDate = new Date()

var currentMonth = todayDate.getMonth();
alert(month[currentMonth]);
// // task 03   
var todayDate = new Date();
var dayName = todayDate.toString().slice(0, 3);
alert(dayName);
// // task 04   
var todayDate = new Date();
var currentDay = todayDate.getDay();
if (currentDay == 0 || currentDay == 6) {
    alert("It's funday");
}
// // task 05  
var todayDate = new Date();
var currentDate = todayDate.getDate();
if (currentDate < 16) {
    alert('First fifteen days of the month');
}
else {
    alert('Last days of the month');
}
// // task 06   
var todayDate = new Date()
var targetDate = new Date("January 7, 1970");
var milliseconds = targetDate.getTime();
var minutesSince = milliseconds / (1000 * 60);
document.write('Current Date : ' + todayDate + '<br>' + '<br>')

document.write('Elapsed miliseconds since January 1, 1970 : ' + milliseconds + '<br>' + '<br>');
document.write('Elapsed minutes since January 1, 1970 : ' + minutesSince);
// // task 07   
var todayDate = new Date();
var hours = todayDate.getHours();
if (hours < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}
// // task 08  
var laterDate = new Date(2020, 12, 0);
document.write('Later date :' + laterDate);
// // task 09   
var lastRamadan = new Date("March 1, 2025");
var today = new Date();
var difference = today - lastRamadan;
var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));
alert("Days passed since last Ramadan: " + daysPassed);
// // task 10   
var referenceDate = new Date("December 5, 2015 22:50:16 GMT");
var startOf2015 = new Date("January 1, 2015 00:00:00 GMT");
var diff = referenceDate - startOf2015;
var secondsElapsed = Math.floor(diff / 1000);
document.write("Seconds elapsed between Jan 1, 2015 and the reference date: " + secondsElapsed);
// // task 11  
var currentDate = new Date();
var currentHours = currentDate.getHours();
document.write("Current date: " + currentDate + "<br>");
currentDate.setHours(currentHours + 1);
document.write("1 hour ahead, it will be: " + currentDate);
// // task 12  
var currentDate = new Date();
alert("Current date: " + currentDate);
currentDate.setFullYear(currentDate.getFullYear() - 100);
alert("100 years back, it was: " + currentDate);
// // task 13  
var age = prompt("Enter your age:");
var currentYear = new Date().getFullYear();
var birthYear = currentYear - age;
document.write("Your age is: " + age + "<br>");
document.write("Your birth year is: " + birthYear);
// // task 14  
var customerName = "Ashar";
var currentMonth = "February";
var units = 410;
var chargesPerUnit = 16;
var latePaymentSurcharge = 350;
var netAmount = units * chargesPerUnit;
var grossAmount = netAmount + latePaymentSurcharge;
document.write("<h2>K-Electric Bill</h2>");
document.write("Customer Name: " + customerName + "<br>");
document.write("Current Month: " + currentMonth + "<br>");
document.write("Number of Units: " + units + "<br>");
document.write("Charges per Unit: " + chargesPerUnit.toFixed(2) + "<br>");
document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
document.write("Late Payment Surcharge: " + latePaymentSurcharge.toFixed(2) + "<br>");
document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));  



// // // chap 35 - 38 



// // // task 01


function getCurrentTime(){

    var currentTime = new Date()

    document.write(currentTime)
}


// // task 02


function greetUser(firstName, lastName) {

    var firstName = prompt('Enter here your firstname :')
    var lastName = prompt('Enter here your firstname :')
    var fullName = firstName + " " + lastName;
    alert("Hello, " + fullName + "!");
    
}

// // task 03


function sumOfTwoNumber() {

    var num1 = +prompt('Enter here first number you wanna add')
    var num2 = +prompt('Enter here a number you wanna add with first number')

    var finalResult = num1 + num2 
    alert(finalResult)
return finalResult
    
}


// // task 04 

function calculator(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num1 / num2;
    } else {
        return "Invalid Operator";
    }


    
}

var result = calculator(10, 5, "+");
document.write("Result: " + result);


// // task 05

function square(num) {
    var result = num * num;

alert("Square: " + result);
}


// // task 06


function factorial() {

    var num = +prompt("Enter the number you want the factorial of:");
    var result = 1;

    for (var i = 1; i <= num; i++) {
        result *= i;
    }

    alert("Factorial is: " + result);
}



// // task 07


function counting() {

    var start = +prompt('Enter here from where to start your counting')
    var end = +prompt('Enter here where you want to stop counting')
    for (var i = start; i <= end; i++) {
        document.write(i + "<br>");
    }
}



// // task 08


function calculateHypotenuse(base, perpendicular) {


    var base = +prompt("Enter here base of your triangle")
    var perpendicular = +prompt("Enter here perpendicular of your triangle")
    function square(num) {
        return num * num;
    }

    var hypotenuse = Math.sqrt(square(base) + square(perpendicular));

    alert("Hypotenuse: " + hypotenuse);


}


// // task 09



function calculateArea(width , height){

    var area = width * height
    
return area

} 

var width = 15
var height = 10

// // Argument as Variable
var result = calculateArea(width , height)

// // Argument as value

var result = calculateArea(10 , 15)

alert(result)



// // task 10

function checkPalindrome(word) {

    var reversed = word.split('').reverse().join('');

    if (word === reversed) {
        return 'Yes this is palindrome';
    } else {
        return 'No this is not an palindrome';
    }

}

var myWord = "madam";
var result = checkPalindrome(myWord);

alert(result); 



// // task # 11


function capitalizeFirstLetter(str) {


    var words = str.split(' ');

    for (var i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }

    return words.join(' ');
}

var myString = 'the quick brown fox';
var result = capitalizeFirstLetter(myString);

alert(result); 


// // task # 12 

function findLongestWord(str) {
    
    var words = str.split(' ');
    
    var longestWord = "";

    for (var i = 0; i < words.length; i++) {
 
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }

    return longestWord;
}

var mySentence = 'Web Development Tutorial';
var result = findLongestWord(mySentence);

console.log(result);


// // task 13 

function countLetter(str, letter) {
    
    var count = 0;

   
    for (var i = 0; i < str.length; i++) {
       
        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count = count + 1;
        }
    }

 
    return count;
}

var myText = 'JSResourceS.com';
var letterToFind = 'o';
var result = countLetter(myText, letterToFind);

alert("The letter '" + letterToFind + "' appears " + result + " times."); 


// // task 14 



function calcCircumference(radius) {
   
    var circumference = 2 * Math.PI * radius;
    
  
    alert("The circumference is " + circumference.toFixed(2));
}


function calcArea(radius) {

    var area = Math.PI * (radius * radius);
    

    alert("The area is " + area.toFixed(2));
}

var myRadius = 5;

calcCircumference(myRadius); 
calcArea(myRadius);          






// // // chap 38 - 42


// // // task # 01


function power(a, b) {
    
    var result = 1;

    for (var i = 1; i <= b; i++) {
        result *= a;
    }
    return result;
}

alert(power(2, 3)); 


// // task # 02


function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}

var year = prompt("Enter a year:");
alert(isLeapYear(year));


// // task # 03


function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function calculateArea(a, b, c) {
    var S = calculateS(a, b, c);
    return Math.sqrt(S * (S - a) * (S - b) * (S - c));
}

console.log(calculateArea(3, 4, 5));



// // task # 04


function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
    var total = m1 + m2 + m3;
    return (total / 300) * 100;
}

function mainFunction() {
    var m1 = +prompt("Enter marks 1:");
    var m2 = +prompt("Enter marks 2:");
    var m3 = +prompt("Enter marks 3:");

    var avg = average(m1, m2, m3);
    var per = percentage(m1, m2, m3);

    document.write("Average: " + avg + "<br>");
    document.write("Percentage: " + per + "%");
}

mainFunction();



// // task 05

function myIndexOf(str, char) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
            
        }
    }
}

console.log(myIndexOf("hello", "e")); 


// // task # 06



function removeVowels(sentence) {
    var result = "";
    for (var i = 0; i < sentence.length; i++) {
        var ch = sentence[i].toLowerCase();
        if (ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u') {
            result += sentence[i];
            console.log(result)
        }
    }
    return result;
}

alert(removeVowels("Hello World"));



// // task # 07

function countDoubleVowels(text) {
    var count = 0;

    for (var i = 0; i < text.length - 1; i++) {
        var pair = text[i].toLowerCase() + text[i + 1].toLowerCase();

        switch (pair) {
            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":
                count++;
        }
    }
    return count;
}

alert(countDoubleVowels("Pleases read this application and give me gratuity"));


// // task # 08


function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

var distance = +prompt("Enter distance in KM:");

document.write("Meters: " + toMeters(distance) + "<br>");
document.write("Feet: " + toFeet(distance) + "<br>");
document.write("Inches: " + toInches(distance) + "<br>");
document.write("Centimeters: " + toCentimeters(distance));



// //  task # 09

function calculateOvertime(hours) {
    if (hours > 40) {
        var overtimeHours = hours - 40;
        return overtimeHours * 12;
    } else {
        return 0;
    }
}

var hoursWorked = +prompt("Enter total hours worked:");
var overtimePay = calculateOvertime(hoursWorked);

document.write("Overtime Pay: Rs. " + overtimePay);


// // task # 10 

var amount = +prompt("Enter amount to withdraw:");

var hundreds = Math.floor(amount / 100);
var remainder = amount % 100;

var fifties = Math.floor(remainder / 50);
remainder = remainder % 50;

var tens = Math.floor(remainder / 10);

document.write("You will have:<br>");
document.write(hundreds + " hundred notes<br>");
document.write(fifties + " fifty notes<br>");
document.write(tens + " ten notes");







