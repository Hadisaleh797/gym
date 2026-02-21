const workouts = {
  "Lower Body": ["Squats", "RDL", "Lunges", "Hip Thrust"],
  "Upper Body": ["Bench Press", "Lat Pulldown", "Shoulder Press", "Bicep Curls"],
  "Glutes Focus": ["Hip Thrust", "Cable Kickbacks", "Bulgarian Split Squats", "Glute Bridge"],
  "Active Recovery": ["Cardio", "Core Work", "Stretching"]
};

const exerciseGuides = {
  "Squats": { difficulty: "Intermediate", description: "A fundamental lower body exercise", steps: ["Stand with feet shoulder-width apart", "Lower your body by bending knees and hips", "Keep chest up and back straight", "Go down until thighs are parallel to ground", "Push through heels to stand back up"], tips: "Start with bodyweight, then add weight. 3 sets of 8-12 reps." },
  "RDL": { difficulty: "Intermediate", description: "Romanian Deadlift - targets hamstrings", steps: ["Stand with feet hip-width apart", "Keep a slight bend in knees", "Hinge at hips while pushing them back", "Lower weights down your legs", "Feel hamstring stretch, then stand up"], tips: "Control the movement. 3 sets of 10-12 reps." },
  "Lunges": { difficulty: "Beginner", description: "Great for legs and balance", steps: ["Stand upright with hands on hips", "Step forward with one leg", "Lower body until back knee nearly touches ground", "Push back to starting position", "Alternate legs"], tips: "Keep torso upright. 3 sets of 10 reps per leg." },
  "Hip Thrust": { difficulty: "Beginner", description: "Excellent glute builder", steps: ["Sit on ground with upper back against bench", "Place feet flat, knee at 90 degrees", "Push through heels to lift hips up", "Squeeze glutes at the top", "Lower back down slowly"], tips: "Feel the burn! 3 sets of 12-15 reps." },
  "Bench Press": { difficulty: "Intermediate", description: "Classic chest exercise", steps: ["Lie flat on bench, feet on ground", "Grab bar shoulder-width apart", "Lower bar to chest slowly", "Press bar up explosively", "Maintain controlled movement"], tips: "Start light. 3 sets of 8-10 reps." },
  "Lat Pulldown": { difficulty: "Beginner", description: "Works back and arms", steps: ["Sit at machine with feet flat", "Grab bar with wide grip", "Pull bar down toward chest", "Squeeze shoulder blades together", "Return bar to start position"], tips: "Don't swing. 3 sets of 10-12 reps." },
  "Shoulder Press": { difficulty: "Intermediate", description: "Build strong shoulders", steps: ["Stand with feet shoulder-width apart", "Hold dumbbells at shoulder height", "Press dumbbells overhead", "Lock out arms at top", "Lower back to shoulders"], tips: "Keep core tight. 3 sets of 8-10 reps." },
  "Bicep Curls": { difficulty: "Beginner", description: "Tone your arms", steps: ["Stand with feet hip-width apart", "Hold dumbbells at sides", "Curl weights up toward shoulders", "Keep elbows stationary", "Lower weights back down"], tips: "Don't swing. 3 sets of 10-12 reps." },
  "Cable Kickbacks": { difficulty: "Beginner", description: "Isolate and sculpt glutes", steps: ["Attach ankle cuff to cable machine", "Face the machine", "Kick leg back against resistance", "Squeeze glute at top", "Do all reps on one leg, then switch"], tips: "Controlled movement. 3 sets of 12 reps per leg." },
  "Bulgarian Split Squats": { difficulty: "Advanced", description: "Intense single-leg exercise", steps: ["Place back foot on elevated surface", "Lower your body by bending front knee", "Back knee should nearly touch ground", "Push through front heel to stand", "Do all reps on one side, then switch"], tips: "Challenging! 3 sets of 8-10 reps per leg." },
  "Glute Bridge": { difficulty: "Beginner", description: "Simple glute activation", steps: ["Lie on back, knees bent, feet flat", "Push through heels to lift hips", "Squeeze glutes at the top", "Lower hips back down", "Keep chest and hips level"], tips: "Great warm-up. 3 sets of 15 reps." },
  "Cardio": { difficulty: "Beginner", description: "Build endurance", steps: ["Choose activity: running, cycling, rowing", "Start at comfortable pace", "Maintain steady breathing", "Can increase intensity gradually", "Aim for 20-30 minutes"], tips: "Keep hydrated! Light cardio great on rest days." },
  "Core Work": { difficulty: "Beginner", description: "Strengthen your core", steps: ["Do planks for 30-60 seconds", "Do leg raises: 3 sets of 10-12", "Do Russian twists with weight", "Do bicycle crunches: 3 sets of 15"], tips: "Core work is important! 3x per week recommended." },
  "Stretching": { difficulty: "Beginner", description: "Improve flexibility", steps: ["Warm up with 5 minutes of light cardio", "Hold each stretch for 20-30 seconds", "Don't bounce - static stretches", "Stretch all major muscle groups", "Do hamstring, quad, hip, chest stretches"], tips: "Great for recovery! 15-20 minutes total." }
};

