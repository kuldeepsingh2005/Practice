 
//write a code to add a number in front of array

function addNumberInFront(arr, num) {
  arr.unshift(num);
  return arr;
}

const array = [2, 3, 4, 5];

console.log("Original array:", array);

console.log("After adding 1 in front:", addNumberInFront(array, 1));
