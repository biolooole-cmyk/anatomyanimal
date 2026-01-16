// Animal Anatomy Simulation - Main Logic
// All UI text in Ukrainian

// Animal data with anatomical systems
const animalData = {
    fish: {
        name: 'Риба',
        icon: '🐟',
        habitat: 'Водне середовище',
        systems: {
            skeletal: {
                name: 'Опорно-рухова система',
                description: 'Риба має хребет, плавники та м\'язи для плавання.',
                features: ['Хребет (хорда)', 'Плавники (грудні, черевні, спинні)', 'Хвостовий плавник', 'М\'язи для руху'],
                parameters: {
                    finSize: { value: 100, min: 50, max: 150, label: 'Розмір плавників (%)' },
                    tailPower: { value: 100, min: 50, max: 150, label: 'Сила хвоста (%)' },
                    bodyFlexibility: { value: 100, min: 30, max: 150, label: 'Гнучкість тіла (%)' }
                },
                render: function(ctx, params) {
                    drawFishSkeletal(ctx, params);
                }
            },
            respiratory: {
                name: 'Дихальна система',
                description: 'Риба дихає через зябра, які витягують кисень з води.',
                features: ['Зябра (4 пари)', 'Зяброві щілини', 'Зяброві дуги', 'Плавальний міхур (для плавучості)'],
                parameters: {
                    gillEfficiency: { value: 100, min: 0, max: 150, label: 'Ефективність зябер (%)' },
                    swimBladder: { value: 100, min: 0, max: 150, label: 'Плавальний міхур (%)' }
                },
                render: function(ctx, params) {
                    drawFishRespiratory(ctx, params);
                }
            },
            nervous: {
                name: 'Нервова система',
                description: 'Риба має спрощений мозок та розвинені органи чуття для води.',
                features: ['Головний мозок (спрощений)', 'Спинний мозок', 'Бічна лінія (орган чуття)', 'Очі без повік'],
                parameters: {
                    brainSize: { value: 30, min: 10, max: 100, label: 'Розмір мозку (%)' },
                    lateralLine: { value: 100, min: 0, max: 150, label: 'Чутливість бічної лінії (%)' }
                },
                render: function(ctx, params) {
                    drawFishNervous(ctx, params);
                }
            },
            digestive: {
                name: 'Травна система',
                description: 'Риба має короткий кишечник, пристосований до м\'ясної дієти.',
                features: ['Рот з зубами', 'Стравохід', 'Шлунок', 'Короткий кишечник', 'Клоака'],
                parameters: {
                    intestineLength: { value: 50, min: 20, max: 200, label: 'Довжина кишечника (%)' },
                    stomachSize: { value: 100, min: 50, max: 150, label: 'Розмір шлунка (%)' }
                },
                render: function(ctx, params) {
                    drawFishDigestive(ctx, params);
                }
            },
            circulatory: {
                name: 'Кровоносна система',
                description: 'Риба має просте серце та один коло кровообігу.',
                features: ['Серце (2 камери)', 'Один коло кровообігу', 'Зяброві капіляри', 'Повільний кровотік'],
                parameters: {
                    heartRate: { value: 30, min: 15, max: 60, label: 'Частота серця (уд/хв)' },
                    bloodFlow: { value: 100, min: 50, max: 150, label: 'Швидкість кровотоку (%)' }
                },
                render: function(ctx, params) {
                    drawFishCirculatory(ctx, params);
                }
            }
        }
    },
    frog: {
        name: 'Жаба',
        icon: '🐸',
        habitat: 'Водно-наземне середовище',
        systems: {
            skeletal: {
                name: 'Опорно-рухова система',
                description: 'Жаба має потужні задні лапи для стрибків та плавання.',
                features: ['Хребет (9-10 хребців)', 'Передні лапи (4 пальці)', 'Задні лапи (5 пальців з перетинками)', 'Тазовий пояс'],
                parameters: {
                    hindLegPower: { value: 100, min: 50, max: 200, label: 'Сила задніх лап (%)' },
                    webbedFeet: { value: 100, min: 0, max: 150, label: 'Перетинки між пальцями (%)' },
                    spineFlexibility: { value: 80, min: 30, max: 120, label: 'Гнучкість хребта (%)' }
                },
                render: function(ctx, params) {
                    drawFrogSkeletal(ctx, params);
                }
            },
            respiratory: {
                name: 'Дихальна система',
                description: 'Жаба дихає через легені та шкіру (шкірне дихання).',
                features: ['Легені (прості)', 'Шкірне дихання', 'Носові отвори', 'Ротова порожнина'],
                parameters: {
                    lungCapacity: { value: 60, min: 0, max: 150, label: 'Ємність легень (%)' },
                    skinBreathing: { value: 100, min: 0, max: 150, label: 'Шкірне дихання (%)' }
                },
                render: function(ctx, params) {
                    drawFrogRespiratory(ctx, params);
                }
            },
            nervous: {
                name: 'Нервова система',
                description: 'Жаба має розвинений мозок з великими зоровими частками.',
                features: ['Головний мозок (5 відділів)', 'Спинний мозок', 'Великі очі', 'Орган слуху'],
                parameters: {
                    brainSize: { value: 50, min: 20, max: 120, label: 'Розмір мозку (%)' },
                    vision: { value: 100, min: 30, max: 150, label: 'Зір (%)' }
                },
                render: function(ctx, params) {
                    drawFrogNervous(ctx, params);
                }
            },
            digestive: {
                name: 'Травна система',
                description: 'Жаба має середній кишечник для всеїдної дієти.',
                features: ['Великий рот', 'Язик для ловлі комах', 'Шлунок', 'Середній кишечник', 'Клоака'],
                parameters: {
                    intestineLength: { value: 80, min: 40, max: 200, label: 'Довжина кишечника (%)' },
                    tongueLength: { value: 100, min: 50, max: 200, label: 'Довжина язика (%)' }
                },
                render: function(ctx, params) {
                    drawFrogDigestive(ctx, params);
                }
            },
            circulatory: {
                name: 'Кровоносна система',
                description: 'Жаба має трикамерне серце та два кола кровообігу.',
                features: ['Серце (3 камери)', 'Два кола кровообігу', 'Мішана кров', 'Повільний обмін'],
                parameters: {
                    heartRate: { value: 40, min: 20, max: 80, label: 'Частота серця (уд/хв)' },
                    bloodFlow: { value: 100, min: 50, max: 150, label: 'Швидкість кровотоку (%)' }
                },
                render: function(ctx, params) {
                    drawFrogCirculatory(ctx, params);
                }
            }
        }
    },
    lizard: {
        name: 'Ящірка',
        icon: '🦎',
        habitat: 'Наземне середовище',
        systems: {
            skeletal: {
                name: 'Опорно-рухова система',
                description: 'Ящірка має гнучкий хребет та лапи для бігу по землі.',
                features: ['Хребет (багато хребців)', '4 лапи з кігтями', 'Хвіст (може відростити)', 'Грудина'],
                parameters: {
                    legSpeed: { value: 100, min: 50, max: 200, label: 'Швидкість лап (%)' },
                    tailLength: { value: 100, min: 0, max: 200, label: 'Довжина хвоста (%)' },
                    spineFlexibility: { value: 100, min: 40, max: 150, label: 'Гнучкість хребта (%)' }
                },
                render: function(ctx, params) {
                    drawLizardSkeletal(ctx, params);
                }
            },
            respiratory: {
                name: 'Дихальна система',
                description: 'Ящірка дихає тільки через легені, пристосовані до сухого повітря.',
                features: ['Легені (розвинені)', 'Трахея', 'Бронхи', 'Носові отвори'],
                parameters: {
                    lungCapacity: { value: 100, min: 0, max: 200, label: 'Ємність легень (%)' },
                    lungEfficiency: { value: 100, min: 50, max: 150, label: 'Ефективність легень (%)' }
                },
                render: function(ctx, params) {
                    drawLizardRespiratory(ctx, params);
                }
            },
            nervous: {
                name: 'Нервова система',
                description: 'Ящірка має розвинений мозок з хорошим зором та слухом.',
                features: ['Головний мозок (розвинений)', 'Спинний мозок', 'Очі з повіками', 'Орган слуху'],
                parameters: {
                    brainSize: { value: 60, min: 30, max: 150, label: 'Розмір мозку (%)' },
                    vision: { value: 100, min: 40, max: 150, label: 'Зір (%)' }
                },
                render: function(ctx, params) {
                    drawLizardNervous(ctx, params);
                }
            },
            digestive: {
                name: 'Травна система',
                description: 'Ящірка має середній кишечник для всеїдної дієти.',
                features: ['Рот з зубами', 'Шлунок', 'Середній кишечник', 'Клоака'],
                parameters: {
                    intestineLength: { value: 90, min: 50, max: 200, label: 'Довжина кишечника (%)' },
                    stomachSize: { value: 100, min: 50, max: 150, label: 'Розмір шлунка (%)' }
                },
                render: function(ctx, params) {
                    drawLizardDigestive(ctx, params);
                }
            },
            circulatory: {
                name: 'Кровоносна система',
                description: 'Ящірка має трикамерне серце з неповною перегородкою.',
                features: ['Серце (3 камери)', 'Два кола кровообігу', 'Часткове розділення крові', 'Середня швидкість'],
                parameters: {
                    heartRate: { value: 50, min: 30, max: 100, label: 'Частота серця (уд/хв)' },
                    bloodFlow: { value: 100, min: 60, max: 150, label: 'Швидкість кровотоку (%)' }
                },
                render: function(ctx, params) {
                    drawLizardCirculatory(ctx, params);
                }
            }
        }
    },
    bird: {
        name: 'Птах',
        icon: '🐦',
        habitat: 'Повітряне та наземне середовище',
        systems: {
            skeletal: {
                name: 'Опорно-рухова система',
                description: 'Птах має легкі кістки з повітряними порожнинами та крила для польоту.',
                features: ['Легкі кістки (порожнисті)', 'Крила', 'Киль (для кріплення м\'язів)', 'Лапи з кігтями'],
                parameters: {
                    wingSize: { value: 100, min: 0, max: 200, label: 'Розмір крил (%)' },
                    boneWeight: { value: 50, min: 20, max: 150, label: 'Вага кісток (%)' },
                    legStrength: { value: 100, min: 50, max: 150, label: 'Сила лап (%)' }
                },
                render: function(ctx, params) {
                    drawBirdSkeletal(ctx, params);
                }
            },
            respiratory: {
                name: 'Дихальна система',
                description: 'Птах має найефективнішу дихальну систему з повітряними мішками.',
                features: ['Легені (не розширюються)', 'Повітряні мішки (9)', 'Трахея', 'Сиринкс (голосовий орган)'],
                parameters: {
                    lungEfficiency: { value: 100, min: 0, max: 200, label: 'Ефективність легень (%)' },
                    airSacs: { value: 100, min: 0, max: 150, label: 'Повітряні мішки (%)' }
                },
                render: function(ctx, params) {
                    drawBirdRespiratory(ctx, params);
                }
            },
            nervous: {
                name: 'Нервова система',
                description: 'Птах має розвинений мозок з відмінним зором та координацією.',
                features: ['Великий мозок', 'Великі зорові частки', 'Мозочок (координація)', 'Очі (гострий зір)'],
                parameters: {
                    brainSize: { value: 100, min: 40, max: 200, label: 'Розмір мозку (%)' },
                    vision: { value: 150, min: 50, max: 200, label: 'Зір (%)' },
                    coordination: { value: 100, min: 50, max: 150, label: 'Координація (%)' }
                },
                render: function(ctx, params) {
                    drawBirdNervous(ctx, params);
                }
            },
            digestive: {
                name: 'Травна система',
                description: 'Птах має спеціалізовану систему для перетравлення різної їжі.',
                features: ['Дзьоб', 'Зоб (зберігання їжі)', 'Шлунок (мускульний та залозистий)', 'Короткий кишечник', 'Клоака'],
                parameters: {
                    intestineLength: { value: 60, min: 30, max: 150, label: 'Довжина кишечника (%)' },
                    cropSize: { value: 100, min: 0, max: 200, label: 'Розмір зоба (%)' }
                },
                render: function(ctx, params) {
                    drawBirdDigestive(ctx, params);
                }
            },
            circulatory: {
                name: 'Кровоносна система',
                description: 'Птах має чотирикамерне серце та високошвидкісний кровотік.',
                features: ['Серце (4 камери)', 'Два кола кровообігу', 'Повне розділення крові', 'Високий метаболізм'],
                parameters: {
                    heartRate: { value: 200, min: 100, max: 400, label: 'Частота серця (уд/хв)' },
                    bloodFlow: { value: 100, min: 80, max: 200, label: 'Швидкість кровотоку (%)' }
                },
                render: function(ctx, params) {
                    drawBirdCirculatory(ctx, params);
                }
            }
        }
    },
    mammal: {
        name: 'Ссавець',
        icon: '🐰',
        habitat: 'Наземне середовище',
        systems: {
            skeletal: {
                name: 'Опорно-рухова система',
                description: 'Ссавець має міцний скелет та різноманітні способи руху.',
                features: ['Міцний хребет', '4 лапи (різні типи)', 'Череп', 'Тазовий пояс'],
                parameters: {
                    legSpeed: { value: 100, min: 50, max: 200, label: 'Швидкість лап (%)' },
                    boneStrength: { value: 100, min: 50, max: 200, label: 'Міцність кісток (%)' },
                    spineFlexibility: { value: 80, min: 30, max: 120, label: 'Гнучкість хребта (%)' }
                },
                render: function(ctx, params) {
                    drawMammalSkeletal(ctx, params);
                }
            },
            respiratory: {
                name: 'Дихальна система',
                description: 'Ссавець має розвинені легені з діафрагмою.',
                features: ['Легені (розвинені)', 'Діафрагма', 'Трахея', 'Бронхи', 'Альвеоли'],
                parameters: {
                    lungCapacity: { value: 100, min: 0, max: 200, label: 'Ємність легень (%)' },
                    diaphragmStrength: { value: 100, min: 50, max: 150, label: 'Сила діафрагми (%)' }
                },
                render: function(ctx, params) {
                    drawMammalRespiratory(ctx, params);
                }
            },
            nervous: {
                name: 'Нервова система',
                description: 'Ссавець має найрозвиненіший мозок з великою кори.',
                features: ['Великий мозок', 'Кора головного мозку', 'Розвинені органи чуття', 'Складні рефлекси'],
                parameters: {
                    brainSize: { value: 150, min: 60, max: 250, label: 'Розмір мозку (%)' },
                    intelligence: { value: 100, min: 50, max: 200, label: 'Інтелект (%)' },
                    senses: { value: 100, min: 50, max: 150, label: 'Органи чуття (%)' }
                },
                render: function(ctx, params) {
                    drawMammalNervous(ctx, params);
                }
            },
            digestive: {
                name: 'Травна система',
                description: 'Ссавець має довгий кишечник, пристосований до типу дієти.',
                features: ['Рот з зубами', 'Шлунок', 'Довгий кишечник', 'Сліпа кишка (у травоїдних)', 'Анус'],
                parameters: {
                    intestineLength: { value: 120, min: 60, max: 300, label: 'Довжина кишечника (%)' },
                    stomachSize: { value: 100, min: 50, max: 150, label: 'Розмір шлунка (%)' },
                    cecumSize: { value: 100, min: 0, max: 200, label: 'Розмір сліпої кишки (%)' }
                },
                render: function(ctx, params) {
                    drawMammalDigestive(ctx, params);
                }
            },
            circulatory: {
                name: 'Кровоносна система',
                description: 'Ссавець має чотирикамерне серце та ефективний кровообіг.',
                features: ['Серце (4 камери)', 'Два кола кровообігу', 'Повне розділення крові', 'Висока ефективність'],
                parameters: {
                    heartRate: { value: 120, min: 60, max: 200, label: 'Частота серця (уд/хв)' },
                    bloodFlow: { value: 100, min: 70, max: 150, label: 'Швидкість кровотоку (%)' }
                },
                render: function(ctx, params) {
                    drawMammalCirculatory(ctx, params);
                }
            }
        }
    }
};

