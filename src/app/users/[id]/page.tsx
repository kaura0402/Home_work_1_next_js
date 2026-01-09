// Імпортуємо функцію для отримання одного об'єкта
import { getById } from "@/services/api.service";
// Імпортуємо інтерфейс
import { User } from "@/types/User";
// Імпортуємо Link, щоб мати змогу повернутися назад
import Link from "next/link";

// Next.js автоматично передає пропс params у динамічні сторінки
// params містить об'єкт з ключем, який ми вказали в назві папки [id]
interface Props {
    params: Promise<{ id: string }>;
}

export default async function UserDetailsPage({ params }: Props) {
    // Очікуємо отримання params (у Next.js 15 це Promise)
    const { id } = await params;

    // Отримуємо дані конкретного користувача за ID
    const user: User = await getById<User>("users", id);

    return (
        <div>
            {/* Посилання для повернення до списку */}
            <Link href="/users">← Back to Users List</Link>

            <hr style={{ margin: '20px 0' }} />

            <h2>User Details</h2>
            {/* Виводимо детальну інформацію про користувача */}
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>

            {/* Додатково можна вивести посилання на пости цього юзера,
          якщо захочете розширити логіку пізніше */}
        </div>
    );
}