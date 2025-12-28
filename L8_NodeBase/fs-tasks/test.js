
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');
console.log('1. ЗАПИСЬ 1000 СТРОК:');
console.time('Синхронная запись');
for (let i = 0; i < 1000; i++) {
    fs.writeFileSync(`test-sync-${i}.txt`, `Строка ${i}`, 'utf8');
}
console.timeEnd('Синхронная запись');

console.time('Асинхронная запись');
const promises = [];
for (let i = 0; i < 1000; i++) {
    promises.push(fsPromises.writeFile(`test-async-${i}.txt`, `Строка ${i}`, 'utf8'));
}
Promise.all(promises).then(() => {
    console.timeEnd('Асинхронная запись');
    cleanup();
});

function cleanup() {
    for (let i = 0; i < 1000; i++) {
        try {
            fs.unlinkSync(`test-sync-${i}.txt`);
            fs.unlinkSync(`test-async-${i}.txt`);
        } catch (e) {}
    }
    console.log('\nТестовые файлы удалены');
}