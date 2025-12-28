const bcrypt = require('bcryptjs');
const saltRounds = 10;
async function hashPasswords() {
    const passwords = [
        'password1', 'password2', 'password3', 'password4', 'password5',
        'password6', 'password7', 'password8', 'password9', 'password10',
        'password11', 'password12', 'password13'
    ];
    const results = [];
    
    for (let i = 0; i < passwords.length; i++) {
        const start = Date.now();
        const hash = await bcrypt.hash(passwords[i], saltRounds);
        const end = Date.now();
        const time = end - start;
        
        results.push({
            password: passwords[i],
            hash: hash.substring(0, 20) + '...',
            time: time
        });
        
        console.log(`Пароль ${i + 1}: ${time}мс`);
    }
    console.log('Самый быстрый:', Math.min(...results.map(r => r.time)), 'мс');
    console.log('Самый медленный:', Math.max(...results.map(r => r.time)), 'мс');
    console.log('Среднее время:', (results.reduce((a, b) => a + b.time, 0) / results.length).toFixed(2), 'мс');
    console.log('\nПочему разное время:');
    console.log('- bcrypt использует "соль" (salt)');
    console.log('- Каждый хэш уникален даже для одинаковых паролей');
    console.log('- Время зависит от загрузки CPU');
}

hashPasswords();