// Імпортуємо наш сервіс та тип Post
import { getAll } from "@/services/api.service";
import { Post } from "@/types/Post";
import Link from "next/link";

// Серверний компонент для отримання постів
export default async function PostsPage() {
    // Викликаємо функцію getAll, вказуючи тип Post та шлях "posts"
    const posts: Post[] = await getAll<Post>("posts");

    return (
        <div>
            <h2>All Posts</h2>
            <ul>
                {/* Перебираємо масив постів */}
                {posts.map((post) => (
                    <li key={post.id} style={{ marginBottom: '10px' }}>
                        {/* Посилання на сторінку конкретного поста */}
                        <Link href={`/posts/${post.id}`}>
                            {/* Виводимо заголовок поста */}
                            <strong>{post.title}</strong>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}