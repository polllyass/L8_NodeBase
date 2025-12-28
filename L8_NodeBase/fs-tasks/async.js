const fs = require('fs').promises;
const path = require('path');

async function writeFileAsync(filePath, content) {
    try {
        await fs.writeFile(filePath, content, 'utf8');
        console.log(`Файл ${filePath} записан`);
        return true;
    } catch (error) {
        console.error(`Ошибка записи в ${filePath}:`, error.message);
        return false;
    }
}
async function readFileAsync(filePath) {
    try {
        const content = await fs.readFile(filePath, 'utf8');
        console.log(`Файл ${filePath} прочитан`);
        return content;
    } catch (error) {
        console.error(`Ошибка чтения ${filePath}:`, error.message);
        return null;
    }
}

async function updateFileAsync(filePath, newContent) {
    try {
        await fs.writeFile(filePath, newContent, 'utf8');
        console.log(`Файл ${filePath} обновлен`);
        return true;
    } catch (error) {
        console.error(`Ошибка обновления ${filePath}:`, error.message);
        return false;
    }
}

async function clearFileAsync(filePath) {
    try {
        await fs.writeFile(filePath, '', 'utf8');
        console.log(`Файл ${filePath} очищен`);
        return true;
    } catch (error) {
        console.error(`Ошибка очистки ${filePath}:`, error.message);
        return false;
    }
}

async function removeNoiseAsync(filePath) {
    try {
        let content = await fs.readFile(filePath, 'utf8');
       
        content = content.replace(/\d/g, '').toLowerCase();
        await fs.writeFile(filePath, content, 'utf8');
        console.log(`Шум удален из ${filePath}`);
        return content;
    } catch (error) {
        console.error(`Ошибка удаления шума из ${filePath}:`, error.message);
        return null;
    }
}


async function copyFileAsync(sourcePath, destPath) {
    try {
        const content = await fs.readFile(sourcePath, 'utf8');
        await fs.writeFile(destPath, content, 'utf8');
        console.log(`Файл скопирован из ${sourcePath} в ${destPath}`);
        return true;
    } catch (error) {
        console.error(`Ошибка копирования:`, error.message);
        return false;
    }
}


async function createDirectoryAsync(dirPath) {
    try {
        await fs.access(dirPath).catch(() => fs.mkdir(dirPath, { recursive: true }));
        console.log(`Папка создана/существует: ${dirPath}`);
        return true;
    } catch (error) {
        console.error(`Ошибка создания папки ${dirPath}:`, error.message);
        return false;
    }
}

async function removeDirectoryAsync(dirPath) {
    try {
        await fs.rm(dirPath, { recursive: true, force: true });
        console.log(`Папка удалена: ${dirPath}`);
        return true;
    } catch (error) {
        console.error(`Ошибка удаления папки ${dirPath}:`, error.message);
        return false;
    }
}

async function listAllFilesAsync(rootPath = __dirname) {
    const ignoreDirs = ['node_modules', '.git', '.vscode'];
    const ignoreFiles = ['.env', '.gitignore'];
    
    async function scanDir(currentPath) {
        const files = [];
        
        try {
            const items = await fs.readdir(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = await fs.stat(fullPath);
                
                if (stat.isDirectory()) {
                    if (!ignoreDirs.includes(item)) {
                        const subFiles = await scanDir(fullPath);
                        files.push(...subFiles);
                    }
                } else {
                    if (!ignoreFiles.includes(item)) {
                        files.push(fullPath);
                    }
                }
            }
        } catch (error) {
            console.error(`Ошибка сканирования ${currentPath}:`, error.message);
        }
        
        return files;
    }
    
    const allFiles = await scanDir(rootPath);

    allFiles.forEach((file, index) => {
        console.log(`${index + 1}. ${file}`);
    });
    
    return allFiles;
}


async function cleanProjectAsync(rootPath = __dirname) {
     return false;
}


async function testAsyncFunctions() {

    

    const testDir = path.join(__dirname, 'test-async');
    await createDirectoryAsync(testDir);
    

    const testFile = path.join(testDir, 'test-async.txt');
    

    await writeFileAsync(testFile, 'Async Hello World 123 ABC');
    

    const content = await readFileAsync(testFile);
    console.log('Прочитано:', content);
    

    await updateFileAsync(testFile, 'Новое асинхронное содержимое 456 DEF');
    
   
    await removeNoiseAsync(testFile);
    const cleanedContent = await readFileAsync(testFile);
    console.log('После удаления шума:', cleanedContent);
    

    const copyFile = path.join(testDir, 'copy-async.txt');
    await copyFileAsync(testFile, copyFile);
    

    await listAllFilesAsync(__dirname);

    await clearFileAsync(testFile);
    await clearFileAsync(copyFile);

}


module.exports = {
    writeFileAsync,
    readFileAsync,
    updateFileAsync,
    clearFileAsync,
    removeNoiseAsync,
    copyFileAsync,
    createDirectoryAsync,
    removeDirectoryAsync,
    listAllFilesAsync,
    cleanProjectAsync,
    testAsyncFunctions
};

if (require.main === module) {
    testAsyncFunctions();
}