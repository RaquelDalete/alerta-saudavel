const sound = document.getElementById("notificationSound");

function startApp() {
  const nameInput = document.getElementById("username").value.trim();
  if (!nameInput) {
    alert("Por favor, digite seu nome.");
    return;
  }

  localStorage.setItem("username", nameInput);
  document.getElementById("user").textContent = nameInput;
  document.getElementById("reminderSection").style.display = "block";
  document.getElementById("loginSection").style.display = "none";

  if (Notification.permission !== "granted") {
    Notification.requestPermission();
  }
}

function showLoginPage() {
  document.getElementById('mainPage').style.display = 'none'; // esconde a tela inicial
  document.getElementById('secondPage').style.display = 'block'; // mostra a tela de configuração
}


function loadUser() {
  const savedUser = localStorage.getItem("username");
  if (savedUser) {
    document.getElementById("user").textContent = savedUser;
    document.getElementById("reminderSection").style.display = "block";
    document.getElementById("loginSection").style.display = "none";
  }
}

function startReminder(type) {
  let intervalTime, displayElement, message;

  if (type === "agua") {
    intervalTime = 1000 * 60 * 3; // 1 hora
    displayElement = document.getElementById("timerAgua");
    message = "Hora de beber água! 💧";
  } else {
    intervalTime = 1000 * 60 * 3; // 2 horas
    displayElement = document.getElementById("timerAlongar");
    message = "Hora de se alongar! 🤸‍♀️";
  }

  let remaining = intervalTime;

  function updateTimer() {
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    displayElement.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    if (remaining > 0) {
      remaining -= 1000;
    } else {
      triggerNotification(message);
      remaining = intervalTime; // reinicia
    }
  }

  updateTimer();
  setInterval(updateTimer, 1000);

  alert(`Lembrete de ${type === "agua" ? "beber água" : "alongar"} ativado com sucesso!`);
}

function triggerNotification(message) {
  if (Notification.permission === "granted") {
    new Notification(message);
  } else {
    alert(message);
  }
  sound.play();
}

function saveReminderSettings() {
  const selectedDays = Array.from(document.querySelectorAll('input[name="days"]:checked')).map(cb => cb.value);
  const horaInicio = document.getElementById("horaInicio").value;
  const horaFim = document.getElementById("horaFim").value;
  const intervaloAgua = document.getElementById("intervaloAgua").value;
  const intervaloAlongar = document.getElementById("intervaloAlongar").value;

  const settings = {
    days: selectedDays,
    horaInicio,
    horaFim,
    intervaloAgua,
    intervaloAlongar
  };

  localStorage.setItem("reminderSettings", JSON.stringify(settings));
  alert("Configurações salvas com sucesso!");
}

function loadReminderSettings() {
  const saved = localStorage.getItem("reminderSettings");
  if (saved) {
    const settings = JSON.parse(saved);

    document.querySelectorAll('input[name="days"]').forEach(cb => {
      cb.checked = settings.days.includes(cb.value);
    });

    document.getElementById("horaInicio").value = settings.horaInicio || "";
    document.getElementById("horaFim").value = settings.horaFim || "";
    document.getElementById("intervaloAgua").value = settings.intervaloAgua || "";
    document.getElementById("intervaloAlongar").value = settings.intervaloAlongar || "";
  }
}


window.onload = loadUser;
