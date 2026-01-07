// ----- pure logic (safe for tests) -----
function increment(x) {
  return x + 1;
}

// ----- browser wiring (runs only in browser) -----
if (typeof document !== "undefined") {
  let count = 0;

  const btn = document.getElementById("inc");
  const label = document.getElementById("count");

  if (btn && label) {
    btn.onclick = () => {
      count = increment(count);
      label.innerText = count;
    };
  }
}

module.exports = { increment };
