// Імпортуємо сервіс та інтерфейс Comment
import { getById } from "@/services/api.service";
import { Comment } from "@/types/Comment";
import Link from "next/link";

// Типізація параметрів для динамічного роута
interface Props {
    params: Promise<{ id: string }>;
}

export default async function CommentDetailsPage({ params }: Props) {
    // Отримуємо ID з параметрів шляху
    const { id } = await params;

    // Отримуємо дані одного коментаря
    const comment: Comment = await getById<Comment>("comments", id);

    return (
        <div>
            {/* Посилання для повернення до списку коментарів */}
            <Link href="/comments">← Back to Comments</Link>

            <hr style={{ margin: '20px 0' }} />

            <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
                {/* Заголовок коментаря */}
                <h3>{comment.name}</h3>

                {/* Дані про автора */}
                <p><strong>From:</strong> {comment.email}</p>

                {/* Текст коментаря */}
                <p style={{ fontStyle: 'italic', marginTop: '10px' }}>
                    "{comment.body}"
                </p>

                {/* ID поста, до якого належить цей коментар */}
                <p style={{ marginTop: '20px' }}>
                    <small>Related to Post ID: {comment.postId}</small>
                </p>
            </div>
        </div>
    );
}