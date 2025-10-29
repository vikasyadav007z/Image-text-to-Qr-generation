// Get elements
const textInput = document.getElementById("text");
const generateBtn = document.getElementById("generate");
const downloadBtn = document.getElementById("download");
const clearBtn = document.getElementById("clear");
const qrContainer = document.getElementById("qrcode");

let qrCode; // to store current QR instance

// Generate QR
generateBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  if (!text) {
    alert("Please enter some text or a link first!");
    return;
  }

  // clear previous qr
  qrContainer.innerHTML = "";

  qrCode = new QRCode(qrContainer, {
    text: text,
    width: 200,
    height: 200,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
});

// Download QR
downloadBtn.addEventListener("click", () => {
  const img = qrContainer.querySelector("img") || qrContainer.querySelector("canvas");
  if (!img) {
    alert("Please generate a QR code first!");
    return;
  }

  const link = document.createElement("a");
  link.download = "qrcode.png";
  link.href = img.src || img.toDataURL("image/png");
  link.click();
});

// Clear
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  qrContainer.innerHTML = "";
});