// Current state
let currentAnimal = null;
let currentSystem = null;
let currentParams = {};
let currentMode = 'basic'; // 'basic', 'advanced', 'challenge'
let allSystemParams = {}; // Store all system parameters for interconnection
let challengeActive = false;
let challengeTimer = null;

// Energy balance state
let energyLevel = 100; // Current energy level (0-100%)
let energyIntake = 0; // Energy intake per day (kcal)
let energyCost = 0; // Energy cost per day (kcal)
let energyHistory = []; // History for visualization

// Environmental factors
let environment = {
    temperature: 20, // Celsius
    humidity: 50, // %
    oxygenLevel: 100, // %
    substrate: 'water' // 'water', 'land', 'air'
};

// Time simulation state
let simulationRunning = false;
let simulationSpeed = 5; // Time steps per second
let currentDay = 0;
let currentSeason = 'Весна';
let simulationInterval = null;
const seasons = ['Весна', 'Літо', 'Осінь', 'Зима'];

// DOM elements
const modeButtons = document.querySelectorAll('.mode-btn');
const animalButtons = document.querySelectorAll('.animal-btn');
const systemButtons = document.querySelectorAll('.system-btn');
const systemSelection = document.getElementById('systemSelection');
const visualizationSection = document.getElementById('visualizationSection');
const controlPanel = document.getElementById('controlPanel');
const infoPanel = document.getElementById('infoPanel');
const consequencesPanel = document.getElementById('consequencesPanel');
const indicatorsPanel = document.getElementById('indicatorsPanel');
const interconnectionPanel = document.getElementById('interconnectionPanel');
const challengePanel = document.getElementById('challengePanel');
const challengeContent = document.getElementById('challengeContent');
const challengeTimerEl = document.getElementById('challengeTimer');
const environmentPanel = document.getElementById('environmentPanel');
const environmentControls = document.getElementById('environmentControls');
const energyPanel = document.getElementById('energyPanel');
const energyContent = document.getElementById('energyContent');
const timePanel = document.getElementById('timePanel');
const themeToggle = document.getElementById('themeToggle');
const playPauseBtn = document.getElementById('playPauseBtn');
const stepBtn = document.getElementById('stepBtn');
const resetBtn = document.getElementById('resetBtn');
const simulationSpeedSlider = document.getElementById('simulationSpeed');
const speedValue = document.getElementById('speedValue');
const currentDayEl = document.getElementById('currentDay');
const currentSeasonEl = document.getElementById('currentSeason');
const canvas = document.getElementById('animalCanvas');
const ctx = canvas.getContext('2d');
const controlsDiv = document.getElementById('controls');
const infoContent = document.getElementById('infoContent');
const consequencesContent = document.getElementById('consequencesContent');
const interconnectionContent = document.getElementById('interconnectionContent');

