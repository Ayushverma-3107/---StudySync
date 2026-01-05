// Enhanced StudySync App - Professional Version

// ======== Global State Management =========
class StudySyncApp {
  constructor() {
    this.data = this.loadData();
    this.currentFilter = 'all';
    this.notifications = {
      enabled: localStorage.getItem('notifications') === 'true',
      permission: false
    };
    this.init();
  }

  init() {
    this.setupNotifications();
    this.updateDashboard();
    this.renderAll();
    this.setupEventListeners();
    this.showSection('dashboard');
  }

  loadData() {
    return {
      subjects: JSON.parse(localStorage.getItem('studysync_subjects')) || [],
      schedule: JSON.parse(localStorage.getItem('studysync_schedule')) || [],
      tasks: JSON.parse(localStorage.getItem('studysync_tasks')) || [],
      workouts: JSON.parse(localStorage.getItem('studysync_workouts')) || [],
      goals: JSON.parse(localStorage.getItem('studysync_goals')) || []
    };
  }

  saveData() {
    Object.keys(this.data).forEach(key => {
      localStorage.setItem(`studysync_${key}`, JSON.stringify(this.data[key]));
    });
    this.updateDashboard();
  }

  setupNotifications() {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        this.notifications.permission = permission === 'granted';
        this.updateNotificationButton();
      });
    }
  }

  updateNotificationButton() {
    const btn = document.getElementById('notifBtn');
    if (btn) {
      btn.textContent = this.notifications.enabled ? '🔔' : '🔕';
      btn.title = this.notifications.enabled ? 'Notifications ON' : 'Notifications OFF';
    }
  }

  showNotification(title, body, icon = '📘') {
    if (this.notifications.enabled && this.notifications.permission) {
      new Notification(`${icon} ${title}`, {
        body,
        icon: '/favicon.ico'
      });
    }
  }

  updateDashboard() {
    document.getElementById('totalSubjects').textContent = this.data.subjects.length;
    
    const today = new Date().toLocaleDateString('en-CA');
    const todayClasses = this.data.schedule.filter(item => 
      this.getCurrentDay() === item.day
    ).length;
    document.getElementById('totalClasses').textContent = todayClasses;
    
    const completedTasks = this.data.tasks.filter(task => task.completed).length;
    document.getElementById('completedTasks').textContent = completedTasks;
    
    const workoutStreak = this.calculateWorkoutStreak();
    document.getElementById('workoutStreak').textContent = workoutStreak;
    
    this.updateTodaySchedule();
  }

  getCurrentDay() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date().getDay()];
  }

  calculateWorkoutStreak() {
    // Calculate consecutive workout days
    const today = new Date();
    let streak = 0;
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toLocaleDateString('en-CA');
      
      const hasWorkout = this.data.workouts.some(workout => 
        workout.date === dateStr
      );
      
      if (hasWorkout) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }

  updateTodaySchedule() {
    const todayScheduleEl = document.getElementById('todaySchedule');
    const currentDay = this.getCurrentDay();
    const todayClasses = this.data.schedule.filter(item => item.day === currentDay);
    
    if (todayClasses.length === 0) {
      todayScheduleEl.innerHTML = '<p class="no-schedule">No classes scheduled for today</p>';
    } else {
      todayScheduleEl.innerHTML = todayClasses
        .sort((a, b) => a.startTime.localeCompare(b.startTime))
        .map(cls => `
          <div class="schedule-item">
            <div class="schedule-time">${cls.startTime} - ${cls.endTime}</div>
            <div class="schedule-subject">${cls.subject}</div>
            ${cls.room ? `<div class="schedule-room">${cls.room}</div>` : ''}
          </div>
        `).join('');
    }
  }

  renderAll() {
    this.renderSubjects();
    this.renderSchedule();
    this.renderTasks();
    this.renderWorkouts();
    this.renderGoals();
    this.updateSubjectSelect();
  }

  setupEventListeners() {
    // Add Enter key support for all inputs
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement.id === 'subjectInput') addSubject();
        else if (activeElement.id === 'checklistInput') addChecklistItem();
        else if (activeElement.id === 'workoutInput') addWorkout();
        else if (activeElement.id === 'academicInput') addAcademic();
      }
    });
  }
}

