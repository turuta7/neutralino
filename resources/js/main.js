function onWindowClose() {
    if (Neutralino.app && Neutralino.app.exit) {
        Neutralino.app.exit();
    }
}

// Главная функция инициализации
async function initializeApp() {
    try {
        // Инициализируем Neutralino
        await Neutralino.init();
        
        // Регистрируем обработчики событий
        Neutralino.events.on("windowClose", onWindowClose);
        
        console.log('Neutralino успешно инициализирован');
        
        // Показываем базовую информацию
        showBasicInfo();
        
        // Запускаем сервер
        simulateServerReady();
        
    } catch (error) {
        console.error('Ошибка инициализации Neutralino:', error);
        document.getElementById('extension-status').innerText = 'Ошибка инициализации';
        document.getElementById('extension-status').style.borderLeftColor = '#dc3545';
    }
}

// Функция для отображения базовой информации
function showBasicInfo() {
    try {
        // Простая информация без вызова методов API
        const info = {
            platform: navigator.platform,
            userAgent: navigator.userAgent,
            time: new Date().toLocaleString('ru-RU')
        };
        
        console.log('Информация о среде:', info);
        
    } catch (error) {
        console.log('Не удалось получить информацию:', error);
    }
}

// Функция для обработки запросов
function handleServerRequest(action, message = '') {
    console.log('Обработка запроса:', action, message);
    
    // Показываем статус обработки
    document.getElementById('extension-status').innerText = `Обработка: ${action}...`;
    document.getElementById('extension-status').style.borderLeftColor = '#ffc107';
    
    // Имитация задержки сервера
    const delay = 500 + Math.random() * 1000;
    
    setTimeout(() => {
        let response;

        switch(action) {
            case 'ping':
                response = {
                    status: 'success',
                    action: action,
                    message: 'pong',
                    serverTime: new Date().toISOString(),
                    processingTime: delay + 'ms',
                    received: new Date().toLocaleString('ru-RU')
                };
                break;
                
            case 'echo':
                response = {
                    status: 'success',
                    action: action,
                    originalMessage: message || '',
                    echoedMessage: message ? `Эхо: ${message}` : 'Сообщение не получено',
                    serverTime: new Date().toISOString(),
                    processingTime: delay + 'ms',
                    received: new Date().toLocaleString('ru-RU')
                };
                break;
                
            case 'time':
                response = {
                    status: 'success',
                    action: action,
                    serverTime: new Date().toISOString(),
                    serverTimeFormatted: new Date().toLocaleString('ru-RU'),
                    processingTime: delay + 'ms',
                    received: new Date().toLocaleString('ru-RU')
                };
                break;
                
            default:
                response = { 
                    status: 'error', 
                    action: action,
                    message: 'Неизвестное действие',
                    serverTime: new Date().toISOString(),
                    received: new Date().toLocaleString('ru-RU')
                };
        }

        // Обновляем UI
        document.getElementById('output').innerText = JSON.stringify(response, null, 2);
        document.getElementById('extension-status').innerText = `✅ ${action} обработан`;
        document.getElementById('extension-status').style.borderLeftColor = '#28a745';

    }, delay);
}

// Имитация готовности сервера
function simulateServerReady() {
    setTimeout(() => {
        document.getElementById('extension-status').innerText = '🚀 Сервер готов к работе';
        document.getElementById('extension-status').style.borderLeftColor = '#28a745';
        console.log('Сервер готов к работе');
    }, 1000);
}

// Функции для кнопок
window.sendPing = () => handleServerRequest('ping');
window.sendEcho = () => {
    const message = prompt('Введите сообщение для эхо:', 'Привет от клиента!');
    if (message !== null) {
        handleServerRequest('echo', message);
    }
};
window.getServerTime = () => handleServerRequest('time');
window.clearOutput = () => {
    document.getElementById('output').innerText = 'Вывод очищен...';
    document.getElementById('extension-status').innerText = 'Готов к работе';
    document.getElementById('extension-status').style.borderLeftColor = '#007acc';
};

// Запускаем инициализацию при полной загрузке DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}