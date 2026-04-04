/*select all the buttons */

const buttons = document.querySelectorAll('button');

/* pick out the screen */

const screenDisplay = document.querySelector('.calc_screen');
console.log(screenDisplay);

/*added AFTER defining the calculate function; an empty array to store the results of calculations*/

let calculation = [];
let accumulativeCalculation;
/*define the 'calculate' function which will be used below*/
/*also below, the value is pushed to the 'calculation' array, as shown in the console if you click a few buttons*/

function calculate(button) {
  /*now we want to get rid of the commas, and we will do that above the last entry here*/
  const value = button.textContent;

  if (value === 'C') {
    calculation = [];
    screenDisplay.textContent = '.';
  } else if (value === '=') {
    screenDisplay.textContent = eval(accumulativeCalculation);
  } else {
    calculation.push(value);

    /*now we want to push this to the screen display*/
    accumulativeCalculation = calculation.join('');
    screenDisplay.textContent = accumulativeCalculation;
  }

  console.log(screenDisplay.textContent);
}

/* grab each button, and for each add an event listener (click), 
/*an event listener takes an event, then does something with it. Both actions are listed within the brackets.*/
/*in this case when the button is clicked it triggers a function.*/
/* this has a CALLBACK function which only executes when the button is actually clicked. Observe the syntax. Walk through it and maybe practice some*/

buttons.forEach((button) =>
  button.addEventListener('click', () => calculate(button)),
);
console.log('does this work');

/*Now we try and plan our javascript in a way that someone who knows how to use JS.
First thing we do is pick out the screen so we can display content.

make a const variable and give it a name that makes sense. in this case, screend
Display. pick out the id of the screen element.
method: use document.querySelector.*/
