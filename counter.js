// VISITOR COUNTER (CounterAPI V2)
import { Counter } from "https://cdn.jsdelivr.net/npm/counterapi@3.1.0/dist/counter.esm.min.js";

const footer = document.querySelector(".site-footer");

if (footer) {
    const WORKSPACE = "ali-site";
    const COUNTER_NAME = "visits";

    // adds the counter to the footer on every page
    const box = document.createElement("span");
    box.className = "visitor-counter";
    box.innerHTML = 'VISITORS <b id="visitorCount">-----</b>';
    footer.appendChild(box);
    const el = box.querySelector("#visitorCount");

    const counter = new Counter({ workspace: WORKSPACE });

    // count each visitor once per browser session, so refreshing doesn't inflate it
    let counted = false;
    try { counted = sessionStorage.getItem("visitCounted") === "1"; } catch {}

    (counted ? counter.get(COUNTER_NAME) : counter.up(COUNTER_NAME))
        .then(res => {
            const n = res.value ?? res.data?.value ?? res.data?.up_count ?? res.data?.count;
            if (n == null) { console.log("Counter response:", res); throw new Error("count not found"); }
            el.textContent = String(n).padStart(5, "0");
            try { sessionStorage.setItem("visitCounted", "1"); } catch {}
        })
        .catch(err => {
            console.error("Visitor counter:", err);
            el.textContent = "-----";
        });
}