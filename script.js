/* ---------- GLOBAL VARIABLES ---------- */

let isSorting = false;
let isPaused = false;
let comparisons = 0;
let swaps = 0;
let access = 0;

async function delay() {
  let speed = document.getElementById("speedSlider").value;

  await new Promise((r) => setTimeout(r, (101 - speed) * 5));

  while (isPaused) {
    await new Promise((r) => setTimeout(r, 100));
  }
}

/* ---------- ARRAY SIZE SLIDER ---------- */

let sizeSlider;

window.onload = function () {
  sizeSlider = document.getElementById("sizeSlider");
};

/* ---------- GENERATE ARRAY ---------- */

function generateArray() {
  comparisons = 0;
  swaps = 0;
  access = 0;

  if (document.getElementById("comparisons"))
    document.getElementById("comparisons").innerText = "Comparisons: 0";

  if (document.getElementById("swaps"))
    document.getElementById("swaps").innerText = "Swaps: 0";

  if (document.getElementById("access"))
    document.getElementById("access").innerText = "Array Access: 0";

  let container = document.getElementById("array");

  container.innerHTML = "";

  let size = sizeSlider.value;

  for (let i = 0; i < size; i++) {
    let value = Math.floor(Math.random() * 250) + 20;

    let bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value + "px";

    let label = document.createElement("span");
    label.innerText = value;

    bar.appendChild(label);
    container.appendChild(bar);
  }

  document.getElementById("sortBtn").style.display = "inline-block";
  document.getElementById("algorithmSelect").style.display = "inline-block";
}

// sorting controller

async function startSort() {
  if (isSorting) return;

  let algo = document.getElementById("algorithmSelect").value;

  if (algo === "") {
    alert("Please choose a sorting algorithm");
    return;
  }

  isSorting = true;

  document.getElementById("generateBtn").style.display = "none";
  document.getElementById("sortBtn").style.display = "none";
  document.getElementById("algorithmSelect").style.display = "none";

  document.getElementById("pauseBtn").style.display = "inline-block";
  document.getElementById("restartBtn").style.display = "inline-block";

  document.getElementById("speedSlider").style.display = "inline-block";
  document.getElementById("algoInfo").style.display = "block";

  comparisons = 0;
  swaps = 0;
  access = 0;

  document.getElementById("comparisons").innerText = "Comparisons: 0";
  document.getElementById("swaps").innerText = "Swaps: 0";
  document.getElementById("access").innerText = "Array Access: 0";

  updateAlgoInfo(algo);

  if (algo === "bubble") {
    await bubbleSort();
  } else if (algo === "selection") {
    await selectionSort();
  } else if (algo === "insertion") {
    await insertionSort();
  } else if (algo === "merge") {
    await mergeSortStart();
  } else if (algo === "quick") {
    await quickSortStart();
  } else if (algo === "heap") {
    await heapSort();
  } else if (algo === "shell") {
    await shellSort();
  } else if (algo === "counting") {
    await countingSort();
  } else if (algo === "radix") {
    await radixSort();
  } else if (algo === "bucket") {
    await bucketSort();
  }

  isSorting = false;
}

/* ---------- BUBBLE SORT ---------- */

async function bubbleSort() {
  let bars = document.querySelectorAll(".bar");
  comparisons = 0; // reset comparisons at start
  document.getElementById("comparisons").innerText = "Comparisons: 0";

  for (let i = 0; i < bars.length; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {
      if (!isSorting) return;

      // highlight compared bars

      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";

      let speed = document.getElementById("speedSlider").value;

      await delay();

      // pause control
      while (isPaused) {
        await new Promise((r) => setTimeout(r, 100));
      }

      let h1 = parseInt(bars[j].style.height);
      let h2 = parseInt(bars[j + 1].style.height);

      access += 2;
      document.getElementById("access").innerText = "Array Access: " + access;

      // increase comparisons
      comparisons++;

      document.getElementById("comparisons").innerText =
        "Comparisons: " + comparisons;

      // swap condition
      if (h1 > h2) {
        swaps++;

        document.getElementById("swaps").innerText = "Swaps: " + swaps;

        // swap heights
        bars[j].style.height = h2 + "px";
        bars[j + 1].style.height = h1 + "px";

        // swap labels
        bars[j].children[0].innerText = h2;
        bars[j + 1].children[0].innerText = h1;
      }

      // restore color
      if (!isPaused) {
        bars[j].style.background = "#3b82f6";
        bars[j + 1].style.background = "#3b82f6";
      }
    }

    // mark sorted bar
    bars[bars.length - i - 1].style.background = "green";
  }

  bars[0].style.background = "green";
  isSorting = false;
}

