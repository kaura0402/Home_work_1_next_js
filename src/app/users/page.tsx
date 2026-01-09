// Імпортуємо універсальну функцію для отримання даних
import { getAll } from "@/services/api.service";
// Імпортуємо інтерфейс, щоб TypeScript розумів структуру об'єкта
import { User } from "@/types/User";
// Імпортуємо Link для створення посилань на детальні сторінки
import Link from "next/link";

// Компонент є асинхронним (Server Component), що дозволяє використовувати await прямо тут
export default async function UsersPage() {
    // Викликаємо наш сервіс, вказуючи тип <User> та ендпоінт "users"
    const users: User[] = await getAll<User>("users");

    return (
        <div>
            <h2>Users List</h2>
            <ul>
                {/* Перебираємо масив користувачів за допомогою map */}
                {users.map((user) => (
                    <li key={user.id}>
                        {/* Створюємо динамічне посилання на сторінку конкретного юзера */}
                        <Link href={`/users/${user.id}`}>
                            {user.name} ({user.email})
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}