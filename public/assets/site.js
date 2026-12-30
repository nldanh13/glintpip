{
  const c = window.WTL, $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Links. data-link="discord" and so on; an empty setting turns the link into a "coming soon" note.
  for (const a of $$("[data-link]")) {
    const url = c[a.dataset.link];
    if (url) { a.href = url; if (!a.dataset.same) { a.target = "_blank"; a.rel = "noopener"; } continue; }
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
    if (a.dataset.soon) (a.querySelector("[data-word]") ?? a).textContent = a.dataset.soon;
  }
  for (const a of $$("[data-mail]")) {
    if (!c.supportEmail) {
      a.removeAttribute("href"); a.removeAttribute("class");
      if ("keep" in a.dataset) { a.className = "btn"; a.setAttribute("aria-disabled", "true"); a.textContent = "Email requests open with the beta"; }
      else if ("short" in a.dataset) a.textContent = "Support email opens soon";
      else a.textContent = "our support address (published here before the beta opens)";
      continue;
    }
    a.href = `mailto:${c.supportEmail}` + (a.dataset.mail ? `?subject=${encodeURIComponent(a.dataset.mail)}` + (a.dataset.body ? `&body=${encodeURIComponent(a.dataset.body)}` : "") : "");
    if (!("keep" in a.dataset)) a.textContent = c.supportEmail;
  }
  for (const e of $$("[data-open]")) e.hidden = !c.betaOpen;
  for (const e of $$("[data-closed]")) e.hidden = !!c.betaOpen;

  const media = document.getElementById("media-slot");
  if (media) {
    if (/^[\w-]{11}$/.test(c.trailer)) {
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${c.trailer}`;
      f.title = "Wings to Light trailer"; f.allow = "fullscreen; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
      media.replaceChildren(f);
    } else {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      for (const v of $$("video", media)) if (calm) v.pause(); else v.play().catch(() => {});
    }
  }

  // Meet the dragons: a tap puts one on the stage.
  const cast = document.getElementById("cast");
  if (cast) {
    const star = cast.querySelector(".star"), pic = star.querySelector("img");
    cast.addEventListener("click", async e => {
      const b = e.target.closest(".kin button");
      if (!b) return;
      for (const o of $$(".kin button", cast)) o.setAttribute("aria-pressed", String(o === b));
      const next = new Image();
      next.src = `/assets/dragons/${b.dataset.id}.webp`;
      await next.decode().catch(() => {});
      if (b.getAttribute("aria-pressed") !== "true") return;
      const { el, fam, say } = b.dataset;
      star.dataset.el = el; pic.src = next.src; pic.alt = b.title;
      star.querySelector("blockquote").textContent = say;
      star.querySelector("[data-name]").textContent = b.title;
      star.querySelector("[data-family]").textContent = `${fam} family`;
      star.querySelector("[data-element]").textContent = el[0].toUpperCase() + el.slice(1);
      star.classList.remove("swap"); void star.offsetWidth; star.classList.add("swap");
      if (star.getBoundingClientRect().top < 0) star.scrollIntoView({ block: "start" });
    });
  }

  // Menu on phones closes after a tap.
  const menu = document.getElementById("menu");
  menu?.addEventListener("click", e => { if (e.target.closest("a")) menu.open = false; });

  // Pictures: tap to enlarge, arrows or swipe to move.
  const box = document.getElementById("box"), shots = $$("#reel button");
  if (box) {
    const img = box.querySelector("img"), text = box.querySelector("p");
    let at = 0, from = null;
    const show = i => {
      at = (i + shots.length) % shots.length;
      const s = shots[at].querySelector("img");
      img.src = s.src; img.alt = s.alt; text.textContent = shots[at].querySelector("span").textContent;
    };
    shots.forEach((b, i) => b.addEventListener("click", () => { show(i); box.showModal(); }));
    box.addEventListener("click", e => {
      const go = e.target.closest("button")?.dataset.go;
      if (go === "x" || !go && e.target !== img) box.close(); else if (go) show(at + Number(go));
    });
    box.addEventListener("keydown", e => { if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); });
    box.addEventListener("pointerdown", e => from = e.clientX);
    box.addEventListener("pointerup", e => { const d = e.clientX - (from ?? e.clientX); from = null; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });
  }

  // Beta sign-up. Sent only when formEndpoint is set.
  const form = document.getElementById("signup");
  if (form) {
    const say = document.getElementById("signup-say"), send = form.querySelector("button");
    if (!c.formEndpoint) { send.disabled = true; send.textContent = "Sign-ups open soon"; }
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!c.formEndpoint) return;
      send.disabled = true; say.textContent = "Sending...";
      try {
        const r = await fetch(c.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!r.ok) throw 0;
        form.reset(); say.textContent = "You are on the list. We will email you when it is your turn.";
      } catch { say.textContent = `That did not go through. Please try again${c.supportEmail ? `, or write to ${c.supportEmail}` : ""}.`; }
      send.disabled = false;
    });
  }
}
