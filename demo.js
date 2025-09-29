let display = document.getElementById("display");

function appendValue(value) {
  if (display.innerText === "0" || display.innerText === "Error") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function deleteLast() {
  if (display.innerText.length <= 1 || display.innerText === "Error") {
    display.innerText = "0";
  } else {
    display.innerText = display.innerText.slice(0, -1);
  }
}

function calculate() {
  try {
    const result = eval(display.innerText.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-'));
    display.innerText = result;
  } catch {
    display.innerText = "Error";
  }
}