// Initialize the app
const app = new StudySyncApp();

// ======== Enhanced Functions =========

// Theme Toggle
function toggleMode() {
  document.body.classList.toggle('dark');
  const modeBtn = document.getElementById("modeBtn");
  const isDark = document.body.classList.contains('dark');
  modeBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem('studysync_theme', isDark ? 'dark' : 'light');
}

// Section Switching with Animation
function showSection(id) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  event?.target?.classList.add('active');
  
  // Show section with animation
  document.querySelectorAll('.tab-section').forEach(sec => {
    sec.style.display = 'none';
    sec.classList.remove('active');
  });
  
  const targetSection = document.getElementById(id);
  if (targetSection) {
    targetSection.style.display = 'block';
    targetSection.classList.add('active');
  }
}

// Notifications Toggle
function toggleNotifications() {
  app.notifications.enabled = !app.notifications.enabled;
  localStorage.setItem('notifications', app.notifications.enabled);
  app.updateNotificationButton();
  
  const status = app.notifications.enabled ? 'enabled' : 'disabled';
  app.showNotification('Notifications', `Notifications ${status}`);
}

// Enhanced Subject Management
function addSubject() {
  const input = document.getElementById('subjectInput');
  const colorInput = document.getElementById('subjectColor');
  const value = input.value.trim();
  
  if (value && !app.data.subjects.some(s => s.name === value)) {
    const subject = {
      id: Date.now(),
      name: value,
      color: colorInput.value,
      createdAt: new Date().toISOString()
    };
    
    app.data.subjects.push(subject);
    app.saveData();
    app.renderSubjects();
    app.updateSubjectSelect();
    
    input.value = '';
    colorInput.value = '#4f46e5';
    
    app.showNotification('Subject Added', `${value} has been added to your subjects`);
  }
}

app.renderSubjects = function() {
  const container = document.getElementById('subjectList');
  container.innerHTML = this.data.subjects.map(subject => `
    <div class="subject-card" style="border-left: 4px solid ${subject.color}">
      <div class="subject-info">
        <div class="subject-name">${subject.name}</div>
        <div class="subject-color" style="background: ${subject.color}"></div>
      </div>
      <button onclick="app.removeSubject(${subject.id})" class="btn-remove">✖</button>
    </div>
  `).join('');
};

app.removeSubject = function(id) {
  this.data.subjects = this.data.subjects.filter(s => s.id !== id);
  this.saveData();
  this.renderSubjects();
  this.updateSubjectSelect();
};

app.updateSubjectSelect = function() {
  const select = document.getElementById('subjectSelect');
  select.innerHTML = '<option value="">Select Subject</option>' + 
    this.data.subjects.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
};

// Enhanced Planner
function addToPlanner() {
  const day = document.getElementById('daySelect').value;
  const subject = document.getElementById('subjectSelect').value;
  const startTime = document.getElementById('startTime').value;
  const endTime = document.getElementById('endTime').value;
  const room = document.getElementById('roomInput').value.trim();

  if (subject && startTime && endTime) {
    const scheduleItem = {
      id: Date.now(),
      day,
      subject,
      startTime,
      endTime,
      room,
      createdAt: new Date().toISOString()
    };
    
    app.data.schedule.push(scheduleItem);
    app.saveData();
    app.renderSchedule();
    
    // Clear inputs
    document.getElementById('startTime').value = '';
    document.getElementById('endTime').value = '';
    document.getElementById('roomInput').value = '';
    
    app.showNotification('Class Scheduled', `${subject} added to ${day} schedule`);
  }
}

