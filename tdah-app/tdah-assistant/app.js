// FocusAid - ADHD Assistant App
class ADHDApp {
    constructor() {
        this.data = this.loadData();
        this.timers = {
            pomodoro: null,
            quickTimer: null
        };
        this.currentTab = 'home';
        this.timerState = {
            isRunning: false,
            timeLeft: 25 * 60, // 25 minutes in seconds
            duration: 25 * 60,
            type: 'pomodoro'
        };
        
        this.motivationalQuotes = {
            'muito-feliz': [
                'Você está radiante hoje! Canalize essa energia para suas metas! ✨',
                'Que alegria contagiante! Use esse momento para conquistar o mundo! 🌟',
                'Sua felicidade é inspiradora! Aproveite para ser ainda mais produtivo! 🚀'
            ],
            'feliz': [
                'Que bom ver você bem! É um ótimo dia para pequenas conquistas! 😊',
                'Sua energia positiva vai te levar longe hoje! Continue assim! 💪',
                'Com esse ânimo, qualquer desafio fica mais fácil! Vamos lá! ⭐'
            ],
            'neutro': [
                'Todo dia é uma nova oportunidade. Que tal começar com uma tarefa pequena? 🌱',
                'Um passo de cada vez. Você tem tudo que precisa para conseguir! 🎯',
                'Dias neutros também são produtivos. Vamos fazer acontecer! 💼'
            ],
            'triste': [
                'Dias difíceis também passam. Seja gentil consigo mesmo hoje. 💙',
                'Você é mais forte do que imagina. Uma pequena tarefa pode melhorar o dia. 🌻',
                'Lembre-se: você já superou 100% dos seus dias ruins até agora. 🌈'
            ],
            'muito-triste': [
                'Você não está sozinho. Cuidar de si mesmo também é produtividade. 🤗',
                'Dias muito difíceis pedem autocompaixão. Faça apenas o essencial hoje. 💚',
                'Sua saúde mental vem primeiro. Amanhã será um novo dia. 🌅'
            ]
        };

        this.achievements = {
            'primeira-tarefa': { name: 'Primeira Tarefa', icon: '🎯', description: 'Complete sua primeira tarefa', unlocked: false },
            'pomodoro-master': { name: 'Mestre do Pomodoro', icon: '⏰', description: 'Complete 5 sessões de Pomodoro', unlocked: false },
            'streak-warrior': { name: 'Guerreiro da Sequência', icon: '🔥', description: 'Mantenha uma sequência de 7 dias', unlocked: false }
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUI();
        this.updateTimerDisplay();
        this.loadTasks();
        this.updateProgress();
        this.updateMotivationalQuote();
        this.initializeCircularProgress();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = btn.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Mood selection
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectMood(btn.dataset.mood);
            });
        });

        // Task management
        const addTaskBtn = document.getElementById('add-task-btn');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openTaskModal();
            });
        }

        const taskForm = document.getElementById('task-form');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addTask();
            });
        }

        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeTaskModal();
            });
        }

        // Timer controls
        const quickStartBtn = document.getElementById('quick-start-btn');
        if (quickStartBtn) {
            quickStartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.startQuickTimer();
            });
        }

        const startPauseBtn = document.getElementById('start-pause-btn');
        if (startPauseBtn) {
            startPauseBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleTimer();
            });
        }

        const stopBtn = document.getElementById('stop-btn');
        if (stopBtn) {
            stopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.stopTimer();
            });
        }

        // Timer presets
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.setTimerPreset(parseInt(btn.dataset.minutes));
            });
        });

        // Focus mode toggle
        const focusToggle = document.getElementById('focus-mode');
        if (focusToggle) {
            focusToggle.addEventListener('change', (e) => {
                this.toggleFocusMode(e.target.checked);
            });
        }

        // Task category filter
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.filterTasks(btn.dataset.category);
            });
        });

        // Settings
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.setTheme(btn.dataset.theme);
            });
        });

        const resetBtn = document.getElementById('reset-data-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.resetData();
            });
        }

        // Routine checkboxes
        document.querySelectorAll('.routine-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.updateRoutine(e.target.id, e.target.checked);
            });
        });

        // Modal backdrop click
        const taskModal = document.getElementById('task-modal');
        if (taskModal) {
            taskModal.addEventListener('click', (e) => {
                if (e.target === taskModal) {
                    this.closeTaskModal();
                }
            });
        }
    }

    loadData() {
        const defaultData = {
            user: {
                level: 1,
                points: 0,
                streak: 0,
                lastActive: null
            },
            tasks: [],
            routine: {},
            mood: null,
            settings: {
                theme: 'light',
                notifications: true,
                sound: true
            },
            stats: {
                tasksCompleted: 0,
                pomodorosCompleted: 0,
                weeklyProgress: [0, 0, 0, 0, 0, 0, 0] // Sun to Sat
            },
            achievements: {
                'primeira-tarefa': false,
                'pomodoro-master': false,
                'streak-warrior': false
            }
        };

        try {
            const saved = localStorage.getItem('focusaid-data');
            return saved ? { ...defaultData, ...JSON.parse(saved) } : defaultData;
        } catch (error) {
            console.error('Error loading data:', error);
            return defaultData;
        }
    }

    saveData() {
        try {
            localStorage.setItem('focusaid-data', JSON.stringify(this.data));
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }

    switchTab(tabName) {
        console.log('Switching to tab:', tabName);
        
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        const activeContent = document.getElementById(`${tabName}-tab`);
        if (activeContent) {
            activeContent.classList.add('active');
        }

        this.currentTab = tabName;

        // Load specific tab content
        if (tabName === 'tarefas') {
            this.loadTasks();
        } else if (tabName === 'progresso') {
            this.updateProgress();
        }
    }

    selectMood(mood) {
        console.log('Selecting mood:', mood);
        
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        const selectedBtn = document.querySelector(`[data-mood="${mood}"]`);
        if (selectedBtn) {
            selectedBtn.classList.add('selected');
        }

        this.data.mood = mood;
        this.saveData();
        this.updateMotivationalQuote();
    }

    updateMotivationalQuote() {
        const quoteElement = document.getElementById('motivational-quote');
        if (!quoteElement) return;
        
        const mood = this.data.mood || 'neutro';
        const quotes = this.motivationalQuotes[mood];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteElement.textContent = randomQuote;
    }

    openTaskModal() {
        console.log('Opening task modal');
        const modal = document.getElementById('task-modal');
        if (modal) {
            modal.classList.remove('hidden');
            const titleInput = document.getElementById('task-title');
            if (titleInput) {
                setTimeout(() => titleInput.focus(), 100);
            }
        }
    }

    closeTaskModal() {
        console.log('Closing task modal');
        const modal = document.getElementById('task-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
        const form = document.getElementById('task-form');
        if (form) {
            form.reset();
        }
    }

    addTask() {
        const titleInput = document.getElementById('task-title');
        const categorySelect = document.getElementById('task-category');
        const prioritySelect = document.getElementById('task-priority');
        const isPriorityCheck = document.getElementById('is-priority');

        if (!titleInput || !categorySelect || !prioritySelect || !isPriorityCheck) return;

        const title = titleInput.value.trim();
        const category = categorySelect.value;
        const priority = prioritySelect.value;
        const isPriority = isPriorityCheck.checked;

        if (!title) {
            alert('Por favor, digite um título para a tarefa.');
            return;
        }

        const task = {
            id: Date.now(),
            title,
            category,
            priority,
            isPriority,
            completed: false,
            createdAt: new Date()
        };

        this.data.tasks.push(task);
        this.saveData();
        this.loadTasks();
        this.closeTaskModal();
        this.updatePriorityTasks();

        console.log('Task added:', task);
    }

    loadTasks() {
        const tasksContainer = document.getElementById('tasks-list');
        if (!tasksContainer) return;

        tasksContainer.innerHTML = '';

        if (this.data.tasks.length === 0) {
            tasksContainer.innerHTML = `
                <div class="empty-state">
                    <p>Nenhuma tarefa ainda</p>
                    <button class="btn btn--primary" onclick="app.openTaskModal()">Adicionar Primeira Tarefa</button>
                </div>
            `;
            return;
        }

        this.data.tasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            tasksContainer.appendChild(taskElement);
        });
    }

    createTaskElement(task) {
        const taskDiv = document.createElement('div');
        taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskDiv.innerHTML = `
            <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="app.toggleTask(${task.id})"></div>
            <div class="task-content">
                <div class="task-title">${task.title}</div>
                <div class="task-meta">
                    <span class="task-category ${task.category}">${this.getCategoryIcon(task.category)} ${this.getCategoryName(task.category)}</span>
                    <span class="task-priority priority-${task.priority}">${this.getPriorityText(task.priority)}</span>
                    ${task.isPriority ? '<span class="priority-badge">⭐ Prioritária</span>' : ''}
                </div>
            </div>
            <button class="btn btn--outline btn--sm" onclick="app.deleteTask(${task.id})">🗑️</button>
        `;
        return taskDiv;
    }

    toggleTask(taskId) {
        const task = this.data.tasks.find(t => t.id === taskId);
        if (!task) return;

        task.completed = !task.completed;
        
        if (task.completed) {
            this.completeTask(task);
        }

        this.saveData();
        this.loadTasks();
        this.updatePriorityTasks();
        this.updateProgress();
    }

    completeTask(task) {
        // Award points based on priority
        const points = { alta: 20, media: 10, baixa: 5 }[task.priority] || 10;
        this.data.user.points += points;
        this.data.stats.tasksCompleted++;

        // Show points animation
        this.showPointsAnimation(points);

        // Check for level up
        this.checkLevelUp();

        // Check achievements
        this.checkAchievements();

        // Update streak
        this.updateStreak();

        // Update weekly progress
        const today = new Date().getDay();
        this.data.stats.weeklyProgress[today]++;
    }

    showPointsAnimation(points) {
        const animation = document.createElement('div');
        animation.className = 'points-animation';
        animation.textContent = `+${points} pts`;
        animation.style.position = 'fixed';
        animation.style.left = '50%';
        animation.style.top = '50%';
        animation.style.transform = 'translate(-50%, -50%)';
        animation.style.zIndex = '1000';
        document.body.appendChild(animation);

        setTimeout(() => {
            if (document.body.contains(animation)) {
                document.body.removeChild(animation);
            }
        }, 1500);
    }

    deleteTask(taskId) {
        if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
            this.data.tasks = this.data.tasks.filter(t => t.id !== taskId);
            this.saveData();
            this.loadTasks();
            this.updatePriorityTasks();
        }
    }

    filterTasks(category) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-category="${category}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        const tasks = document.querySelectorAll('.task-item');
        tasks.forEach(task => {
            if (category === 'todas') {
                task.style.display = 'flex';
            } else {
                const taskCategory = task.querySelector('.task-category');
                if (taskCategory && taskCategory.classList.contains(category)) {
                    task.style.display = 'flex';
                } else {
                    task.style.display = 'none';
                }
            }
        });
    }

    updatePriorityTasks() {
        const priorityContainer = document.getElementById('priority-tasks');
        if (!priorityContainer) return;

        const priorityTasks = this.data.tasks.filter(t => t.isPriority && !t.completed).slice(0, 3);

        if (priorityTasks.length === 0) {
            priorityContainer.innerHTML = `
                <div class="empty-state">
                    <p>Nenhuma tarefa prioritária ainda</p>
                    <button class="btn btn--primary" onclick="app.switchTab('tarefas')">Adicionar Tarefa</button>
                </div>
            `;
            return;
        }

        priorityContainer.innerHTML = '';
        priorityTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            priorityContainer.appendChild(taskElement);
        });
    }

    // Timer Methods
    setTimerPreset(minutes) {
        console.log('Setting timer preset:', minutes);
        
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-minutes="${minutes}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        this.timerState.duration = minutes * 60;
        this.timerState.timeLeft = minutes * 60;
        this.updateTimerDisplay();
        this.updateCircularProgress();
    }

    toggleTimer() {
        console.log('Toggle timer, current state:', this.timerState.isRunning);
        
        if (this.timerState.isRunning) {
            this.pauseTimer();
        } else {
            this.startTimer();
        }
    }

    startTimer() {
        console.log('Starting timer');
        this.timerState.isRunning = true;
        const btn = document.getElementById('start-pause-btn');
        if (btn) {
            btn.textContent = 'Pausar';
        }
        
        this.timers.pomodoro = setInterval(() => {
            this.timerState.timeLeft--;
            this.updateTimerDisplay();
            this.updateCircularProgress();

            if (this.timerState.timeLeft <= 0) {
                this.timerComplete();
            }
        }, 1000);
    }

    pauseTimer() {
        console.log('Pausing timer');
        this.timerState.isRunning = false;
        const btn = document.getElementById('start-pause-btn');
        if (btn) {
            btn.textContent = 'Continuar';
        }
        if (this.timers.pomodoro) {
            clearInterval(this.timers.pomodoro);
        }
    }

    stopTimer() {
        console.log('Stopping timer');
        this.timerState.isRunning = false;
        const btn = document.getElementById('start-pause-btn');
        if (btn) {
            btn.textContent = 'Iniciar';
        }
        if (this.timers.pomodoro) {
            clearInterval(this.timers.pomodoro);
        }
        this.timerState.timeLeft = this.timerState.duration;
        this.updateTimerDisplay();
        this.updateCircularProgress();
    }

    timerComplete() {
        this.stopTimer();
        this.data.stats.pomodorosCompleted++;
        this.data.user.points += 15;
        
        this.showPointsAnimation(15);
        this.checkLevelUp();
        this.checkAchievements();
        
        alert('🎉 Parabéns! Você completou uma sessão de foco!');
        
        this.saveData();
        this.updateProgress();
        this.updateUI();
    }

    startQuickTimer() {
        console.log('Starting quick timer');
        const btn = document.getElementById('quick-start-btn');
        if (!btn) return;
        
        if (btn.textContent === 'Iniciar') {
            btn.textContent = 'Pausar';
            this.switchTab('timer');
            this.startTimer();
        } else {
            btn.textContent = 'Iniciar';
            this.pauseTimer();
        }
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timerState.timeLeft / 60);
        const seconds = this.timerState.timeLeft % 60;
        const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        const mainDisplay = document.getElementById('main-timer-display');
        const quickDisplay = document.getElementById('quick-timer-display');
        
        if (mainDisplay) {
            mainDisplay.textContent = timeString;
        }
        if (quickDisplay) {
            quickDisplay.textContent = timeString;
        }
    }

    initializeCircularProgress() {
        const circle = document.getElementById('progress-circle');
        if (!circle) return;
        
        const radius = circle.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
    }

    updateCircularProgress() {
        const circle = document.getElementById('progress-circle');
        if (!circle) return;
        
        const radius = circle.r.baseVal.value;
        const circumference = 2 * Math.PI * radius;
        const progress = (this.timerState.duration - this.timerState.timeLeft) / this.timerState.duration;
        const dashoffset = circumference - (progress * circumference);
        circle.style.strokeDashoffset = dashoffset;
    }

    toggleFocusMode(enabled) {
        const app = document.querySelector('.app');
        if (app) {
            if (enabled) {
                app.classList.add('focus-mode');
            } else {
                app.classList.remove('focus-mode');
            }
        }
    }

    // Progress and Gamification
    checkLevelUp() {
        const newLevel = Math.floor(this.data.user.points / 100) + 1;
        if (newLevel > this.data.user.level) {
            this.data.user.level = newLevel;
            alert(`🎉 Parabéns! Você alcançou o nível ${newLevel}!`);
        }
    }

    checkAchievements() {
        // First task achievement
        if (this.data.stats.tasksCompleted >= 1 && !this.data.achievements['primeira-tarefa']) {
            this.unlockAchievement('primeira-tarefa');
        }

        // Pomodoro master achievement
        if (this.data.stats.pomodorosCompleted >= 5 && !this.data.achievements['pomodoro-master']) {
            this.unlockAchievement('pomodoro-master');
        }

        // Streak warrior achievement
        if (this.data.user.streak >= 7 && !this.data.achievements['streak-warrior']) {
            this.unlockAchievement('streak-warrior');
        }
    }

    unlockAchievement(achievementId) {
        this.data.achievements[achievementId] = true;
        const achievement = document.querySelector(`[data-achievement="${achievementId}"]`);
        if (achievement) {
            achievement.classList.remove('locked');
            achievement.classList.add('unlocked');
        }
        
        const achievementData = this.achievements[achievementId];
        alert(`🏆 Conquista desbloqueada: ${achievementData.name}!`);
        
        // Award bonus points
        this.data.user.points += 50;
        this.showPointsAnimation(50);
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastActive = this.data.user.lastActive;
        
        if (lastActive === today) {
            // Already active today, don't update streak
            return;
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastActive === yesterday.toDateString()) {
            // Consecutive day
            this.data.user.streak++;
        } else if (lastActive !== today) {
            // Reset streak if gap
            this.data.user.streak = 1;
        }
        
        this.data.user.lastActive = today;
    }

    updateProgress() {
        // Update stats cards
        const tasksCompletedEl = document.getElementById('tasks-completed');
        const totalPointsEl = document.getElementById('total-points');
        const currentStreakEl = document.getElementById('current-streak');
        const pomodorosCountEl = document.getElementById('pomodoros-count');

        if (tasksCompletedEl) tasksCompletedEl.textContent = this.data.stats.tasksCompleted;
        if (totalPointsEl) totalPointsEl.textContent = this.data.user.points;
        if (currentStreakEl) currentStreakEl.textContent = this.data.user.streak;
        if (pomodorosCountEl) pomodorosCountEl.textContent = this.data.stats.pomodorosCompleted;

        // Update weekly progress chart
        const maxTasks = Math.max(...this.data.stats.weeklyProgress, 1);
        this.data.stats.weeklyProgress.forEach((tasks, index) => {
            const height = (tasks / maxTasks) * 100;
            const dayElements = document.querySelectorAll('.day-progress');
            if (dayElements[index]) {
                const barFill = dayElements[index].querySelector('.bar-fill');
                if (barFill) {
                    barFill.style.height = `${height}%`;
                }
            }
        });

        // Update achievements display
        Object.keys(this.data.achievements).forEach(achievementId => {
            const achievement = document.querySelector(`[data-achievement="${achievementId}"]`);
            if (achievement) {
                if (this.data.achievements[achievementId]) {
                    achievement.classList.remove('locked');
                    achievement.classList.add('unlocked');
                } else {
                    achievement.classList.add('locked');
                    achievement.classList.remove('unlocked');
                }
            }
        });
    }

    updateRoutine(routineId, checked) {
        this.data.routine[routineId] = checked;
        
        if (checked) {
            this.data.user.points += 5;
            this.showPointsAnimation(5);
        }
        
        this.saveData();
        this.updateUI();
    }

    updateUI() {
        // Update header stats
        const levelEl = document.getElementById('user-level');
        const pointsEl = document.getElementById('user-points');
        const streakEl = document.getElementById('user-streak');

        if (levelEl) levelEl.textContent = this.data.user.level;
        if (pointsEl) pointsEl.textContent = this.data.user.points;
        if (streakEl) streakEl.textContent = this.data.user.streak;

        // Load routine state
        Object.keys(this.data.routine).forEach(routineId => {
            const checkbox = document.getElementById(routineId);
            if (checkbox) {
                checkbox.checked = this.data.routine[routineId];
            }
        });

        // Load mood state
        if (this.data.mood) {
            const moodBtn = document.querySelector(`[data-mood="${this.data.mood}"]`);
            if (moodBtn) {
                moodBtn.classList.add('selected');
            }
        }

        // Load theme
        this.setTheme(this.data.settings.theme);
    }

    // Settings
    setTheme(theme) {
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-theme="${theme}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        document.documentElement.setAttribute('data-color-scheme', theme);
        this.data.settings.theme = theme;
        this.saveData();
    }

    resetData() {
        if (confirm('Tem certeza que deseja resetar todos os dados? Esta ação não pode ser desfeita.')) {
            localStorage.removeItem('focusaid-data');
            location.reload();
        }
    }

    // Helper methods
    getCategoryIcon(category) {
        const icons = { trabalho: '💼', pessoal: '🏠', saude: '🏃' };
        return icons[category] || '📋';
    }

    getCategoryName(category) {
        const names = { trabalho: 'Trabalho', pessoal: 'Pessoal', saude: 'Saúde' };
        return names[category] || 'Geral';
    }

    getPriorityText(priority) {
        const texts = { alta: '🔥 Alta', media: '⚡ Média', baixa: '📋 Baixa' };
        return texts[priority] || 'Média';
    }
}

// Global functions for HTML onclick events
function switchTab(tabName) {
    if (window.app) {
        window.app.switchTab(tabName);
    }
}

function closeTaskModal() {
    if (window.app) {
        window.app.closeTaskModal();
    }
}

// Initialize the app
let app;
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    app = new ADHDApp();
    window.app = app; // Make it globally accessible
});

// Handle beforeunload to save data
window.addEventListener('beforeunload', () => {
    if (app) {
        app.saveData();
    }
});