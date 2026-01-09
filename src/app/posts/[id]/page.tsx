// Імпортуємо функцію getById та інтерфейс Post
import { getById } from "@/services/api.service";
import { Post } from "@/types/Post";
import Link from "next/link";

// Описуємо інтерфейс для параметрів сторінки
interface Props {
    params: Promise<{ id: string }>;
}

export default async function PostDetailsPage({ params }: Props) {
    // Чекаємо на отримання параметрів з URL
    const { id } = await params;

    // Отримуємо дані поста за його ідентифікатором
    const post: Post = await getById<Post>("posts", id);

    return (
        <div>
            {/* Кнопка повернення до загального списку постів */}
            <Link href="/posts">← Back to Posts</Link>

            {/*<hr style={{ margin: '20px 0' }} />*/}

            <article>
                {/* Відображаємо заголовок поста */}
                <h1>{post.title}</h1>

                {/* Виводимо ID автора та ID самого поста для інформативності */}
                <p><small>Post ID: {post.id} | Author ID: {post.userId}</small></p>

                {/* Основний текст поста */}
                <div>

                    {post.body}
                </div>
            </article>
        </div>
    );
}