let appData = JSON.parse(localStorage.getItem("gymApp")) || {
  workouts: {},
  streak: 0,
  lastWorkoutDate: null,
  prs: {},
  weight: null,
  height: null,
  waterIntake: 0,
  waterDate: new Date().toDateString(),
  calories: 0,
  calorieDate: new Date().toDateString(),
  sleepHours: 0,
  sleepDate: new Date().toDateString(),
  sleepHistory: [],
  chest: null,
  waist: null,
  arms: null,
  legs: null,
  goals: [],
  motivation: true,
  premium: false,
  achievements: {
    firstWorkout: false,
    tenWorkouts: false,
    fiftyWorkouts: false,
    streakWeek: false,
    pr: false,
    hydrated: false,
    sleepGoal: false
  }
};

// Ensure sleepHistory is always an array
if (!appData.sleepHistory || !Array.isArray(appData.sleepHistory)) {
  appData.sleepHistory = [];
}
if (!appData.goals || !Array.isArray(appData.goals)) {
  appData.goals = [];
}

function saveData() {
  localStorage.setItem("gymApp", JSON.stringify(appData));
}

function updateStreak() {
  const today = new Date().toDateString();

  if (appData.lastWorkoutDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (appData.lastWorkoutDate === yesterday.toDateString()) {
      appData.streak++;
    } else {
      appData.streak = 1;
    }

    appData.lastWorkoutDate = today;
  }

  document.getElementById("streakCount").textContent = appData.streak;
  saveData();
}

