// MedHub Mobile - JavaScript Application Logic

// Global variables
let currentScreen = 'home-screen';
let apgarScores = {
    aparencia: null,
    pulso: null,
    reflexos: null,
    atividade: null,
    respiracao: null
};
let calculationHistory = [];
let evolutionChart = null;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadHistory();
    loadSettings();
    initializeExampleData();
    updateDashboardStats();
    showScreen('home-screen');
    
    // Add event listeners for inputs
    setupEventListeners();
}

function setupEventListeners() {
    // IMC calculator inputs
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    if (pesoInput) pesoInput.addEventListener('input', calculateIMC);
    if (alturaInput) alturaInput.addEventListener('input', calculateIMC);
    
    // Creatinine calculator inputs
    const creatininaInput = document.getElementById('creatinina');
    const idadeInput = document.getElementById('idade');
    const pesoCreatInput = document.getElementById('peso-creat');
    const generoSelect = document.getElementById('genero');
    
    if (creatininaInput) creatininaInput.addEventListener('input', calculateCreatinine);
    if (idadeInput) idadeInput.addEventListener('input', calculateCreatinine);
    if (pesoCreatInput) pesoCreatInput.addEventListener('input', calculateCreatinine);
    if (generoSelect) generoSelect.addEventListener('change', calculateCreatinine);
    
    // History filter
    const typeFilter = document.getElementById('type-filter');
    if (typeFilter) typeFilter.addEventListener('change', filterHistory);
}

// Initialize with example data if history is empty
function initializeExampleData() {
    if (calculationHistory.length === 0) {
        const exampleData = [
            {
                tipo: "IMC",
                data: "2025-08-08T15:30:00",
                peso: 70,
                altura: 175,
                resultado: 22.86,
                interpretacao: "Normal"
            },
            {
                tipo: "Creatinina",
                data: "2025-08-08T14:20:00",
                idade: 45,
                peso: 80,
                genero: "masculino",
                creatinina: 1.2,
                resultado: 79.17,
                interpretacao: "Levemente diminuída"
            },
            {
                tipo: "Apgar",
                data: "2025-08-08T13:10:00",
                aparencia: 2,
                pulso: 2,
                reflexos: 1,
                atividade: 2,
                respiracao: 2,
                resultado: 9,
                interpretacao: "Normal"
            },
            {
                tipo: "IMC",
                data: "2025-08-07T16:45:00",
                peso: 68,
                altura: 175,
                resultado: 22.20,
                interpretacao: "Normal"
            },
            {
                tipo: "IMC",
                data: "2025-08-06T10:15:00",
                peso: 72,
                altura: 175,
                resultado: 23.51,
                interpretacao: "Normal"
            }
        ];
        calculationHistory = exampleData;
        saveHistory();
    }
}

// Screen navigation - Fixed version
function showScreen(screenId) {
    try {
        // Hide all screens
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            currentScreen = screenId;
            
            // Update navigation
            updateNavigation(screenId);
            
            // Special actions for specific screens
            if (screenId === 'history-screen') {
                setTimeout(() => {
                    renderHistory();
                    renderEvolutionChart();
                }, 100);
            }
        }
    } catch (error) {
        console.error('Error showing screen:', error);
    }
}

function updateNavigation(screenId) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-screen') === screenId) {
            item.classList.add('active');
        }
    });
}

// IMC Calculator - Fixed version
function calculateIMC() {
    try {
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
        
        const resultValue = document.getElementById('imc-value');
        const resultInterpretation = document.getElementById('imc-interpretation');
        const saveButton = document.getElementById('save-imc');
        
        if (peso && altura && peso > 0 && altura > 0) {
            const alturaM = altura / 100;
            const imc = peso / (alturaM * alturaM);
            
            resultValue.textContent = imc.toFixed(2);
            resultInterpretation.textContent = getIMCInterpretation(imc);
            saveButton.disabled = false;
            
        } else {
            resultValue.textContent = '--';
            resultInterpretation.textContent = 'Preencha os dados acima';
            saveButton.disabled = true;
        }
    } catch (error) {
        console.error('Error calculating IMC:', error);
    }
}

function getIMCInterpretation(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc <= 24.9) return 'Normal';
    if (imc <= 29.9) return 'Sobrepeso';
    return 'Obesidade';
}

function saveIMCResult() {
    try {
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
        
        if (!peso || !altura || peso <= 0 || altura <= 0) {
            showToast('Preencha todos os campos corretamente');
            return;
        }
        
        const alturaM = altura / 100;
        const imc = peso / (alturaM * alturaM);
        
        const result = {
            tipo: 'IMC',
            data: new Date().toISOString(),
            peso: peso,
            altura: altura,
            resultado: parseFloat(imc.toFixed(2)),
            interpretacao: getIMCInterpretation(imc)
        };
        
        calculationHistory.unshift(result);
        saveHistory();
        updateDashboardStats();
        showToast('Resultado IMC salvo com sucesso!');
        
        // Clear form
        document.getElementById('peso').value = '';
        document.getElementById('altura').value = '';
        calculateIMC();
    } catch (error) {
        console.error('Error saving IMC result:', error);
        showToast('Erro ao salvar resultado');
    }
}

