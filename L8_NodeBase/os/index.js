
const os = require('os');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
function getOSInfo() {
    const info = {
        platform: os.platform(),
        arch: os.arch(),
        release: os.release(),
        hostname: os.hostname(),
        homedir: os.homedir(),
        totalmem: `${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`,
        freemem: `${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`,
        uptime: `${Math.floor(os.uptime() / 3600)}ч ${Math.floor((os.uptime() % 3600) / 60)}м`,
        cpus: os.cpus().length
    };
    console.log('Платформа:', info.platform);
    console.log('Архитектура:', info.arch);
    console.log('Версия ОС:', info.release);
    console.log('Имя компьютера:', info.hostname);
    console.log('Домашняя директория:', info.homedir);
    console.log('Общая память:', info.totalmem);
    console.log('Свободная память:', info.freemem);
    console.log('Время работы системы:', info.uptime);
    console.log('Количество ядер CPU:', info.cpus);
    const networks = os.networkInterfaces();
    Object.keys(networks).forEach(interfaceName => {
        console.log(`\n${interfaceName}:`);
        networks[interfaceName].forEach(iface => {
            console.log(`  Семейство: ${iface.family}, Адрес: ${iface.address}, Внутренний: ${iface.internal}`);
        });
    });
}
function checkMemoryOver4GB() {
    const freeMemoryGB = os.freemem() / (1024 ** 3);
    console.log(`Свободная память: ${freeMemoryGB.toFixed(2)} GB`);
    
    if (freeMemoryGB > 4) {
        console.log('Свободной памяти БОЛЬШЕ 4 GB');
        return true;
    } else {
        console.log('Свободной памяти МЕНЬШЕ 4 GB');
        return false;
    }
}
function checkAccessMode() {
    const mode = process.env.MODE || 'user';
    console.log(`Режим из .env: ${mode}`);
    
    if (mode === 'admin' || mode === 'ADMIN') {
        console.log('Доступ РАЗРЕШЕН (режим admin)');
        return true;
    } else {
        console.log('Доступ ЗАПРЕЩЕН (режим не admin)');
        return false;
    }
}

function main() {
   
    const hasAccess = checkAccessMode();
    
    if (hasAccess) {
        getOSInfo();
    } else {
        console.log('\nИнформация о системе скрыта из-за недостаточных прав доступа.');
    }
    
    checkMemoryOver4GB();
    
  
}

if (require.main === module) {
    main();
}


module.exports = {
    getOSInfo,
    checkMemoryOver4GB,
    checkAccessMode,
    main
};