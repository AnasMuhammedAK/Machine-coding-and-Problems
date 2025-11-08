// ✅ Ultimate Throttle: No demerits version

export function throttle(
  func,
  delay,
  options = { leading: true, trailing: true }
) {
  let timeoutId = null;
  let lastArgs, lastThis;
  let lastCallTime = 0;

  return function (...args) {
    const now = Date.now();

    // Whether to run immediately
    const shouldCallNow = options.leading && now - lastCallTime >= delay;

    // Save context and args for later
    lastArgs = args;
    lastThis = this;

    if (shouldCallNow) {
      func.apply(lastThis, lastArgs);
      lastCallTime = now;
    }

    // Setup trailing call if allowed
    if (!timeoutId && options.trailing) {
      timeoutId = setTimeout(() => {
        timeoutId = null;
        // Only run if there are saved calls since last run
        if (options.trailing && now - lastCallTime < delay) {
          func.apply(lastThis, lastArgs);
          lastCallTime = Date.now();
        }
      }, delay);
    }
  };
}

// Example 1: Throttling window resize event
const handleResize = () => {
  console.log(`Window resized to: ${window.innerWidth}x${window.innerHeight}`);
};

const throttledResize = throttle(handleResize, 1000);
window.addEventListener("resize", throttledResize);

// Example 2: Throttling expensive API calls
const fetchData = async (searchTerm) => {
  console.log(`Fetching data for: ${searchTerm}`);
  // Simulated API call
  const response = await fetch(
    `https://api.example.com/search?q=${searchTerm}`
  );
  return response.json();
};

const throttledFetchData = throttle(fetchData, 2000);

// Example 3: Throttling scroll event
const handleScroll = () => {
  console.log(`Scroll position: ${window.scrollY}`);
};

const throttledScroll = throttle(handleScroll, 500);
window.addEventListener("scroll", throttledScroll);

// Example usage with button clicks
const button = document.getElementById("submit-btn");
const handleClick = () => {
  console.log("Button clicked!");
};

const throttledClick = throttle(handleClick, 1000);
if (button) {
//   button.addEventListener("click", throttledClick);
}

// Example with search input
const searchInput = document.getElementById("search-input");
const handleSearch = (event) => {
  const searchTerm = event.target.value;
  console.log(`Searching for: ${searchTerm}`);
  throttledFetchData(searchTerm);
};

if (searchInput) {
  searchInput.addEventListener("input", handleSearch);
}