function startWorkout(type) {
  const container = document.getElementById("workoutContainer");
  container.innerHTML = "";

  // Create section wrapper
  const section = document.createElement("section");
  section.className = "section exercise-section";

  // Create title
  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = `🏋️ Complete ${type} Workout`;
  section.appendChild(title);

  workouts[type].forEach((exercise, index) => {
    const div = document.createElement("div");
    div.className = "exercise";

    let setsHTML = "";
    for (let i = 1; i <= 3; i++) {
      setsHTML += `
        <div class="set-row">
          <span>Set ${i}</span>
          <input type="number" placeholder="kg" id="${type}-${index}-weight-${i}">
          <input type="number" placeholder="reps" id="${type}-${index}-reps-${i}">
        </div>
      `;
    }

    const guide = exerciseGuides[exercise] || {};
    const diffColor = guide.difficulty === 'Advanced' ? '#ff6464' : guide.difficulty === 'Intermediate' ? '#ffa500' : '#64c864';
    const diffBg = guide.difficulty === 'Advanced' ? 'rgba(255, 100, 100, 0.15)' : guide.difficulty === 'Intermediate' ? 'rgba(255, 165, 0, 0.15)' : 'rgba(100, 200, 100, 0.15)';
    
    div.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <h3 style="margin: 0; flex: 1;">${exercise}</h3>
        <span class="difficulty-badge" style="padding: 4px 10px; border-radius: 15px; font-size: 0.75rem; font-weight: 700; background: ${diffBg}; color: ${diffColor}; margin: 0 8px;">${guide.difficulty || 'Basic'}</span>
        <button class="guide-btn" onclick="showExerciseGuide('${exercise}')" style="padding: 6px 12px; background: rgba(255, 0, 110, 0.25); border: 1px solid var(--primary-pink); border-radius: 8px; color: var(--secondary-pink); cursor: pointer; font-size: 0.85rem; font-weight: 600; transition: all 0.2s; white-space: nowrap;">ℹ️ How-To</button>
      </div>
    `;
    div.innerHTML += setsHTML;
    section.appendChild(div);
  });

  const completeBtn = document.createElement("button");
  completeBtn.className = "complete-btn";
  completeBtn.textContent = "✓ Complete Workout";
  completeBtn.onclick = () => completeWorkout(type);
  section.appendChild(completeBtn);

  container.appendChild(section);
}

function completeWorkout(type) {
  const today = new Date().toISOString().split("T")[0];
  const loggedExercises = [];

  workouts[type].forEach((exercise, index) => {
    const sets = [];

    for (let i = 1; i <= 3; i++) {
      const weight = parseFloat(document.getElementById(`${type}-${index}-weight-${i}`).value);
      const reps = parseInt(document.getElementById(`${type}-${index}-reps-${i}`).value);

      if (!isNaN(weight) && !isNaN(reps)) {
        sets.push({ weight, reps });

        if (!appData.prs[exercise] || weight > appData.prs[exercise]) {
          appData.prs[exercise] = weight;
        }
      }
    }

    if (sets.length > 0) {
      loggedExercises.push({ name: exercise, sets });
    }
  });

  if (loggedExercises.length === 0) return;

  appData.workouts[today] = { type, exercises: loggedExercises };

  updateStreak();
  saveData();
  renderWeekly();
  renderPRs();
  checkAchievements();
  document.getElementById("totalWorkouts").textContent = Object.keys(appData.workouts).length;

  startRestTimer(60);

  document.getElementById("workoutContainer").innerHTML = "";
}

function renderWeekly() {
  const container = document.getElementById("weeklyView");
  container.innerHTML = "";

  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const day = new Date();
    day.setDate(today.getDate() - i);
    const key = day.toISOString().split("T")[0];
    
    const dayName = day.toLocaleDateString('en-US', { weekday: 'short' });
    const completed = appData.workouts[key];

    const div = document.createElement("div");
    div.style.cssText = `
      padding: 15px;
      background: ${completed ? 'rgba(255, 0, 110, 0.1)' : 'rgba(255, 255, 255, 0.03)'};
      border-left: 4px solid ${completed ? 'var(--primary-pink)' : '#444'};
    `;
    
    if (completed) {
      div.innerHTML = `
        <div style="font-weight: 600; color: var(--secondary-pink);">${dayName}</div>
        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 5px;">✓ ${completed.type}</div>
      `;
    } else {
      div.innerHTML = `
        <div style="font-weight: 600; color: var(--text-secondary);">${dayName}</div>
        <div style="font-size: 0.9rem; color: #888; margin-top: 5px;">✘ No workout</div>
      `;
    }
    container.appendChild(div);
  }
}

function renderPRs() {
  const container = document.getElementById("prView");
  container.innerHTML = "";

  if (Object.keys(appData.prs).length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.style.cssText = `
      grid-column: 1 / -1;
      text-align: center;
      padding: 30px;
      color: var(--text-secondary);
    `;
    emptyDiv.textContent = "Complete workouts to record personal records!";
    container.appendChild(emptyDiv);
    return;
  }

  for (let exercise in appData.prs) {
    const div = document.createElement("div");
    div.style.cssText = `
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 20px;
      background: var(--card-bg);
      border-radius: 12px;
      border: 1px solid var(--border-color);
      border-top: 3px solid var(--primary-pink);
    `;
    
    div.innerHTML = `
      <div style="color: var(--secondary-pink); font-weight: 600;">${exercise}</div>
      <div style="font-size: 1.8rem; font-weight: 700; color: var(--primary-pink);">${appData.prs[exercise]} kg</div>
    `;
    container.appendChild(div);
  }
}

function updateWeight() {
  const weight = parseFloat(document.getElementById("weightInput").value);
  if (isNaN(weight) || weight <= 0) {
    alert("Please enter a valid weight");
    return;
  }
  appData.weight = weight;
  document.getElementById("weightInput").value = "";
  saveData();
  renderMetrics();
}

function updateHeight() {
  const height = parseFloat(document.getElementById("heightInput").value);
  if (isNaN(height) || height <= 0) {
    alert("Please enter a valid height");
    return;
  }
  appData.height = height;
  document.getElementById("heightInput").value = "";
  saveData();
  renderMetrics();
}

function renderMetrics() {
  const container = document.getElementById("metricsView");
  container.innerHTML = "";

  if (appData.weight !== null) {
    const weightDiv = document.createElement("div");
    weightDiv.innerHTML = `
      <div class="metric-label">Current Weight</div>
      <div class="metric-value">${appData.weight} kg</div>
    `;
    container.appendChild(weightDiv);
  }

  if (appData.height !== null) {
    const heightDiv = document.createElement("div");
    heightDiv.innerHTML = `
      <div class="metric-label">Height</div>
      <div class="metric-value">${appData.height} cm</div>
    `;
    container.appendChild(heightDiv);
  }

  if (appData.weight !== null && appData.height !== null) {
    const bmi = (appData.weight / ((appData.height / 100) ** 2)).toFixed(1);
    const bmiDiv = document.createElement("div");
    bmiDiv.innerHTML = `
      <div class="metric-label">BMI</div>
      <div class="metric-value">${bmi}</div>
    `;
    container.appendChild(bmiDiv);
  }

  if (appData.chest !== null) {
    const chestDiv = document.createElement("div");
    chestDiv.innerHTML = `
      <div class="metric-label">Chest</div>
      <div class="metric-value">${appData.chest} cm</div>
    `;
    container.appendChild(chestDiv);
  }

  if (appData.waist !== null) {
    const waistDiv = document.createElement("div");
    waistDiv.innerHTML = `
      <div class="metric-label">Waist</div>
      <div class="metric-value">${appData.waist} cm</div>
    `;
    container.appendChild(waistDiv);
  }

  if (appData.arms !== null) {
    const armsDiv = document.createElement("div");
    armsDiv.innerHTML = `
      <div class="metric-label">Arms</div>
      <div class="metric-value">${appData.arms} cm</div>
    `;
    container.appendChild(armsDiv);
  }

  if (appData.legs !== null) {
    const legsDiv = document.createElement("div");
    legsDiv.innerHTML = `
      <div class="metric-label">Legs</div>
      <div class="metric-value">${appData.legs} cm</div>
    `;
    container.appendChild(legsDiv);
  }

  document.getElementById("weightDisplay").textContent = appData.weight !== null ? appData.weight : "-";

  if (container.innerHTML === "") {
    container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; color: var(--text-secondary); padding: 20px;">No metrics recorded yet</div>`;
  }
}

function addWater() {
  const today = new Date().toDateString();
  if (appData.waterDate !== today) {
    appData.waterIntake = 0;
    appData.waterDate = today;
  }
  appData.waterIntake++;
  saveData();
  renderWater();
}

function resetWater() {
  if (confirm("Reset water intake for today?")) {
    appData.waterIntake = 0;
    saveData();
    renderWater();
  }
}

function renderWater() {
  const today = new Date().toDateString();
  if (appData.waterDate !== today) {
    appData.waterIntake = 0;
    appData.waterDate = today;
  }

  const consumed = appData.waterIntake;
  const goal = 8;
  const percentage = Math.min((consumed / goal) * 100, 100);

  document.getElementById("waterConsumed").textContent = consumed;
  document.getElementById("waterDisplaySimple").textContent = consumed;
  
  const progressFill = document.getElementById("waterProgressFill");
  progressFill.style.width = percentage + "%";
  
  if (percentage > 0) {
    progressFill.textContent = `${percentage.toFixed(0)}%`;
  } else {
    progressFill.textContent = "";
  }
}

function startRestTimer(seconds) {
  const timerDiv = document.getElementById("restTimer");
  const timerCount = document.getElementById("timerCount");

  timerDiv.classList.remove("hidden");
  let timeLeft = seconds;
  timerCount.textContent = timeLeft;

  const interval = setInterval(() => {
    timeLeft--;
    timerCount.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(interval);
      timerDiv.classList.add("hidden");
    }
  }, 1000);
}

