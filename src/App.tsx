import { useState, useEffect, useCallback } from "react";

// === ДАННЫЕ МЕНЮ ===
interface MenuItem {
  cat: string;
  name: string;
  price: number;
  meta: string;
  hit?: boolean;
}

const menuData: MenuItem[] = [
  { cat: "soups", name: "Суп куриный", price: 400, meta: "Домашний бульон" },
  { cat: "soups", name: "Бозбаш", price: 500, meta: "С бараниной" },
  { cat: "soups", name: "Буглама", price: 600, meta: "Традиционное блюдо", hit: true },
  { cat: "soups", name: "Солянка", price: 400, meta: "Классическая" },
  { cat: "soups", name: "Хаш", price: 550, meta: "С чесноком и зеленью", hit: true },
  { cat: "soups", name: "Харчо с бараниной", price: 450, meta: "Острое" },
  { cat: "soups", name: "Харчо с говядиной", price: 450, meta: "Острое" },

  { cat: "salads", name: "Овощное ассорти", price: 450, meta: "Свежие овощи" },
  { cat: "salads", name: "Чобан салат", price: 460, meta: "Помидоры, огурцы, зелень" },
  { cat: "salads", name: "Салат грузинский", price: 450, meta: "Сытный" },
  { cat: "salads", name: "Цезарь с курицей", price: 550, meta: "С курицей и сыром" },
  { cat: "salads", name: "Хрустящие баклажаны", price: 600, meta: "Закуска", hit: true },
  { cat: "salads", name: "Соленья", price: 350, meta: "Домашние" },
  { cat: "salads", name: "Брынза", price: 400, meta: "С зеленью" },
  { cat: "salads", name: "Мясной ассортимент", price: 600, meta: "Нарезка", hit: true },

  { cat: "hot", name: "Плов", price: 500, meta: "С мясом" },
  { cat: "hot", name: "Долма в виноградных листьях", price: 500, meta: "Традиционная", hit: true },
  { cat: "hot", name: "Тушёнка домашняя (говядина)", price: 650, meta: "С картофелем" },
  { cat: "hot", name: "Хачапури мегрельский", price: 650, meta: "500 г" },
  { cat: "hot", name: "Хачапури аджарский", price: 600, meta: "500 г", hit: true },

  { cat: "shashlik", name: "Баранина корейка", price: 950, meta: "200/50/50 г", hit: true },
  { cat: "shashlik", name: "Баранина мякоть", price: 950, meta: "200/50/50 г", hit: true },
  { cat: "shashlik", name: "Куриная грудка", price: 550, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Куриное бедро", price: 550, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Люля из баранины", price: 650, meta: "200/50/50 г", hit: true },
  { cat: "shashlik", name: "Люля из курицы", price: 500, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Люля свинина/говядина", price: 600, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Куриные крылья", price: 500, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Свиная шея", price: 650, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Свинина корейка", price: 700, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Табака на мангале", price: 600, meta: "200/50/50 г" },
  { cat: "shashlik", name: "Дорадо на мангале", price: 700, meta: "200/50/50 г" },

  { cat: "shaverma", name: "Шаверма куриная", price: 400, meta: "На мангале" },
  { cat: "shaverma", name: "Шаверма свиная шея", price: 450, meta: "На мангале" },
  { cat: "shaverma", name: "Люля куриный", price: 400, meta: "На мангале" },
  { cat: "shaverma", name: "Люля баранина", price: 450, meta: "На мангале" },
  { cat: "shaverma", name: "Люля свинина, говядина", price: 450, meta: "На мангале" },
  { cat: "shaverma", name: "Шаверма на тарелке", price: 550, meta: "С гарниром" },

  { cat: "sides", name: "Картофель фри", price: 140, meta: "150 г" },
  { cat: "sides", name: "Картофель айдахо", price: 150, meta: "150 г" },
  { cat: "sides", name: "Картофель", price: 150, meta: "150 г" },
  { cat: "sides", name: "Овощи на мангале", price: 350, meta: "Сезонные" },
  { cat: "sides", name: "Картошка с курдюком", price: 250, meta: "На мангале" },
  { cat: "sides", name: "Гренки чесночные с сыром", price: 350, meta: "Хрустящие" },

  { cat: "drinks", name: "Компот домашний азербайджанский", price: 400, meta: "Домашний", hit: true },
  { cat: "drinks", name: "Рычал-су", price: 200, meta: "Стекло" },
  { cat: "drinks", name: "Боржоми", price: 200, meta: "Стекло" },
  { cat: "drinks", name: "Исти-су", price: 200, meta: "Стекло" },
  { cat: "drinks", name: "Кола 0,33", price: 150, meta: "Стекло" },
  { cat: "drinks", name: "Фанта 0,33", price: 150, meta: "Стекло" },
  { cat: "drinks", name: "Кола ж/б 0,5", price: 150, meta: "Банка" },
  { cat: "drinks", name: "Фанта ж/б", price: 150, meta: "Банка" },
  { cat: "drinks", name: "Соки «Добрый» 1 л", price: 250, meta: "В ассортименте" },
  { cat: "drinks", name: "Лимонады «Натахтари»", price: 200, meta: "В ассортименте" },
  { cat: "drinks", name: "Энергетик Adrenalin Rush 0,5", price: 250, meta: "" },
  { cat: "drinks", name: "Энергетик Burn 0,25", price: 160, meta: "" },
  { cat: "drinks", name: "Энергетик Burn 0,5", price: 250, meta: "" },
  { cat: "drinks", name: "Вода «Святой Источник» 0,5", price: 100, meta: "Без газа" },

  { cat: "sauces", name: "Аджика", price: 100, meta: "Домашняя" },
  { cat: "sauces", name: "Чесночный", price: 100, meta: "" },
  { cat: "sauces", name: "Нар-шараб", price: 100, meta: "Гранатовый" },
  { cat: "sauces", name: "Ткемали", price: 100, meta: "Из сливы" },
  { cat: "sauces", name: "Сырный", price: 100, meta: "" },
];

const categories = [
  { id: "all", label: "Всё меню" },
  { id: "shashlik", label: "Шашлыки" },
  { id: "soups", label: "Супы" },
  { id: "hot", label: "Горячее" },
  { id: "salads", label: "Салаты" },
  { id: "shaverma", label: "Шаверма" },
  { id: "sides", label: "Гарниры" },
  { id: "drinks", label: "Напитки" },
  { id: "sauces", label: "Соусы" },
];

// Галерея
const galleryItems = [
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80", alt: "Шашлык", caption: "Шашлык на углях", className: "wide" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80", alt: "Зал", caption: "Уютный зал", className: "tall" },
  { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80", alt: "Столы", caption: "Сервировка", className: "" },
  { src: "https://images.unsplash.com/photo-1574653853027-5382a3d23a7d?auto=format&fit=crop&w=600&q=80", alt: "Хачапури", caption: "Хачапури", className: "" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80", alt: "Веранда", caption: "Летняя веранда", className: "wide" },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("shashlik");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState("");
  const [lightboxAlt, setLightboxAlt] = useState("");
  const [lightboxCaption, setLightboxCaption] = useState("");
  const [year] = useState(new Date().getFullYear());

  // Фильтрация меню
  const filteredMenu = menuData.filter((item) => {
    const matchCat = activeCategory === "all" || item.cat === activeCategory;
    const matchQuery = !searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  // Открытие лайтбокса
  const openLightbox = useCallback((src: string, alt: string, caption: string) => {
    setLightboxImg(src);
    setLightboxAlt(alt);
    setLightboxCaption(caption);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [closeLightbox]);

  return (
    <div id="top">
      {/* Декоративная полоска */}
      <div className="ornament-bar"></div>

      {/* ШАПКА */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand">
            <div className="brand-mark">AZ</div>
            <div>
              <div className="brand-title">Любимый</div>
              <div className="brand-sub">кафе • Азербайджанская кухня</div>
            </div>
          </a>

          <nav className="desktop-nav">
            <a href="#features">О кафе</a>
            <a href="#menu">Меню</a>
            <a href="#gallery">Фото</a>
            <a href="#contacts">Контакты</a>
          </nav>

          <div className="header-actions">
            <div className="status-pill">
              <span className="status-dot"></span> Открыто до 23:00
            </div>
            <a href="tel:+79522886394" className="btn btn-phone" aria-label="Позвонить">
              📞 <span className="phone-label">+7 952 288 6394</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <div className="hero">
        <div>
          <div className="hero-badges">
            <span className="pill">★ 4,3 (682 отзыва)</span>
            <span className="pill red">🔥 На углях</span>
            <span className="pill teal">📍 Российский просп., 6А</span>
          </div>

          <h1>Домашняя кухня и шашлыки на углях</h1>
          <p className="lead">
            Кафе «Любимый» на Российском проспекте, 6А в Санкт-Петербурге: хаш, буглама, долма, хачапури, сочные шашлыки и домашний компот. Ждём в зале и на веранде.
          </p>

          <div className="hero-cta">
            <a href="#menu" className="btn btn-primary">Смотреть меню</a>
            <a href="https://yandex.ru/maps/-/CXXhINYX" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Как добраться</a>
          </div>

          <div className="hero-meta">
            <div>📍 <strong>Российский просп., 6А</strong></div>
            <div>🛵 <strong>На вынос</strong></div>
            <div>🕒 <strong>До 23:00</strong></div>
          </div>
        </div>

        <div className="hero-visual">
          <img
            className="hero-img"
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80"
            alt="Шашлык на доске"
            onClick={() => openLightbox(
              "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
              "Шашлык на доске",
              "Шашлык на углях с лавашом и зеленью"
            )}
            style={{ cursor: "zoom-in" }}
          />
          <div className="hero-floating-card">
            <div className="rating">4,3★</div>
            <div>680+ отзывов</div>
          </div>
        </div>
      </div>

      {/* ПРЕИМУЩЕСТВА */}
      <section className="section" id="features">
        <div className="section-head">
          <div className="section-kicker">Почему нас любят</div>
          <h2 className="section-title">Тепло и сытный стол</h2>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🔥</div>
            <h3>Настоящий мангал</h3>
            <p>Баранина, люля-кебаб, крылья, табака и дорадо на углях.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🍲</div>
            <h3>Домашние рецепты</h3>
            <p>Буглама, хаш, бозбаш, долма и хачапури.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🍃</div>
            <h3>Уютный зал и веранда</h3>
            <p>Кирпичные стены, мягкий свет и летняя площадка.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🍹</div>
            <h3>Домашний компот</h3>
            <p>Компот по-азербайджански, Натахтари, Рычал-су и соусы.</p>
          </div>
        </div>
      </section>

      {/* МЕНЮ */}
      <section className="section" id="menu">
        <div className="section-head">
          <div className="section-kicker">Меню</div>
          <h2 className="section-title">Вкусное из нашего меню</h2>
          <p className="section-desc">Листайте категории в сторону и выбирайте блюдо.</p>
        </div>

        <div className="menu-controls">
          <div className="tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`tab-btn ${cat.id === activeCategory ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="search-box">
            <input
              type="text"
              placeholder="Поиск: хаш, люля..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="menu-grid">
          {filteredMenu.length === 0 ? (
            <div style={{ gridColumn: "1/-1", padding: "20px", textAlign: "center", color: "var(--muted)" }}>
              Ничего не найдено. Попробуйте изменить запрос.
            </div>
          ) : (
            filteredMenu.map((item, idx) => (
              <div className="menu-card" key={`${item.name}-${idx}`}>
                <div>
                  <div className="menu-card-top">
                    <div className="menu-name">{item.name}</div>
                    <div className="menu-price">{item.price} ₽</div>
                  </div>
                  {item.meta && <div className="menu-meta">{item.meta}</div>}
                </div>
                {item.hit && <span className="tag-hit">Хит</span>}
              </div>
            ))
          )}
        </div>
      </section>

      {/* ГАЛЕРЕЯ */}
      <section className="section" id="gallery">
        <div className="section-head">
          <div className="section-kicker">Атмосфера</div>
          <h2 className="section-title">Загляните к нам</h2>
          <p className="section-desc">Нажмите на фото, чтобы увеличить.</p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`gallery-item ${item.className}`}
              onClick={() => openLightbox(item.src, item.alt, item.caption)}
            >
              <img src={item.src} alt={item.alt} />
              <div className="gallery-caption">{item.caption}</div>
            </div>
          ))}
        </div>
      </section>

      {/* КОНТАКТЫ И КАРТА */}
      <section className="section" id="contacts">
        <div className="contact-wrap">
          <div className="contact-card">
            <div className="section-kicker">Контакты</div>
            <h2 className="section-title" style={{ fontSize: "24px" }}>Как нас найти</h2>

            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <strong>Телефон</strong>
                  <span><a href="tel:+79522886394">+7 952 288 6394</a></span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <strong>Адрес</strong>
                  <span>Российский просп., 6А, Санкт-Петербург</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div>
                  <strong>Часы работы</strong>
                  <span>Ежедневно до 23:00</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">💳</div>
                <div>
                  <strong>Оплата</strong>
                  <span>Наличные, банковские карты</span>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a href="https://yandex.ru/maps/-/CXXhINYX" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Построить маршрут</a>
              <a href="tel:+79522886394" className="btn btn-outline">Позвонить</a>
            </div>
          </div>

          <div className="map-card">
            <iframe
              title="Карта: Российский проспект, 6А, Санкт-Петербург"
              loading="lazy"
              allowFullScreen
              src="https://yandex.ru/map-widget/v1/?text=%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2C%206%D0%90%2C%20%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3&z=16"
            ></iframe>
            <a href="https://yandex.ru/maps/-/CXXhINYX" target="_blank" rel="noopener noreferrer" className="btn btn-primary map-overlay-btn">
              🗺️ Открыть в Яндекс Картах
            </a>
          </div>
        </div>
      </section>

      {/* ФУТЕР */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="brand-title">Кафе «Любимый»</div>
            <div style={{ fontSize: "12px", marginTop: "3px" }}>Российский просп., 6А, Санкт-Петербург</div>
          </div>
          <div className="footer-links">
            <a href="#menu">Меню</a>
            <a href="#gallery">Фото</a>
            <a href="#contacts">Контакты</a>
            <a href="https://yandex.ru/maps/-/CXXhINYX" target="_blank" rel="noopener noreferrer">Маршрут</a>
            <a href="tel:+79522886394">+7 952 288 6394</a>
          </div>
          <div style={{ fontSize: "11px", opacity: 0.7 }}>© {year} Кафе «Любимый»</div>
        </div>
      </footer>

      {/* МОБИЛЬНАЯ ПАНЕЛЬ */}
      <div className="mobile-bar">
        <a href="tel:+79522886394" className="primary">
          <span className="icon">📞</span>Позвонить
        </a>
        <a href="#menu">
          <span className="icon">📋</span>Меню
        </a>
        <a href="https://yandex.ru/maps/-/CXXhINYX" target="_blank" rel="noopener noreferrer">
          <span className="icon">🗺️</span>Маршрут
        </a>
      </div>

      {/* ЛАЙТБОКС */}
      <div
        className={`lightbox ${lightboxOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}
      >
        <button className="lightbox-close" onClick={closeLightbox} aria-label="Закрыть">✕</button>
        <img src={lightboxImg} alt={lightboxAlt} />
        <div className="lightbox-caption">{lightboxCaption}</div>
      </div>

      {/* JSON-LD разметка */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "name": "Кафе «Любимый»",
            "servesCuisine": ["Азербайджанская", "Кавказская", "Европейская"],
            "telephone": "+79522886394",
            "priceRange": "100–950 ₽",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Российский проспект, 6А",
              "addressLocality": "Санкт-Петербург",
              "addressCountry": "RU"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.3",
              "reviewCount": "682"
            },
            "openingHours": "Mo-Su 10:00-23:00",
            "hasMap": "https://yandex.ru/maps/-/CXXhINYX"
          })
        }}
      />
    </div>
  );
}
