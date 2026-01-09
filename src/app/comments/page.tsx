// Імпортуємо сервіс та інтерфейс Comment
import { getAll } from "@/services/api.service";
import { Comment } from "@/types/Comment";
import Link from "next/link";

// Серверний компонент для відображення списку коментарів
export default async function CommentsPage() {
    // Отримуємо масив коментарів, вказуючи тип <Comment>
    const comments: Comment[] = await getAll<Comment>("comments");

    return (
        <div>
            <h2>All Comments</h2>
            <ul>
                {/* Ітеруємося по масиву коментарів */}
                {comments.map((comment) => (
                    <li key={comment.id} style={{ marginBottom: '15px', listStyle: 'none', borderBottom: '1px dotted #eee' }}>
                        {/* Посилання на детальну сторінку коментаря */}
                        <Link href={`/comments/${comment.id}`}>
                            {/* Відображаємо ім'я автора коментаря (поле name) */}
                            <strong>{comment.name}</strong>
                            <br />
                            {/* Відображаємо email для зручності */}
                            <small style={{ color: '#666' }}>By: {comment.email}</small>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}