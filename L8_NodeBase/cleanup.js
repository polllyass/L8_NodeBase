const fs = require('fs').promises;
console.log('Группа: Т-392\n');

async function cleanup() {
    console.log('Удаляю тестовые папки:');
    
    const folders = ['users', 'test-sync', 'test-async', 'test-fs-module'];
    
    for (const folder of folders) {
        try {
            await fs.rm(folder, { recursive: true, force: true });
            console.log(`   ${folder}/`);
        } catch {
        }
    }
    
    console.log('\nУдаляю тестовые файлы:');
    
    const files = ['test-sync.txt', 'test-async.txt', 'test-compare.txt'];
    
    for (const file of files) {
        try {
            await fs.unlink(file);
            console.log(`${file}`);
        } catch {

        }
    }
    
}

cleanup().catch(error => {
    console.error('Ошибка очистки:', error.message);
});