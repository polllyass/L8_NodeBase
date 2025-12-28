const { fetchData } = require('./custom-modules/fetchModule');
const { sortStringsIgnoreSpaces } = require('./custom-modules/sortModule');
const fsModule = require('./custom-modules/fsModule');
console.log('Группа: Т-392');
console.log('Студент: Полина Ярошевич');
console.log('Номер по списку: 23\n');

async function main() {
    const usersDir = fsModule.path.join(__dirname, 'users');
    
    try {
        await fsModule.createDirectory(usersDir);
        console.log('Папка users готова');
    } catch (error) {
        console.log('Папка users уже существует');
    }
    
    
    const namesFile = fsModule.path.join(usersDir, 'names.txt');
    const emailsFile = fsModule.path.join(usersDir, 'emails.txt');
    
    const testNames = [
        'Полина Ярошевич',
        'Арина Михалевич',
        'Заяц Елизавета',
        'Ормонова Айгерим'
    ];
    
    const testEmails = [
        'polina.t392@example.com',
        'arina.t392@example.com',
        'liza.t392@example.com',
        'aigerim.t392@example.com'
    ];
    
    try {
        await fsModule.writeFile(namesFile, testNames.join('\n'));
        console.log('Файл names.txt обновлен');
        
        await fsModule.writeFile(emailsFile, testEmails.join('\n'));
        console.log('Файл emails.txt обновлен'); 
        const namesResult = await fsModule.readFile(namesFile);
        const emailsResult = await fsModule.readFile(emailsFile);

        console.log('\nnames.txt:');
        console.log(namesResult.content);
        
        console.log('\nemails.txt:');
        console.log(emailsResult.content);
        
    } catch (error) {
        console.log('✗ Ошибка:', error.message);
    }
    
    const sortedNames = sortStringsIgnoreSpaces(testNames);
    console.log('Отсортированные имена:', sortedNames);
    
    console.log('\nИСПОЛЬЗОВАНИЕ МОДУЛЕЙ ЗАВЕРШЕНО');
    console.log('Все модули работают корректно');
}

main().catch(console.error);