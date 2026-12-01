// Q1
/*var userName = window.prompt("what is your name?")
var userAge = window.prompt("How old are you?")
var birthYear = 2026 - userAge
console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${birthYear}`);*/
//-------------------------------------------------------------------------------------------------------------


// Q2
/*var egp = window.prompt("enter the amount: ")
var usd = 47.22
var eur = 54.35
var gpb = 61.95
console.log( egp + " EGP " + "= " + "$" + (egp/usd).toFixed(2) + " USD,", "€"+(egp/eur).toFixed(2) + " EUR,", "£"+(egp/gpb).toFixed(2) + " GBP," );*/
//-------------------------------------------------------------------------------------------------------------


// Q3
/*var num = window.prompt("enter your nmber")
if(num %2 == 0){
console.log(num + " is an even number");
}else
console.log(num + " is an odd number");*/
//-------------------------------------------------------------------------------------------------------------


// Q4
/*var hour
if(hour<12){
     console.log("Good morning!");
}
else if(hour<18){
     console.log("Good afternoon!");
}else  
    console.log("Good evening!");*/
//-------------------------------------------------------------------------------------------------------------


// Q5
/*var score1 = Number(window.prompt("enter your first score:"))
var score2 = Number(window.prompt("enter your second score:"))
var score3 = Number(window.prompt("enter your third score:"))
var average = Number((score1 + score2 + score3) / 3)
if(average>= 50){
     console.log("Average: " + average.toFixed(2) + "," , "Status: Pass" );
}else
     console.log("Average: " + average.toFixed(2) + "," , "Status: Fail" );*/
//-------------------------------------------------------------------------------------------------------------


// Q6
/*var num1 = Number(window.prompt("enter the first number:"));
var num2 = Number(window.prompt("enter the second number:"));
var operator = window.prompt("enter the operator");
switch (operator) {
  case "+":
    console.log(num1 + " + " + num2, "= " + Number(num1 + num2));
    break;

  case "/":
    console.log(num1 + " / " + num2, "= " + Number(num1 / num2));
    break;

  case "*":
    console.log(num1 + " * " + num2, "= " + Number(num1 * num2));
    break;

  default:
    console.log("wrong operator");
}*/
//-------------------------------------------------------------------------------------------------------------


// Q7
/*var num = Number(window.prompt("enter the number: "))
for(var i=1; i<=10; i++){
     console.log( "7 * " + i + " = "+num*i);
}*/
//-------------------------------------------------------------------------------------------------------------


// Q8
/*var container = ""
for(var i=2; i<=10; i+=2){
     container += i     
}
console.log(container);*/
//-------------------------------------------------------------------------------------------------------------


// Q9
/*var result = 1
for(var i=5; i>=1; i--){
     result = result * i
}
console.log(result);*/
//-------------------------------------------------------------------------------------------------------------


// Q10
/*var i = 1
while((i*i)<=50){
      i++  
}
console.log(i);*/
//-------------------------------------------------------------------------------------------------------------


// Q11
/*var num1 = Number(window.prompt("enter the first number"))  //5
var num2 = Number(window.prompt("enter the second number")) //10
num1 = num1 + num2  //15
num2 = num1 - num2  //5
num1 = num1 - num2  //10
console.log("After Swaping: num1=" + num1 + ", num2=" + num2);*/
//-------------------------------------------------------------------------------------------------------------


// Q12
/*userAge = Number(window.prompt("enter your age: "))
hasTicket = window.prompt("has ticket?")
if(userAge>=18 || hasTicket == "yes"){
     console.log("Access granted True");
     
}else
     console.log("Access granted False");*/
//-------------------------------------------------------------------------------------------------------------


// Q13
/*var a = Number(window.prompt("enter the first number:"))
var b = Number(window.prompt("enter the second number:"))
var c = Number(window.prompt("enter the third number:"))
if(a>=b && a>=c){
     console.log("Largest number is: " + a);     
}
else if(b>=a && b>=c){
     console.log("Largest number is: " + b);     
}else
     console.log("Largest number is: " + c);*/    
//-------------------------------------------------------------------------------------------------------------


// Q14
/*var hours = Number(window.prompt("hours worked: "))
var rate = Number(window.prompt("hour rate: "))
var regular 
var overTimeHours = 0
var overTime = 0
var total = 0
if(hours>40){
     regular = 40*rate
     overTimeHours = hours - 40
     overTime = overTimeHours * rate * 1.5
}else{
     regular = hours * rate
     overTime = 0
}
total = regular + overTime
console.log("Regular: $"+regular+", Overtime: $"+overTime+", Total: $"+total);*/
//-------------------------------------------------------------------------------------------------------------


// Q15
/*var weight = Number(window.prompt("enter your weight:"))
var height = Number(window.prompt("enter your height:"))
var bmi = Number(weight / (height*height)).toFixed(2)
if(bmi<18.5){
     console.log("BMI: "+bmi+" - Under weight");
     
}else if(bmi<25){
     console.log("BMI: "+bmi+" - Normal");
     
}else if(bmi<30){
     console.log("BMI: "+bmi+" - Over weight");
     
}else
     console.log("BMI: "+bmi+" - Obese");*/
//-------------------------------------------------------------------------------------------------------------


// Q16
/*var amount = Number(window.prompt("enter the amount"))
var tax = Number(amount*0.1)
var discount = 0
var final = (amount + tax) - discount
if(amount>100){
     discount = Number(amount*0.05)
     console.log("Subtotal: $"+amount+", Tax: $"+tax+", Discount: $"+discount+", Final: $"+final); 
}
console.log("Subtotal: $"+amount+", Tax: $"+tax+", Discount: $"+discount+", Final: $"+final);*/
//-------------------------------------------------------------------------------------------------------------


// Q17
/*var currentBalance = Number(window.prompt("enter your currently balance:"))
var operation = window.prompt("enter the operation:")
var amount
switch(operation){
     //Balance
     case "1":
          console.log("Your balance is: $"+currentBalance);
          break
     //Withdrew
     case "2":
          amount = Number(window.prompt("enter the amount"))
          if(amount>currentBalance){
               console.log("Not enough money");
          }else{
          currentBalance = currentBalance-amount
          console.log("Withdrew: $"+amount+" New balance: $"+currentBalance);
          }
          break
     //Deposit
     case "3":
          amount = Number(window.prompt("enter the amount"))
          currentBalance = currentBalance+amount
          console.log("Deposited: $"+amount+" New balance: $"+currentBalance);
          break

     default:
          console.log("wrong operation, please try again!");
}*/
//-------------------------------------------------------------------------------------------------------------


// Q18
/*for(var i=1; i<=100; i++){
     if(i%3 == 0){
          console.log("Fizz");
          continue
          
     }
     if(i%5 == 0){
          console.log("Buzz");
          continue
          
     }

     console.log(i);
}*/
//-------------------------------------------------------------------------------------------------------------


// Q19
/*var rows = Number(window.prompt("enter the number of rows"))
var line = ""
for(var i=1; i<=rows; i++){
     for(var x=1; x<=i; x++){

          line+="*"
     }
     line+="\n"
     
     

}
console.log(line);
*/     
//-------------------------------------------------------------------------------------------------------------


// Q20
/*var number = window.prompt("enter ther number")
var total = 0
for(i=0; i<number.length; i++){
    total+= Number(number[i])
}
console.log("Sum of digits: "+total);*/
//-------------------------------------------------------------------------------------------------------------