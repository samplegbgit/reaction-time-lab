let startTime;
let ready = false;

function startTest() {
  ready = false;
  document.getElementById("box").style.background = "red";
  document.getElementById("box").innerText = "Wait...";

  setTimeout(() => {
    ready = true;
    startTime = new Date().getTime();
    document.getElementById("box").style.background = "green";
    document.getElementById("box").innerText = "CLICK!";
  }, Math.random() * 4000 + 1000);
}

function clickBox() {
  if (!ready) {
    document.getElementById("result").innerText = "Too soon!";
    return;
  }
  let time = new Date().getTime() - startTime;
  document.getElementById("result").innerText =
    `Reaction Time: ${time} ms`;
  startTest();
}

startTest();
