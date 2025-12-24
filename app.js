// chapter 1= Alert //
// 1. Write a script to greet your website visitor using JS alert
alert("Welcome to js world")
// 2. Write a script to display following message on your web page:
alert("Error! Please enter a valid password.")
// 3. Write a script to display following message on your web page: (Hint : Use line break)
alert(`Welcome to js land.. \nHappy Ending`)
// 4. Write a script to display following messages in sequence:
alert(`Javascript Alert \n Welcome to js land...` )
alert(`Javascript Alert \n Happy Coding!\n      prevent this page from creating additional dialogs` )
// 5. Generate the following message through browser’s developer console:
alert(`Javascript Alert \n \nHello.. I can run JS through my webbrowser's console ` )
// chapter 2= "VARIABLES FOR STRINGS"
// 1. Declare a variable called username.
// var username
// 2. Declare a variable called myName & assign to it a string that represents your Full Name.
//  var MyName="Talha"
//  3. Write script to
// a) Declare a JS variable, titled message.
// b) Assign “Hello World” to variable message
// c) Display the message in alert box.
var message="hello world"
alert(message)
// 4. Write a script to save student’s bio data in JS variables and
// show the data in alert boxes.
var username="Ali"
alert(username)
var userage="15"
alert(userage)
var line="Certified mobile app development"
alert(line)
// 5. Write a script to display the following alert using one JS
// variable:
var msg="Pizza \nPizz\nPiz\npi\npi"
alert(msg)
// 6. Declare a variable called email and assign to it a string that
// represents your Email Address(e.g. example@example.com).
// Show the blow mentioned message in an alert box.(Hint: use
// string concatenation)
var email="talha165@gmail.com"
alert("My email is "+ email)
// 7. Declare a variable called book & give it the value “A
// /smarter way to learn JavaScript”. Display the following
// message in an alert box:/ 
var book= "A smarter way to learn JavaScript"
alert(`I am trying to learn from the book `+book )
// 8. Write a script to display this in browser through JS
document.writeln("Yeah! I can write HTML content through js")
// 9. Store following string in a variable and show in alert and
// browser through JS
var symbol="▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬"
alert(symbol)
// chapter 3=VARIABLES FOR NUMBERS
// 1. Declare a variable called age & assign to it your age. Show
// your age in an alert box.
var age =15
alert("I am "+age+ "years old")
// 2. Declare & initialize a variable to keep track of how many
// times a visitor has visited a web page. Show his/her
// number of visits on your web page. For example: “You
// have visited this site N times”.
var visits="You have visited this site 14 times"
document.writeln(visits)
// 3. Declare a variable called birthYear & assign to it your
// birth year. Show the following message in your browser:
var birthyear= 2007
document.writeln( "My birth year is"+ birthyear)
// 4. A visitor visits an online clothing store
// www.xyzClothing.com . Write a script to store in variables
// the following information:
// a. Visitor’s name
// b. Product title
// c. Quantity i.e. how many products a visitor wants to
// order
// Show the following message in your browser: “John
// Doe ordered 5 T-shirt(s) on XYZ Clothing store”.
var data = prompt("visitorname")
var product = prompt("quantity")
var branch=prompt("visitingwebsite")
console.log( data,product,branch)
// chapter 4=VARIABLE NAMES: LEGAL & ILLEGAL
// 1. Declare 3 variables in one statement.
// var name,age,city
// 2. Declare 5 legal & 5 illegal variable names.
// var username;
// var ahmed;
// var age;
// var fix;
// var total;
// var 5user;
// var @Gmail;
// var !Navigate;
// var my name;
// var ali-ali;
// 3. Display this in your browser
// a) A heading stating “Rules for naming JS variables”
// b) Variable names can only contain ______, ______,
// ______ and ______.
// For example $my_1stVariable
// c) Variables must begin with a ______, ______ or
// _____. For example $name, _name or name
// d) Variable names are case _________
// e) Variable names should not be JS _________
document.writeln("<h1>Rules for naming JS variables</h1>");
document.writeln("<p>Variable names can only contain letters, numbers, $ and _. <br>");
document.writeln("<p>Variables must begin with a letter, $ or _. <br>");
document.writeln("<p>Variable names are case <b>sensitive</b>.</p>");
document.writeln("<p>Variable names should not be JS <b>keywords</b>.</p>");
// chapter 5=MATH EXPRESSIONS
// 1. Write a program that take two numbers & add them in a
// new variable. Show the result in your browser.
    var num1 = prompt("Enter first number:");
    var num2 = prompt("Enter second number:");
    var sum = Number(num1) + Number(num2);
    document.writeln("The sum is: " + sum);
    // 2. Repeat task1 for subtraction, multiplication, division &