app.renderSchedule = function() {
  document.querySelectorAll('.day-column').forEach(column => {
    const day = column.dataset.day;
    const dayClasses = this.data.schedule.filter(item => item.day === day);
    const classesContainer = column.querySelector('.day-classes');
    
    classesContainer.innerHTML = dayClasses
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
      .map(cls => `
        <div class="class-item">
          <div class="class-time">${cls.startTime} - ${cls.endTime}</div>
          <div class="class-subject">${cls.subject}</div>
          ${cls.room ? `<div class="class-room">${cls.room}</div>` : ''}
          <button onclick="app.removeClass(${cls.id})" class="btn-remove-small">✖</button>
        </div>
      `).join('');
  });
};

app.removeClass = function(id) {
  this.data.schedule = this.data.schedule.filter(s => s.id !== id);
  this.saveData();
  this.renderSchedule();
};

// Enhanced Checklist with Priority and Due Dates
function addChecklistItem() {
  const input = document.getElementById('checklistInput');
  const priority = document.getElementById('prioritySelect').value;
  const dueDate = document.getElementById('dueDate').value;
  const taskText = input.value.trim();
  
  if (taskText) {
    const task = {
      id: Date.now(),
      text: taskText,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    app.data.tasks.push(task);
    app.saveData();
    app.renderTasks();
    app.updateTaskProgress();
    
    input.value = '';
    document.getElementById('dueDate').value = '';
    
    app.showNotification('Task Added', `New ${priority} priority task added`);
  }
}

app.renderTasks = function() {
  const container = document.getElementById('checklistItems');
  let tasksToShow = this.data.tasks;
  
  // Apply filters
  if (this.currentFilter === 'pending') {
    tasksToShow = tasksToShow.filter(task => !task.completed);
  } else if (this.currentFilter === 'completed') {
    tasksToShow = tasksToShow.filter(task => task.completed);
  } else if (this.currentFilter === 'high') {
    tasksToShow = tasksToShow.filter(task => task.priority === 'high');
  }
  
  container.innerHTML = tasksToShow
    .sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    })
    .map(task => `
      <li class="task-item ${task.completed ? 'completed' : ''} priority-${task.priority}">
        <div class="task-content">
          <input type="checkbox" ${task.completed ? 'checked' : ''} 
                 onchange="app.toggleTask(${task.id})" class="task-checkbox">
          <div class="task-info">
            <div class="task-text">${task.text}</div>
            ${task.dueDate ? `<div class="task-due">Due: ${new Date(task.dueDate).toLocaleDateString()}</div>` : ''}
          </div>
          <div class="task-priority priority-${task.priority}">
            ${task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'}
          </div>
        </div>
        <button onclick="app.removeTask(${task.id})" class="btn-remove">✖</button>
      </li>
    `).join('');
};

app.toggleTask = function(id) {
  const task = this.data.tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    this.saveData();
    this.renderTasks();
    this.updateTaskProgress();
  }
};

app.removeTask = function(id) {
  this.data.tasks = this.data.tasks.filter(t => t.id !== id);
  this.saveData();
  this.renderTasks();
  this.updateTaskProgress();
};

