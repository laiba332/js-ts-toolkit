// Using Generics and Interfaces
interface Identifiable {
    [key: string]: any;
}

// 1. Deep Clone with Generics
function deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== 'object') return obj;
    const clone = (Array.isArray(obj) ? [] : {}) as T;
    for (const key in obj) {
        (clone as any)[key] = deepClone((obj as any)[key]);
    }
    return clone;
}

// 2. Debounce
function debounce<T extends (...args: any[]) => void>(func: T, delay: number) {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<T>) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// 3. Fetch Wrapper
async function fetchData<T>(url: string): Promise<T | null> {
    try {
        const response = await fetch(url);
        const data: T = await response.json();
        return data;
    } catch (error) {
        return null;
    }
}

// 4. GroupBy
function groupBy<T>(array: T[], keyGetter: (item: T) => string | number): Record<string, T[]> {
    return array.reduce((acc, item) => {
        const key = keyGetter(item);
        if (!acc[key]) acc[key] = [];
        acc[key].push(item);
        return acc;
    }, {} as Record<string, T[]>);
}