// Initialize
function init() {
    // Theme toggle
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    // Mode selection
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            selectMode(mode);
        });
    });

    // Animal selection
    animalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const animal = btn.dataset.animal;
            selectAnimal(animal);
        });
    });

    // System selection
    systemButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const system = btn.dataset.system;
            selectSystem(system);
        });
    });

    // Initialize all system parameters
    initializeAllParams();

    // Time simulation controls
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            toggleSimulation();
        });
    }

    if (stepBtn) {
        stepBtn.addEventListener('click', () => {
            performTimeStep();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            resetSimulation();
        });
    }

    if (simulationSpeedSlider) {
        simulationSpeedSlider.addEventListener('input', (e) => {
            simulationSpeed = parseInt(e.target.value);
            if (speedValue) {
                speedValue.textContent = simulationSpeed + 'x';
            }
            if (simulationRunning) {
                restartSimulation();
            }
        });
    }

    // Initialize panels
    updateEnvironmentControls();
    updateEnergyBalance();
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function selectMode(mode) {
    currentMode = mode;
    
    // Update UI
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    // Show/hide panels based on mode
    if (mode === 'basic') {
        controlPanel.style.display = 'none';
        challengePanel.style.display = 'none';
        if (currentAnimal && currentSystem) {
            indicatorsPanel.style.display = 'block';
        }
    } else if (mode === 'advanced') {
        challengePanel.style.display = 'none';
        if (currentAnimal && currentSystem) {
            controlPanel.style.display = 'block';
            indicatorsPanel.style.display = 'block';
        }
    } else if (mode === 'challenge') {
        if (currentAnimal) {
            startChallenge();
        }
    }

    if (currentAnimal && currentSystem) {
        updateAll();
    }
}

function initializeAllParams() {
    // Initialize all system parameters with default values
    Object.keys(animalData).forEach(animalKey => {
        allSystemParams[animalKey] = {};
        Object.keys(animalData[animalKey].systems).forEach(systemKey => {
            allSystemParams[animalKey][systemKey] = {};
            const system = animalData[animalKey].systems[systemKey];
            Object.keys(system.parameters).forEach(paramKey => {
                allSystemParams[animalKey][systemKey][paramKey] = system.parameters[paramKey].value;
            });
        });
    });
}

function selectAnimal(animalType) {
    currentAnimal = animalType;
    currentSystem = null;
    
    // Load all parameters for this animal
    if (!allSystemParams[animalType]) {
        initializeAllParams();
    }
    currentParams = allSystemParams[animalType] ? JSON.parse(JSON.stringify(allSystemParams[animalType])) : {};

    // Update UI
    animalButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.animal === animalType);
    });

    systemSelection.style.display = 'block';
    visualizationSection.style.display = 'none';
    controlPanel.style.display = currentMode === 'advanced' ? 'none' : 'none';
    infoPanel.style.display = 'none';
    consequencesPanel.style.display = 'none';
    indicatorsPanel.style.display = 'none';
    interconnectionPanel.style.display = 'none';
    challengePanel.style.display = currentMode === 'challenge' ? 'block' : 'none';

    // Reset system buttons
    systemButtons.forEach(btn => btn.classList.remove('active'));

    if (currentMode === 'challenge' && currentAnimal) {
        startChallenge();
    }
}

function selectSystem(systemType) {
    if (!currentAnimal) return;

    currentSystem = systemType;
    const system = animalData[currentAnimal].systems[systemType];

    // Update UI
    systemButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.system === systemType);
    });

    // Load parameters for this system
    if (!currentParams[systemType]) {
        currentParams[systemType] = {};
        Object.keys(system.parameters).forEach(key => {
            currentParams[systemType][key] = system.parameters[key].value;
        });
    }

    // Show panels
    visualizationSection.style.display = 'block';
    controlPanel.style.display = (currentMode === 'advanced' || currentMode === 'challenge') ? 'block' : 'none';
    infoPanel.style.display = 'block';
    consequencesPanel.style.display = 'block';
    indicatorsPanel.style.display = 'block';
    interconnectionPanel.style.display = 'block';
    environmentPanel.style.display = 'block';
    energyPanel.style.display = 'block';
    timePanel.style.display = 'block';

    // Update all
    updateAll();
}

function updateAll() {
    updateInfo();
    updateControls();
    updateVisualization();
    updateConsequences();
    updateIndicators();
    updateInterconnections();
    updateEnergyBalance();
}

function updateInfo() {
    if (!currentAnimal || !currentSystem) return;

    const system = animalData[currentAnimal].systems[currentSystem];
    let html = `<p><strong>${system.name}</strong></p>`;
    html += `<p>${system.description}</p>`;
    html += `<p><strong>Особливості:</strong></p><ul>`;
    system.features.forEach(feature => {
        html += `<li>${feature}</li>`;
    });
    html += `</ul>`;
    infoContent.innerHTML = html;
}

function updateControls() {
    if (!currentAnimal || !currentSystem) return;
    if (currentMode === 'basic') {
        controlsDiv.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">У базовому режимі параметри не можна змінювати. Оберіть просунутий або дослідницький режим.</p>';
        return;
    }

    const system = animalData[currentAnimal].systems[currentSystem];
    controlsDiv.innerHTML = '';

    // Get current system parameters
    const systemParams = currentParams[currentSystem] || {};
    
    Object.keys(system.parameters).forEach(key => {
        const param = system.parameters[key];
        const value = systemParams[key] !== undefined ? systemParams[key] : param.value;

        const controlItem = document.createElement('div');
        controlItem.className = 'control-item';

        const label = document.createElement('div');
        label.className = 'control-label';
        label.innerHTML = `<span>${param.label}</span><span class="control-value">${Math.round(value)}%</span>`;

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'control-slider';
        slider.min = param.min;
        slider.max = param.max;
        slider.value = value;
        slider.dataset.param = key;
        slider.disabled = currentMode === 'basic';

        slider.addEventListener('input', (e) => {
            const newValue = parseFloat(e.target.value);
            if (!currentParams[currentSystem]) {
                currentParams[currentSystem] = {};
            }
            currentParams[currentSystem][key] = newValue;
            
            // Save to all system params
            if (!allSystemParams[currentAnimal]) {
                allSystemParams[currentAnimal] = {};
            }
            if (!allSystemParams[currentAnimal][currentSystem]) {
                allSystemParams[currentAnimal][currentSystem] = {};
            }
            allSystemParams[currentAnimal][currentSystem][key] = newValue;
            
            label.querySelector('.control-value').textContent = `${Math.round(newValue)}%`;
            updateAll();
        });

        controlItem.appendChild(label);
        controlItem.appendChild(slider);
        controlsDiv.appendChild(controlItem);
    });
}

function updateVisualization() {
    if (!currentAnimal || !currentSystem) return;

    const system = animalData[currentAnimal].systems[currentSystem];
    
    // Clear canvas (internal size is 800x500)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? '#2C3E50' : '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Get current system parameters
    const systemParams = currentParams[currentSystem] || {};
    
    // Draw animal and system
    system.render(ctx, systemParams);
}

function updateConsequences() {
    if (!currentAnimal || !currentSystem) return;

    const animal = animalData[currentAnimal];
    const system = animal.systems[currentSystem];
    const consequences = [];
    
    // Get current system parameters
    const systemParams = currentParams[currentSystem] || {};

    // Analyze consequences based on parameters
    if (currentSystem === 'respiratory') {
        if (systemParams.lungCapacity !== undefined) {
            if (systemParams.lungCapacity === 0 && systemParams.gillEfficiency === undefined) {
                consequences.push({
                    type: 'error',
                    message: '⚠️ Без легень тварина не може дихати на суші!',
                    icon: '❌'
                });
            } else if (systemParams.lungCapacity < 30) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Дуже мала ємність легень - тварина не зможе активно рухатися.',
                    icon: '⚠️'
                });
            } else if (systemParams.lungCapacity > 120) {
                consequences.push({
                    type: 'success',
                    message: '✅ Висока ємність легень дозволяє активний спосіб життя.',
                    icon: '✅'
                });
            }
        }

        if (systemParams.gillEfficiency !== undefined) {
            if (systemParams.gillEfficiency === 0) {
                consequences.push({
                    type: 'error',
                    message: '❌ Без зябер риба не може дихати у воді!',
                    icon: '❌'
                });
            } else if (systemParams.gillEfficiency < 50) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Низька ефективність зябер - риба не зможе активно плавати.',
                    icon: '⚠️'
                });
            }
        }

        if (systemParams.skinBreathing !== undefined) {
            if (systemParams.skinBreathing === 0 && systemParams.lungCapacity < 50) {
                consequences.push({
                    type: 'error',
                    message: '❌ Без шкірного дихання та легень жаба не виживе!',
                    icon: '❌'
                });
            }
        }
    }

    if (currentSystem === 'skeletal') {
        if (systemParams.wingSize !== undefined) {
            if (systemParams.wingSize === 0) {
                consequences.push({
                    type: 'error',
                    message: '❌ Без крил птах не може літати!',
                    icon: '❌'
                });
            } else if (systemParams.wingSize < 50) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Маленькі крила не дозволять ефективно літати.',
                    icon: '⚠️'
                });
            } else if (systemParams.wingSize > 150) {
                consequences.push({
                    type: 'info',
                    message: 'ℹ️ Дуже великі крила можуть утруднити рух на землі.',
                    icon: 'ℹ️'
                });
            }
        }

        if (systemParams.finSize !== undefined) {
            if (systemParams.finSize < 50) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Маленькі плавники не дозволять ефективно плавати.',
                    icon: '⚠️'
                });
            }
        }

        if (systemParams.hindLegPower !== undefined) {
            if (systemParams.hindLegPower < 50) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Слабкі задні лапи не дозволять жабі стрибати.',
                    icon: '⚠️'
                });
            }
        }
    }

    if (currentSystem === 'digestive') {
        if (systemParams.intestineLength !== undefined) {
            const animalType = currentAnimal;
            if (animalType === 'mammal' && systemParams.intestineLength < 80) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Занадто короткий кишечник для ссавця - погане перетравлення.',
                    icon: '⚠️'
                });
            } else if (animalType === 'fish' && systemParams.intestineLength > 100) {
                consequences.push({
                    type: 'info',
                    message: 'ℹ️ Довгий кишечник не характерний для риб - це змінить дієту.',
                    icon: 'ℹ️'
                });
            } else if (animalType === 'mammal' && systemParams.intestineLength > 200 && systemParams.cecumSize > 100) {
                consequences.push({
                    type: 'success',
                    message: '✅ Довгий кишечник та сліпа кишка - ідеально для травоїдної дієти.',
                    icon: '✅'
                });
            }
        }
    }

    if (currentSystem === 'nervous') {
        if (systemParams.brainSize !== undefined) {
            if (systemParams.brainSize < 30) {
                consequences.push({
                    type: 'warning',
                    message: '⚠️ Дуже малий мозок - обмежені можливості навчання та адаптації.',
                    icon: '⚠️'
                });
            } else if (systemParams.brainSize > 150) {
                consequences.push({
                    type: 'success',
                    message: '✅ Великий мозок дозволяє складну поведінку та навчання.',
                    icon: '✅'
                });
            }
        }
    }

    // Display consequences
    if (consequences.length === 0) {
        consequencesContent.innerHTML = '<div class="consequence-item info"><span class="consequence-icon">ℹ️</span> Параметри в межах норми для цієї тварини.</div>';
    } else {
        consequencesContent.innerHTML = consequences.map(c => 
            `<div class="consequence-item ${c.type}">
                <span class="consequence-icon">${c.icon}</span>
                ${c.message}
            </div>`
        ).join('');
    }
}