app.updateTaskProgress = function() {
  const total = this.data.tasks.length;
  const completed = this.data.tasks.filter(t => t.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  document.getElementById('taskProgress').style.width = percentage + '%';
  document.getElementById('progressText').textContent = `${percentage}% Complete (${completed}/${total})`;
};

function filterTasks(filter) {
  app.currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  app.renderTasks();
}

// Enhanced Workout Management
function addWorkout() {
  const input = document.getElementById('workoutInput');
  const duration = document.getElementById('workoutDuration');
  const type = document.getElementById('workoutType');
  const activity = input.value.trim();
  const durationValue = parseInt(duration.value);
  
  if (activity && durationValue > 0) {
    const workout = {
      id: Date.now(),
      activity,
      duration: durationValue,
      type: type.value,
      date: new Date().toLocaleDateString('en-CA'),
      createdAt: new Date().toISOString()
    };
    
    app.data.workouts.push(workout);
    app.saveData();
    app.renderWorkouts();
    app.updateWorkoutStats();
    
    input.value = '';
    duration.value = '';
    
    app.showNotification('Workout Logged', `${activity} for ${durationValue} minutes added`);
  }
}

app.renderWorkouts = function() {
  const container = document.getElementById('workoutList');
  container.innerHTML = this.data.workouts
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10) // Show last 10 workouts
    .map(workout => `
      <li class="workout-item">
        <div class="workout-content">
          <div class="workout-info">
            <div class="workout-activity">${workout.activity}</div>
            <div class="workout-details">
              <span class="workout-duration">${workout.duration} min</span>
              <span class="workout-type type-${workout.type}">
                ${workout.type === 'cardio' ? '🏃' : workout.type === 'strength' ? '🏋️' : workout.type === 'flexibility' ? '🧘' : '⚽'}
                ${workout.type}
              </span>
              <span class="workout-date">${new Date(workout.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <button onclick="app.removeWorkout(${workout.id})" class="btn-remove">✖</button>
      </li>
    `).join('');
};

app.removeWorkout = function(id) {
  this.data.workouts = this.data.workouts.filter(w => w.id !== id);
  this.saveData();
  this.renderWorkouts();
  this.updateWorkoutStats();
};

app.updateWorkoutStats = function() {
  const totalWorkouts = this.data.workouts.length;
  const totalMinutes = this.data.workouts.reduce((sum, w) => sum + w.duration, 0);
  const currentStreak = this.calculateWorkoutStreak();
  
  document.getElementById('totalWorkouts').textContent = totalWorkouts;
  document.getElementById('totalMinutes').textContent = totalMinutes;
  document.getElementById('currentStreak').textContent = currentStreak;
};

// Enhanced Academic Goals Management
function addAcademic() {
  const input = document.getElementById('academicInput');
  const category = document.getElementById('goalCategory');
  const deadline = document.getElementById('goalDeadline');
  const goalText = input.value.trim();
  
  if (goalText) {
    const goal = {
      id: Date.now(),
      text: goalText,
      category: category.value,
      deadline: deadline.value,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    app.data.goals.push(goal);
    app.saveData();
    app.renderGoals();
    app.updateGoalStats();
    
    input.value = '';
    deadline.value = '';
    
    app.showNotification('Goal Added', `New ${category.value} goal added`);
  }
}

app.renderGoals = function() {
  const container = document.getElementById('academicList');
  container.innerHTML = this.data.goals
    .sort((a, b) => {
      if (a.completed !== b.completed) return a.completed - b.completed;
      if (a.deadline && b.deadline) return new Date(a.deadline) - new Date(b.deadline);
      return new Date(b.createdAt) - new Date(a.createdAt);
    })
    .map(goal => {
      const isOverdue = goal.deadline && new Date(goal.deadline) < new Date() && !goal.completed;
      const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24)) : null;
      
      return `
        <li class="goal-item ${goal.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}">
          <div class="goal-content">
            <input type="checkbox" ${goal.completed ? 'checked' : ''} 
                   onchange="app.toggleGoal(${goal.id})" class="goal-checkbox">
            <div class="goal-info">
              <div class="goal-text">${goal.text}</div>
              <div class="goal-meta">
                <span class="goal-category category-${goal.category}">
                  ${goal.category === 'study' ? '📚' : goal.category === 'exam' ? '📝' : goal.category === 'project' ? '📁' : '🎨'}
                  ${goal.category}
                </span>
                ${goal.deadline ? `
                  <span class="goal-deadline ${isOverdue ? 'overdue' : daysLeft <= 7 ? 'urgent' : ''}">
                    ${isOverdue ? '⚠️ Overdue' : daysLeft <= 0 ? '📅 Due today' : daysLeft <= 7 ? `⏰ ${daysLeft} days left` : `📅 ${new Date(goal.deadline).toLocaleDateString()}`}
                  </span>
                ` : ''}
              </div>
            </div>
          </div>
          <button onclick="app.removeGoal(${goal.id})" class="btn-remove">✖</button>
        </li>
      `;
    }).join('');
};

