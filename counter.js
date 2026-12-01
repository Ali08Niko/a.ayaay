// VISITOR COUNTER (CounterAPI V2)
const WORKSPACE = "ali-site";   // <- must match your dashboard exactly
const COUNTER_NAME = "visits";

// 1. draw the box first (shows "....." while loading)
const host = document.querySelector(".site-footer") || document.body;
let el = document.getElementById("visitorCount");
if (!el) {
    const box = document.createElement("span");
    box.className = "visitor-counter";
    box.innerHTML = 'VISITORS <b id="visitorCount">.....</b>';
    host.appendChild(box);
    el = box.querySelector("#visitorCount");
}

// 2. load the bundled library, then get the number
const lib = document.createElement("script");
lib.src = "https://cdn.jsdelivr.net/npm/counterapi@3.1.0/dist/counter.browser.min.js";

lib.onload = async () => {
    try {
        const CounterClass = typeof Counter === "function" ? Counter : Counter.Counter;
        const counter = new CounterClass({ workspace: WORKSPACE });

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
};

lib.onerror = () => { console.error("Visitor counter: could not load the library"); el.textContent = "-----"; };
document.head.appendChild(lib);