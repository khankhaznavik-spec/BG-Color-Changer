let colors = [
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#008000" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Orange", hex: "#FFA500" },
  { name: "Purple", hex: "#800080" },
  { name: "Pink", hex: "#FFC0CB" },
  { name: "Teal", hex: "#008080" },
  { name: "Black", hex: "#000000" },
  { name: "Gray", hex: "#808080" },

  { name: "Coral", hex: "#FF7F50" },
  { name: "Crimson", hex: "#DC143C" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Magenta", hex: "#FF00FF" },
  { name: "Lime", hex: "#00FF00" },
  { name: "Indigo", hex: "#4B0082" },
  { name: "Violet", hex: "#EE82EE" },
  { name: "Gold", hex: "#FFD700" },
  { name: "Silver", hex: "#C0C0C0" },
  { name: "Beige", hex: "#F5F5DC" },
  { name: "Brown", hex: "#A52A2A" },
  { name: "Chocolate", hex: "#D2691E" },
  { name: "Tomato", hex: "#FF6347" },
  { name: "Salmon", hex: "#FA8072" },
  { name: "Khaki", hex: "#F0E68C" },
  { name: "Lavender", hex: "#E6E6FA" },
  { name: "Plum", hex: "#DDA0DD" },
  { name: "Turquoise", hex: "#40E0D0" },
  { name: "Aqua", hex: "#00FFFF" },
  { name: "Olive", hex: "#808000" },
  { name: "Navy", hex: "#000080" },
  { name: "Maroon", hex: "#800000" },
  { name: "MintCream", hex: "#F5FFFA" },
  { name: "SlateBlue", hex: "#6A5ACD" },
  { name: "DarkGreen", hex: "#006400" },
  { name: "LightBlue", hex: "#ADD8E6" },
  { name: "SkyBlue", hex: "#87CEEB" },
  { name: "DeepPink", hex: "#FF1493" },
  { name: "FireBrick", hex: "#B22222" },
  { name: "SeaGreen", hex: "#2E8B57" }
];

function changeColor() {
  let randomIndex = Math.floor(Math.random() * colors.length);
  let selectedColor = colors[randomIndex];
// console.log(selectedColor)
  document.body.style.background = selectedColor.hex;
  
  console.log(document.getElementById("colorName").innerText = "Color: " + selectedColor.name)
}