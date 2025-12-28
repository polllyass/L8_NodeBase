function sortStringsIgnoreSpaces(stringsArray) {
    if (!Array.isArray(stringsArray)) {
        throw new Error('Входной параметр должен быть массивом');
    }
    
    return [...stringsArray].sort((a, b) => {
        const aWithoutSpaces = a.replace(/\s+/g, '');
        const bWithoutSpaces = b.replace(/\s+/g, '');
        return aWithoutSpaces.localeCompare(bWithoutSpaces, 'ru', { sensitivity: 'base' });
    });
}

function sortByLength(stringsArray) {
    return [...stringsArray].sort((a, b) => {
        const aLength = a.replace(/\s+/g, '').length;
        const bLength = b.replace(/\s+/g, '').length;
        return aLength - bLength;
    });
}

function sortReverse(stringsArray) {
    return [...stringsArray].sort((a, b) => {
        const aClean = a.replace(/\s+/g, '');
        const bClean = b.replace(/\s+/g, '');
        return bClean.localeCompare(aClean, 'ru', { sensitivity: 'base' });
    });
}

module.exports = {
    sortStringsIgnoreSpaces,
    sortByLength,
    sortReverse
};

if (require.main === module) {
    console.log('=== ТЕСТ МОДУЛЯ СОРТИРОВКИ');
    
    const testArray = [
        'Hello World',
        'Apple',
        ' Banana Split',
        'cherry',
        '  date fruit',
        'elderberry'
    ];
    
    console.log('Исходный массив:', testArray);
    console.log('1. Сортировка игнорируя пробелы:');
    console.log(sortStringsIgnoreSpaces(testArray));
    
    console.log('2. Сортировка по длине:');
    console.log(sortByLength(testArray));
    
    console.log('3. Обратная сортировка:');
    console.log(sortReverse(testArray));
}