// Selection sort
async function selectionSort() {
  let bars = document.querySelectorAll(".bar");

  for (let i = 0; i < bars.length; i++) {
    let min = i;

    for (let j = i + 1; j < bars.length; j++) {
      if (!isSorting) return;

      bars[min].style.background = "red";
      bars[j].style.background = "red";

      let speed = document.getElementById("speedSlider").value;

      await delay();

      while (isPaused) {
        await new Promise((r) => setTimeout(r, 100));
      }

      let h1 = parseInt(bars[min].style.height);
      let h2 = parseInt(bars[j].style.height);

      comparisons++;
      document.getElementById("comparisons").innerText =
        "Comparisons: " + comparisons;

      if (h2 < h1) {
        bars[min].style.background = "#3b82f6";
        min = j;
      }

      bars[j].style.background = "#3b82f6";
    }

    let temp = bars[i].style.height;
    bars[i].style.height = bars[min].style.height;
    bars[min].style.height = temp;

    swaps++;
    document.getElementById("swaps").innerText = "Swaps: " + swaps;

    let tempText = bars[i].children[0].innerText;
    bars[i].children[0].innerText = bars[min].children[0].innerText;
    bars[min].children[0].innerText = tempText;

    bars[i].style.background = "green";
  }

  isSorting = false;
}

// Insertion Sort

async function insertionSort() {
  let bars = document.querySelectorAll(".bar");

  for (let i = 1; i < bars.length; i++) {
    let key = parseInt(bars[i].style.height);
    let keyText = bars[i].children[0].innerText;

    let j = i - 1;

    while (j >= 0 && parseInt(bars[j].style.height) > key) {
      if (!isSorting) return;

      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";

      await delay();

      bars[j + 1].style.height = bars[j].style.height;
      bars[j + 1].children[0].innerText = bars[j].children[0].innerText;

      swaps++;
      document.getElementById("swaps").innerText = "Swaps: " + swaps;

      bars[j].style.background = "#3b82f6";
      bars[j + 1].style.background = "#3b82f6";

      comparisons++;
      document.getElementById("comparisons").innerText =
        "Comparisons: " + comparisons;

      j--;
    }

    bars[j + 1].style.height = key + "px";
    bars[j + 1].children[0].innerText = keyText;
  }

  bars.forEach((bar) => (bar.style.background = "green"));

  isSorting = false;
}

// Merge Sort

async function mergeSortStart() {
  let bars = document.querySelectorAll(".bar");

  let arr = [];

  for (let bar of bars) {
    arr.push(parseInt(bar.style.height));
  }

  await mergeSort(arr, 0, arr.length - 1);

  bars.forEach((bar) => (bar.style.background = "green"));
}

async function mergeSort(arr, l, r) {
  if (!isSorting) return;

  if (l >= r) return;

  let m = Math.floor((l + r) / 2);

  await mergeSort(arr, l, m);
  await mergeSort(arr, m + 1, r);

  await merge(arr, l, m, r);
}

// Merge array