// Calculate functional indicators
function calculateIndicators() {
    if (!currentAnimal) return null;

    const animal = animalData[currentAnimal];
    const params = allSystemParams[currentAnimal] || {};
    
    // Get all system parameters
    const skeletal = params.skeletal || {};
    const respiratory = params.respiratory || {};
    const nervous = params.nervous || {};
    const digestive = params.digestive || {};

    let mobility = 50; // Base mobility
    let energyConsumption = 50; // Base energy
    let reactionSpeed = 50; // Base reaction
    let habitatMatch = 50; // Base habitat match

    // Calculate mobility based on skeletal system
    if (currentAnimal === 'fish') {
        const finSize = (skeletal.finSize || 100) / 100;
        const tailPower = (skeletal.tailPower || 100) / 100;
        const flexibility = (skeletal.bodyFlexibility || 100) / 100;
        mobility = (finSize * 0.3 + tailPower * 0.5 + flexibility * 0.2) * 100;
    } else if (currentAnimal === 'frog') {
        const legPower = (skeletal.hindLegPower || 100) / 100;
        const webbed = (skeletal.webbedFeet || 100) / 100;
        mobility = (legPower * 0.7 + webbed * 0.3) * 100;
    } else if (currentAnimal === 'lizard') {
        const legSpeed = (skeletal.legSpeed || 100) / 100;
        const flexibility = (skeletal.spineFlexibility || 100) / 100;
        mobility = (legSpeed * 0.6 + flexibility * 0.4) * 100;
    } else if (currentAnimal === 'bird') {
        const wingSize = (skeletal.wingSize || 100) / 100;
        const boneWeight = (skeletal.boneWeight || 50) / 100;
        // Light bones help flight
        const flightEfficiency = wingSize * (1.5 - boneWeight * 0.5);
        mobility = Math.min(flightEfficiency * 100, 150);
    } else if (currentAnimal === 'mammal') {
        const legSpeed = (skeletal.legSpeed || 100) / 100;
        const strength = (skeletal.boneStrength || 100) / 100;
        mobility = (legSpeed * 0.5 + strength * 0.5) * 100;
    }

    // Calculate energy consumption
    let baseEnergy = 50;
    if (currentAnimal === 'bird') {
        // Birds have high energy needs for flight
        const wingSize = (skeletal.wingSize || 100) / 100;
        const lungEff = (respiratory.lungEfficiency || 100) / 100;
        energyConsumption = 40 + wingSize * 30 + (1 - lungEff) * 20;
    } else if (currentAnimal === 'mammal') {
        const brainSize = (nervous.brainSize || 150) / 100;
        energyConsumption = 50 + (brainSize - 1) * 20;
    } else {
        energyConsumption = baseEnergy + mobility * 0.2;
    }

    // Calculate reaction speed based on nervous system
    const brainSize = (nervous.brainSize || 50) / 100;
    const vision = (nervous.vision || 100) / 100;
    reactionSpeed = (brainSize * 0.4 + vision * 0.6) * 100;

    // Calculate habitat match
    if (currentAnimal === 'fish') {
        const gillEff = (respiratory.gillEfficiency || 100) / 100;
        const swimBladder = (respiratory.swimBladder || 100) / 100;
        habitatMatch = (gillEff * 0.7 + swimBladder * 0.3) * 100;
    } else if (currentAnimal === 'frog') {
        const lungCap = (respiratory.lungCapacity || 60) / 100;
        const skinBreath = (respiratory.skinBreathing || 100) / 100;
        habitatMatch = (lungCap * 0.4 + skinBreath * 0.6) * 100;
    } else if (currentAnimal === 'lizard' || currentAnimal === 'mammal') {
        const lungCap = (respiratory.lungCapacity || 100) / 100;
        habitatMatch = lungCap * 100;
    } else if (currentAnimal === 'bird') {
        const lungEff = (respiratory.lungEfficiency || 100) / 100;
        const airSacs = (respiratory.airSacs || 100) / 100;
        habitatMatch = (lungEff * 0.6 + airSacs * 0.4) * 100;
    }

    // Environmental factors affect survival
    let envPenalty = 0;
    
    // Substrate mismatch
    if (currentAnimal === 'fish' && environment.substrate !== 'water') {
        envPenalty += 50;
    } else if (currentAnimal === 'bird' && environment.substrate === 'water') {
        envPenalty += 30;
    } else if ((currentAnimal === 'lizard' || currentAnimal === 'mammal' || currentAnimal === 'frog') && environment.substrate === 'water') {
        envPenalty += 20;
    }

    // Oxygen level
    if (currentAnimal === 'fish') {
        if (environment.oxygenLevel < 50) envPenalty += 30;
    } else {
        if (environment.oxygenLevel < 70) envPenalty += 20;
    }

    // Temperature mismatch
    const optimalTemp = getOptimalTemperature();
    const tempDiff = Math.abs(environment.temperature - optimalTemp);
    if (tempDiff > 15) envPenalty += 30;
    else if (tempDiff > 10) envPenalty += 15;

    // Humidity (for amphibians)
    if (currentAnimal === 'frog' && environment.humidity < 40) {
        envPenalty += 25;
    }

    // Calculate survival probability
    let survival = 100;
    
    // Critical failures reduce survival
    if (currentAnimal === 'fish' && (respiratory.gillEfficiency || 100) === 0) {
        survival = 0;
    } else if (currentAnimal !== 'fish' && (respiratory.lungCapacity || 100) === 0) {
        survival = 0;
    } else if (currentAnimal === 'bird' && (skeletal.wingSize || 100) === 0) {
        survival = Math.max(survival - 50, 0);
    } else {
        // Survival based on all factors
        survival = (
            mobility * 0.20 +
            (100 - Math.min(energyConsumption, 100)) * 0.20 +
            reactionSpeed * 0.20 +
            habitatMatch * 0.20 +
            Math.max(0, energyLevel) * 0.20 // Energy level affects survival
        );
    }

    // Penalties for extreme values
    if (energyConsumption > 120) survival -= 20;
    if (mobility < 30) survival -= 30;
    if (habitatMatch < 40) survival -= 25;
    if (energyLevel < 20) survival -= 30; // Low energy is critical

    // Apply environmental penalties
    survival -= envPenalty;

    survival = Math.max(0, Math.min(100, survival));

    return {
        mobility: Math.max(0, Math.min(150, mobility)),
        energyConsumption: Math.max(0, Math.min(150, energyConsumption)),
        reactionSpeed: Math.max(0, Math.min(150, reactionSpeed)),
        habitatMatch: Math.max(0, Math.min(150, habitatMatch)),
        survival: survival
    };
}

function updateIndicators() {
    if (!currentAnimal) return;

    const indicators = calculateIndicators();
    if (!indicators) return;

    // Update mobility
    const mobilityFill = document.getElementById('indicatorMobility');
    const mobilityValue = document.getElementById('indicatorMobilityValue');
    if (mobilityFill && mobilityValue) {
        mobilityFill.style.width = indicators.mobility + '%';
        mobilityValue.textContent = Math.round(indicators.mobility) + '%';
    }

    // Update energy consumption
    const energyFill = document.getElementById('indicatorEnergy');
    const energyValue = document.getElementById('indicatorEnergyValue');
    if (energyFill && energyValue) {
        energyFill.style.width = indicators.energyConsumption + '%';
        energyValue.textContent = Math.round(indicators.energyConsumption) + '%';
    }

    // Update reaction speed
    const reactionFill = document.getElementById('indicatorReaction');
    const reactionValue = document.getElementById('indicatorReactionValue');
    if (reactionFill && reactionValue) {
        reactionFill.style.width = indicators.reactionSpeed + '%';
        reactionValue.textContent = Math.round(indicators.reactionSpeed) + '%';
    }

    // Update habitat match
    const habitatFill = document.getElementById('indicatorHabitat');
    const habitatValue = document.getElementById('indicatorHabitatValue');
    if (habitatFill && habitatValue) {
        habitatFill.style.width = indicators.habitatMatch + '%';
        habitatValue.textContent = Math.round(indicators.habitatMatch) + '%';
    }

    // Update survival
    const survivalFill = document.getElementById('indicatorSurvival');
    const survivalValue = document.getElementById('indicatorSurvivalValue');
    if (survivalFill && survivalValue) {
        survivalFill.style.width = indicators.survival + '%';
        survivalValue.textContent = Math.round(indicators.survival) + '%';
        
        // Color based on survival
        if (indicators.survival < 30) {
            survivalFill.style.background = 'linear-gradient(90deg, #FF6B6B 0%, #FF8C8C 100%)';
        } else if (indicators.survival < 60) {
            survivalFill.style.background = 'linear-gradient(90deg, #FFA500 0%, #FFB84D 100%)';
        } else {
            survivalFill.style.background = 'linear-gradient(90deg, #50C878 0%, #4A90E2 100%)';
        }
    }
}

