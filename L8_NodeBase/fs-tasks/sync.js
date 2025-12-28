
const fs = require('fs');
const path = require('path');

function writeFileSync(filePath, content) {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Файл ${filePath} записан`);
        return true;
    } catch (error) {
        console.error(`Ошибка записи в ${filePath}:`, error.message);
        return false;
    }
}

function readFileSync(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`Файл ${filePath} прочитан`);
        return content;
    } catch (error) {
        console.error(`Ошибка чтения ${filePath}:`, error.message);
        return null;
    }
}

function updateFileSync(filePath, newContent) {
    try {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Файл ${filePath} обновлен`);
        return true;
    } catch (error) {
        console.error(`Ошибка обновления ${filePath}:`, error.message);
        return false;
    }
}

function clearFileSync(filePath) {
    try {
        fs.writeFileSync(filePath, '', 'utf8');
        console.log(`Файл ${filePath} очищен`);
        return true;
    } catch (error) {
        console.error(`Ошибка очистки ${filePath}:`, error.message);
        return false;
    }
}

function removeNoiseSync(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');

        content = content.replace(/\d/g, '').toLowerCase();
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Шум удален из ${filePath}`);
        return content;
    } catch (error) {
        console.error(`Ошибка удаления шума из ${filePath}:`, error.message);
        return null;
    }
}

function copyFileSync(sourcePath, destPath) {
    try {
        const content = fs.readFileSync(sourcePath, 'utf8');
        fs.writeFileSync(destPath, content, 'utf8');
        console.log(`Файл скопирован из ${sourcePath} в ${destPath}`);
        return true;
    } catch (error) {
        console.error(`Ошибка копирования:`, error.message);
        return false;
    }
}

function createDirectorySync(dirPath) {
    try {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`Папка создана: ${dirPath}`);
            return true;
        } else {
            console.log(`Папка уже существует: ${dirPath}`);
            return false;
        }
    } catch (error) {
        console.error(`Ошибка создания папки ${dirPath}:`, error.message);
        return false;
    }
}

function removeDirectorySync(dirPath) {
    try {
        if (fs.existsSync(dirPath)) {
            fs.rmdirSync(dirPath, { recursive: true });
            console.log(`Папка удалена: ${dirPath}`);
            return true;
        } else {
            console.log(`Папка не существует: ${dirPath}`);
            return false;
        }
    } catch (error) {
        console.error(`Ошибка удаления папки ${dirPath}:`, error.message);
        return false;
    }
}

function listAllFilesSync(rootPath = __dirname) {
    const ignoreDirs = ['node_modules', '.git', '.vscode'];
    const ignoreFiles = ['.env', '.gitignore'];
    
    function scanDir(currentPath) {
        const files = [];
        
        try {
            const items = fs.readdirSync(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    if (!ignoreDirs.includes(item)) {
                        files.push(...scanDir(fullPath));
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
    
    const allFiles = scanDir(rootPath);
    allFiles.forEach((file, index) => {
        console.log(`${index + 1}. ${file}`);
    });
    
    return allFiles;
}


function cleanProjectSync(rootPath = __dirname) {

    return false;

}


function testSyncFunctions() {

    

    const testDir = path.join(__dirname, 'test-sync');
    createDirectorySync(testDir);
    

    const testFile = path.join(testDir, 'test.txt');
    

    writeFileSync(testFile, 'Hello World 123 ABC');
    

    const content = readFileSync(testFile);
    console.log('Прочитано:', content);
    

    updateFileSync(testFile, 'Новое содержимое 456 DEF');
    

    removeNoiseSync(testFile);
    console.log('После удаления шума:', readFileSync(testFile));

    const copyFile = path.join(testDir, 'copy.txt');
    copyFileSync(testFile, copyFile);
    
 
    listAllFilesSync(__dirname);
    

    clearFileSync(testFile);
    clearFileSync(copyFile);
    
}


module.exports = {
    writeFileSync,
    readFileSync,
    updateFileSync,
    clearFileSync,
    removeNoiseSync,
    copyFileSync,
    createDirectorySync,
    removeDirectorySync,
    listAllFilesSync,
    cleanProjectSync,
    testSyncFunctions
};


if (require.main === module) {
    testSyncFunctions();
}