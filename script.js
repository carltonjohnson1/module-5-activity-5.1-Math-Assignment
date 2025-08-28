
// Sample data from Experiment
let numbers = [4.2, 5.1, 3.8, 4.7, 5.3];

// function for calculating the mean of the array
function calcMean(numbers){
    let sum = 0;
    for (i = 0; i < numbers.length; i++){
    sum += numbers[i];
    }
    return sum / numbers.length;
    }

// Calculating the mean
let mean = calcMean(numbers);
let roundedMean = Math.round(mean * 100) / 100;
let loggedMessage = `The Mean is: ${roundedMean}.`;
console.log(loggedMessage);


