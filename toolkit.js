// 1. Deep Clone (Using Spread and Recursion)
const deepClone = (obj) => {
    if (obj === null || typeof obj !== 'object') return obj;
    const clone = Array.isArray(obj) ? [] : {};
    for (let key in obj) {
        clone[key] = deepClone(obj[key]);
    }
    return clone;
};

// 2. Debounce Function (Using Closures)
const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(null, args);
        }, delay);
    };
};

// 3. Fetch Wrapper (Using Async/Await, Optional Chaining, Nullish Coalescing)
const fetchData = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        console.log(data?.status ?? 'Success'); // Optional chaining & Nullish coalescing
        return data;
    } catch (error) {
        console.error(error.message);
        return null;
    }
};

// 4. Array GroupBy (Using Destructuring)
const groupBy = (array, keyGetter) => {
    return array.reduce((acc, item) => {
        const key = keyGetter(item);
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
    }, {});
};

// Example usage
const data = [{id: 1, type: 'A'}, {id: 2, type: 'B'}, {id: 3, type: 'A'}];
console.log(groupBy(data, x => x.type));