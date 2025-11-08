function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Usage
const handleSearch = debounce((test) => {
  console.log("API Call for:", test);
}, 500);

const abcd = async () => {
  // Simulating input
  handleSearch("R");
  handleSearch("Re");
  handleSearch("Rea");
  handleSearch("Reac");
  handleSearch("React");
  await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, 1000);
  }); // if we stoped for fiew micro seconds then also its called
  handleSearch("React S");
  handleSearch("React Su");
  handleSearch("React Sup");
  handleSearch("React Supe");
  handleSearch("React Super");
  // Only the last one ("React Super") triggers the API after 500ms of typing ended
};
abcd();