// modulus.
 var num1 = prompt("Enter first number:");
    var num2 = prompt("Enter second number:");
    var sub = Number(num1) - Number(num2);
    document.writeln("The subtraction is: " + sub);
     var num1 = prompt("Enter first number:");
        var num2 = prompt("Enter second number:");
    var mul = Number(num1) * Number(num2);
    document.writeln("The multiple is: " + mul);
     var num1 = prompt("Enter first number:");
        var num2 = prompt("Enter second number:");
    var div = Number(num1) / Number(num2);
    document.writeln("The division is: " + div);
     var num1 = prompt("Enter first number:");
        var num2 = prompt("Enter second number:");
    var mod = Number(num1) % Number(num2);
    document.writeln("The modulus is: " + mod);
    // 3. Do the following using JS Mathematic Expressions
    // a. Declare a variable
    var num;
    // b. Show value after declaration
    document.writeln("Value after variable declaration is: " + num + "<br>");

    // c. Initialize the variable
    num = 5;

    // d. Show initial value
    document.writeln("Initial value: " + num + "<br>");

    // e. Increment the variable
    num++;

    // f. Show value after increment
    document.writeln("Value after increment is: " + num + "<br>");

    // g. Add 7 to the variable
    num = num + 7;

    // h. Show value after addition
    document.writeln("Value after addition is: " + num + "<br>");

    // i. Decrement the variable
    num--;

    // j. Show value after decrement
    document.writeln("Value after decrement is: " + num + "<br>");

    // k. Show remainder after dividing by 3
    var remainder = num % 3;

    // l. Output remainder
    document.writeln("The remainder is: " + remainder+ "</br>");
    // 4. Cost of one movie ticket is 600 PKR. Write a script to
// store
// ticket price in a variable & calculate the cost of buying 5
// tickets
var ticket=600
document.writeln("Total cost to buy 5 tickets to a movie is"+ticket*5 +"<br>")
// 5. Write a script to display multiplication table of any
// number in your browser. E.g
document.writeln("Table of 4 <Br>")
var number=4
document.writeln(number*1 +"<Br>")
document.writeln(number*2 +"<Br>")
document.writeln(number*3 +"<Br>")
document.writeln(number*4 +"<Br>")
document.writeln(number*5 +"<Br>")
document.writeln(number*6 +"<Br>")
document.writeln(number*7 +"<Br>")
document.writeln(number*8 +"<Br>")
document.writeln(number*9 +"<Br>")
document.writeln(number*10 +"<Br>")
// 6. The Temperature Converter: It’s hot out! Let’s make a
// converter based on the steps here.
// a. Store a Celsius temperature into a variable.
// b. Convert it to Fahrenheit & output “NNoC is NNoF”.
// c. Now store a Fahrenheit temperature into a variable.
// d. Convert it to Celsius & output “NNoF is NNoC”.
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.writeln(celsius + "°C is " + fahrenheit + "°F")+"<br>";

    var fTemp = 70;
    var cTemp = (fTemp - 32) * 5/9;
   "<br>"+document.writeln(fTemp + "°F is " + cTemp + "°C") +"<br>";
