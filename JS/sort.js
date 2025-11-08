// Selection Sort (ascending order)
//----------------------------------------------
// Time Complexity
// Best / Worst / Average: O(n²)
// Space Complexity: O(1) (no extra arrays)
function sortArray(arr) {
  let n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (j = i + 1; j < n; j++) {
      if (arr[i] > arr[j]) {
        // use < for desc order
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
  }
  return arr;
}

// Example
const numbers = [5, 2, 9, 1, 3];
console.log("Selection sort (asc) : ",sortArray(numbers));
//=================================================
//Bubble Sort (Desc)
// Time Complexity
// Best case: O(n) (if optimized with a swap flag)
// Worst case: O(n²)
//Space: O(1)

function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] < arr[j + 1]) {
        // use > for asc order
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// Example
console.log("Bubble Sort (desc) : ", bubbleSort(numbers));