// Creatinine Calculator - Fixed version
function calculateCreatinine() {
    try {
        const creatinina = parseFloat(document.getElementById('creatinina').value);
        const idade = parseInt(document.getElementById('idade').value);
        const peso = parseFloat(document.getElementById('peso-creat').value);
        const genero = document.getElementById('genero').value;
        
        const resultValue = document.getElementById('creatinine-value');
        const resultInterpretation = document.getElementById('creatinine-interpretation');
        const saveButton = document.getElementById('save-creatinine');
        
        if (creatinina && idade && peso && genero && creatinina > 0 && idade > 0 && peso > 0) {
            // Cockcroft-Gault formula: ((140-idade) * peso * (0.85 se feminino)) / (72 * creatinina)
            let clearance = ((140 - idade) * peso) / (72 * creatinina);
            if (genero === 'feminino') {
                clearance *= 0.85;
            }
            
            resultValue.textContent = clearance.toFixed(2);
            resultInterpretation.textContent = getCreatinineInterpretation(clearance);
            saveButton.disabled = false;
            
        } else {
            resultValue.textContent = '--';
            resultInterpretation.textContent = 'Preencha os dados acima';
            saveButton.disabled = true;
        }
    } catch (error) {
        console.error('Error calculating creatinine:', error);
    }
}

function getCreatinineInterpretation(clearance) {
    if (clearance >= 90) return 'Normal';
    if (clearance >= 60) return 'Levemente diminuída';
    if (clearance >= 30) return 'Moderadamente diminuída';
    return 'Gravemente diminuída';
}

function saveCreatinineResult() {
    try {
        const creatinina = parseFloat(document.getElementById('creatinina').value);
        const idade = parseInt(document.getElementById('idade').value);
        const peso = parseFloat(document.getElementById('peso-creat').value);
        const genero = document.getElementById('genero').value;
        
        if (!creatinina || !idade || !peso || !genero) {
            showToast('Preencha todos os campos');
            return;
        }
        
        let clearance = ((140 - idade) * peso) / (72 * creatinina);
        if (genero === 'feminino') {
            clearance *= 0.85;
        }
        
        const result = {
            tipo: 'Creatinina',
            data: new Date().toISOString(),
            creatinina: creatinina,
            idade: idade,
            peso: peso,
            genero: genero,
            resultado: parseFloat(clearance.toFixed(2)),
            interpretacao: getCreatinineInterpretation(clearance)
        };
        
        calculationHistory.unshift(result);
        saveHistory();
        updateDashboardStats();
        showToast('Resultado de Clearance salvo com sucesso!');
        
        // Clear form
        document.getElementById('creatinina').value = '';
        document.getElementById('idade').value = '';
        document.getElementById('peso-creat').value = '';
        document.getElementById('genero').value = '';
        calculateCreatinine();
    } catch (error) {
        console.error('Error saving creatinine result:', error);
        showToast('Erro ao salvar resultado');
    }
}

// Apgar Calculator - Fixed version
function selectApgarScore(button, criteria, score) {
    try {
        // Remove selected class from all buttons in this criteria
        const criteriaButtons = button.parentNode.querySelectorAll('.score-btn');
        criteriaButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Add selected class to clicked button
        button.classList.add('selected');
        
        // Update score
        apgarScores[criteria] = score;
        
        // Calculate total
        calculateApgarTotal();
    } catch (error) {
        console.error('Error selecting Apgar score:', error);
    }
}

function calculateApgarTotal() {
    try {
        const scores = Object.values(apgarScores);
        const hasAllScores = scores.every(score => score !== null);
        
        const resultValue = document.getElementById('apgar-value');
        const resultInterpretation = document.getElementById('apgar-interpretation');
        const saveButton = document.getElementById('save-apgar');
        
        if (hasAllScores) {
            const total = scores.reduce((sum, score) => sum + score, 0);
            resultValue.textContent = total;
            resultInterpretation.textContent = getApgarInterpretation(total);
            saveButton.disabled = false;
        } else {
            const currentTotal = scores.filter(score => score !== null).reduce((sum, score) => sum + score, 0);
            resultValue.textContent = currentTotal;
            resultInterpretation.textContent = 'Selecione as pontuações acima';
            saveButton.disabled = true;
        }
    } catch (error) {
        console.error('Error calculating Apgar total:', error);
    }
}

