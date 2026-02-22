// ========= PERSONALIZA AQUÍ =========
    const CONFIG = {
      nombre: "Para Yami",
      firma: "Erick",
      mensaje: [
        "Quiero que sepas que eres una persona muy especial para mí.",
        "",
        "Y aunque a veces tengamos días difíciles —Cada quien por sus respectivos trabajos y diferentes cosas por hacer—",
        "yo siempre voy a estar aquí para apoyarte, quererte y escucharte.",
        "",
        "Porque tú mereces lo mejor.",
        "Mereces paz, felicidad, amor del bueno... Eres una persona realmente valiosa.",
        "",
        "Gracias por existir y por permitirme estar a tu lado. 😘"
      ].join("\n")
    };

    // ========= RENDER =========
    const $ = (sel) => document.querySelector(sel);

    $("#signature").textContent = CONFIG.firma;

    // ========= EFECTO DE ESCRITURA =========
    const revealBtn = $("#revealBtn");
    const note = $("#note");
    const typed = $("#typed");
    let typing = false;

    revealBtn.addEventListener("click", async () => {
      if (typing) return;
      note.classList.remove("hidden");
      typed.textContent = "";
      typing = true;

      const text = CONFIG.mensaje;
      for (let i = 0; i < text.length; i++){
        typed.textContent += text[i];
        const ch = text[i];
        const pause = ch === "\n" ? 120 : ([".", "!", "?", "…"].includes(ch) ? 90 : 18);
        await wait(pause);
      }

      typing = false;
    });

    function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

    // ========= CORAZONES EN CANVAS (ahora morados) =========
    const canvas = $("#fx");
    const ctx = canvas.getContext("2d");
    let W, H, hearts = [];
    let confettiBurst = false;

    function resize(){
      const dpr = window.devicePixelRatio || 1;
      W = canvas.width = Math.floor(window.innerWidth * dpr);
      H = canvas.height = Math.floor(window.innerHeight * dpr);
    }
    window.addEventListener("resize", resize);
    resize();