// VISITOR COUNTER (CounterAPI V2)
const WORKSPACE = "ali-site";   // <- must match your dashboard exactly
const COUNTER_NAME = "visits";

// 1. draw the box first (shows "....." while loading)
const host = document.querySelector(".site-footer") || document.body;
const box = document.createElement("span");
box.className = "visitor-counter";
box.innerHTML = 'VISITORS <b id="visitorCount">.....</b>';
host.appendChild(box);
const el = box.querySelector("#visitorCount");

// 2. then load the library and get the number
(async () => {
    try {
        const { Counter } = await import("https://cdn.jsdelivr.net/npm/counterapi@3.1.0/dist/counter.esm.min.js");
        const counter = new Counter({ workspace: WORKSPACE });

        // count each visitor once per browser session
        let counted = false;
        try { counted = sessionStorage.getItem("visitCounted") === "1"; } catch {}

        const res = await (counted ? counter.get(COUNTER_NAME) : counter.up(COUNTER_NAME));
        const n = res.value ?? res.data?.value ?? res.data?.up_count ?? res.data?.count;
        if (n == null) { console.log("Counter response:", res); throw new Error("count not found in response"); }

        el.textContent = String(n).padStart(5, "0");
        try { sessionStorage.setItem("visitCounted", "1"); } catch {}
    } catch (err) {
        console.error("Visitor counter:", err);
        el.textContent = "-----";
    }
})();