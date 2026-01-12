import { createCarAction } from "@/actions/car.actions";
import Link from "next/link"; // Імпорт серверної дії

export default function CreateCarPage() {
    return (
        <div>
            <li><Link href={'/'}>Повернутися на головну</Link></li>
            <h1>Створити автівку</h1>
            {/* Форма, яка викликає Server Action при сабміті */}
            <form action={createCarAction}>
                <div>
                    <label>Бренд: </label>
                    <input type="text" name="brand"  /> {/* Поле для бренду */}
                </div>
                <div>
                    <label>Ціна: </label>
                    <input type="number" name="price"  /> {/* Поле для ціни */}
                </div>
                <div>
                    <label>Рік: </label>
                    <input type="number" name="year"  /> {/* Поле для року */}
                </div>
                <button type="submit">Зберегти</button> {/* Кнопка відправки */}
            </form>
        </div>
    );
}