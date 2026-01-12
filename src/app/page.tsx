
import Link from "next/link"; // Імпортуємо компонент посилань для навігації без перезавантаження сторінки

export default function Home() {
  return (
      <div>

        <nav> {/* Секція навігації */}
          <ul>
            <li>Home Work 2</li>
            <li>
              <Link href="/cars">Переглянути всі автівки</Link> {/* Посилання на список */}
            </li>
            <li>
              <Link href="/cars/create">Додати нову автівку</Link> {/* Посилання на форму */}
            </li>
          </ul>
        </nav>
      </div>
  );
}