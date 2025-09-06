console.log('=== Node.js расширение запущено ===');
console.log('Версия Node.js:', process.version);
console.log('Аргументы:', process.argv);
console.log('Текущая директория:', process.cwd());

// Проверяем доступность process.send
console.log('process.send доступен:', typeof process.send === 'function');

// Простая функция для обработки данных
function processData(data) {
    console.log('Обработка данных:', data);
    return {
        processed: true,
        timestamp: new Date().toISOString(),
        originalData: data,
        message: 'Обработано Node.js',
        nodeVersion: process.version
    };
}

// Обработка сообщений от Neutralino
if (typeof process.send === 'function') {
    console.log('Режим дочернего процесса - ожидаем сообщения...');
    
    process.on('message', (message) => {
        try {
            console.log('Получено сообщение от Neutralino:', message);
            
            // Просто отвечаем на любое сообщение
            process.send(JSON.stringify({
                status: 'success',
                message: 'Сообщение получено в Node.js',
                received: message,
                nodeVersion: process.version,
                timestamp: new Date().toISOString()
            }));
            
        } catch (error) {
            console.error('Ошибка обработки сообщения:', error);
            process.send(JSON.stringify({ 
                status: 'error',
                error: error.message,
                timestamp: new Date().toISOString()
            }));
        }
    });
    
    // Отправляем сообщение о готовности
    setTimeout(() => {
        console.log('Отправляем сообщение о готовности...');
        process.send(JSON.stringify({
            event: 'ready',
            data: {
                nodeVersion: process.version,
                message: 'Node.js расширение готово к работе',
                pid: process.pid,
                timestamp: new Date().toISOString()
            }
        }));
    }, 1000);
    
} else {
    console.log('Режим обычного Node.js скрипта (не дочерний процесс)');
    console.log('Для работы с Neutralino скрипт должен запускаться как дочерний процесс');
}

// Обработка завершения
process.on('exit', (code) => {
    console.log('Node.js расширение завершено с кодом:', code);
});

process.on('SIGINT', () => {
    console.log('Получен SIGINT, завершаемся...');
    process.exit(0);
});

module.exports = { processData };