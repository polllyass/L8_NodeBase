const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');

async function writeFile(filePath, content) {
    try {
        const dir = path.dirname(filePath);
        await fs.mkdir(dir, { recursive: true });
        
        await fs.writeFile(filePath, content, 'utf8');
        return { success: true, message: 'Файл записан: ' + filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function readFile(filePath) {
    try {
        const content = await fs.readFile(filePath, 'utf8');
        return { success: true, content: content, message: 'Файл прочитан: ' + filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function createDirectory(dirPath, recursive = true) {
    try {
        await fs.mkdir(dirPath, { recursive: recursive });
        return { success: true, message: 'Директория создана: ' + dirPath };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function deleteFile(filePath) {
    try {
        await fs.unlink(filePath);
        return { success: true, message: 'Файл удален: ' + filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function copyFile(source, destination) {
    try {
        await fs.copyFile(source, destination);
        return { success: true, message: 'Файл скопирован: ' + source + ' -> ' + destination };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

function writeFileSync(filePath, content) {
    try {
        const dir = path.dirname(filePath);
        if (!fsSync.existsSync(dir)) {
            fsSync.mkdirSync(dir, { recursive: true });
        }
        
        fsSync.writeFileSync(filePath, content, 'utf8');
        return { success: true, message: 'Файл записан (синхронно): ' + filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

function readFileSync(filePath) {
    try {
        const content = fsSync.readFileSync(filePath, 'utf8');
        return { success: true, content: content, message: 'Файл прочитан (синхронно): ' + filePath };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

function listFilesSync(dirPath) {
    try {
        const files = fsSync.readdirSync(dirPath);
        const result = [];
        
        for (const file of files) {
            const fullPath = path.join(dirPath, file);
            const stat = fsSync.statSync(fullPath);
            
            result.push({
                name: file,
                path: fullPath,
                isDirectory: stat.isDirectory(),
                size: stat.size,
                modified: stat.mtime
            });
        }
        
        return { success: true, files: result };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

async function listFilesAsync(dirPath) {
    try {
        const files = await fs.readdir(dirPath);
        const result = [];
        
        for (const file of files) {
            const fullPath = path.join(dirPath, file);
            const stat = await fs.stat(fullPath);
            
            result.push({
                name: file,
                path: fullPath,
                isDirectory: stat.isDirectory(),
                size: stat.size,
                modified: stat.mtime
            });
        }
        
        return { success: true, files: result };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

module.exports = {
    writeFile,
    readFile,
    createDirectory,
    deleteFile,
    copyFile,
    writeFileSync,
    readFileSync,
    listFilesSync,
    listFilesAsync,
    path: path
};

if (require.main === module) {

    
    async function test() {
        const testDir = './test-fs-module';
        
        console.log('1. Создание директории:');
        const createResult = await createDirectory(testDir);
        console.log(createResult);
        
        console.log('2. Запись файла:');
        const writeResult = await writeFile(testDir + '/test.txt', 'Тестовое содержимое');
        console.log(writeResult);
        
        console.log('3. Чтение файла:');
        const readResult = await readFile(testDir + '/test.txt');
        console.log(readResult);
        
        console.log('4. Список файлов (асинхронно):');
        const listResult = await listFilesAsync(testDir);
        console.log(listResult);
        
        console.log('5. Удаление файла:');
        const deleteResult = await deleteFile(testDir + '/test.txt');
        console.log(deleteResult);
        
        console.log('6. Удаление директории:');
        await fs.rm(testDir, { recursive: true, force: true });
        console.log('Директория удалена');
    }
    
    test().catch(console.error);
}