async function merge(arr, l, m, r) {
  let bars = document.querySelectorAll(".bar");

  let left = arr.slice(l, m + 1);
  let right = arr.slice(m + 1, r + 1);

  let i = 0;
  let j = 0;
  let k = l;

  /* highlight left half */
  for (let x = l; x <= m; x++) {
    bars[x].style.background = "purple";
  }

  /* highlight right half */
  for (let x = m + 1; x <= r; x++) {
    bars[x].style.background = "orange";
  }

  await delay();

  while (i < left.length && j < right.length) {
    if (!isSorting) return;

    /* comparing */
    bars[k].style.background = "red";

    await delay();

    comparisons++;
    document.getElementById("comparisons").innerText =
      "Comparisons: " + comparisons;

    if (left[i] <= right[j]) {
      arr[k] = left[i];

      bars[k].style.height = left[i] + "px";
      bars[k].children[0].innerText = left[i];

      i++;
    } else {
      arr[k] = right[j];

      bars[k].style.height = right[j] + "px";
      bars[k].children[0].innerText = right[j];

      j++;
    }

    bars[k].style.background = "#3b82f6";

    k++;
  }

  /* remaining left elements */
  while (i < left.length) {
    bars[k].style.background = "red";

    await delay();

    arr[k] = left[i];

    bars[k].style.height = left[i] + "px";
    bars[k].children[0].innerText = left[i];

    bars[k].style.background = "#3b82f6";

    i++;
    k++;
  }

  /* remaining right elements */
  while (j < right.length) {
    bars[k].style.background = "red";

    await delay();

    arr[k] = right[j];

    bars[k].style.height = right[j] + "px";
    bars[k].children[0].innerText = right[j];

    bars[k].style.background = "#3b82f6";

    j++;
    k++;
  }
}

// Quick Sort

async function quickSortStart() {
  let bars = document.querySelectorAll(".bar");

  await quickSort(bars, 0, bars.length - 1);

  bars.forEach((bar) => (bar.style.background = "green"));
}

async function quickSort(bars, low, high) {
  if (!isSorting) return;
  if (low < high) {
    let pi = await partition(bars, low, high);

    await quickSort(bars, low, pi - 1);
    await quickSort(bars, pi + 1, high);
  }
}
// partion of quick sort
async function partition(bars, low, high) {
  let pivot = parseInt(bars[high].style.height);

  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (!isSorting) return;

    bars[j].style.background = "red";
    bars[high].style.background = "red";

    await delay();

    let h = parseInt(bars[j].style.height);

    access++;
    document.getElementById("access").innerText = "Array Access: " + access;

    comparisons++;

    document.getElementById("comparisons").innerText =
      "Comparisons: " + comparisons;

    if (h < pivot) {
      swaps++;
      document.getElementById("swaps").innerText = "Swaps: " + swaps;

      i++;

      let temp = bars[i].style.height;
      bars[i].style.height = bars[j].style.height;
      bars[j].style.height = temp;

      let t = bars[i].children[0].innerText;
      bars[i].children[0].innerText = bars[j].children[0].innerText;
      bars[j].children[0].innerText = t;
    }

    bars[j].style.background = "#3b82f6";
    bars[high].style.background = "#3b82f6";
  }

 // final pivot swap
let temp = bars[i + 1].style.height;
bars[i + 1].style.height = bars[high].style.height;
bars[high].style.height = temp;

let t = bars[i + 1].children[0].innerText;
bars[i + 1].children[0].innerText = bars[high].children[0].innerText;
bars[high].children[0].innerText = t;



  return i + 1;
}
//  Heap Sort
async function heapSort() {
  let bars = document.querySelectorAll(".bar");
  let n = bars.length;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    await heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    if (!isSorting) return;

    bars[0].style.background = "red";
    bars[i].style.background = "red";

    await delay();

    swapBars(0, i);

    bars[i].style.background = "green";

    await heapify(i, 0);
  }

  bars[0].style.background = "green";
}

