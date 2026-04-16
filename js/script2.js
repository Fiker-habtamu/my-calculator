// Calclator algorithem psudo code
/** 
	- we should hold the numbr 
	- we are gonna chose the operator 
	- we write the other number 
*/

/* 
	- first in the calculotr we click the numbers 
	- we should hold that clicked number in the variable
	- we are gonna choose the operator 
	- then write the next nubmer and also holde in the variable
*/

/* 
	- when the user clicked in that button it should hold that clickedBtn
		- to hold the clickedBtn: we use eventhandeler useing jquery
		- we create a variable to store the clicked button
		- There is a lot of buttons so to hold only that clicked button we use e.target in the event handerler 
		- then we get that clicked button
	- After we get that clicked button in the eventhandeler function we'll gonna perfrome the remaning solution in side this event handeler function, 
	- so that, the user can choose more than 1 number so we are gonna concat those number and put those numbers in one variable until the user chose the operator,
    - we should check if the clicked btn is number or not by using if statement
      - if the click btn is number we concat those numbers 
      - else 
 but if the user choose the operator we stop concate the number and we should have to find out what type of operator it is chosen and then we should have to clear the variable that hold the chosen variable.
		- we can create 2 variable to hold the number -  - the first one is hold the current clickedBtn 
    and the other one is to hold the previous clickedBtn and make the current clickedBtn empty
    - after we chose the operator we also have to check if the previous numbers is empty or not if it's empty we are gonna assign the current clickedBtn to the previous variable else the previous number have a number we do the calculation between those current and previous number 
*/

let btn = $("button");
let currentNumber = "";
let previousNumber = "";
let operator = "";
let result = 0;
const operators = ["+", "-", "x", "%", "+/-", "Ac", "", "="];
function calculate(previousNumber, currentNumber, op) {
  let numb1 = Number(previousNumber);
  let numb2 = Number(currentNumber);

  if (previousNumber == "") {
    previousNumber = currentNumber;
    currentNumber = "";
  } else {
    if (op == "+") {
      previousNumber = numb1 + numb2;
    } else if (op == "-") {
      previousNumber = numb1 + numb2;
    }else if (op == "*") {
      previousNumber = numb1 * numb2;
    }else if (op == "*") {
      previousNumber = numb1 * numb2;
    }
    currentNumber = "";
  }
}
function numbChecked(clickedBtn) {
  if (!isNumb(Number(clickedBtn))) {
    currentNumber += clickedBtn;
  } else {
    if (previesNumber == "") {
      previesNumber = currentNumber;
    }
    if (clickedBtn == "+") {
      console.log("Additon");
    } else if (clickedBtn == "-") {
      console.log("minus");
    } else if (clickedBtn == "x") {
      console.log("multiplication");
    } else if (clickedBtn == "") {
      console.log("division");
    } else if (clickedBtn == "%") {
      console.log("percentage");
    } else if (clickedBtn == "+/-") {
      console.log("sign converter");
    } else if (clickedBtn == "Ac") {
      console.log("Make it empty");
    } else if (clickedBtn == "=") {
      console.log("calculate it");
    }
  }
}

btn.on("click", (e) => {
  let clickedBtn = e.target.textContent;

  if (!operators.includes(clickedBtn)) {
    currentNumber += clickedBtn;
    console.log(currentNumber);
  } else {
    {
      if (clickedBtn == "+") {
        operator = "+";
        console.log("Additon");
        if (previousNumber == "") {
          previousNumber = currentNumber;
          currentNumber = "";
        } else {
          previousNumber = Number(previousNumber) + Number(currentNumber);
          currentNumber = "";
        }
      } else if (clickedBtn == "-") {
        operator = "-";
        console.log("sub");
        if (previousNumber == "") {
          previousNumber = currentNumber;
          currentNumber = "";
        } else {
          previousNumber = Number(previousNumber) - Number(currentNumber);
          currentNumber = "";
        }
        console.log("minus");
      } else if (clickedBtn == "x") {
        operator = "x";
        console.log("multi");
        if (previousNumber == "") {
          previousNumber = currentNumber;
          currentNumber = "";
        } else {
          previousNumber = Number(previousNumber) * Number(currentNumber);
          currentNumber = "";
        }
        console.log("multiplication");
      } else if (clickedBtn == "") {
        operator = "/";
        console.log("divi");
        if (previousNumber == "") {
          previousNumber = currentNumber;
          currentNumber = "";
        } else {
          previousNumber = Number(previousNumber) / Number(currentNumber);
          currentNumber = "";
        }

        console.log("division");
      } else if (clickedBtn == "%") {
        operator = "%";

        console.log("percentage");
      } else if (clickedBtn == "+/-") {
        console.log("sign converter");
      } else if (clickedBtn == "Ac") {
        console.log("Make it empty");
        currentNumber = "";
        previousNumber = "";
        result = 0;
      } else if (clickedBtn == "=") {
        operator = "=";
        result = Number(previousNumber) + Number(currentNumber);
        previousNumber = result;
        currentNumber = "";
        console.log(result);
        console.log("calculate it");
      }
    }
  }
});

console.log(eval("2 + 2 / 2 "));


let nubmList = [25, 24, 12];
// let operator = ["+", "-"];
let answer;

for (j = 0; j < operator.length; j++) {
  let preElements = nubmList[j];
  let curElemets = nubmList[j + 1];
  if (operator[j] == "*") {
    answer = preElements * curElemets;
  } else if (operator[j] == "+") {
    answer = preElements + curElemets;
  } else if (operator[j] == "-") {
    answer -= curElemets;
  }
}
// console.log(answer);

// console.log(2 * 2);
