
// Utility: helpers
const $ = (sel) => document.querySelector(sel);
const on = (el, evt, handler) => el && el.addEventListener(evt, handler);

// ---------- Color change demo ----------
document.addEventListener("DOMContentLoaded", () => {
  const colorBtn = $("#colorBtn");
  const colorText = $("#colorText");
  if (colorBtn && colorText) {
    on(colorBtn, "click", () => {
      const colors = ["#8ab4f8", "#b388ff", "#80cbc4", "#f6bd60"];
      const c = colors[Math.floor(Math.random()*colors.length)];
      colorText.style.color = c;
      colorText.textContent = "Color changed to " + c;
    });
  }

  // Counter demo
  const minus = $("#minus");
  const plus = $("#plus");
  const countEl = $("#count");
  let count = 0;
  if (minus && plus && countEl) {
    const render = ()=> countEl.textContent = count;
    on(minus, "click", ()=>{ count--; render(); });
    on(plus, "click", ()=>{ count++; render(); });
    render();
  }

  // JS explanation
  const expBtn = $("#expBtn");
  const expOut = $("#jsExplain");
  if (expBtn && expOut) {
    on(expBtn, "click", ()=>{
      expOut.textContent = "JavaScript can read user input, validate it, and update the DOM instantly without reloading the page.";
    });
  }

  // ---------- Advanced form validation (realtime + submit) ----------
  const form = $("#signupForm");
  if (form) {
    const username = $("#username");
    const email = $("#email");
    const password = $("#password");
    const confirm = $("#confirm");
    const uErr = $("#usernameError");
    const eErr = $("#emailError");
    const pErr = $("#passwordError");
    const cErr = $("#confirmError");
    const banner = $("#formBanner");

    const rules = {
      username(v){
        if (!v || v.trim()==="") return "Username is required.";
        if (v.length < 3) return "Must be at least 3 characters.";
        if (v.length > 25) return "Must be 25 characters or fewer.";
        return "";
      },
      email(v){
        if (!v || v.trim()==="") return "Email is required.";
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        return ok ? "" : "Please enter a valid email.";
      },
      password(v){
        if (!v) return "Password is required.";
        const hasLen = v.length >= 8;
        const hasUpper = /[A-Z]/.test(v);
        const hasLower = /[a-z]/.test(v);
        const hasNum = /\d/.test(v);
        const hasSpec = /[^A-Za-z0-9]/.test(v);
        if (!hasLen) return "At least 8 characters.";
        if (!hasUpper) return "Include an uppercase letter.";
        if (!hasLower) return "Include a lowercase letter.";
        if (!hasNum) return "Include a number.";
        if (!hasSpec) return "Include a special character.";
        return "";
      },
      confirm(v){
        if (!v) return "Please confirm your password.";
        if (v !== password.value) return "Passwords do not match.";
        return "";
      }
    };

    function setState(input, errSpan, msg){
      errSpan.textContent = msg;
      input.classList.remove("valid","invalid");
      if (msg) input.classList.add("invalid");
      else input.classList.add("valid");
    }

    function validateField(name){
      const map = { username, email, password, confirm,
                    usernameError:uErr, emailError:eErr, passwordError:pErr, confirmError:cErr };
      const input = map[name];
      const span = map[`${name}Error`];
      const msg = rules[name](input.value.trim());
      setState(input, span, msg);
      return !msg;
    }

    // Real-time
    ["username","email","password","confirm"].forEach((n)=>{
      const input = $("#"+n);
      on(input, "input", ()=> validateField(n));
      on(input, "blur",  ()=> validateField(n));
    });

    // Submit
    on(form, "submit", (e)=>{
      e.preventDefault();
      banner.textContent = "";
      const allGood = ["username","email","password","confirm"].map(validateField).every(Boolean);
      if (allGood) {
        banner.textContent = "✅ Form submitted successfully!";
        form.reset();
        // clear states after reset
        [username,email,password,confirm].forEach(i=> i.classList.remove("valid","invalid"));
      }
    });
  }
});
