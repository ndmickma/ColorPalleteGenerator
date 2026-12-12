const paletteEl = document.getElementById("palette");
const generateBtn = document.getElementById("generate-btn");

const NUM_COLORS = 5;
const columns = [];

//converts HSL values to a #RRGGBB hex string
function hslToHex(h, s, l) {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color)
            .toString(16)
            .padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

//create the 5 cols one on page load
for(let i = 0; i < NUM_COLORS; i++) {
    const col = document.createElement("div");
    col.className = "color-col";

    const hexLabel = document.createElement("div");
    hexLabel.className = "hex-code";
    hexLabel.title = "Click to copy";

    const lockBtn = document.createElement("button");
    lockBtn.className = "lock-btn";
    lockBtn.textContent = "Lock";

    const colData = {
        element: col,
        hexLabel: hexLabel,
        lockBtn: lockBtn,
        hex: "#FFFFFF", 
        locked: false
    };

    //click hex code to copy to clipboard
    hexLabel.addEventListener("click", () => {
        navigator.clipboard.writeText(colData.hex);
        hexLabel.textContent = "Copied!";
        setTimeout(() => {
            hexLabel.textContent = colData.hex;
        }, 800);
    });

    //toggle back lock state
    lockBtn.addEventListener("click", () => {
        colData.locked = !colData.locked;
        lockBtn.textContent = colData.locked ? "Locked" : "Lock";
        lockBtn.classList.toggle("locked", colData.locked);
        lockBtn.blur(); //prevents spacebar from re-clicked the button
    });

    col.appendChild(hexLabel);
    col.appendChild(lockBtn);
    paletteEl.appendChild(col);
    columns.push(colData);
}

//generate 5 harmonious colors based or one random starting hue
function generatePalette() {
    const baseHue = Math.floor(Math.random() * 360);
    const saturation = 45 + Math.floor(Math.random() * 35); //45% to 80%

    columns.forEach((col, index) => {
        if(col.locked) return;

        //shift hue slightly for each column so the colors look nice together (harmonious)
        const hue = (baseHue + index * 28) % 360;
        const lightness = 40 + (index % 3) * 15; //40%, 55%, or 70%
        const hex = hslToHex(hue, saturation, lightness);

        col.hex = hex;
        col.element.style.backgroundColor = hex;
        col.hexLabel.textContent = hex;
    });
}

generateBtn.addEventListener("click", () => {
    generatePalette();
    generateBtn.blur();
});

document.addEventListener("keydown", (e) => {
    if(e.code === "Space") {
        e.preventDefault();
        generatePalette();
    }
});

//run once when page opens
generatePalette();