function updateInterconnections() {
    if (!currentAnimal || !currentSystem) return;

    const interconnections = [];
    const params = allSystemParams[currentAnimal] || {};
    const skeletal = params.skeletal || {};
    const respiratory = params.respiratory || {};
    const nervous = params.nervous || {};
    const digestive = params.digestive || {};

    // Skeletal affects respiratory
    if (currentSystem === 'skeletal') {
        if (currentAnimal === 'bird') {
            const wingSize = skeletal.wingSize || 100;
            if (wingSize > 120) {
                interconnections.push({
                    system: 'respiratory',
                    message: 'Великі крила вимагають більше кисню - дихальна система працює інтенсивніше.'
                });
            }
        }
    }

    // Respiratory affects energy
    if (currentSystem === 'respiratory') {
        const lungCap = respiratory.lungCapacity || 100;
        const gillEff = respiratory.gillEfficiency || 100;
        if (lungCap < 50 || gillEff < 50) {
            interconnections.push({
                system: 'skeletal',
                message: 'Недостатнє дихання обмежує рухливість - опорно-рухова система не може працювати на повну.'
            });
        }
    }

    // Nervous affects all
    if (currentSystem === 'nervous') {
        const brainSize = nervous.brainSize || 50;
        if (brainSize > 120) {
            interconnections.push({
                system: 'respiratory',
                message: 'Великий мозок потребує більше кисню - дихальна система працює активніше.'
            });
        }
    }

    // Digestive affects energy
    if (currentSystem === 'digestive') {
        const intestineLen = digestive.intestineLength || 100;
        if (intestineLen < 60 && currentAnimal === 'mammal') {
            interconnections.push({
                system: 'skeletal',
                message: 'Короткий кишечник не забезпечує достатньо енергії - рухливість знижується.'
            });
        }
    }

    // Display interconnections
    if (interconnections.length === 0) {
        interconnectionContent.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">Системи працюють збалансовано.</p>';
    } else {
        interconnectionContent.innerHTML = interconnections.map(ic => 
            `<div class="interconnection-item">
                <strong>${animalData[currentAnimal].systems[ic.system].name}:</strong> ${ic.message}
            </div>`
        ).join('');
    }
}

// Challenge mode
const challenges = {
    fish: [
        {
            title: 'Забруднення води',
            description: 'Рівень кисню у воді знизився на 50%. Адаптуй дихальну систему!',
            target: { respiratory: { gillEfficiency: 150 } },
            timeLimit: 60
        },
        {
            title: 'Швидка течія',
            description: 'Потрібно плавати швидше! Збільш силу хвоста та розмір плавників.',
            target: { skeletal: { tailPower: 130, finSize: 130 } },
            timeLimit: 45
        }
    ],
    frog: [
        {
            title: 'Посушливий період',
            description: 'Водойма висохла! Треба вижити на суші. Покращ легені!',
            target: { respiratory: { lungCapacity: 120, skinBreathing: 80 } },
            timeLimit: 60
        }
    ],
    bird: [
        {
            title: 'Довгий переліт',
            description: 'Треба пролетіти 1000 км! Оптимізуй енерговитрати та дихання.',
            target: { respiratory: { lungEfficiency: 150, airSacs: 120 }, skeletal: { boneWeight: 30 } },
            timeLimit: 90
        }
    ],
    mammal: [
        {
            title: 'Холодна зима',
            description: 'Треба зберігати енергію! Оптимізуй всі системи для виживання.',
            target: { respiratory: { lungCapacity: 110 }, digestive: { intestineLength: 130 } },
            timeLimit: 75
        }
    ],
    lizard: [
        {
            title: 'Втеча від хижака',
            description: 'Треба бігти швидше! Покращ рухливість та реакцію.',
            target: { skeletal: { legSpeed: 150 }, nervous: { brainSize: 100, vision: 130 } },
            timeLimit: 45
        }
    ]
};

function startChallenge() {
    if (!currentAnimal) return;
    
    const animalChallenges = challenges[currentAnimal] || challenges.fish;
    const challenge = animalChallenges[Math.floor(Math.random() * animalChallenges.length)];
    
    challengeActive = true;
    challengePanel.style.display = 'block';
    challengeContent.innerHTML = `
        <h4>${challenge.title}</h4>
        <p>${challenge.description}</p>
        <p><strong>Мета:</strong> Досягти оптимальних параметрів для виживання!</p>
    `;

    let timeLeft = challenge.timeLimit;
    challengeTimerEl.textContent = `Час: ${timeLeft}с`;

    challengeTimer = setInterval(() => {
        timeLeft--;
        challengeTimerEl.textContent = `Час: ${timeLeft}с`;
        
        if (timeLeft <= 0) {
            endChallenge(false);
        }
    }, 1000);

    // Check if challenge is completed
    const checkInterval = setInterval(() => {
        if (!challengeActive) {
            clearInterval(checkInterval);
            return;
        }
        
        const indicators = calculateIndicators();
        if (indicators && indicators.survival >= 80) {
            endChallenge(true);
            clearInterval(checkInterval);
        }
    }, 1000);
}

function endChallenge(success) {
    challengeActive = false;
    if (challengeTimer) {
        clearInterval(challengeTimer);
        challengeTimer = null;
    }

    if (success) {
        challengeContent.innerHTML += `
            <div style="margin-top: 15px; padding: 15px; background: #e8f5e9; border-radius: 8px; color: #2e7d32;">
                <strong>✅ Виклик пройдено!</strong> Тварина успішно адаптувалася до умов.
            </div>
        `;
    } else {
        challengeContent.innerHTML += `
            <div style="margin-top: 15px; padding: 15px; background: #ffebee; border-radius: 8px; color: #c62828;">
                <strong>❌ Час вийшов!</strong> Спробуй ще раз, оптимізувавши параметри.
            </div>
        `;
    }
}

// Energy Balance Functions
function calculateEnergyBalance() {
    if (!currentAnimal) return { intake: 0, cost: 0, balance: 0 };

    const params = allSystemParams[currentAnimal] || {};
    const skeletal = params.skeletal || {};
    const respiratory = params.respiratory || {};
    const nervous = params.nervous || {};
    const digestive = params.digestive || {};
    const circulatory = params.circulatory || {};

    // Energy intake based on digestive system
    let baseIntake = 100; // Base kcal/day
    const intestineLen = (digestive.intestineLength || 100) / 100;
    const stomachSize = (digestive.stomachSize || 100) / 100;
    
    // Longer intestine = better absorption for herbivores
    // Shorter intestine = better for carnivores
    let intakeMultiplier = 1.0;
    if (currentAnimal === 'mammal' && intestineLen > 1.5) {
        intakeMultiplier = 1.2; // Herbivore advantage
    } else if (currentAnimal === 'fish' && intestineLen < 0.8) {
        intakeMultiplier = 1.1; // Carnivore advantage
    }
    
    energyIntake = baseIntake * stomachSize * intakeMultiplier;

    // Energy costs
    let baseCost = 50; // Base metabolic rate
    
    // Movement cost (skeletal system)
    let movementCost = 0;
    if (currentAnimal === 'fish') {
        const finSize = (skeletal.finSize || 100) / 100;
        const tailPower = (skeletal.tailPower || 100) / 100;
        movementCost = (finSize + tailPower) * 20;
    } else if (currentAnimal === 'bird') {
        const wingSize = (skeletal.wingSize || 100) / 100;
        movementCost = wingSize * 40; // Flight is expensive
    } else {
        movementCost = 30; // Base walking/running
    }

    // Brain cost (nervous system)
    const brainSize = (nervous.brainSize || 50) / 100;
    const brainCost = brainSize * 30;

    // Thermoregulation cost (environment dependent)
    const tempDiff = Math.abs(environment.temperature - getOptimalTemperature());
    const thermoregCost = tempDiff * 2;

    // Circulatory cost
    const heartRate = (circulatory.heartRate || 60) / 100;
    const circulatoryCost = heartRate * 10;

    energyCost = baseCost + movementCost + brainCost + thermoregCost + circulatoryCost;
    
    const balance = energyIntake - energyCost;
    
    return { intake: energyIntake, cost: energyCost, balance: balance };
}

function getOptimalTemperature() {
    if (currentAnimal === 'fish') return 15;
    if (currentAnimal === 'frog') return 20;
    if (currentAnimal === 'lizard') return 25;
    if (currentAnimal === 'bird') return 40;
    if (currentAnimal === 'mammal') return 37;
    return 20;
}

function updateEnergyBalance() {
    if (!currentAnimal) return;

    const balance = calculateEnergyBalance();
    
    // Update energy level based on balance
    const dailyChange = balance.balance / 10; // Scale for display
    energyLevel = Math.max(0, Math.min(100, energyLevel + dailyChange));
    
    // Update UI
    const intakeEl = document.getElementById('energyIntake');
    const costEl = document.getElementById('energyCost');
    const balanceEl = document.getElementById('energyBalance');
    const levelEl = document.getElementById('energyLevel');
    const levelBar = document.getElementById('energyLevelBar');

    if (intakeEl) intakeEl.textContent = Math.round(balance.intake);
    if (costEl) costEl.textContent = Math.round(balance.cost);
    if (balanceEl) {
        balanceEl.textContent = Math.round(balance.balance);
        balanceEl.style.color = balance.balance >= 0 ? 'var(--secondary-color)' : 'var(--accent-color)';
    }
    if (levelEl) levelEl.textContent = Math.round(energyLevel) + '%';
    if (levelBar) {
        levelBar.style.width = energyLevel + '%';
        if (energyLevel < 20) {
            levelBar.className = 'energy-bar-fill critical';
        } else if (energyLevel < 50) {
            levelBar.className = 'energy-bar-fill low';
        } else {
            levelBar.className = 'energy-bar-fill';
        }
    }

    // Store history
    energyHistory.push({
        day: currentDay,
        level: energyLevel,
        intake: balance.intake,
        cost: balance.cost
    });
    if (energyHistory.length > 30) {
        energyHistory.shift();
    }
}

