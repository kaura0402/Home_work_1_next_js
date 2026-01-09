import { User } from "@/types/User";
import { Post } from "@/types/Post";
import { Comment } from "@/types/Comment";

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Універсальна функція для отримання списку будь-якого типу <T>
// Параметр 'endpoint' приймає рядки "users", "posts" або "comments"
export const getAll = async <T>(endpoint: string): Promise<T[]> => {
    // Виконуємо запит за базовою адресою + потрібний ендпоінт
    const response = await fetch(`${BASE_URL}/${endpoint}`);

    // Якщо запит невдалий, викидаємо помилку (хороша практика для Next.js)
    if (!response.ok) throw new Error(`Failed to fetch ${endpoint}`);

    // Повертаємо дані як масив типу T
    return response.json();
};

// Універсальна функція для отримання одного елемента за ID
export const getById = async <T>(endpoint: string, id: string): Promise<T> => {
    // Додаємо ID до шляху запиту
    const response = await fetch(`${BASE_URL}/${endpoint}/${id}`);

    if (!response.ok) throw new Error(`Failed to fetch ${endpoint} with id ${id}`);

    // Повертаємо дані як об'єкт типу T
    return response.json();
};