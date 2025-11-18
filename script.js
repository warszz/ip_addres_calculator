function calculate() {
    let ip = document.getElementById("ip").value;
    let mask = parseInt(document.getElementById("mask").value);
    let output = document.getElementById("output");

    if (!ip || isNaN(mask) || mask < 0 || mask > 32) {
        typeOutput("[ERROR] Input invalid!", output);
        return;
    }

    let parts = ip.split(".").map(Number);

    // Generate mask bits
    let maskBits = "1".repeat(mask) + "0".repeat(32 - mask);

    let binMask = maskBits.match(/.{8}/g).map(b => parseInt(b, 2));

    // Subnet mask decimal
    let decMask = binMask.join(".");

    // Wildcard
    let wildcard = binMask.map(b => 255 - b).join(".");

    // Network
    let network = parts.map((p, i) => p & binMask[i]).join(".");

    // Broadcast
    let broadcast = parts.map((p, i) => p | (~binMask[i] & 255)).join(".");

    // Host range
    let netParts = network.split(".").map(Number);
    let broadParts = broadcast.split(".").map(Number);

    let firstHost = [...netParts];
    firstHost[3] += 1;

    let lastHost = [...broadParts];
    lastHost[3] -= 1;

    // Host count
    let hostCount = (mask >= 31) ? 0 : Math.pow(2, 32 - mask) - 2;

    // Subnet size (total addresses)
    let subnetSize = Math.pow(2, 32 - mask);

    let text = `> IP Address: ${ip}
> CIDR: /${mask}
> Subnet Mask: ${decMask}
> Wildcard Mask: ${wildcard}

> Network Address: ${network}
> Broadcast Address: ${broadcast}

> First Host: ${firstHost.join(".")}
> Last Host: ${lastHost.join(".")}
> Total Usable Hosts: ${hostCount}
> Subnet Size (total addresses): ${subnetSize}

> Calculation complete.`;

    typeOutput(text, output);
    playBeep();
}

// Typing effect
function typeOutput(text, element) {
    element.textContent = "";
    let i = 0;

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, 8);
        }
    }
    type();
}

// Beep SFX
function playBeep() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = 600;
    osc.connect(ctx.destination);
    osc.start();
    setTimeout(() => osc.stop(), 80);
}