app.toggleGoal = function(id) {
  const goal = this.data.goals.find(g => g.id === id);
  if (goal) {
    goal.completed = !goal.completed;
    goal.completedAt = goal.completed ? new Date().toISOString() : null;
    this.saveData();
    this.renderGoals();
    this.updateGoalStats();
    
    if (goal.completed) {
      this.showNotification('Goal Completed! 🎉', `Congratulations on completing: ${goal.text}`);
    }
  }
};

app.removeGoal = function(id) {
  this.data.goals = this.data.goals.filter(g => g.id !== id);
  this.saveData();
  this.renderGoals();
  this.updateGoalStats();
};

app.updateGoalStats = function() {
  const activeGoals = this.data.goals.filter(g => !g.completed).length;
  const completedGoals = this.data.goals.filter(g => g.completed).length;
  
  document.getElementById('activeGoals').textContent = activeGoals;
  document.getElementById('completedGoals').textContent = completedGoals;
};

// Enhanced Export Data
function exportData() {
  const exportData = {
    ...app.data,
    exportDate: new Date().toISOString(),
    version: '2.0'
  };
  
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  const date = new Date().toISOString().split('T')[0];
  link.download = `studysync_backup_${date}.json`;
  link.click();
  
  app.showNotification('Data Exported', 'Your StudySync data has been exported successfully');
}

// Enhanced Import Data
function importData() {
  const file = document.getElementById('fileInput').files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const importedData = JSON.parse(e.target.result);
        
        // Validate and merge data
        if (importedData.subjects) app.data.subjects = [...app.data.subjects, ...importedData.subjects];
        if (importedData.schedule) app.data.schedule = [...app.data.schedule, ...importedData.schedule];
        if (importedData.tasks) app.data.tasks = [...app.data.tasks, ...importedData.tasks];
        if (importedData.workouts) app.data.workouts = [...app.data.workouts, ...importedData.workouts];
        if (importedData.goals) app.data.goals = [...app.data.goals, ...importedData.goals];
        
        // Remove duplicates based on ID
        Object.keys(app.data).forEach(key => {
          if (Array.isArray(app.data[key])) {
            const uniqueItems = [];
            const seenIds = new Set();
            app.data[key].forEach(item => {
              if (item.id && !seenIds.has(item.id)) {
                seenIds.add(item.id);
                uniqueItems.push(item);
              } else if (!item.id) {
                uniqueItems.push(item);
              }
            });
            app.data[key] = uniqueItems;
          }
        });
        
        app.saveData();
        app.renderAll();
        app.showNotification('Data Imported', 'Your data has been imported successfully');
        
      } catch (error) {
        app.showNotification('Import Error', 'Failed to import data. Please check the file format.');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
  }
}

// Clear All Data
function clearAllData() {
  if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
    localStorage.clear();
    app.data = {
      subjects: [],
      schedule: [],
      tasks: [],
      workouts: [],
      goals: []
    };
    app.renderAll();
    app.updateDashboard();
    app.showNotification('Data Cleared', 'All data has been cleared successfully');
  }
}

// Load saved theme on startup
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('studysync_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('modeBtn').textContent = '☀️ Light';
  }
  
  // Initialize the app
  app.init();
  
  // Show dashboard by default
  showSection('dashboard');
  
  // Register service worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
      .then(registration => {
        console.log('Service Worker registered successfully:', registration.scope);
      })
      .catch(error => {
        console.log('Service Worker registration failed:', error);
      });
  }
});