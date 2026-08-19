function calculate(showAlert = false) {
  let p = document.getElementById("principal").value;
  let r = document.getElementById("rate").value;
  let m = document.getElementById("months").value;

  let mode = document.getElementById("mode").value;
  let cur = document.getElementById("currency").value;
  let errorBox = document.getElementById("error");

  if (p === "" || r === "" || m === "") {
    if (showAlert) errorBox.innerText = "⚠️ Fill all fields";
    return;
  }

  errorBox.innerText = "";

  p = +p;
  r = +r;
  m = +m;

  let years = m / 12; // convert months to years

  let interest, total;

  if (mode === "simple") {
    interest = (p * r * years) / 100;
    total = p + interest;
  } else {
    total = p * Math.pow((1 + r / 100), years);
    interest = total - p;
  }

  let monthly = interest / m;

  // Progress animation
  let progress = document.getElementById("progress");
  progress.style.width = "100%";
  setTimeout(() => progress.style.width = "0%", 800);

  // Display result
  document.getElementById("interest").innerText = cur + interest.toFixed(2);
  document.getElementById("total").innerText = cur + total.toFixed(2);
  document.getElementById("monthly").innerText = cur + monthly.toFixed(2);
}

// Copy
function copyResult() {
  let text = document.getElementById("result").innerText;
  navigator.clipboard.writeText(text);
  alert("Copied!");
}

// Download
function download() {
  let text = document.getElementById("result").innerText;
  let blob = new Blob([text], { type: "text/plain" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "interest_result.txt";
  link.click();
}

// Theme
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Auto calculate
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", () => calculate(false));
});

// Enter key support
document.addEventListener("keydown", function(e) {
  if (e.key === "Enter") calculate(true);
});