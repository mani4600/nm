// Load data from localStorage
let totalSteps = parseInt(localStorage.getItem('totalSteps')) || 0;
let totalCalories = parseInt(localStorage.getItem('totalCalories')) || 0;
let workouts = JSON.parse(localStorage.getItem('workouts')) || [];

// Update display
function updateDisplay() {
    document.getElementById('total-steps').textContent = totalSteps;
    document.getElementById('total-calories').textContent = totalCalories;
    renderWorkouts();
}

// Render workout list
function renderWorkouts() {
    const workoutList = document.getElementById('workout-list');
    workoutList.innerHTML = '';
    workouts.forEach((workout, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${workout.date} - ${workout.type} - ${workout.duration} min</span>
            <button class="remove-workout" data-index="${index}">Remove</button>
        `;
        workoutList.appendChild(li);
    });
}

// Add steps
document.getElementById('add-steps').addEventListener('click', () => {
    const stepsInput = document.getElementById('steps-input');
    const steps = parseInt(stepsInput.value);
    if (steps > 0) {
        totalSteps += steps;
        localStorage.setItem('totalSteps', totalSteps);
        updateDisplay();
        stepsInput.value = '';
    }
});

// Add calories
document.getElementById('add-calories').addEventListener('click', () => {
    const caloriesInput = document.getElementById('calories-input');
    const calories = parseInt(caloriesInput.value);
    if (calories > 0) {
        totalCalories += calories;
        localStorage.setItem('totalCalories', totalCalories);
        updateDisplay();
        caloriesInput.value = '';
    }
});

// Add workout
document.getElementById('workout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('workout-date').value;
    const type = document.getElementById('workout-type').value;
    const duration = document.getElementById('workout-duration').value;
    if (date && type && duration) {
        workouts.push({ date, type, duration: parseInt(duration) });
        localStorage.setItem('workouts', JSON.stringify(workouts));
        updateDisplay();
        document.getElementById('workout-form').reset();
    }
});

// Remove workout
document.getElementById('workout-list').addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-workout')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        workouts.splice(index, 1);
        localStorage.setItem('workouts', JSON.stringify(workouts));
        updateDisplay();
    }
});

// Initial display update
updateDisplay();
