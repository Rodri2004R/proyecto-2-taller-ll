// --- Database of Exercises ---
const exercisesDB = [
    { id: 1, name: "Sentadillas", target: "lower", level: "beginner", equipment: "none" },
    { id: 2, name: "Zancadas Flex", target: "lower", level: "intermediate", equipment: "none" },
    { id: 3, name: "Sentadilla con Salto", target: "lower", level: "advanced", equipment: "none" },
    { id: 4, name: "Flexiones de Rodillas", target: "upper", level: "beginner", equipment: "none" },
    { id: 5, name: "Flexiones Clásicas", target: "upper", level: "intermediate", equipment: "none" },
    { id: 6, name: "Flexiones Diamante", target: "upper", level: "advanced", equipment: "none" },
    { id: 7, name: "Plancha (Plank)", target: "core", level: "beginner", equipment: "none" },
    { id: 8, name: "Crunches en Bicicleta", target: "core", level: "intermediate", equipment: "none" },
    { id: 9, name: "Abdominales V-Ups", target: "core", level: "advanced", equipment: "none" },
    { id: 10, name: "Burpees Nivel 2", target: "fullbody", level: "advanced", equipment: "none" },
    { id: 11, name: "Jumping Jacks", target: "fullbody", level: "beginner", equipment: "none" },
    { id: 12, name: "Mountain Climbers", target: "fullbody", level: "intermediate", equipment: "none" },

    // Dumbbells
    { id: 13, name: "Sentadilla Cáliz (Goblet)", target: "lower", level: "beginner", equipment: "dumbbells" },
    { id: 14, name: "Press Militar", target: "upper", level: "intermediate", equipment: "dumbbells" },
    { id: 15, name: "Curl de Bíceps", target: "upper", level: "beginner", equipment: "dumbbells" },
    { id: 16, name: "Remo con Mancuernas", target: "upper", level: "intermediate", equipment: "dumbbells" },
    { id: 17, name: "Giro Ruso con Peso", target: "core", level: "intermediate", equipment: "dumbbells" },
    
    // Bands
    { id: 18, name: "Sentadilla con Liga", target: "lower", level: "intermediate", equipment: "bands" },
    { id: 19, name: "Remo parado con Liga", target: "upper", level: "beginner", equipment: "bands" },
    { id: 20, name: "Press Pecho con Liga", target: "upper", level: "intermediate", equipment: "bands" },
    { id: 21, name: "Elevaciones Laterales", target: "upper", level: "beginner", equipment: "bands" }
];

// --- State Management ---
let currentRoutine = [];
let workoutState = {
    timer: null,
    timeRemaining: 0,
    currentExerciseIndex: 0,
    phase: 'prep', // prep, work, rest
    isPaused: false,
};

// Interval durations in seconds
const WORK_TIME = 40; 
const REST_TIME = 20; 
const PREP_TIME = 10; 

// --- DOM Elements ---
const screens = {
    splash: document.getElementById('screen-splash'),
    config: document.getElementById('screen-config'),
    routine: document.getElementById('screen-routine'),
    workout: document.getElementById('screen-workout'),
    summary: document.getElementById('screen-summary'),
    history: document.getElementById('screen-history'),
    profile: document.getElementById('screen-profile')
};

const bottomNav = document.querySelector('.bottom-nav');
const appHeader = document.querySelector('.app-header');

// --- Navigation Logic ---
function showScreen(screenId) {
    // Hide all
    Object.values(screens).forEach(s => {
        if (s) {
            s.classList.add('hidden');
            s.classList.remove('active');
        }
    });

    // Show target
    if (screens[screenId]) {
        screens[screenId].classList.remove('hidden');
        setTimeout(() => screens[screenId].classList.add('active'), 10);
    }

    // Header & Nav visibility
    if (screenId === 'splash' || screenId === 'workout') {
        appHeader.classList.add('hidden');
        bottomNav.classList.add('hidden');
    } else {
        appHeader.classList.remove('hidden');
        bottomNav.classList.remove('hidden');
        // Update header based on screen
        const headerSub = document.getElementById('header-subtitle');
        if (screenId === 'history') headerSub.innerText = "Tus progresos guardados";
        else if (screenId === 'profile') headerSub.innerText = "Ajustes de cuenta";
        else headerSub.innerText = "Tu entrenador inteligente personal";
    }

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.screen === screenId);
    });

    // Specific screen entry logic
    if (screenId === 'history') renderHistory();
}

document.getElementById('btn-start-app').addEventListener('click', () => showScreen('config'));

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        const target = item.dataset.screen;
        showScreen(target);
    });
});