async function heapify(n, i) {
  let bars = document.querySelectorAll(".bar");

  let largest = i;
  let l = 2 * i + 1;
  let r = 2 * i + 2;

  if (l < n && getHeight(l) > getHeight(largest)) largest = l;

  if (r < n && getHeight(r) > getHeight(largest)) largest = r;

  if (largest != i) {
    bars[i].style.background = "red";
    bars[largest].style.background = "red";

    await delay();

    swapBars(i, largest);

    bars[i].style.background = "#3b82f6";
    bars[largest].style.background = "#3b82f6";

    await heapify(n, largest);
  }
}

// Shell Sort

async function shellSort() {
  let bars = document.querySelectorAll(".bar");
  let n = bars.length;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      let temp = getHeight(i);
      let j = i;

      while (j >= gap && getHeight(j - gap) > temp) {
        if (!isSorting) return;

        bars[j].style.background = "red";
        bars[j - gap].style.background = "red";

        await delay();

        setHeight(j, getHeight(j - gap));

        bars[j].style.background = "#3b82f6";
        bars[j - gap].style.background = "#3b82f6";

        j -= gap;
      }

      setHeight(j, temp);
    }
  }

  bars.forEach((bar) => (bar.style.background = "green"));
}

// Counting Sort

async function countingSort() {
  let bars = document.querySelectorAll(".bar");

  let arr = [];

  bars.forEach((bar) => {
    arr.push(parseInt(bar.style.height));
  });

  let max = Math.max(...arr);

  let count = new Array(max + 1).fill(0);

  for (let num of arr) count[num]++;

  let index = 0;

  for (let i = 0; i < count.length; i++) {
    while (count[i] > 0) {
      if (!isSorting) return;

      bars[index].style.background = "red";

      await delay();

      bars[index].style.height = i + "px";
      bars[index].children[0].innerText = i;

      bars[index].style.background = "#3b82f6";

      index++;
      count[i]--;
    }
  }

  bars.forEach((bar) => (bar.style.background = "green"));
}

// Radix Sort

async function radixSort() {
  let bars = document.querySelectorAll(".bar");

  let arr = [];

  bars.forEach((bar) => {
    arr.push(parseInt(bar.style.height));
  });

  let max = Math.max(...arr);

  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    await countRadix(exp);
  }

  bars.forEach((bar) => (bar.style.background = "green"));
}

async function countRadix(exp) {
  let bars = document.querySelectorAll(".bar");

  let arr = [];

  bars.forEach((bar) => {
    arr.push(parseInt(bar.style.height));
  });

  let output = new Array(arr.length);
  let count = new Array(10).fill(0);

  for (let i = 0; i < arr.length; i++) count[Math.floor(arr[i] / exp) % 10]++;

  for (let i = 1; i < 10; i++) count[i] += count[i - 1];

  for (let i = arr.length - 1; i >= 0; i--) {
    let idx = Math.floor(arr[i] / exp) % 10;
    output[count[idx] - 1] = arr[i];
    count[idx]--;
  }

  for (let i = 0; i < arr.length; i++) {
    if (!isSorting) return;

    bars[i].style.background = "red";

    await delay();

    bars[i].style.height = output[i] + "px";
    bars[i].children[0].innerText = output[i];

    bars[i].style.background = "#3b82f6";
  }
}

// Bucket Sort

async function bucketSort() {
  let bars = document.querySelectorAll(".bar");

  let arr = [];

  bars.forEach((bar) => {
    arr.push(parseInt(bar.style.height));
  });

  let n = arr.length;

  let buckets = Array.from({ length: n }, () => []);

  let max = Math.max(...arr);

  for (let i = 0; i < n; i++) {
    let index = Math.floor((arr[i] / max) * (n - 1));

    buckets[index].push(arr[i]);
  }

  let k = 0;

  for (let bucket of buckets) {
    bucket.sort((a, b) => a - b);

    for (let val of bucket) {
      if (!isSorting) return;

      bars[k].style.background = "red";

      await delay();

      bars[k].style.height = val + "px";
      bars[k].children[0].innerText = val;

      bars[k].style.background = "#3b82f6";

      k++;
    }
  }

  bars.forEach((bar) => (bar.style.background = "green"));
}

// Helper Function