// Environmental Factors
function updateEnvironmentControls() {
    if (!environmentControls) return;

    environmentControls.innerHTML = `
        <div class="env-control-item">
            <div class="env-control-label">
                <span>Температура</span>
                <span class="env-control-value" id="tempValue">${environment.temperature}°C</span>
            </div>
            <input type="range" class="control-slider" id="tempSlider" min="-10" max="50" value="${environment.temperature}">
        </div>
        <div class="env-control-item">
            <div class="env-control-label">
                <span>Вологість</span>
                <span class="env-control-value" id="humidityValue">${environment.humidity}%</span>
            </div>
            <input type="range" class="control-slider" id="humiditySlider" min="0" max="100" value="${environment.humidity}">
        </div>
        <div class="env-control-item">
            <div class="env-control-label">
                <span>Рівень кисню</span>
                <span class="env-control-value" id="oxygenValue">${environment.oxygenLevel}%</span>
            </div>
            <input type="range" class="control-slider" id="oxygenSlider" min="0" max="150" value="${environment.oxygenLevel}">
        </div>
        <div class="env-control-item">
            <div class="env-control-label">
                <span>Середовище</span>
                <select id="substrateSelect" class="control-select">
                    <option value="water" ${environment.substrate === 'water' ? 'selected' : ''}>Вода</option>
                    <option value="land" ${environment.substrate === 'land' ? 'selected' : ''}>Сушя</option>
                    <option value="air" ${environment.substrate === 'air' ? 'selected' : ''}>Повітря</option>
                </select>
            </div>
        </div>
    `;

    // Add event listeners
    const tempSlider = document.getElementById('tempSlider');
    const humiditySlider = document.getElementById('humiditySlider');
    const oxygenSlider = document.getElementById('oxygenSlider');
    const substrateSelect = document.getElementById('substrateSelect');

    if (tempSlider) {
        tempSlider.addEventListener('input', (e) => {
            environment.temperature = parseInt(e.target.value);
            document.getElementById('tempValue').textContent = environment.temperature + '°C';
            updateAll();
        });
    }

    if (humiditySlider) {
        humiditySlider.addEventListener('input', (e) => {
            environment.humidity = parseInt(e.target.value);
            document.getElementById('humidityValue').textContent = environment.humidity + '%';
            updateAll();
        });
    }

    if (oxygenSlider) {
        oxygenSlider.addEventListener('input', (e) => {
            environment.oxygenLevel = parseInt(e.target.value);
            document.getElementById('oxygenValue').textContent = environment.oxygenLevel + '%';
            updateAll();
        });
    }

    if (substrateSelect) {
        substrateSelect.addEventListener('change', (e) => {
            environment.substrate = e.target.value;
            updateAll();
        });
    }
}

// Time Simulation
function toggleSimulation() {
    simulationRunning = !simulationRunning;
    
    if (simulationRunning) {
        playPauseBtn.textContent = '⏸️ Пауза';
        playPauseBtn.classList.add('active');
        startSimulation();
    } else {
        playPauseBtn.textContent = '▶️ Запустити';
        playPauseBtn.classList.remove('active');
        stopSimulation();
    }
}

function startSimulation() {
    const interval = 1000 / simulationSpeed; // ms per step
    simulationInterval = setInterval(() => {
        performTimeStep();
    }, interval);
}

function stopSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
    }
}

function restartSimulation() {
    stopSimulation();
    if (simulationRunning) {
        startSimulation();
    }
}

function performTimeStep() {
    currentDay++;
    
    // Update season (every 30 days)
    const seasonIndex = Math.floor((currentDay % 120) / 30);
    currentSeason = seasons[seasonIndex];
    
    // Update displays
    if (currentDayEl) currentDayEl.textContent = currentDay;
    if (currentSeasonEl) currentSeasonEl.textContent = currentSeason;
    
    // Update energy balance
    updateEnergyBalance();
    
    // Update indicators
    updateIndicators();
    
    // Check survival
    if (energyLevel <= 0) {
        stopSimulation();
        alert('⚠️ Тварина загинула від виснаження! Спробуй оптимізувати параметри.');
    }
}

function resetSimulation() {
    stopSimulation();
    simulationRunning = false;
    currentDay = 0;
    currentSeason = 'Весна';
    energyLevel = 100;
    energyHistory = [];
    
    if (playPauseBtn) {
        playPauseBtn.textContent = '▶️ Запустити';
        playPauseBtn.classList.remove('active');
    }
    
    if (currentDayEl) currentDayEl.textContent = currentDay;
    if (currentSeasonEl) currentSeasonEl.textContent = currentSeason;
    
    updateEnergyBalance();
    updateIndicators();
}

