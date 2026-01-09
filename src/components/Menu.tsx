// Імпортуємо Link для клієнтської навігації
import Link from "next/link";

// Створюємо функціональний компонент Menu
export default function Menu() {
    return (
        <nav style={{ padding: '20px', borderBottom: '1px solid #ccc', display: 'flex', gap: '20px' }}>
            {/* Список посилань на основні розділи */}
            <Link href="/">Home</Link>
            <Link href="/users">Users</Link>
            <Link href="/posts">Posts</Link>
            <Link href="/comments">Comments</Link>
        </nav>
    );
}