function getHeight(i) {
  return parseInt(document.querySelectorAll(".bar")[i].style.height);
}

function setHeight(i, val) {
  let bars = document.querySelectorAll(".bar");

  bars[i].style.height = val + "px";

  bars[i].children[0].innerText = val;
}

function swapBars(i, j) {
  let bars = document.querySelectorAll(".bar");

  let temp = bars[i].style.height;
  bars[i].style.height = bars[j].style.height;
  bars[j].style.height = temp;

  let t = bars[i].children[0].innerText;

  bars[i].children[0].innerText = bars[j].children[0].innerText;

  bars[j].children[0].innerText = t;
}

// Information
function updateAlgoInfo(algo) {
  if (algo === "bubble") {
    document.getElementById("algoTitle").innerText = "Bubble Sort";

    document.getElementById("algoDefinition").innerText =
      "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order.";

    document.getElementById("bestCase").innerText = "O(n)";
    document.getElementById("avgCase").innerText = "O(n²)";
    document.getElementById("worstCase").innerText = "O(n²)";

    document.getElementById("spaceCase").innerText = "O(1)";
    document.getElementById("stable").innerText = "Yes";
    document.getElementById("inPlace").innerText = "Yes";
  } else if (algo === "selection") {
    document.getElementById("algoTitle").innerText = "Selection Sort";

    document.getElementById("algoDefinition").innerText =
      "Selection Sort repeatedly finds the minimum element from the unsorted part and places it at the beginning.";

    document.getElementById("bestCase").innerText = "O(n²)";
    document.getElementById("avgCase").innerText = "O(n²)";
    document.getElementById("worstCase").innerText = "O(n²)";

    document.getElementById("spaceCase").innerText = "O(1)";
    document.getElementById("stable").innerText = "No";
    document.getElementById("inPlace").innerText = "Yes";
  } else if (algo === "insertion") {
    document.getElementById("algoTitle").innerText = "Insertion Sort";
    document.getElementById("algoDefinition").innerText =
      "Insertion Sort builds the sorted array one element at a time.";

    document.getElementById("bestCase").innerText = "O(n)";
    document.getElementById("avgCase").innerText = "O(n²)";
    document.getElementById("worstCase").innerText = "O(n²)";

    document.getElementById("spaceCase").innerText = "O(1)";
    document.getElementById("stable").innerText = "Yes";
    document.getElementById("inPlace").innerText = "Yes";
  } else if (algo === "merge") {
    document.getElementById("algoTitle").innerText = "Merge Sort";

    document.getElementById("algoDefinition").innerText =
      "Merge Sort divides the array into halves and merges them after sorting.";

    document.getElementById("bestCase").innerText = "O(n log n)";
    document.getElementById("avgCase").innerText = "O(n log n)";
    document.getElementById("worstCase").innerText = "O(n log n)";

    document.getElementById("spaceCase").innerText = "O(n)";
    document.getElementById("stable").innerText = "Yes";
    document.getElementById("inPlace").innerText = "No";
  } else if (algo === "quick") {
    document.getElementById("algoTitle").innerText = "Quick Sort";

    document.getElementById("algoDefinition").innerText =
      "Quick Sort selects a pivot element and partitions the array.";

    document.getElementById("bestCase").innerText = "O(n log n)";
    document.getElementById("avgCase").innerText = "O(n log n)";
    document.getElementById("worstCase").innerText = "O(n²)";

    document.getElementById("spaceCase").innerText = "O(log n)";
    document.getElementById("stable").innerText = "No";
    document.getElementById("inPlace").innerText = "Yes";
  } else if (algo === "heap") {
    document.getElementById("algoTitle").innerText = "Heap Sort";

    document.getElementById("algoDefinition").innerText =
      "Heap Sort uses a binary heap data structure to repeatedly extract the maximum element.";

    document.getElementById("bestCase").innerText = "O(n log n)";
    document.getElementById("avgCase").innerText = "O(n log n)";
    document.getElementById("worstCase").innerText = "O(n log n)";

    document.getElementById("spaceCase").innerText = "O(1)";
    document.getElementById("stable").innerText = "No";
    document.getElementById("inPlace").innerText = "Yes";
  } else if (algo === "shell") {
    document.getElementById("algoTitle").innerText = "Shell Sort";

    document.getElementById("algoDefinition").innerText =
      "Shell Sort improves insertion sort by comparing elements separated by gaps.";

    document.getElementById("bestCase").innerText = "O(n log n)";
    document.getElementById("avgCase").innerText = "O(n^1.3)";
    document.getElementById("worstCase").innerText = "O(n²)";

    document.getElementById("spaceCase").innerText = "O(1)";
    document.getElementById("stable").innerText = "No";
    document.getElementById("inPlace").innerText = "Yes";
  } else if (algo === "counting") {
    document.getElementById("algoTitle").innerText = "Counting Sort";

    document.getElementById("algoDefinition").innerText =
      "Counting Sort is a non-comparison sorting algorithm that counts occurrences of elements.";

    document.getElementById("bestCase").innerText = "O(n + k)";
    document.getElementById("avgCase").innerText = "O(n + k)";
    document.getElementById("worstCase").innerText = "O(n + k)";

    document.getElementById("spaceCase").innerText = "O(k)";
    document.getElementById("stable").innerText = "Yes";
    document.getElementById("inPlace").innerText = "No";
  } else if (algo === "radix") {
    document.getElementById("algoTitle").innerText = "Radix Sort";

    document.getElementById("algoDefinition").innerText =
      "Radix Sort sorts numbers digit by digit using a stable counting sort.";

    document.getElementById("bestCase").innerText = "O(nk)";
    document.getElementById("avgCase").innerText = "O(nk)";
    document.getElementById("worstCase").innerText = "O(nk)";

    document.getElementById("spaceCase").innerText = "O(n + k)";
    document.getElementById("stable").innerText = "Yes";
    document.getElementById("inPlace").innerText = "No";
  } else if (algo === "bucket") {
    document.getElementById("algoTitle").innerText = "Bucket Sort";

    document.getElementById("algoDefinition").innerText =
      "Bucket Sort distributes elements into buckets and sorts each bucket individually.";

    document.getElementById("bestCase").innerText = "O(n + k)";
    document.getElementById("avgCase").innerText = "O(n + k)";
    document.getElementById("worstCase").innerText = "O(n²)";

    document.getElementById("spaceCase").innerText = "O(n + k)";
    document.getElementById("stable").innerText = "Yes";
    document.getElementById("inPlace").innerText = "No";
  }
}

