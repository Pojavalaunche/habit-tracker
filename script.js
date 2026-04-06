let xp = parseInt(localStorage.getItem("xp")) || 0;
let streak = parseInt(localStorage.getItem("streak")) || 0;
let money = parseInt(localStorage.getItem("money")) || 0;
let completedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showPopup(text) {
  const popup = document.getElementById("popup");
  popup.innerText = text;
  popup.classList.add("show");
  setTimeout(() => popup.classList.remove("show"), 800);
}

function getRank(xp) {
  if (xp >= 5000) return "GOD 🔱";
  if (xp >= 3000) return "DIAMOND 💎";
  if (xp >= 1500) return "GOLD 🥇";
  if (xp >= 500) return "SILVER 🥈";
  return "BRONZE 🥉";
}

function updateUI() {
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText = Math.floor(xp / 500) + 1;
  document.getElementById("streak").innerText = streak;
  document.getElementById("money").innerText = money;
  document.getElementById("rank").innerText = getRank(xp);

  let progress = (xp % 500) / 500 * 100;
  document.getElementById("progress").style.width = progress + "%";

  document.querySelectorAll(".task").forEach((btn, index) => {
    if (completedTasks.includes(index)) {
      btn.classList.add("done");
    } else {
      btn.classList.remove("done");
    }
  });
}

function completeTask(btn, amount) {
  let index = Array.from(document.querySelectorAll(".task")).indexOf(btn);

  if (!completedTasks.includes(index)) {
    xp += amount;
    completedTasks.push(index);

    showPopup(`🔥 +${amount} XP`);
    save();
    updateUI();
  }
}

function endDay() {
  streak++;

  // 🔥 RESET TASKS IMMEDIATELY
  completedTasks = [];

  document.querySelectorAll(".task").forEach(btn => {
    btn.classList.remove("done");
  });

  showPopup("🚀 New Day Started!");
  save();
  updateUI();
}

function addMoney() {
  let earn = prompt("Enter ₹:");
  if (earn) {
    money += parseInt(earn);
    showPopup(`💰 +₹${earn}`);
    save();
    updateUI();
  }
}

function resetAll() {
  if (confirm("Reset everything?")) {
    xp = 0;
    streak = 0;
    money = 0;
    completedTasks = [];
    localStorage.clear();
    updateUI();
  }
}

function save() {
  localStorage.setItem("xp", xp);
  localStorage.setItem("streak", streak);
  localStorage.setItem("money", money);
  localStorage.setItem("tasks", JSON.stringify(completedTasks));
}

updateUI();