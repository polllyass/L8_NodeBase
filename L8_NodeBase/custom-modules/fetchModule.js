const https = require('https');

async function fetchData(url) {
    const result = {
        data: null,
        isLoading: true,
        error: null
    };
    
    return new Promise((resolve) => {
        https.get(url, (response) => {
            let data = '';
            
            response.on('data', (chunk) => {
                data += chunk;
            });
            
            response.on('end', () => {
                result.isLoading = false;
                
                try {
                    result.data = JSON.parse(data);
                } catch (parseError) {
                    result.data = data;
                }
                
                resolve(result);
            });
            
        }).on('error', (error) => {
            result.isLoading = false;
            result.error = error.message;
            resolve(result);
        });
        
        setTimeout(() => {
            if (result.isLoading) {
                result.isLoading = false;
                result.error = 'Timeout: Превышено время ожидания (10 сек)';
                resolve(result);
            }
        }, 10000);
    });
}

async function fetchDataWithType(url, type = 'json') {
    const result = await fetchData(url);
    
    if (result.data && type === 'json' && typeof result.data === 'string') {
        try {
            result.data = JSON.parse(result.data);
        } catch (error) {
            result.error = 'Ошибка парсинга JSON: ' + error.message;
        }
    }
    
    return result;
}

async function checkUrlAvailability(url) {
    return new Promise((resolve) => {
        https.get(url, (response) => {
            resolve(response.statusCode === 200);
        }).on('error', () => {
            resolve(false);
        });
    });
}

module.exports = {
    fetchData,
    fetchDataWithType,
    checkUrlAvailability
};

if (require.main === module) {
    
    async function test() {
        console.log('1. Тест загрузки с JSONPlaceholder:');
        const usersResult = await fetchData('https://jsonplaceholder.typicode.com/users');
        
        console.log('isLoading:', usersResult.isLoading);
        console.log('error:', usersResult.error);
        console.log('Количество пользователей:', usersResult.data ? usersResult.data.length : 0);
        
        console.log('2. Проверка доступности URL:');
        const isAvailable = await checkUrlAvailability('https://jsonplaceholder.typicode.com/users');
        console.log('URL доступен:', isAvailable);
    }
    
    test().catch(console.error);
}