/* ---------- PAUSE SORT ---------- */

function pauseSort() {
  isPaused = true;

  document.getElementById("pauseBtn").style.display = "none";
  document.getElementById("resumeBtn").style.display = "inline-block";
}

/* ---------- RESUME SORT ---------- */

function resumeSort() {
  isPaused = false;

  document.getElementById("resumeBtn").style.display = "none";
  document.getElementById("pauseBtn").style.display = "inline-block";
}

/* ---------- RESTART ---------- */

function restart() {
  isSorting = false;
  isPaused = false;
  comparisons = 0;
  swaps = 0;
  access = 0;

  document.getElementById("comparisons").innerText = "Comparisons: 0";
  document.getElementById("swaps").innerText = "Swaps: 0";
  document.getElementById("access").innerText = "Array Access: 0";

  document.getElementById("array").innerHTML = "";

  document.getElementById("generateBtn").style.display = "inline-block";

  document.getElementById("algorithmSelect").style.display = "inline-block";

  document.getElementById("sortBtn").style.display = "none";

  document.getElementById("pauseBtn").style.display = "none";

  document.getElementById("resumeBtn").style.display = "none";

  document.getElementById("restartBtn").style.display = "none";

  document.getElementById("speedSlider").style.display = "none";

  document.getElementById("algoInfo").style.display = "none";
}
/* ---------- DARK MODE ---------- */

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