// Calorie Tracker
function addCalorie() {
  const input = document.getElementById("calorieInput");
  const calories = parseInt(input.value);
  
  if (isNaN(calories) || calories <= 0) {
    alert("Please enter valid calories");
    return;
  }
  
  const today = new Date().toDateString();
  if (appData.calorieDate !== today) {
    appData.calories = 0;
    appData.calorieDate = today;
  }
  
  appData.calories += calories;
  input.value = "";
  saveData();
  renderCalories();
}

function renderCalories() {
  const today = new Date().toDateString();
  if (appData.calorieDate !== today) {
    appData.calories = 0;
    appData.calorieDate = today;
  }
  
  const consumed = appData.calories;
  const goal = 2000;
  const percentage = Math.min((consumed / goal) * 100, 100);
  
  document.getElementById("calorieConsumed").textContent = consumed;
  document.getElementById("caloriesDisplay").textContent = consumed;
  
  const progressFill = document.getElementById("calorieProgressFill");
  progressFill.style.width = percentage + "%";
  progressFill.textContent = percentage > 10 ? percentage.toFixed(0) + "%" : "";
}

function resetCalories() {
  if (!confirm('Reset today\'s calories to 0?')) return;
  appData.calories = 0;
  appData.calorieDate = new Date().toDateString();
  saveData();
  renderCalories();
  showAchievementNotification('Calories Reset', 'Daily calories have been reset.');
}

// Sleep Tracker
function addSleep() {
  const input = document.getElementById("sleepInput");
  const hours = parseFloat(input.value);
  
  if (isNaN(hours) || hours < 0 || hours > 24) {
    alert("Please enter valid sleep hours (0-24)");
    return;
  }
  
  const today = new Date().toDateString();
  appData.sleepHistory.unshift({ date: today, hours });
  if (appData.sleepHistory.length > 7) appData.sleepHistory.pop();
  
  appData.sleepHours = hours;
  appData.sleepDate = today;
  input.value = "";
  saveData();
  renderSleep();
  checkAchievements();
}

