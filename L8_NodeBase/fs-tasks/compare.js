
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');




function syncWrite(filePath, content) {
    fsSync.writeFileSync(filePath, content, 'utf8');
}

function syncRead(filePath) {
    return fsSync.readFileSync(filePath, 'utf8');
}

async function asyncWrite(filePath, content) {
    await fs.writeFile(filePath, content, 'utf8');
}

async function asyncRead(filePath) {
    return await fs.readFile(filePath, 'utf8');
}

async function comparePerformance() {
    const testFile = path.join(__dirname, 'test-sync.txt');
    const testFileAsync = path.join(__dirname, 'test-async.txt');
    const content = 'Test content 123 ABC for comparison\n'.repeat(100);
    
    console.log('1. ТЕСТ ЗАПИСИ ФАЙЛА:');
    

    console.time('Синхронная запись');
    syncWrite(testFile, content);
    console.timeEnd('Синхронная запись');

    console.time('Асинхронная запись');
    await asyncWrite(testFileAsync, content);
    console.timeEnd('Асинхронная запись');
    
    console.log('\n2. ТЕСТ ЧТЕНИЯ ФАЙЛА:');
    

    console.time('Синхронное чтение');
    const syncContent = syncRead(testFile);
    console.timeEnd('Синхронное чтение');

    console.time('Асинхронное чтение');
    const asyncContent = await asyncRead(testFileAsync);
    console.timeEnd('Асинхронное чтение');
    
    console.log('\n3. ТЕСТ ОБРАБОТКИ (удаление цифр, lower case):');
    

    console.time('Синхронная обработка');
    const processedSync = syncContent.replace(/\d/g, '').toLowerCase();
    fsSync.writeFileSync(testFile, processedSync);
    console.timeEnd('Синхронная обработка');
    
 
    console.time('Асинхронная обработка');
    const processedAsync = asyncContent.replace(/\d/g, '').toLowerCase();
    await fs.writeFile(testFileAsync, processedAsync);
    console.timeEnd('Асинхронная обработка');

    fsSync.unlinkSync(testFile);
    await fs.unlink(testFileAsync);
    

    console.log('• Синхронные операции блокируют основной поток');
    console.log('• Асинхронные операции не блокируют поток');
    console.log('• Для I/O операций асинхронный подход эффективнее');
    console.log('• Синхронный код проще для чтения');
    console.log('• Асинхронный код лучше для производительности');
}


comparePerformance().catch(console.error);