// Drawing functions for each animal and system
function drawFishSkeletal(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const finSize = params.finSize / 100;
    const tailPower = params.tailPower / 100;

    // Body
    ctx.fillStyle = '#4A90E2';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 120, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fins
    ctx.fillStyle = '#6BB6FF';
    // Dorsal fin
    ctx.beginPath();
    ctx.moveTo(centerX - 20, centerY - 50);
    ctx.lineTo(centerX - 10, centerY - 80 * finSize);
    ctx.lineTo(centerX + 10, centerY - 80 * finSize);
    ctx.lineTo(centerX, centerY - 50);
    ctx.fill();

    // Pectoral fins
    ctx.beginPath();
    ctx.moveTo(centerX - 30, centerY);
    ctx.lineTo(centerX - 60, centerY - 20 * finSize);
    ctx.lineTo(centerX - 50, centerY);
    ctx.lineTo(centerX - 60, centerY + 20 * finSize);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(centerX + 30, centerY);
    ctx.lineTo(centerX + 60, centerY - 20 * finSize);
    ctx.lineTo(centerX + 50, centerY);
    ctx.lineTo(centerX + 60, centerY + 20 * finSize);
    ctx.fill();

    // Tail
    ctx.beginPath();
    ctx.moveTo(centerX + 100, centerY);
    ctx.lineTo(centerX + 140 * tailPower, centerY - 40 * tailPower);
    ctx.lineTo(centerX + 120, centerY);
    ctx.lineTo(centerX + 140 * tailPower, centerY + 40 * tailPower);
    ctx.fill();

    // Eye
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX - 60, centerY - 15, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(centerX - 60, centerY - 15, 5, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Риба - Опорно-рухова система', centerX, 30);
}

function drawFishRespiratory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const gillEff = params.gillEfficiency / 100;

    // Body
    ctx.fillStyle = '#4A90E2';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 120, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Gills
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
        const x = centerX - 40 + i * 20;
        const size = 15 * gillEff;
        ctx.beginPath();
        for (let j = 0; j < 5; j++) {
            const angle = (j / 5) * Math.PI * 2;
            const gillX = x + Math.cos(angle) * size;
            const gillY = centerY + Math.sin(angle) * size;
            if (j === 0) ctx.moveTo(gillX, gillY);
            else ctx.lineTo(gillX, gillY);
        }
        ctx.stroke();
    }

    // Swim bladder
    if (params.swimBladder > 0) {
        ctx.fillStyle = 'rgba(255, 200, 0, 0.5)';
        ctx.beginPath();
        ctx.ellipse(centerX + 20, centerY, 30 * (params.swimBladder / 100), 20 * (params.swimBladder / 100), 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Риба - Дихальна система', centerX, 30);
}

function drawFishNervous(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const brainSize = params.brainSize / 100;

    // Body
    ctx.fillStyle = '#4A90E2';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 120, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brain
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(centerX - 80, centerY, 20 * brainSize, 15 * brainSize, 0, 0, Math.PI * 2);
    ctx.fill();

    // Spinal cord
    ctx.strokeStyle = '#FFB6C1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(centerX - 60, centerY);
    ctx.lineTo(centerX + 100, centerY);
    ctx.stroke();

    // Lateral line
    if (params.lateralLine > 0) {
        ctx.strokeStyle = '#50C878';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(centerX - 100, centerY);
        ctx.lineTo(centerX + 100, centerY);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Риба - Нервова система', centerX, 30);
}

function drawFishDigestive(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const intestineLen = params.intestineLength / 100;

    // Body
    ctx.fillStyle = '#4A90E2';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 120, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.arc(centerX - 110, centerY, 15, 0, Math.PI * 2);
    ctx.fill();

    // Stomach
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.ellipse(centerX - 40, centerY, 25 * (params.stomachSize / 100), 20 * (params.stomachSize / 100), 0, 0, Math.PI * 2);
    ctx.fill();

    // Intestine
    ctx.strokeStyle = '#FF8C00';
    ctx.lineWidth = 8;
    ctx.beginPath();
    let x = centerX - 10;
    let y = centerY;
    ctx.moveTo(x, y);
    for (let i = 0; i < 3 * intestineLen; i++) {
        x += 5;
        y += Math.sin(i * 0.5) * 3;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Риба - Травна система', centerX, 30);
}

function drawFrogSkeletal(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const legPower = params.hindLegPower / 100;

    // Body
    ctx.fillStyle = '#50C878';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 20, 60, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(centerX, centerY - 60, 35, 0, Math.PI * 2);
    ctx.fill();

    // Front legs
    ctx.beginPath();
    ctx.moveTo(centerX - 30, centerY - 10);
    ctx.lineTo(centerX - 50, centerY + 30);
    ctx.lineTo(centerX - 60, centerY + 50);
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#50C878';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + 30, centerY - 10);
    ctx.lineTo(centerX + 50, centerY + 30);
    ctx.lineTo(centerX + 60, centerY + 50);
    ctx.stroke();

    // Hind legs (powerful)
    const legLength = 80 * legPower;
    ctx.beginPath();
    ctx.moveTo(centerX - 20, centerY + 20);
    ctx.lineTo(centerX - 40, centerY + 60);
    ctx.lineTo(centerX - 50, centerY + 60 + legLength);
    ctx.lineWidth = 15;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX + 20, centerY + 20);
    ctx.lineTo(centerX + 40, centerY + 60);
    ctx.lineTo(centerX + 50, centerY + 60 + legLength);
    ctx.stroke();

    // Webbed feet
    if (params.webbedFeet > 0) {
        ctx.fillStyle = 'rgba(100, 200, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(centerX - 50, centerY + 60 + legLength, 15 * (params.webbedFeet / 100), 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(centerX + 50, centerY + 60 + legLength, 15 * (params.webbedFeet / 100), 0, Math.PI * 2);
        ctx.fill();
    }

    // Eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX - 15, centerY - 70, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 15, centerY - 70, 8, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Жаба - Опорно-рухова система', centerX, 30);
}

function drawFrogRespiratory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#50C878';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 60, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lungs
    if (params.lungCapacity > 0) {
        ctx.fillStyle = '#FF6B6B';
        ctx.beginPath();
        ctx.ellipse(centerX - 20, centerY - 10, 15 * (params.lungCapacity / 100), 20 * (params.lungCapacity / 100), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(centerX + 20, centerY - 10, 15 * (params.lungCapacity / 100), 20 * (params.lungCapacity / 100), 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Skin breathing (highlight body)
    if (params.skinBreathing > 0) {
        ctx.strokeStyle = 'rgba(100, 200, 255, 0.8)';
        ctx.lineWidth = 4 * (params.skinBreathing / 100);
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, 60, 40, 0, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Жаба - Дихальна система', centerX, 30);
}

function drawFrogNervous(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const brainSize = params.brainSize / 100;

    // Body
    ctx.fillStyle = '#50C878';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 60, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(centerX, centerY - 60, 35, 0, Math.PI * 2);
    ctx.fill();

    // Brain
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY - 70, 25 * brainSize, 20 * brainSize, 0, 0, Math.PI * 2);
    ctx.fill();

    // Large eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX - 15, centerY - 70, 12 * (params.vision / 100), 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 15, centerY - 70, 12 * (params.vision / 100), 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Жаба - Нервова система', centerX, 30);
}

function drawFrogDigestive(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#50C878';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 60, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.arc(centerX, centerY - 50, 20, 0, Math.PI * 2);
    ctx.fill();

    // Long tongue
    if (params.tongueLength > 0) {
        ctx.strokeStyle = '#FF6B6B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - 30);
        ctx.lineTo(centerX, centerY - 30 - 30 * (params.tongueLength / 100));
        ctx.stroke();
    }

    // Stomach
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 20, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Intestine
    const intestineLen = params.intestineLength / 100;
    ctx.strokeStyle = '#FF8C00';
    ctx.lineWidth = 6;
    ctx.beginPath();
    let x = centerX + 20;
    let y = centerY;
    ctx.moveTo(x, y);
    for (let i = 0; i < 4 * intestineLen; i++) {
        x += 4;
        y += Math.sin(i * 0.3) * 2;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Жаба - Травна система', centerX, 30);
}

function drawLizardSkeletal(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const tailLen = params.tailLength / 100;

    // Body
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 80, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.ellipse(centerX - 70, centerY, 25, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#8B7355';
    // Front legs
    ctx.beginPath();
    ctx.moveTo(centerX - 30, centerY);
    ctx.lineTo(centerX - 40, centerY + 40);
    ctx.lineTo(centerX - 45, centerY + 50);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 30, centerY);
    ctx.lineTo(centerX + 40, centerY + 40);
    ctx.lineTo(centerX + 45, centerY + 50);
    ctx.stroke();
    // Hind legs
    ctx.beginPath();
    ctx.moveTo(centerX - 10, centerY);
    ctx.lineTo(centerX - 20, centerY + 40);
    ctx.lineTo(centerX - 25, centerY + 50);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 10, centerY);
    ctx.lineTo(centerX + 20, centerY + 40);
    ctx.lineTo(centerX + 25, centerY + 50);
    ctx.stroke();

    // Tail
    ctx.beginPath();
    ctx.moveTo(centerX + 80, centerY);
    ctx.lineTo(centerX + 100 * tailLen, centerY);
    ctx.lineTo(centerX + 90 * tailLen, centerY + 10);
    ctx.lineTo(centerX + 100 * tailLen, centerY + 20);
    ctx.lineTo(centerX + 80, centerY);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ящірка - Опорно-рухова система', centerX, 30);
}

function drawLizardRespiratory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 80, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lungs
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY, 20 * (params.lungCapacity / 100), 25 * (params.lungCapacity / 100), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 20, centerY, 20 * (params.lungCapacity / 100), 25 * (params.lungCapacity / 100), 0, 0, Math.PI * 2);
    ctx.fill();

    // Trachea
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(centerX - 60, centerY - 20);
    ctx.lineTo(centerX - 20, centerY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 60, centerY - 20);
    ctx.lineTo(centerX + 20, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ящірка - Дихальна система', centerX, 30);
}

function drawLizardNervous(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const brainSize = params.brainSize / 100;

    // Body
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 80, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.ellipse(centerX - 70, centerY, 25, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brain
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(centerX - 70, centerY - 5, 18 * brainSize, 15 * brainSize, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX - 80, centerY - 5, 6 * (params.vision / 100), 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ящірка - Нервова система', centerX, 30);
}

function drawLizardDigestive(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 80, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.ellipse(centerX - 70, centerY, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stomach
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY, 25 * (params.stomachSize / 100), 18 * (params.stomachSize / 100), 0, 0, Math.PI * 2);
    ctx.fill();

    // Intestine
    const intestineLen = params.intestineLength / 100;
    ctx.strokeStyle = '#FF8C00';
    ctx.lineWidth = 6;
    ctx.beginPath();
    let x = centerX + 10;
    let y = centerY;
    ctx.moveTo(x, y);
    for (let i = 0; i < 5 * intestineLen; i++) {
        x += 3;
        y += Math.sin(i * 0.25) * 2;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ящірка - Травна система', centerX, 30);
}

function drawBirdSkeletal(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const wingSize = params.wingSize / 100;

    // Body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(centerX - 40, centerY - 40, 20, 0, Math.PI * 2);
    ctx.fill();

    // Wings
    if (wingSize > 0) {
        ctx.fillStyle = '#FFA500';
        // Left wing
        ctx.beginPath();
        ctx.moveTo(centerX - 20, centerY - 10);
        ctx.lineTo(centerX - 80 * wingSize, centerY - 30);
        ctx.lineTo(centerX - 100 * wingSize, centerY);
        ctx.lineTo(centerX - 80 * wingSize, centerY + 30);
        ctx.lineTo(centerX - 20, centerY + 10);
        ctx.fill();
        // Right wing
        ctx.beginPath();
        ctx.moveTo(centerX + 20, centerY - 10);
        ctx.lineTo(centerX + 80 * wingSize, centerY - 30);
        ctx.lineTo(centerX + 100 * wingSize, centerY);
        ctx.lineTo(centerX + 80 * wingSize, centerY + 30);
        ctx.lineTo(centerX + 20, centerY + 10);
        ctx.fill();
    }

    // Legs
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(centerX - 15, centerY + 35);
    ctx.lineTo(centerX - 15, centerY + 60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 15, centerY + 35);
    ctx.lineTo(centerX + 15, centerY + 60);
    ctx.stroke();

    // Keel (for muscle attachment)
    ctx.fillStyle = 'rgba(139, 69, 19, 0.5)';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 35);
    ctx.lineTo(centerX, centerY + 35);
    ctx.lineTo(centerX + 10, centerY + 20);
    ctx.lineTo(centerX + 10, centerY - 20);
    ctx.fill();

    // Beak
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.moveTo(centerX - 60, centerY - 40);
    ctx.lineTo(centerX - 75, centerY - 45);
    ctx.lineTo(centerX - 60, centerY - 35);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Птах - Опорно-рухова система', centerX, 30);
}

function drawBirdRespiratory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lungs (fixed size, don't expand)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 15, centerY, 12, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 15, centerY, 12, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Air sacs
    if (params.airSacs > 0) {
        ctx.fillStyle = 'rgba(100, 200, 255, 0.6)';
        const sacSize = 8 * (params.airSacs / 100);
        // Multiple air sacs
        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2;
            const x = centerX + Math.cos(angle) * 40;
            const y = centerY + Math.sin(angle) * 30;
            ctx.beginPath();
            ctx.arc(x, y, sacSize, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Птах - Дихальна система', centerX, 30);
}

function drawBirdNervous(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const brainSize = params.brainSize / 100;

    // Body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(centerX - 40, centerY - 40, 20, 0, Math.PI * 2);
    ctx.fill();

    // Large brain
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(centerX - 40, centerY - 45, 18 * brainSize, 15 * brainSize, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cerebellum (coordination)
    ctx.fillStyle = '#FF91A4';
    ctx.beginPath();
    ctx.ellipse(centerX - 50, centerY - 40, 10 * (params.coordination / 100), 8 * (params.coordination / 100), 0, 0, Math.PI * 2);
    ctx.fill();

    // Large eyes
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(centerX - 50, centerY - 40, 8 * (params.vision / 100), 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Птах - Нервова система', centerX, 30);
}

function drawBirdDigestive(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Beak
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.moveTo(centerX - 60, centerY - 40);
    ctx.lineTo(centerX - 75, centerY - 45);
    ctx.lineTo(centerX - 60, centerY - 35);
    ctx.fill();

    // Crop
    if (params.cropSize > 0) {
        ctx.fillStyle = '#FFA500';
        ctx.beginPath();
        ctx.ellipse(centerX - 30, centerY - 20, 15 * (params.cropSize / 100), 12 * (params.cropSize / 100), 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Stomach
    ctx.fillStyle = '#FF8C00';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 18, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Intestine
    const intestineLen = params.intestineLength / 100;
    ctx.strokeStyle = '#FF6B00';
    ctx.lineWidth = 5;
    ctx.beginPath();
    let x = centerX + 18;
    let y = centerY;
    ctx.moveTo(x, y);
    for (let i = 0; i < 3 * intestineLen; i++) {
        x += 4;
        y += Math.sin(i * 0.4) * 2;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Птах - Травна система', centerX, 30);
}

function drawMammalSkeletal(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#D2B48C';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 70, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.ellipse(centerX - 60, centerY, 30, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = '#D2B48C';
    ctx.lineWidth = 12;
    // Front legs
    ctx.beginPath();
    ctx.moveTo(centerX - 30, centerY + 20);
    ctx.lineTo(centerX - 35, centerY + 50);
    ctx.lineTo(centerX - 40, centerY + 60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 30, centerY + 20);
    ctx.lineTo(centerX + 35, centerY + 50);
    ctx.lineTo(centerX + 40, centerY + 60);
    ctx.stroke();
    // Hind legs
    ctx.beginPath();
    ctx.moveTo(centerX - 10, centerY + 20);
    ctx.lineTo(centerX - 15, centerY + 50);
    ctx.lineTo(centerX - 20, centerY + 60);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 10, centerY + 20);
    ctx.lineTo(centerX + 15, centerY + 50);
    ctx.lineTo(centerX + 20, centerY + 60);
    ctx.stroke();

    // Spine
    ctx.strokeStyle = 'rgba(139, 69, 19, 0.6)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(centerX - 60, centerY);
    ctx.lineTo(centerX + 70, centerY);
    ctx.stroke();

    // Ears
    ctx.fillStyle = '#D2B48C';
    ctx.beginPath();
    ctx.ellipse(centerX - 70, centerY - 15, 8, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX - 50, centerY - 15, 8, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ссавець - Опорно-рухова система', centerX, 30);
}

function drawMammalRespiratory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#D2B48C';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 70, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lungs
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY, 25 * (params.lungCapacity / 100), 30 * (params.lungCapacity / 100), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX + 20, centerY, 25 * (params.lungCapacity / 100), 30 * (params.lungCapacity / 100), 0, 0, Math.PI * 2);
    ctx.fill();

    // Diaphragm
    if (params.diaphragmStrength > 0) {
        ctx.strokeStyle = '#FF8C8C';
        ctx.lineWidth = 4 * (params.diaphragmStrength / 100);
        ctx.beginPath();
        ctx.moveTo(centerX - 50, centerY + 15);
        ctx.quadraticCurveTo(centerX, centerY + 20, centerX + 50, centerY + 15);
        ctx.stroke();
    }

    // Trachea
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(centerX - 60, centerY - 30);
    ctx.lineTo(centerX - 20, centerY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX + 60, centerY - 30);
    ctx.lineTo(centerX + 20, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ссавець - Дихальна система', centerX, 30);
}

function drawMammalNervous(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const brainSize = params.brainSize / 100;

    // Body
    ctx.fillStyle = '#D2B48C';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 70, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.ellipse(centerX - 60, centerY, 30, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Large brain with cortex
    ctx.fillStyle = '#FFB6C1';
    ctx.beginPath();
    ctx.ellipse(centerX - 60, centerY - 5, 25 * brainSize, 20 * brainSize, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cortex (wrinkled surface)
    ctx.strokeStyle = '#FF91A4';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(centerX - 60 + (i - 2) * 5, centerY - 5, 20 * brainSize, 0, Math.PI);
        ctx.stroke();
    }

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ссавець - Нервова система', centerX, 30);
}

function drawMammalDigestive(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Body
    ctx.fillStyle = '#D2B48C';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 70, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.ellipse(centerX - 60, centerY, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stomach
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY, 25 * (params.stomachSize / 100), 20 * (params.stomachSize / 100), 0, 0, Math.PI * 2);
    ctx.fill();

    // Intestine (long)
    const intestineLen = params.intestineLength / 100;
    ctx.strokeStyle = '#FF8C00';
    ctx.lineWidth = 7;
    ctx.beginPath();
    let x = centerX + 10;
    let y = centerY;
    ctx.moveTo(x, y);
    for (let i = 0; i < 8 * intestineLen; i++) {
        x += 3;
        y += Math.sin(i * 0.2) * 2.5;
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Cecum (for herbivores)
    if (params.cecumSize > 0) {
        ctx.fillStyle = '#FF6B00';
        ctx.beginPath();
        ctx.ellipse(centerX + 20, centerY + 10, 12 * (params.cecumSize / 100), 8 * (params.cecumSize / 100), 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ссавець - Травна система', centerX, 30);
}

// Circulatory system drawing functions
function drawFishCirculatory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const heartRate = params.heartRate / 30; // Normalize

    // Body
    ctx.fillStyle = '#4A90E2';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 120, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heart (2 chambers)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 80, centerY, 15 * heartRate, 20 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();

    // Blood vessels
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 4 * (params.bloodFlow / 100);
    ctx.beginPath();
    ctx.moveTo(centerX - 65, centerY);
    ctx.lineTo(centerX - 40, centerY - 20);
    ctx.lineTo(centerX, centerY - 30);
    ctx.lineTo(centerX + 40, centerY - 20);
    ctx.lineTo(centerX + 60, centerY);
    ctx.stroke();

    // Return flow
    ctx.beginPath();
    ctx.moveTo(centerX + 60, centerY);
    ctx.lineTo(centerX + 40, centerY + 20);
    ctx.lineTo(centerX, centerY + 30);
    ctx.lineTo(centerX - 40, centerY + 20);
    ctx.lineTo(centerX - 65, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Риба - Кровоносна система', centerX, 30);
}

function drawFrogCirculatory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const heartRate = params.heartRate / 40;

    // Body
    ctx.fillStyle = '#50C878';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 60, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heart (3 chambers)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 30, centerY - 10, 18 * heartRate, 22 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX - 30, centerY + 10, 18 * heartRate, 22 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();

    // Blood vessels (two circuits)
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 5 * (params.bloodFlow / 100);
    // Pulmonary circuit
    ctx.beginPath();
    ctx.moveTo(centerX - 12, centerY - 10);
    ctx.lineTo(centerX, centerY - 30);
    ctx.lineTo(centerX + 30, centerY - 20);
    ctx.stroke();
    // Systemic circuit
    ctx.beginPath();
    ctx.moveTo(centerX - 12, centerY + 10);
    ctx.lineTo(centerX + 20, centerY);
    ctx.lineTo(centerX + 40, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Жаба - Кровоносна система', centerX, 30);
}

function drawLizardCirculatory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const heartRate = params.heartRate / 50;

    // Body
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 80, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heart (3 chambers with partial septum)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 50, centerY, 20 * heartRate, 25 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();

    // Blood vessels
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 5 * (params.bloodFlow / 100);
    ctx.beginPath();
    ctx.moveTo(centerX - 30, centerY);
    ctx.lineTo(centerX, centerY - 15);
    ctx.lineTo(centerX + 30, centerY);
    ctx.lineTo(centerX + 50, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ящірка - Кровоносна система', centerX, 30);
}

function drawBirdCirculatory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const heartRate = params.heartRate / 200; // Birds have high heart rate

    // Body
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heart (4 chambers - large and efficient)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY - 10, 22 * heartRate, 28 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX - 20, centerY + 10, 22 * heartRate, 28 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();

    // High-speed blood vessels
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 6 * (params.bloodFlow / 100);
    // Pulmonary circuit
    ctx.beginPath();
    ctx.moveTo(centerX - 2, centerY - 10);
    ctx.lineTo(centerX, centerY - 25);
    ctx.lineTo(centerX + 20, centerY - 15);
    ctx.stroke();
    // Systemic circuit (high flow)
    ctx.beginPath();
    ctx.moveTo(centerX - 2, centerY + 10);
    ctx.lineTo(centerX + 15, centerY);
    ctx.lineTo(centerX + 30, centerY);
    ctx.lineTo(centerX + 40, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Птах - Кровоносна система', centerX, 30);
}

function drawMammalCirculatory(ctx, params) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const heartRate = params.heartRate / 120;

    // Body
    ctx.fillStyle = '#D2B48C';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 70, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heart (4 chambers - efficient)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.ellipse(centerX - 40, centerY - 10, 25 * heartRate, 30 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(centerX - 40, centerY + 10, 25 * heartRate, 30 * heartRate, 0, 0, Math.PI * 2);
    ctx.fill();

    // Efficient blood vessels
    ctx.strokeStyle = '#FF8C8C';
    ctx.lineWidth = 6 * (params.bloodFlow / 100);
    // Pulmonary circuit
    ctx.beginPath();
    ctx.moveTo(centerX - 15, centerY - 10);
    ctx.lineTo(centerX - 10, centerY - 25);
    ctx.lineTo(centerX + 10, centerY - 20);
    ctx.stroke();
    // Systemic circuit
    ctx.beginPath();
    ctx.moveTo(centerX - 15, centerY + 10);
    ctx.lineTo(centerX + 10, centerY);
    ctx.lineTo(centerX + 30, centerY);
    ctx.lineTo(centerX + 50, centerY);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#2C3E50';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Ссавець - Кровоносна система', centerX, 30);
}

// Make canvas responsive
function resizeCanvas() {
    const container = canvas.parentElement;
    const maxWidth = Math.min(container.clientWidth - 40, 800);
    const aspectRatio = 800 / 500;
    
    const displayWidth = maxWidth;
    const displayHeight = maxWidth / aspectRatio;
    
    // Set display size (CSS scaling - canvas internal size stays 800x500)
    canvas.style.width = displayWidth + 'px';
    canvas.style.height = displayHeight + 'px';
    
    if (currentAnimal && currentSystem) {
        updateVisualization();
    }
}

window.addEventListener('resize', resizeCanvas);

// Initialize on load
init();
resizeCanvas();