function renderSleep() {
  const container = document.getElementById("sleepView");
  container.innerHTML = "";
  
  if (appData.sleepHistory.length === 0) {
    container.innerHTML = `<div style="text-align: center; color: var(--text-secondary); padding: 20px;">No sleep logged yet</div>`;
    return;
  }
  
  appData.sleepHistory.forEach((sleep, index) => {
    const div = document.createElement("div");
    div.style.cssText = `
      padding: 12px;
      background: rgba(255, 0, 110, 0.05);
      border-radius: 8px;
      border-left: 3px solid var(--primary-pink);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    `;
    
    const quality = sleep.hours >= 7 ? "✓ Good" : sleep.hours >= 5 ? "⚠ Fair" : "✘ Poor";
    div.innerHTML = `
      <div style="display:flex;flex-direction:column;">
        <span style="font-weight:600;">${sleep.date}</span>
        <small style="color:var(--text-secondary);">${sleep.hours}h — ${quality}</small>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button onclick="deleteSleep(${index})" style="background:transparent;border:1px solid rgba(255,255,255,0.06);color:var(--text-primary);padding:6px 8px;border-radius:8px;cursor:pointer;">✕ Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
  
  document.getElementById("sleepDisplay").textContent = appData.sleepHours.toFixed(1);
}

function deleteSleep(index) {
  if (!confirm('Delete this sleep entry?')) return;
  if (index < 0 || index >= appData.sleepHistory.length) return;
  appData.sleepHistory.splice(index, 1);
  // update latest sleep values
  if (appData.sleepHistory.length > 0) {
    appData.sleepHours = appData.sleepHistory[0].hours;
    appData.sleepDate = appData.sleepHistory[0].date;
  } else {
    appData.sleepHours = 0;
    appData.sleepDate = new Date().toDateString();
  }
  saveData();
  renderSleep();
  showAchievementNotification('Sleep Entry Deleted', 'The selected sleep log was removed.');
}

// Body Measurements
function updateChest() {
  const chest = parseFloat(document.getElementById("chestInput").value);
  if (isNaN(chest) || chest <= 0) {
    alert("Please enter valid chest measurement");
    return;
  }
  appData.chest = chest;
  document.getElementById("chestInput").value = "";
  saveData();
  renderMetrics();
}

function updateWaist() {
  const waist = parseFloat(document.getElementById("waistInput").value);
  if (isNaN(waist) || waist <= 0) {
    alert("Please enter valid waist measurement");
    return;
  }
  appData.waist = waist;
  document.getElementById("waistInput").value = "";
  saveData();
  renderMetrics();
}

function updateArms() {
  const arms = parseFloat(document.getElementById("armsInput").value);
  if (isNaN(arms) || arms <= 0) {
    alert("Please enter valid arms measurement");
    return;
  }
  appData.arms = arms;
  document.getElementById("armsInput").value = "";
  saveData();
  renderMetrics();
}

function updateLegs() {
  const legs = parseFloat(document.getElementById("legsInput").value);
  if (isNaN(legs) || legs <= 0) {
    alert("Please enter valid legs measurement");
    return;
  }
  appData.legs = legs;
  document.getElementById("legsInput").value = "";
  saveData();
  renderMetrics();
}

// Achievements System
function checkAchievements() {
  const totalWorkouts = Object.keys(appData.workouts).length;
  
  // First Workout
  if (totalWorkouts === 1 && !appData.achievements.firstWorkout) {
    appData.achievements.firstWorkout = true;
    showAchievement("🎯 First Workout", "Great start on your fitness journey!");
  }
  
  // 10 Workouts
  if (totalWorkouts === 10 && !appData.achievements.tenWorkouts) {
    appData.achievements.tenWorkouts = true;
    showAchievement("💪 Strong Progress", "10 workouts completed!");
  }
  
  // 50 Workouts
  if (totalWorkouts === 50 && !appData.achievements.fiftyWorkouts) {
    appData.achievements.fiftyWorkouts = true;
    showAchievement("🏆 Fitness Legend", "50 workouts done!");
  }
  
  // Week Streak
  if (appData.streak === 7 && !appData.achievements.streakWeek) {
    appData.achievements.streakWeek = true;
    showAchievement("🔥 Week Warrior", "7 day streak!");
  }
  
  // Hydrated
  if (appData.waterIntake >= 8 && !appData.achievements.hydrated) {
    appData.achievements.hydrated = true;
    showAchievement("💧 Hydration Master", "8 glasses of water!");
  }
  
  // Sleep Goal
  if (appData.sleepHours >= 8 && !appData.achievements.sleepGoal) {
    appData.achievements.sleepGoal = true;
    showAchievement("😴 Rest Master", "8+ hours of sleep!");
  }
  
  saveData();
  renderAchievements();
}

function showAchievement(title, message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 40px;
    background: linear-gradient(135deg, var(--primary-pink), var(--secondary-pink));
    padding: 20px 30px;
    border-radius: 12px;
    color: white;
    font-weight: 600;
    z-index: 10000;
    animation: slideInUp 0.4s ease;
    box-shadow: 0 10px 40px rgba(255, 0, 110, 0.4);
  `;
  notification.innerHTML = `<strong>${title}</strong><br><small>${message}</small>`;
  document.body.appendChild(notification);
  
  setTimeout(() => notification.remove(), 3000);
}

function renderAchievements() {
  const container = document.getElementById("achievementsView");
  container.innerHTML = "";
  
  const achievements = [
    { key: "firstWorkout", icon: "🎯", name: "First Workout" },
    { key: "tenWorkouts", icon: "💪", name: "10 Workouts" },
    { key: "fiftyWorkouts", icon: "🏆", name: "50 Workouts" },
    { key: "streakWeek", icon: "🔥", name: "7-Day Streak" },
    { key: "hydrated", icon: "💧", name: "Hydration" },
    { key: "sleepGoal", icon: "😴", name: "Rest Master" }
  ];
  
  achievements.forEach(achievement => {
    const div = document.createElement("div");
    div.className = `achievement-badge ${appData.achievements[achievement.key] ? "unlocked" : "locked"}`;
    div.style.cssText = appData.achievements[achievement.key] ? "" : "filter: grayscale(100%);";
    
    div.innerHTML = `
      <span class="achievement-icon">${achievement.icon}</span>
      <span class="achievement-name">${achievement.name}</span>
    `;
    container.appendChild(div);
  });
}

function showExerciseGuide(exerciseName) {
  const guide = exerciseGuides[exerciseName];
  if (!guide) return;

  const modal = document.createElement("div");
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 2000;
    padding: 20px;
  `;

  const content = document.createElement("div");
  content.style.cssText = `
    background: linear-gradient(135deg, var(--card-bg-light), var(--card-bg));
    padding: 30px;
    border-radius: 16px;
    border: 1px solid var(--border-color);
    max-width: 500px;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 20px 60px rgba(255, 0, 110, 0.3);
  `;

  const diffColor = guide.difficulty === 'Advanced' ? '#ff6464' : guide.difficulty === 'Intermediate' ? '#ffa500' : '#64c864';
  const diffBg = guide.difficulty === 'Advanced' ? 'rgba(255, 100, 100, 0.15)' : guide.difficulty === 'Intermediate' ? 'rgba(255, 165, 0, 0.15)' : 'rgba(100, 200, 100, 0.15)';

  content.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 20px;">
      <div>
        <h2 style="margin: 0 0 8px 0; color: var(--text-primary);">${exerciseName}</h2>
        <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">${guide.description}</p>
      </div>
      <button onclick="this.closest('[style*=position]').remove()" style="background: none; border: none; color: var(--text-secondary); font-size: 1.5rem; cursor: pointer; padding: 0; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;">✕</button>
    </div>

    <div style="display: inline-block; padding: 6px 12px; background: ${diffBg}; color: ${diffColor}; border-radius: 15px; font-size: 0.8rem; font-weight: 700; margin-bottom: 20px;">
      ${guide.difficulty || 'Basic'} Level
    </div>

    <div style="margin-bottom: 20px;">
      <h3 style="color: var(--secondary-pink); margin: 0 0 12px 0; font-size: 1.1rem;">📋 How to Perform</h3>
      <ol style="margin: 0; padding-left: 20px; color: var(--text-secondary); line-height: 1.8;">
        ${guide.steps.map(step => `<li style="margin-bottom: 6px;">${step}</li>`).join('')}
      </ol>
    </div>

    <div style="background: rgba(255, 0, 110, 0.08); padding: 15px; border-radius: 10px; border-left: 3px solid var(--primary-pink);">
      <h3 style="color: var(--secondary-pink); margin: 0 0 8px 0; font-size: 1rem;">💡 Pro Tips</h3>
      <p style="margin: 0; color: var(--text-secondary); font-size: 0.95rem;">${guide.tips}</p>
    </div>

    <button onclick="this.closest('[style*=position]').remove()" style="width: 100%; padding: 12px; margin-top: 20px; background: linear-gradient(135deg, var(--primary-pink), #ff1493); border: none; color: white; border-radius: 10px; font-weight: 600; cursor: pointer; font-family: Poppins, sans-serif;">Got It! Let's Workout 💪</button>
  `;

  modal.appendChild(content);
  document.body.appendChild(modal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

// Motivational quotes (50+ premium, rotating)
const motivationalQuotes = [
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It is never too late to be what you might have been.", author: "George Eliot" },
  { text: "Your body can stand almost anything. It's your mind that you need to convince.", author: "Unknown" },
  { text: "The resistance you fight physically in the gym and the resistance you fight in life can only build a strong character.", author: "Arnold Schwarzenegger" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "You don't rise to the level of your goals; you fall to the level of your systems.", author: "James Clear" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Unknown" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Unknown" },
  { text: "Don't limit your challenges. Challenge your limits.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "Push yourself because no one else is going to do it for you.", author: "Unknown" },
  { text: "Train insane or remain the same.", author: "Unknown" },
  { text: "The body achieves what the mind believes.", author: "Unknown" },
  { text: "Make your workouts your therapy.", author: "Unknown" },
  { text: "Earned, not given.", author: "Unknown" },
  { text: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown" },
  { text: "You are stronger than you think.", author: "Unknown" },
  { text: "Better sore than sorry.", author: "Unknown" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "Marilyn Monroe" },
  { text: "If it doesn't challenge you, it won't change you.", author: "Fred DeVito" },
  { text: "Success starts with self-discipline.", author: "Unknown" },
  { text: "Fitness is like a relationship. You can't cheat and expect it to work.", author: "Unknown" },
  { text: "Create healthy habits, not restrictions.", author: "Unknown" },
  { text: "Consistency is what transforms average into excellence.", author: "Unknown" },
  { text: "A little progress each day adds up to big results.", author: "Satya Nani" },
  { text: "Your only limit is you.", author: "Unknown" },
  { text: "Strength does not come from winning. Your struggles develop your strengths.", author: "Arnold Schwarzenegger" },
  { text: "Set goals. Stay quiet about them. Smash the hell out of them. Clap for your damn self.", author: "Unknown" },
  { text: "What hurts today makes you stronger tomorrow.", author: "Unknown" },
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "Don't wish for it. Work for it.", author: "Unknown" },
  { text: "Transform your mindset, transform your body.", author: "Unknown" },
  { text: "You don't find willpower, you create it.", author: "Unknown" },
  { text: "The pain you feel today will be your strength tomorrow.", author: "Unknown" },
  { text: "If you still look good at the end of your workout, you didn't train hard enough.", author: "Unknown" },
  { text: "Champions keep playing until they get it right.", author: "Billie Jean King" },
  { text: "A year from now you'll wish you started today.", author: "Karen Lamb" },
  { text: "Do it for the after selfie.", author: "Unknown" },
  { text: "The real workout starts when you want to stop.", author: "Ronnie Coleman" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "Strive for progress, not perfection.", author: "Unknown" },
  { text: "Your future self will thank you.", author: "Unknown" }
];

function getNewQuote() {
  const lastIndex = parseInt(localStorage.getItem('lastQuoteIndex') || '-1', 10);
  let randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
  // avoid immediate repeat when possible
  if (motivationalQuotes.length > 1) {
    let attempts = 0;
    while (randomIndex === lastIndex && attempts < 10) {
      randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
      attempts++;
    }
  }
  localStorage.setItem('lastQuoteIndex', randomIndex);

  const quote = motivationalQuotes[randomIndex];
  const quoteEl = document.getElementById("dailyQuote");
  const authorEl = document.getElementById("quoteAuthor");
  if (!quoteEl || !authorEl) return;
  // smooth fade transition
  quoteEl.style.transition = 'opacity 300ms';
  authorEl.style.transition = 'opacity 300ms';
  quoteEl.style.opacity = '0';
  authorEl.style.opacity = '0';
  setTimeout(() => {
    quoteEl.textContent = `"${quote.text}"`;
    authorEl.textContent = `— ${quote.author}`;
    quoteEl.style.opacity = '1';
    authorEl.style.opacity = '1';
  }, 320);
}

// Premium toggle & features
function togglePremium() {
  appData.premium = !appData.premium;
  saveData();
  renderPremiumUI();
  if (appData.premium) {
    showAchievementNotification('✨ Premium Activated', 'Enjoy auto-quotes, premium programs, and extra features!');
    setupPremiumQuoteScheduler();
  } else {
    showAchievementNotification('⚪ Premium Disabled', 'You returned to the free experience.');
    if (window.premiumQuoteInterval) { clearInterval(window.premiumQuoteInterval); window.premiumQuoteInterval = null; }
  }
}

function renderPremiumUI() {
  const toggle = document.getElementById('premiumToggle');
  const label = document.getElementById('premiumLabel');
  if (toggle) toggle.checked = !!appData.premium;
  if (label) {
    label.textContent = appData.premium ? 'Premium (ON)' : 'Premium';
    label.style.color = appData.premium ? 'var(--primary-pink)' : '#fff';
  }
  if (appData.premium) document.body.classList.add('premium'); else document.body.classList.remove('premium');
}

function showPremiumPrograms() {
  if (!appData.premium) {
    const proceed = confirm('Premium programs are available for Premium members. Activate Premium now?');
    if (proceed) togglePremium();
    return;
  }
  const modal = document.createElement('div');
  modal.setAttribute('data-modal','premiumPrograms');
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;z-index:10002;';
  const content = document.createElement('div');
  content.style.cssText = 'background:linear-gradient(180deg,#111,#1a1120);padding:20px;border-radius:12px;max-width:720px;color:var(--text-secondary);';
  content.innerHTML = `
    <h2 style="color:var(--secondary-pink);margin-top:0;">Premium Programs</h2>
    <p style="margin:0 0 12px 0;color:var(--text-secondary);">Curated multi-week programs to level up your training.</p>
    <ul style="color:var(--text-secondary);line-height:1.8">
      <li><strong>8-Week Strength Builder</strong> — Progressive overload plan for compound lifts.</li>
      <li><strong>6-Week Glute Transformation</strong> — Targeted glute activation and hypertrophy.</li>
      <li><strong>12-Week Body Recomposition</strong> — Strength + conditioning split for fat loss and muscle gain.</li>
    </ul>
    <button onclick="this.closest('[data-modal]').remove()" style="margin-top:14px;padding:10px 14px;border-radius:10px;border:none;background:linear-gradient(135deg,var(--primary-pink),var(--secondary-pink));color:#fff;font-weight:700;">Close</button>
  `;
  modal.appendChild(content);
  document.body.appendChild(modal);
}

function setupPremiumQuoteScheduler() {
  // auto-rotate quotes every 6 hours for premium members
  if (window.premiumQuoteInterval) clearInterval(window.premiumQuoteInterval);
  if (!appData.premium) return;
  getNewQuote();
  window.premiumQuoteInterval = setInterval(getNewQuote, 6 * 60 * 60 * 1000);
}

function addGoal() {
  const input = document.getElementById("goalInput");
  const goalText = input.value.trim();
  
  if (!goalText) {
    alert("Please enter a goal!");
    return;
  }
  
  const goal = {
    id: Date.now(),
    text: goalText,
    completed: false,
    dateAdded: new Date().toLocaleDateString()
  };
  
  appData.goals.push(goal);
  saveData();
  input.value = "";
  renderGoals();
}

function completeGoal(goalId) {
  const goal = appData.goals.find(g => g.id === goalId);
  if (goal) {
    goal.completed = !goal.completed;
    saveData();
    renderGoals();
    
    if (goal.completed) {
      showAchievementNotification("🎉 Goal Completed!", `Great job on: ${goal.text}`);
    }
  }
}

function deleteGoal(goalId) {
  appData.goals = appData.goals.filter(g => g.id !== goalId);
  saveData();
  renderGoals();
}

function renderGoals() {
  const container = document.getElementById("goalsView");
  
  if (!appData.goals || appData.goals.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 20px; opacity: 0.6;">No goals yet. Add one to get started! 🚀</p>';
    return;
  }
  
  container.innerHTML = appData.goals.map(goal => `
    <div class="goal-item ${goal.completed ? 'completed' : ''}">
      <span class="goal-text">${goal.completed ? '✅' : '📌'} ${goal.text}</span>
      <div class="goal-buttons">
        <button class="goal-complete-btn" onclick="completeGoal(${goal.id})">
          ${goal.completed ? 'Undo' : 'Done'} ✓
        </button>
        <button class="goal-delete-btn" onclick="deleteGoal(${goal.id})">Delete ✕</button>
      </div>
    </div>
  `).join('');
}

function showConfetti() {
  const colors = ['#ff006e','#ff4db8','#ffd166','#ffd1dc','#fff'];
  const confettiCount = 40;
  const container = document.createElement('div');
  container.style.cssText = 'position:fixed;top:0;left:0;right:0;pointer-events:none;overflow:visible;z-index:10001;height:0;';
  for (let i = 0; i < confettiCount; i++) {
    const el = document.createElement('div');
    const size = Math.floor(Math.random() * 10) + 6;
    el.style.cssText = `position:absolute;left:${Math.random()*100}%;top:-10px;width:${size}px;height:${size*0.6}px;background:${colors[Math.floor(Math.random()*colors.length)]};opacity:0.95;transform:rotate(${Math.random()*360}deg);border-radius:2px;`;
    container.appendChild(el);
    // launch animation
    setTimeout(() => {
      el.style.transition = `transform ${1200+Math.random()*1000}ms cubic-bezier(.2,.8,.2,1), top ${1200+Math.random()*1000}ms linear, left ${1200+Math.random()*1000}ms linear, opacity 1200ms`;
      el.style.top = (60 + Math.random()*80) + 'vh';
      el.style.left = Math.min(98, Math.random()*100) + '%';
      el.style.opacity = '0.9';
      el.style.transform = `translateY(${50+Math.random()*200}px) rotate(${Math.random()*720}deg)`;
    }, 20 + Math.random()*250);
  }
  document.body.appendChild(container);
  setTimeout(() => container.remove(), 2200);
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(880, ctx.currentTime);
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
    o.connect(g); g.connect(ctx.destination);
    o.start();
    o.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.25);
    setTimeout(() => { o.stop(); ctx.close(); }, 450);
  } catch (e) {
    // audio not supported
  }
}

function showAchievementNotification(title, message) {
  showConfetti();
  playChime();
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 18px;
    right: 18px;
    background: linear-gradient(135deg, rgba(255,0,110,0.15), rgba(255,77,184,0.06));
    color: white;
    padding: 18px 22px;
    border-radius: 14px;
    border: 1px solid rgba(255,0,110,0.25);
    box-shadow: 0 12px 40px rgba(0,0,0,0.6);
    backdrop-filter: blur(8px) saturate(120%);
    z-index: 10000;
    max-width: 360px;
    font-weight: 700;
  `;
  notification.innerHTML = `<div style="display:flex;gap:12px;align-items:center;"><div style=\"font-size:1.6rem;\">🏅</div><div style=\"flex:1;\"><div style=\"font-size:1rem;\">${title}</div><div style=\"font-size:0.9rem;opacity:0.9;margin-top:4px;font-weight:600;\">${message}</div></div><button style=\"background:none;border:none;color:rgba(255,255,255,0.9);font-size:1.1rem;cursor:pointer;padding:6px;\" onclick=\"this.closest('div').remove()\">✕</button></div>`;
  document.body.appendChild(notification);
  setTimeout(() => { if (notification && notification.remove) notification.remove(); }, 4200);
}

document.getElementById("streakCount").textContent = appData.streak;
document.getElementById("totalWorkouts").textContent = Object.keys(appData.workouts).length;

// Initialize goals and motivational quote
renderGoals();
getNewQuote();
renderPremiumUI();
if (appData.premium) setupPremiumQuoteScheduler();

renderWeekly();
renderPRs();
renderMetrics();
renderWater();
renderCalories();
renderSleep();
renderAchievements();
renderAchievements();