// --- Settings: Pills ---
document.querySelectorAll('.pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
        const group = e.target.closest('.pill-group');
        group.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        e.target.classList.add('active');
    });
});

// --- Routine Generation ---
document.getElementById('btn-generate').addEventListener('click', () => {
    const level = document.getElementById('level').value;
    const durationMins = parseInt(document.getElementById('duration').value); 
    const target = document.querySelector('#target-group .active').dataset.value;
    const equipment = document.querySelector('#equipment-group .active').dataset.value;

    generateRoutine(level, durationMins, target, equipment);
});

function generateRoutine(level, durationMins, target, equipment) {
    let levelMatch = ['beginner'];
    if (level === 'intermediate') levelMatch.push('intermediate');
    if (level === 'advanced') levelMatch.push('intermediate', 'advanced');

    let filtered = exercisesDB.filter(ex => 
        (ex.equipment === 'none' || ex.equipment === equipment) &&
        levelMatch.includes(ex.level)
    );

    if (target !== 'fullbody') {
        let exactTarget = filtered.filter(ex => ex.target === target);
        let related = filtered.filter(ex => ex.target === 'core' || ex.target === 'fullbody');
        exactTarget = exactTarget.sort(() => 0.5 - Math.random());
        related = related.sort(() => 0.5 - Math.random());
        filtered = [...exactTarget, ...related.slice(0, 2)];
    } else {
        filtered = filtered.sort(() => 0.5 - Math.random());
    }

    const loopCount = durationMins; 
    let finalRoutine = [];
    
    while (finalRoutine.length < loopCount && filtered.length > 0) {
        let toAdd = filtered[Math.floor(Math.random() * filtered.length)];
        finalRoutine.push(toAdd);
    }

    currentRoutine = finalRoutine;
    renderRoutineList();
    showScreen('routine');
}

function renderRoutineList() {
    const listEl = document.getElementById('exercise-list');
    listEl.innerHTML = '';
    
    document.getElementById('stat-exercises').innerText = currentRoutine.length;
    document.getElementById('stat-time').innerText = currentRoutine.length;

    currentRoutine.forEach((ex, idx) => {
        const item = document.createElement('div');
        item.className = 'exercise-item glass-card';
        item.innerHTML = `
            <div class="ex-info">
                <h4>${idx + 1}. ${ex.name}</h4>
                <p>40s Esfuerzo • 20s Descanso</p>
            </div>
            <div class="ex-duration">1m</div>
        `;
        listEl.appendChild(item);
    });
}

document.getElementById('btn-back-config').addEventListener('click', () => showScreen('config'));

// --- Workout Timer Logic ---
let timerDisplay = document.getElementById('timer-time');
let phaseIndicator = document.getElementById('current-phase');
let currentNameEl = document.getElementById('current-exercise-name');
let nextHintEl = document.getElementById('next-exercise-hint');
let progressBar = document.getElementById('workout-progress');
let activeCard = document.querySelector('.active-exercise-card');

document.getElementById('btn-start-workout').addEventListener('click', startWorkout);

document.getElementById('btn-quit-workout').addEventListener('click', () => {
    if (confirm("¿Seguro que quieres abandonar el entrenamiento?")) {
        clearInterval(workoutState.timer);
        showScreen('config');
    }
});

function startWorkout() {
    workoutState.currentExerciseIndex = 0;
    workoutState.isPaused = false;
    document.getElementById('btn-pause').innerText = "Pausar";
    updateProgress();
    showScreen('workout');
    setPhase('prep');
}

function setPhase(phase) {
    if (workoutState.currentExerciseIndex >= currentRoutine.length) {
        finishWorkout();
        return;
    }

    clearInterval(workoutState.timer);
    workoutState.phase = phase;
    let ex = currentRoutine[workoutState.currentExerciseIndex];
    let nextEx = currentRoutine[workoutState.currentExerciseIndex + 1];

    phaseIndicator.className = 'phase-indicator'; 

    if (phase === 'prep') {
        workoutState.timeRemaining = PREP_TIME;
        phaseIndicator.innerText = "PREPARACIÓN";
        phaseIndicator.classList.add('phase-prep');
        currentNameEl.innerText = ex.name;
        nextHintEl.innerText = "Acomódate en posición...";
        timerDisplay.style.color = "#f59e0b"; 
    } 
    else if (phase === 'work') {
        workoutState.timeRemaining = WORK_TIME;
        phaseIndicator.innerText = "A TRABAJAR";
        phaseIndicator.classList.add('phase-work');
        currentNameEl.innerText = ex.name;
        nextHintEl.innerText = nextEx ? `Siguiente: ${nextEx.name}` : "¡Último ejercicio!";
        timerDisplay.style.color = "var(--primary-color)";
    } 
    else if (phase === 'rest') {
        workoutState.timeRemaining = REST_TIME;
        phaseIndicator.innerText = "DESCANSO";
        phaseIndicator.classList.add('phase-rest');
        currentNameEl.innerText = "Recupera Aliento";
        nextHintEl.innerText = nextEx ? `Prepárate para: ${nextEx.name}` : "";
        timerDisplay.style.color = "var(--accent-color)";
    }

    updateTimerDisplay();
    workoutState.timer = setInterval(tickTimer, 1000);
}