//    7. Write a program to implement checkout process of a
// shopping cart system for an e-commerce website. Store
// the following in Variable
// a. Price of item 1
// b. Price of item 2
// c. Ordered quantity of item 1
// d. Ordered Quantity of item 2
// e. Shipping charges

// Compute the total cost & show the receipt in your browser.
document.writeln("<h4>SHOPPPING CART</h6>")
var price1= 650
document.writeln("price of 1 item is "+price1)
var quantity1=3
document.writeln("Quantity of item 1 is "+quantity1)
var price2= 100
document.writeln("price of 2 item is "+price2)
var quantity2=7
document.writeln("Quantity of item 2 is "+quantity1)
var charges=100
var total=(price1*quantity1+price2*quantity2+charges)
document.writeln("Total cost is"+total)
// 8. Store total marks & marks obtained by a student in 2
// variables. Compute the percentage & show the result in
// your browser
document.writeln("<h4>Marksheet</h4>")
var totalmarks=980
document.writeln("The Total MArks is"+ totalmarks)
var obtain=804
document.writeln("The Obtain MArks is"+ obtain)
document.writeln("percentage is "+(obtain/totalmarks)*100)
// 9. Assume we have 10 US dollars & 25 Saudi Riyals. Write a
// script to convert the total currency to Pakistani Rupees.
// Perform all calculations in a single expression.
// (Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee
// and 1 Saudi Riyal = 28 Pakistani Rupee)
var usa=10
var saudia=25
var pak2=28
var pak=104.80
var Total=(usa*pak+saudia*pak2)
document.writeln("Total rupees"+Total +"<br>")

// 10. Write a program to initialize a variable with some
// number and do arithmetic in following sequence:
// a. Add 5
// b. Multiply by 10
// c. Divide the result by 2
// Perform all calculations in a single expression
var exp=2
var calculation=(exp+5*10/2)
document.writeln("Total calculation is"+calculation)
// 11. The Age Calculator: Forgot how old someone is?
// Calculate it!
// a. Store the current year in a variable.
// b. Store their birth year in a variable.
// c. Calculate their 2 possible ages based on the stored
// values.

// Output them to the screen like so: “They are either NN or NN
// years old”.
var year=2025
var current=2007
var totalage=(year-current)
document.writeln("Your age is"+totalage)
// 12. The Geometrizer: Calculate properties of a circle.
// a. Store a radius into a variable.

// MATH EXPRESSIONS | JAVASCRIPT

// Page 8 of 9
// b. Calculate the circumference based on the radius, and
// output “The circumference is NN”.
// (Hint : Circumference of a circle = 2 π r , π = 3.142)
// Calculate the area based on the radius, and output “The
// area is NN”. (Hint : Area of a circle = π r2, π = 3.142)
var rad=20
document.writeln("Radius of a Circle is"+rad)
document.writeln("circrum of a circle is"+rad*3.142*2)
document.writeln("Area of a circle is"+rad**2*3.142)
// 13. The Lifetime Supply Calculator: Ever wonder how
// much a “lifetime supply” of your favorite snack is?
// Wonder no more.
// a. Store your favorite snack into a variable
// b. Store your current age into a variable.
// c. Store a maximum age into a variable.
// d. Store an estimated amount per day (as a number).
// e. Calculate how many would you eat total for the rest of
// your life.
// Output the result to the screen like so: “You will need
// NNNN to last you until the ripe old age of NN”.
var snack="chips"
document.writeln("Your favourite item is "+snack)
var age=18
document.writeln("Current age"+age)
 var maxage=65
 document.writeln("Your max age is"+maxage)
 var estimate=3
  document.writeln("Amount of snackes per day"+estimate)
  var totalage=(maxage-age)
  var totalneed=(totalage*365*estimate)
  document.writeln("You will need"+totalneed+"to last you until the ripe old age of 65")

