
console.log('Группа: Т-392');
console.log('Студент: Полина Ярошевич\n');

const fs = require('fs');
const path = require('path');


const requiredFiles = [
    '.env',
    'package.json',
    'os/index.js',
    'bcrypt-demo.js',
    'fs-tasks/sync.js',
    'fs-tasks/async.js',
    'custom-modules/sortModule.js',
    'custom-modules/fetchModule.js',
    'custom-modules/fsModule.js'
];


let filesOk = 0;
requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log( file);
        filesOk++;
    } else {
        console.log( file + ' - ОТСУТСТВУЕТ');
    }
});

const usersDir = path.join(__dirname, 'users');
try {
    fs.mkdirSync(usersDir, { recursive: true });
    console.log('  Папка users создана');
} catch (e) {
    console.log('  Папка users уже существует');
}

const testFiles = ['names.txt', 'emails.txt'];
testFiles.forEach(file => {
    const filePath = path.join(usersDir, file);
    try {
        fs.writeFileSync(filePath, 'Тестовые данные для ' + file, 'utf8');
        console.log( + file + ' создан');
    } catch (e) {
        console.log('  Ошибка создания ' + file);
    }
});


console.log('Файлов проверено: ' + requiredFiles.length);
console.log('Файлов найдено: ' + filesOk);

if (filesOk === requiredFiles.length) {
    console.log('ВСЕ ФАЙЛЫ ПРИСУТСТВУЮТ');
} else {
    console.log('⚠️  Отсутствуют: ' + (requiredFiles.length - filesOk) + ' файлов');
}