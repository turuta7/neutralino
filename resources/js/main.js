function onWindowClose() {
    Neutralino.app.exit();
}

// Основные функции
async function init() {

        console.log('Инициализация приложения...');
    Neutralino.events.on("windowClose", onWindowClose);

    console.log('NL_PATH:', NL_PATH);
    console.log('NL_OS:', NL_OS);
    
    // Правильное получение текущей директории
    try {
        const pwdResult = await Neutralino.os.execCommand('pwd');
        console.log('Текущий рабочий каталог:', pwdResult.stdOut);
    } catch (error) {
        console.log('Ошибка получения директории:', error);
    }
    
    updateSystemInfo();
    await checkNodeAvailability();
    addCustomButtons();
    await debugExtensions();
}

// Проверка доступности Node.js
async function checkNodeAvailability() {
    try {
        const result = await Neutralino.os.execCommand('node --version');
        if (result.exitCode === 0) {
            document.getElementById('node-status').textContent = 
                `Node.js доступен: ${result.stdOut.trim()}`;
            document.getElementById('node-status').style.color = 'green';
            document.getElementById('node-version').textContent = 
                `Версия Node.js: ${result.stdOut.trim()}`;
        } else {
            document.getElementById('node-status').textContent = 
                `Node.js: Ошибка (код: ${result.exitCode})`;
            document.getElementById('node-status').style.color = 'red';
        }
    } catch (error) {
        document.getElementById('node-status').textContent = 
            `Node.js: Ошибка - ${error.message}`;
        document.getElementById('node-status').style.color = 'red';
    }
}

// Обновление информации о системе
function updateSystemInfo() {
    try {
        document.getElementById('info').innerHTML = `
            <div>
                <strong>Приложение:</strong> Neutralino + Node.js<br>
                <strong>Режим:</strong> ${NL_MODE}<br>
                <strong>Платформа:</strong> ${NL_OS}<br>
                <strong>Версия Chrome:</strong> ${NL_VERSION}
            </div>
        `;
    } catch (error) {
        console.error('Ошибка получения информации о системе:', error);
    }
}

// Добавление кнопок
function addCustomButtons() {
    const buttonContainer = document.querySelector('.button').parentNode;
    
    // Кнопка проверки Node.js
    const testButton = document.createElement('button');
    testButton.className = 'button';
    testButton.textContent = 'Проверить Node.js';
    testButton.onclick = testNodeIntegration;
    buttonContainer.appendChild(testButton);
    
    // Кнопка запуска скрипта
    const scriptButton = document.createElement('button');
    scriptButton.className = 'button';
    scriptButton.textContent = 'Запуск Node.js скрипта';
    scriptButton.onclick = runCustomNodeScript;
    buttonContainer.appendChild(scriptButton);
}

// Отладочная информация о расширениях
async function debugExtensions() {
    try {
        console.log('Отладочная информация о расширениях...');
        
        const extensions = await Neutralino.extensions.getStats();
        console.log('Все расширения:', JSON.stringify(extensions, null, 2));
        
        // Проверяем существование файла расширения
        try {
            const checkFile = await Neutralino.os.execCommand(`ls -la ./extensions/nodejs/main.js`);
            console.log('Файл расширения существует:', checkFile.exitCode === 0);
            console.log('Информация о файле:', checkFile.stdOut);
        } catch (error) {
            console.log('Файл расширения не найден:', error);
        }
        
    } catch (error) {
        console.error('Ошибка отладки расширений:', error);
    }
}

// Тестирование интеграции с Node.js
async function testNodeIntegration() {
    try {
        document.getElementById('node-output').innerHTML = 'Тестирование Node.js...';
        
        const script = `
            console.log('Тест Node.js запущен!');
            console.log('Версия Node.js:', process.version);
            console.log('Платформа:', process.platform);
            console.log('Архитектура:', process.arch);
            console.log('Текущая директория:', process.cwd());
        `;
        
        const result = await Neutralino.os.execCommand(`node -e "${script.replace(/\n/g, '; ')}"`);
        
        document.getElementById('node-output').innerHTML = 
            `<strong>Результат выполнения скрипта:</strong><br>
            <pre>${result.stdOut || 'Нет вывода'}</pre>
            ${result.stdErr ? `<strong>Ошибки:</strong><br><pre>${result.stdErr}</pre>` : ''}
            Код выхода: ${result.exitCode}`;
            
    } catch (error) {
        document.getElementById('node-output').innerHTML = 
            `<strong>Ошибка выполнения скрипта:</strong><br>${error}`;
    }
}

// Запуск Node.js команды
async function runNodeCommand() {
    try {
        document.getElementById('node-output').innerHTML = 'Выполнение команды...';
        
        const result = await Neutralino.os.execCommand('node --version');
        
        document.getElementById('node-output').innerHTML = 
            `<strong>Результат команды node --version:</strong><br>
            Вывод: ${result.stdOut}<br>
            Ошибки: ${result.stdErr}<br>
            Код выхода: ${result.exitCode}`;
            
    } catch (error) {
        document.getElementById('node-output').innerHTML = 
            `<strong>Ошибка выполнения команды:</strong><br>${error}`;
    }
}

// Запуск кастомного Node.js скрипта
async function runCustomNodeScript() {
    try {
        document.getElementById('node-output').innerHTML = 'Запуск скрипта...';
        
        const script = `
            console.log('Скрипт запущен!');
            console.log('Версия Node.js:', process.version);
            console.log('Платформа:', process.platform);
            console.log('Архитектура:', process.arch);
            console.log('Текущая директория:', process.cwd());
            
            // Демонстрационная функция
            function calculate() {
                return Math.random() * 100;
            }
            
            console.log('Результат вычисления:', calculate());
        `;
        
        const result = await Neutralino.os.execCommand(`node -e "${script.replace(/\n/g, '; ')}"`);
        
        document.getElementById('node-output').innerHTML = 
            `<strong>Результат выполнения скрипта:</strong><br>
            <pre>${result.stdOut || 'Нет вывода'}</pre>
            ${result.stdErr ? `<strong>Ошибки:</strong><br><pre>${result.stdErr}</pre>` : ''}
            Код выхода: ${result.exitCode}`;
            
    } catch (error) {
        document.getElementById('node-output').innerHTML = 
            `<strong>Ошибка выполнения скрипта:</strong><br>${error}`;
    }
}

// Открытие документации
function openDocs() {
    Neutralino.os.open("https://neutralino.js.org/docs");
}

// Открытие видеоурока
function openTutorial() {
    Neutralino.os.open("https://www.youtube.com/watch?v=txa5zBcHLZY");
}

// Инициализация при загрузке
Neutralino.init();
Neutralino.events.on("ready", init);