function getApgarInterpretation(score) {
    if (score >= 7) return 'Normal';
    if (score >= 4) return 'Moderadamente anormal';
    return 'Baixo';
}

function saveApgarResult() {
    try {
        const scores = Object.values(apgarScores);
        const hasAllScores = scores.every(score => score !== null);
        
        if (!hasAllScores) {
            showToast('Selecione pontuações para todos os critérios');
            return;
        }
        
        const total = scores.reduce((sum, score) => sum + score, 0);
        
        const result = {
            tipo: 'Apgar',
            data: new Date().toISOString(),
            aparencia: apgarScores.aparencia,
            pulso: apgarScores.pulso,
            reflexos: apgarScores.reflexos,
            atividade: apgarScores.atividade,
            respiracao: apgarScores.respiracao,
            resultado: total,
            interpretacao: getApgarInterpretation(total)
        };
        
        calculationHistory.unshift(result);
        saveHistory();
        updateDashboardStats();
        showToast('Escore de Apgar salvo com sucesso!');
        
        // Clear form
        const allButtons = document.querySelectorAll('.score-btn');
        allButtons.forEach(btn => btn.classList.remove('selected'));
        apgarScores = {
            aparencia: null,
            pulso: null,
            reflexos: null,
            atividade: null,
            respiracao: null
        };
        calculateApgarTotal();
    } catch (error) {
        console.error('Error saving Apgar result:', error);
        showToast('Erro ao salvar resultado');
    }
}