function tickTimer() {
    if (workoutState.isPaused) return;
    workoutState.timeRemaining--;
    updateTimerDisplay();
    if (workoutState.timeRemaining <= 0) {
        if (workoutState.phase === 'prep') setPhase('work');
        else if (workoutState.phase === 'work') {
            if (workoutState.currentExerciseIndex === currentRoutine.length - 1) finishWorkout();
            else setPhase('rest');
        } else if (workoutState.phase === 'rest') {
            workoutState.currentExerciseIndex++;
            updateProgress(); 
            setPhase('work');
        }
    }
}

function updateTimerDisplay() { timerDisplay.innerText = workoutState.timeRemaining; }

function updateProgress() {
    let total = currentRoutine.length;
    let perc = (workoutState.currentExerciseIndex / total) * 100;
    progressBar.style.width = perc + "%";
}

document.getElementById('btn-pause').addEventListener('click', (e) => {
    workoutState.isPaused = !workoutState.isPaused;
    e.target.innerText = workoutState.isPaused ? "Reanudar" : "Pausar";
    timerDisplay.style.opacity = workoutState.isPaused ? "0.5" : "1";
});

document.getElementById('btn-skip').addEventListener('click', () => {
    if (workoutState.phase === 'prep' || workoutState.phase === 'rest') setPhase('work');
    else {
        if (workoutState.currentExerciseIndex === currentRoutine.length - 1) finishWorkout();
        else setPhase('rest');
    }
});

function finishWorkout() {
    clearInterval(workoutState.timer);
    progressBar.style.width = "100%";
    
    // Save to history
    const session = {
        date: new Date().toLocaleDateString(),
        duration: currentRoutine.length,
        exercises: currentRoutine.length,
        calories: currentRoutine.length * 12 // Estimated 12kcal per minute
    };
    saveWorkout(session);

    // Update Summary Screen
    document.getElementById('summary-time').innerText = `${session.duration} min`;
    document.getElementById('summary-cal').innerText = `${session.calories} kcal`;

    showScreen('summary');
}

document.getElementById('btn-home').addEventListener('click', () => showScreen('history'));

// --- LocalStorage Logic ---
function saveWorkout(session) {
    let history = JSON.parse(localStorage.getItem('fittrack_history') || '[]');
    history.unshift(session);
    localStorage.setItem('fittrack_history', JSON.stringify(history));
}

function renderHistory() {
    const listEl = document.getElementById('history-list');
    const history = JSON.parse(localStorage.getItem('fittrack_history') || '[]');
    
    // Stats calc
    let totalMin = 0;
    history.forEach(s => totalMin += s.duration);
    document.getElementById('total-minutes').innerText = totalMin;
    document.getElementById('total-sessions').innerText = history.length;

    if (history.length === 0) {
        listEl.innerHTML = '<p class="empty-state">No hay entrenamientos registrados aún.</p>';
        return;
    }

    listEl.innerHTML = '';
    history.slice(0, 10).forEach(session => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <div>
                <strong style="display:block">${session.date}</strong>
                <small>${session.exercises} ejercicios</small>
            </div>
            <div style="text-align:right">
                <span style="color:var(--primary-color); font-weight:800">${session.duration} min</span>
            </div>
        `;
        listEl.appendChild(item);
    });
}

// --- Profile Logic ---
document.getElementById('btn-save-profile').addEventListener('click', () => {
    const name = document.getElementById('input-name').value;
    if (name) {
        localStorage.setItem('fittrack_user', name);
        updateProfileDisplay();
        alert("¡Perfil actualizado!");
    }
});

function updateProfileDisplay() {
    const name = localStorage.getItem('fittrack_user') || 'Usuario';
    document.getElementById('profile-name').innerText = name;
    document.getElementById('input-name').value = name === 'Usuario' ? '' : name;
}

// --- Init ---
updateProfileDisplay();
showScreen('splash');
