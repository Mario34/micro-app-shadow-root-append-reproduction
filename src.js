import microApp from "@micro-zoe/micro-app";
import "./style.css";

const status = document.querySelector("#status");
const host = document.querySelector("#shadow-host");
const reproduceButton = document.querySelector("#reproduce");
const childApp = document.querySelector("#child-app");
const shadowRoot = host.attachShadow({ mode: "open" });

childApp.addEventListener("mounted", () => {
  status.textContent = "子应用已挂载，可以复现";
  reproduceButton.disabled = false;
  reproduceButton.textContent = "复现 Illegal invocation";
});

window.addEventListener("error", (event) => {
  if (
    event.error instanceof TypeError &&
    event.message.includes("Illegal invocation")
  ) {
    status.textContent = `复现成功：${event.error}`;
    status.dataset.state = "error";
  }
});

reproduceButton.addEventListener("click", () => {
  // micro-app 1.0.0-rc.32 incorrectly calls Element.prototype.append with
  // ShadowRoot as `this`, which throws `TypeError: Illegal invocation`.
  shadowRoot.append(document.createElement("div"));
});

microApp.start();