// History management - Fixed version
function renderHistory() {
    try {
        const historyList = document.getElementById('history-list');
        const emptyState = document.getElementById('empty-history');
        const typeFilter = document.getElementById('type-filter');
        
        if (!historyList || !emptyState || !typeFilter) return;
        
        const filterValue = typeFilter.value;
        let filteredHistory = calculationHistory;
        if (filterValue !== 'todos') {
            filteredHistory = calculationHistory.filter(item => item.tipo === filterValue);
        }
        
        if (filteredHistory.length === 0) {
            historyList.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        historyList.style.display = 'block';
        emptyState.style.display = 'none';
        
        historyList.innerHTML = filteredHistory.map((item, index) => `
            <div class="history-item">
                <div class="history-info">
                    <h4>${item.tipo}</h4>
                    <p>${formatDate(item.data)}</p>
                    ${getHistoryDetails(item)}
                </div>
                <div class="history-result">
                    <div class="history-value">${item.resultado}${getUnit(item.tipo)}</div>
                    <div class="history-interpretation">${item.interpretacao}</div>
                    <button class="delete-btn" onclick="deleteHistoryItem(${calculationHistory.indexOf(item)})">
                        <i class="material-icons">delete</i>
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error rendering history:', error);
    }
}

function getHistoryDetails(item) {
    switch (item.tipo) {
        case 'IMC':
            return `<p>Peso: ${item.peso}kg | Altura: ${item.altura}cm</p>`;
        case 'Creatinina':
            return `<p>Creatinina: ${item.creatinina}mg/dL | Idade: ${item.idade}a | ${item.genero}</p>`;
        case 'Apgar':
            return `<p>A:${item.aparencia} P:${item.pulso} R:${item.reflexos} At:${item.atividade} Resp:${item.respiracao}</p>`;
        default:
            return '';
    }
}

function getUnit(tipo) {
    switch (tipo) {
        case 'IMC': return '';
        case 'Creatinina': return ' mL/min';
        case 'Apgar': return ' pts';
        default: return '';
    }
}

function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

function deleteHistoryItem(index) {
    if (confirm('Tem certeza que deseja excluir este registro?')) {
        calculationHistory.splice(index, 1);
        saveHistory();
        updateDashboardStats();
        renderHistory();
        renderEvolutionChart();
        showToast('Registro excluído com sucesso!');
    }
}

function filterHistory() {
    renderHistory();
    renderEvolutionChart();
}

// Chart rendering - Fixed version
function renderEvolutionChart() {
    try {
        const canvas = document.getElementById('evolution-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        
        // Clear previous chart
        if (evolutionChart) {
            evolutionChart.destroy();
        }
        
        const typeFilter = document.getElementById('type-filter');
        const filterValue = typeFilter ? typeFilter.value : 'todos';
        
        let filteredHistory = calculationHistory.filter(item => 
            filterValue === 'todos' ? ['IMC', 'Creatinina'].includes(item.tipo) : item.tipo === filterValue
        );
        
        if (filteredHistory.length === 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.font = '14px Arial';
            ctx.fillStyle = '#999';
            ctx.textAlign = 'center';
            ctx.fillText('Nenhum dado para exibir', canvas.width / 2, canvas.height / 2);
            return;
        }
        
        // Sort by date
        filteredHistory.sort((a, b) => new Date(a.data) - new Date(b.data));
        
        // Create simple line chart
        evolutionChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: filteredHistory.map(item => 
                    new Date(item.data).toLocaleDateString('pt-BR')
                ),
                datasets: [{
                    label: filterValue === 'todos' ? 'Resultados' : filterValue,
                    data: filteredHistory.map(item => item.resultado),
                    borderColor: '#2196F3',
                    backgroundColor: '#2196F320',
                    tension: 0.4,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    },
                    title: {
                        display: true,
                        text: 'Evolução dos Resultados'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: filterValue === 'Apgar'
                    }
                }
            }
        });
    } catch (error) {
        console.error('Error rendering chart:', error);
    }
}

// Data persistence
function saveHistory() {
    try {
        localStorage.setItem('medhub_history', JSON.stringify(calculationHistory));
    } catch (error) {
        console.error('Error saving history:', error);
    }
}

function loadHistory() {
    try {
        const saved = localStorage.getItem('medhub_history');
        if (saved) {
            calculationHistory = JSON.parse(saved);
        }
    } catch (error) {
        console.error('Error loading history:', error);
        calculationHistory = [];
    }
}

// Dashboard stats
function updateDashboardStats() {
    try {
        const today = new Date().toDateString();
        const todayCalculations = calculationHistory.filter(item => 
            new Date(item.data).toDateString() === today
        ).length;
        
        const totalCalcElement = document.getElementById('total-calculations');
        const todayCalcElement = document.getElementById('today-calculations');
        
        if (totalCalcElement) totalCalcElement.textContent = calculationHistory.length;
        if (todayCalcElement) todayCalcElement.textContent = todayCalculations;
    } catch (error) {
        console.error('Error updating dashboard stats:', error);
    }
}

// Settings
function showSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.add('show');
    }
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function toggleDarkMode() {
    try {
        const toggle = document.getElementById('dark-mode-toggle');
        if (toggle) {
            const isDark = toggle.checked;
            document.documentElement.setAttribute('data-color-scheme', isDark ? 'dark' : 'light');
            localStorage.setItem('medhub_dark_mode', isDark);
        }
    } catch (error) {
        console.error('Error toggling dark mode:', error);
    }
}

function loadSettings() {
    try {
        const darkMode = localStorage.getItem('medhub_dark_mode') === 'true';
        const toggle = document.getElementById('dark-mode-toggle');
        if (toggle) {
            toggle.checked = darkMode;
        }
        document.documentElement.setAttribute('data-color-scheme', darkMode ? 'dark' : 'light');
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

// Export functionality
function exportHistory() {
    try {
        if (calculationHistory.length === 0) {
            showToast('Nenhum dado para exportar');
            return;
        }
        
        const csvContent = convertToCSV(calculationHistory);
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `medhub_historico_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        showToast('Histórico exportado com sucesso!');
    } catch (error) {
        console.error('Error exporting history:', error);
        showToast('Erro ao exportar dados');
    }
}

function convertToCSV(data) {
    const headers = ['Tipo', 'Data', 'Resultado', 'Interpretação', 'Detalhes'];
    const rows = data.map(item => {
        let detalhes = '';
        switch (item.tipo) {
            case 'IMC':
                detalhes = `Peso: ${item.peso}kg, Altura: ${item.altura}cm`;
                break;
            case 'Creatinina':
                detalhes = `Creatinina: ${item.creatinina}mg/dL, Idade: ${item.idade}a, Gênero: ${item.genero}`;
                break;
            case 'Apgar':
                detalhes = `A:${item.aparencia}, P:${item.pulso}, R:${item.reflexos}, At:${item.atividade}, Resp:${item.respiracao}`;
                break;
        }
        
        return [
            item.tipo,
            formatDate(item.data),
            item.resultado + getUnit(item.tipo),
            item.interpretacao,
            detalhes
        ];
    });
    
    return [headers, ...rows].map(row => 
        row.map(field => `"${field}"`).join(',')
    ).join('\n');
}

// Toast notifications
function showToast(message) {
    try {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    } catch (error) {
        console.error('Error showing toast:', error);
    }
}

// Global event handlers
window.showScreen = showScreen;
window.calculateIMC = calculateIMC;
window.saveIMCResult = saveIMCResult;
window.calculateCreatinine = calculateCreatinine;
window.saveCreatinineResult = saveCreatinineResult;
window.selectApgarScore = selectApgarScore;
window.saveApgarResult = saveApgarResult;
window.filterHistory = filterHistory;
window.deleteHistoryItem = deleteHistoryItem;
window.exportHistory = exportHistory;
window.showSettings = showSettings;
window.closeSettings = closeSettings;
window.toggleDarkMode = toggleDarkMode;