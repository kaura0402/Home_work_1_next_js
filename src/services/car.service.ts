// services/car.service.ts

import { ICar } from "@/interfaces/car.interface"; // Імпортуємо інтерфейс
import { urls } from "@/constants/urls"; // Імпортуємо константу з URL

export const carService = {
    // Метод для отримання всіх машин
    getAll: async (): Promise<ICar[]> => {
        const response = await fetch(urls.cars); // Робимо GET запит
        return response.json(); // Перетворюємо відповідь у JSON
    }, // <--- Важливо: кома між методами об'єкта

    // Метод для створення нової машини
    create: async (car: ICar): Promise<ICar> => {
        const response = await fetch(urls.cars, {
            method: 'POST', // Метод запиту
            headers: {
                'Content-Type': 'application/json', // Вказуємо, що відправляємо JSON
            },
            body: JSON.stringify(car), // Перетворюємо об'єкт у рядок для відправки
        });
        return response.json(); // Повертаємо результат
    }
};