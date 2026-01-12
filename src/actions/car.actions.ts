'use server'; // Вказуємо, що цей файл виконується тільки на сервері

import { carService } from "@/services/car.service"; // Імпорт сервісу
import { ICar } from "@/interfaces/car.interface"; // Імпорт інтерфейсу
import { revalidatePath } from "next/cache"; // Функція для оновлення кешу сторінки
import { redirect } from "next/navigation"; // Функція для редіректу

export async function createCarAction(formData: FormData) {
    // Збираємо дані з форми
    const rawFormData: ICar = {
        brand: formData.get('brand') as string, // Отримуємо бренд
        price: Number(formData.get('price')), // Отримуємо ціну та конвертуємо в число
        year: Number(formData.get('year')), // Отримуємо рік та конвертуємо в число
    };

    await carService.create(rawFormData); // Викликаємо сервіс для відправки на зовнішнє API
    revalidatePath('/cars'); // Оновлюємо кеш сторінки зі списком машин
    redirect('/cars'); // Перенаправляємо користувача на список машин
}