import { carService } from "@/services/car.service"; // Імпорт сервісу
import Link from "next/link"; // Компонент для навігації

export default async function CarsPage() {
    const cars = await carService.getAll(); // Отримуємо дані на сервері під час рендеру

    return (
        <div>
            <li><Link href={'/'}>На головну</Link></li>
            <h1>Список автівок</h1>
            <Link href="/cars/create">Додати нову машину</Link> {/* Посилання на сторінку створення */}
            <hr />
            <ul>
                {cars.map((car) => (
                    <li key={car.id}> {/* Унікальний ключ для списку */}
                        {car.brand} - {car.year} р. - ${car.price} {/* Вивід мінімальної інформації */}
                    </li>
                ))}
            </ul>
        </div>
    );
}