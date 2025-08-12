import { useState } from "react";

const translations = {
  en: {
    title: "Work that we produce for our clients",
    desc: "Some quick example text to build on the card title and make up the bulk of the card's content.",
    btn: "Explore more",
  },
  uz: {
    title: "Mijozlarimiz uchun yaratgan ishlarimiz",
    desc: "Karta sarlavhasini yaratish va asosiy mazmunini shakllantirish uchun ba'zi tezkor matnlar.",
    btn: "Batafsil ko'rish",
  },
  ru: {
    title: "Работа, которую мы выполняем для наших клиентов",
    desc: "Несколько быстрых примеров текста, чтобы составить основное содержание карточки.",
    btn: "Посмотреть еще",
  },
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [darkMode, setDarkMode] = useState(false);

  const t = translations[lang];

  return (
    <div className={darkMode ? "bg-black text-white min-h-screen" : "bg-[#cbb8a3] text-black min-h-screen"}>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <header className="flex justify-between items-center mb-10">
          <div className="font-bold text-xl">LOGO</div>
          <nav className="space-x-4">
            <button className="hover:underline">Home</button>
            <button className="hover:underline">About us</button>
            <button className="hover:underline">Case</button>
            <button className="hover:underline">Portfolio</button>
          </nav>
          <div className="space-x-2">
            <select
              className="px-2 py-1 rounded bg-white text-black"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="en">English</option>
              <option value="uz">Uzbek</option>
              <option value="ru">Russia</option>
            </select>
            <button
              className="px-2 py-1 rounded bg-white text-black"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </header>

        <main className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">{t.title}</h1>
            <p className="text-lg">{t.desc}</p>
            <button className="px-5 py-2 bg-orange-500 text-white rounded hover:bg-orange-600">
              {t.btn}
            </button>
          </div>
          <div className="flex-1">
            <img
              src="https://i.pinimg.com/originals/f7/04/b6/f704b658bc39a8ff3c4d15c2f422ad0b.jpg"
              alt="work"
              className="rounded w-full"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
