(() => {
  const DEMO_OTP = "4719";
  const slots = [...document.querySelectorAll(".slot")];
  const fillBtn = document.getElementById("fillBtn");
  const error = document.getElementById("error");
  const verifyView = document.getElementById("verifyView");
  const successView = document.getElementById("successView");
  let verified = false;

  const values = () => slots.map(input => input.value).join("");
  const focusSlot = index => slots[Math.max(0, Math.min(index, 3))]?.focus();

  // The slot turns edge-on, swaps its face, then lands in the mint state.
  function turnSlot(slot, index) {
    const up = slot.animate([
      { transform: "perspective(500px) rotateX(0deg)" },
      { transform: "perspective(500px) rotateX(90deg)" }
    ], { duration: 210, delay: index * 130, easing: "cubic-bezier(.22,1,.36,1)" });

    return up.finished.then(() => {
      slot.classList.add("is-ok");
      return slot.animate([
        { transform: "perspective(500px) rotateX(-90deg)" },
        { transform: "perspective(500px) rotateX(0deg)" }
      ], { duration: 460, easing: "cubic-bezier(.22,1,.36,1)" }).finished;
    });
  }

  function setCode(code, animate = true) {
    const digits = String(code).replace(/\D/g, "").slice(0, 4);
    slots.forEach((slot, i) => {
      slot.value = digits[i] || "";
      slot.classList.remove("is-ok");
    });
    if (animate) {
      slots.forEach((slot, i) => {
        if (digits[i]) turnSlot(slot, i);
      });
    }
    if (digits.length === 4) {
      if (digits === DEMO_OTP) {
        error.textContent = "";
        window.setTimeout(showSuccess, animate ? 1150 : 150);
      } else {
        error.textContent = "That code didn't match. Try 4719.";
        slots.forEach(slot => slot.classList.remove("is-ok"));
        focusSlot(0);
      }
    }
  }

  function showSuccess() {
    if (verified) return;
    verified = true;
    document.getElementById("successSlots").innerHTML =
      DEMO_OTP.split("").map(digit => `<span>${digit}</span>`).join("");
    verifyView.classList.add("hidden");
    successView.classList.remove("hidden");
  }

  slots.forEach((slot, index) => {
    slot.addEventListener("input", () => {
      const digit = slot.value.replace(/\D/g, "").slice(-1);
      slot.value = digit;
      slot.classList.remove("is-ok");
      error.textContent = "";
      if (digit && index < slots.length - 1) focusSlot(index + 1);
      if (values().length === 4) setCode(values());
    });
    slot.addEventListener("keydown", event => {
      if (event.key === "Backspace" && !slot.value && index > 0) {
        slots[index - 1].value = "";
        focusSlot(index - 1);
      }
      if (event.key === "ArrowLeft") focusSlot(index - 1);
      if (event.key === "ArrowRight") focusSlot(index + 1);
    });
    slot.addEventListener("paste", event => {
      const pasted = (event.clipboardData || window.clipboardData).getData("text");
      if (pasted) {
        event.preventDefault();
        setCode(pasted, true);
        focusSlot(Math.min(pasted.replace(/\D/g, "").length, 3));
      }
    });
  });

  fillBtn.addEventListener("click", () => {
    fillBtn.textContent = "Filled";
    setCode(DEMO_OTP, true);
    window.setTimeout(() => { fillBtn.textContent = "Fill"; }, 1200);
  });

  document.getElementById("continueBtn").addEventListener("click", () => {
    verified = false;
    successView.classList.add("hidden");
    verifyView.classList.remove("hidden");
    setCode("", false);
    slots.forEach(slot => slot.classList.remove("is-ok"));
    error.textContent = "";
    focusSlot(0);
  });

  // Demo convenience: click the first slot on load.
  focusSlot(0);
})();