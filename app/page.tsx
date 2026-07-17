"use client";

/* eslint-disable @next/next/no-img-element */
import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";

type Car = {
  id: string;
  name: string;
  year: number;
  category: "Кроссовер" | "Седан";
  image: string;
  price: number;
  mileage: number;
  engine: string;
  power: string;
  transmission: string;
  drive: string;
  color: string;
  owners: string;
  description: string;
  equipment: string[];
};

const cars: Car[] = [
  {
    id: "bmw-x5",
    name: "BMW X5 xDrive30d",
    year: 2021,
    category: "Кроссовер",
    image: "images/bmw-x5.png",
    price: 6890000,
    mileage: 47200,
    engine: "3.0 л · дизель",
    power: "249 л.с.",
    transmission: "Автомат",
    drive: "Полный",
    color: "Тёмно-синий",
    owners: "1 владелец",
    description:
      "Комфортный премиальный кроссовер с прозрачной историей обслуживания, заводским окрасом и богатой комплектацией.",
    equipment: [
      "Панорамная крыша",
      "Кожаный салон",
      "Камеры 360°",
      "Адаптивный круиз",
      "Harman Kardon",
      "Проекционный дисплей",
    ],
  },
  {
    id: "mercedes-e",
    name: "Mercedes-Benz E 200 4MATIC",
    year: 2020,
    category: "Седан",
    image: "images/mercedes-e.png",
    price: 4450000,
    mileage: 62100,
    engine: "2.0 л · бензин",
    power: "197 л.с.",
    transmission: "Автомат",
    drive: "Полный",
    color: "Серебристый",
    owners: "1 владелец",
    description:
      "Сдержанный бизнес-седан в аккуратном состоянии. Полная сервисная история и уверенная комплектация для города и трассы.",
    equipment: [
      "Матричные фары",
      "Цифровая панель",
      "Камеры 360°",
      "Память сидений",
      "Акустика Burmester",
      "Бесключевой доступ",
    ],
  },
  {
    id: "volvo-xc60",
    name: "Volvo XC60 B5 AWD",
    year: 2021,
    category: "Кроссовер",
    image: "images/volvo-xc60.png",
    price: 5380000,
    mileage: 39500,
    engine: "2.0 л · mild hybrid",
    power: "249 л.с.",
    transmission: "Автомат",
    drive: "Полный",
    color: "Белый перламутр",
    owners: "1 владелец",
    description:
      "Скандинавский кроссовер с выверенной эргономикой, спокойным характером и полным набором систем безопасности.",
    equipment: [
      "Pilot Assist",
      "Панорамная крыша",
      "Кожа Nappa",
      "Подогрев всех сидений",
      "Камеры 360°",
      "Электропривод багажника",
    ],
  },
  {
    id: "toyota-camry",
    name: "Toyota Camry 2.5 Prestige",
    year: 2022,
    category: "Седан",
    image: "images/toyota-camry.png",
    price: 3690000,
    mileage: 28400,
    engine: "2.5 л · бензин",
    power: "200 л.с.",
    transmission: "Автомат",
    drive: "Передний",
    color: "Чёрный металлик",
    owners: "1 владелец",
    description:
      "Практичный и просторный седан с небольшим пробегом. Ухоженный салон, понятная история и востребованная комплектация.",
    equipment: [
      "Toyota Safety Sense",
      "Кожаный салон",
      "Вентиляция сидений",
      "Камера кругового обзора",
      "JBL Premium",
      "Зимний пакет",
    ],
  },
  {
    id: "audi-a6",
    name: "Audi A6 45 TFSI quattro",
    year: 2020,
    category: "Седан",
    image: "images/audi-a6.png",
    price: 4790000,
    mileage: 54800,
    engine: "2.0 л · бензин",
    power: "245 л.с.",
    transmission: "Робот",
    drive: "Полный",
    color: "Серый металлик",
    owners: "2 владельца",
    description:
      "Технологичный полноприводный седан с точной управляемостью, современным интерьером и подтверждённым обслуживанием.",
    equipment: [
      "Matrix LED",
      "Виртуальная приборная панель",
      "Климат-контроль 4 зоны",
      "Адаптивный круиз",
      "Bang & Olufsen",
      "Электропривод багажника",
    ],
  },
];

const reviews = [
  {
    text: "Искал X5 почти два месяца. Здесь сразу показали историю, диагностику и спокойно ответили на все вопросы. Оформление заняло меньше дня.",
    name: "Алексей Морозов",
    car: "BMW X5",
    initials: "АМ",
  },
  {
    text: "Понравилось, что никто не торопил. Сравнили три автомобиля, дали проехать на каждом и честно объяснили разницу в расходах.",
    name: "Марина Соколова",
    car: "Volvo XC60",
    initials: "МС",
  },
  {
    text: "Машину забирал из другого города. Получил подробный видеоосмотр, документы заранее и ровно тот автомобиль, который ожидал увидеть.",
    name: "Игорь Данилов",
    car: "Audi A6",
    initials: "ИД",
  },
];

const formatPrice = (value: number) =>
  `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;

const formatMileage = (value: number) =>
  `${new Intl.NumberFormat("ru-RU").format(value)} км`;

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("Все");
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [requestedCar, setRequestedCar] = useState(cars[0].name);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const visibleCars = useMemo(
    () =>
      activeFilter === "Все"
        ? cars
        : cars.filter((car) => car.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCar(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = selectedCar ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedCar]);

  const closeMenu = () => setMenuOpen(false);

  const requestOffer = (car: Car) => {
    setRequestedCar(car.name);
    setSelectedCar(null);
    window.setTimeout(() => {
      document
        .getElementById("request")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="VANTER — на главную">
          <span className="brand-mark">V</span>
          <span>VANTER</span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Навигация">
          <a href="#catalog" onClick={closeMenu}>Автомобили</a>
          <a href="#about" onClick={closeMenu}>О компании</a>
          <a href="#reviews" onClick={closeMenu}>Отзывы</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>
        <a className="header-phone" href="tel:+74951284545">
          <small>Ежедневно 09:00–21:00</small>
          <strong>+7 (495) 128-45-45</strong>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="top">
        <div
          className="hero-image"
          style={{ backgroundImage: 'url("images/hero-showroom.png")' }}
          aria-hidden="true"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="shell hero-content">
          <p className="eyebrow"><span>VANTER SELECT</span><i>Москва</i></p>
          <h1>Автомобиль,<br />с которым <em>всё сходится.</em></h1>
          <p className="hero-lead">
            Подбираем автомобили с прозрачной историей, подтверждённым
            состоянием и понятными условиями покупки.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#catalog">
              Смотреть автомобили <span>↘</span>
            </a>
            <a className="button button-light" href="#request">
              Помочь с выбором
            </a>
          </div>
          <dl className="hero-facts">
            <div><dt>120+</dt><dd>пунктов проверки</dd></div>
            <div><dt>12 лет</dt><dd>работаем с автомобилями</dd></div>
            <div><dt>1 день</dt><dd>на сделку и выдачу</dd></div>
          </dl>
        </div>
        <div className="hero-caption">
          <span>01</span>
          <p>Спокойный выбор.<br />Уверенное решение.</p>
        </div>
      </section>

      <section className="catalog section" id="catalog">
        <div className="shell">
          <div className="section-heading catalog-heading">
            <div>
              <p className="section-label">Сейчас в салоне</p>
              <h2>Автомобили<br /><em>в наличии</em></h2>
            </div>
            <div className="catalog-intro">
              <p>Каждый автомобиль осмотрен техническим специалистом и готов к тест-драйву.</p>
              <div className="filters" aria-label="Фильтр по кузову">
                {["Все", "Кроссовер", "Седан"].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={activeFilter === filter ? "active" : ""}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="car-grid">
            {visibleCars.map((car) => (
              <button
                className="car-card"
                key={car.id}
                type="button"
                onClick={() => setSelectedCar(car)}
                aria-label={`Подробнее об автомобиле ${car.name}`}
              >
                <span className="car-image-wrap">
                  <img src={car.image} alt={car.name} loading="lazy" />
                  <span className="car-year">{car.year}</span>
                  <span className="car-arrow">↗</span>
                </span>
                <span className="car-card-body">
                  <span className="car-type">{car.category}</span>
                  <strong>{car.name}</strong>
                  <span className="car-quick-specs">
                    <span>{formatMileage(car.mileage)}</span>
                    <span>{car.power}</span>
                    <span>{car.drive} привод</span>
                  </span>
                  <span className="car-price-row">
                    <b>{formatPrice(car.price)}</b>
                    <i>Подробнее</i>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="shell about-grid">
          <div className="about-story">
            <p className="section-label light-label">Наша история</p>
            <h2>Мы начинали<br />с одного правила:<br /><em>говорить как есть.</em></h2>
            <p>
              В 2014 году VANTER появился как небольшая команда автомобильных
              экспертов. Сегодня мы по-прежнему лично отвечаем за каждый
              автомобиль, который появляется в нашем зале.
            </p>
            <a className="text-link" href="#request">Познакомиться на встрече <span>→</span></a>
          </div>
          <div className="benefits">
            <article>
              <span>01</span>
              <div><h3>Показываем всю историю</h3><p>Диагностика, обслуживание, юридические данные и результаты осмотра — до принятия решения.</p></div>
            </article>
            <article>
              <span>02</span>
              <div><h3>Даём время подумать</h3><p>Без навязчивых звонков и искусственной срочности. Сравнивайте и возвращайтесь с вопросами.</p></div>
            </article>
            <article>
              <span>03</span>
              <div><h3>Остаёмся после сделки</h3><p>Помогаем с регистрацией, страховкой и обслуживанием после выдачи автомобиля.</p></div>
            </article>
            <article className="benefit-number">
              <strong>86%</strong>
              <p>клиентов приходят<br />по рекомендации</p>
            </article>
          </div>
        </div>
      </section>

      <section className="reviews section" id="reviews">
        <div className="shell">
          <div className="section-heading reviews-heading">
            <div>
              <p className="section-label">Впечатления клиентов</p>
              <h2>Когда всё прошло<br /><em>как должно</em></h2>
            </div>
            <div className="rating">
              <strong>4,9</strong>
              <span>★★★★★</span>
              <small>на основе 428 оценок</small>
            </div>
          </div>
          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <article className="review-card" key={review.name}>
                <div className="review-top"><span>“</span><i>0{index + 1}</i></div>
                <p>{review.text}</p>
                <footer>
                  <b>{review.initials}</b>
                  <span><strong>{review.name}</strong><small>{review.car}</small></span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="request section" id="request">
        <div className="shell request-grid">
          <div className="request-copy">
            <p className="section-label light-label">Персональный подбор</p>
            <h2>Расскажите,<br />что вы <em>ищете</em></h2>
            <p>Перезвоним, уточним задачу и предложим несколько подходящих вариантов без лишних разговоров.</p>
            <div className="request-contact">
              <small>Можно сразу позвонить</small>
              <a href="tel:+74951284545">+7 (495) 128-45-45</a>
            </div>
          </div>

          <div className="form-card">
            {submitted ? (
              <div className="form-success" role="status">
                <span>✓</span>
                <h3>Спасибо, заявка принята</h3>
                <p>Это демонстрационная форма: данные никуда не отправлялись. В рабочем проекте здесь появится подтверждение менеджера.</p>
                <button type="button" onClick={() => setSubmitted(false)}>Заполнить ещё раз</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="field-row">
                  <label>
                    <span>Ваше имя</span>
                    <input name="name" placeholder="Александр" autoComplete="name" required />
                  </label>
                  <label>
                    <span>Телефон</span>
                    <input name="phone" type="tel" placeholder="+7 (___) ___-__-__" autoComplete="tel" required />
                  </label>
                </div>
                <label>
                  <span>Какой автомобиль интересует</span>
                  <select value={requestedCar} onChange={(event) => setRequestedCar(event.target.value)}>
                    {cars.map((car) => <option key={car.id}>{car.name}</option>)}
                    <option>Нужна помощь с выбором</option>
                  </select>
                </label>
                <label>
                  <span>Комментарий</span>
                  <textarea name="message" rows={3} placeholder="Желаемый бюджет, марка или важные параметры" />
                </label>
                <button className="button button-accent form-button" type="submit">
                  Получить предложение <span>↗</span>
                </button>
                <small className="privacy">Нажимая кнопку, вы соглашаетесь с обработкой персональных данных. Демо-форма.</small>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="contacts" id="contacts">
        <div className="shell contacts-grid">
          <div className="footer-brand">
            <span className="brand-mark">V</span>
            <strong>VANTER</strong>
            <p>Автомобили, с которыми всё сходится.</p>
          </div>
          <div><small>Шоурум</small><strong>Москва,<br />Ленинградское шоссе, 71</strong><a href="#request">Записаться на встречу →</a></div>
          <div><small>Режим работы</small><strong>Ежедневно<br />09:00–21:00</strong><span>Выдача по записи</span></div>
          <div><small>Связаться</small><a className="contact-phone" href="tel:+74951284545">+7 (495)<br />128-45-45</a><span>hello@vanter-demo.ru</span></div>
        </div>
        <div className="shell footer-bottom">
          <p>© 2026 VANTER</p>
          <p>Демонстрационный проект для портфолио. Данные, цены и контакты вымышлены.</p>
          <a href="#top">Наверх ↑</a>
        </div>
      </section>

      {selectedCar && (
        <div className="modal-backdrop" onMouseDown={() => setSelectedCar(null)}>
          <section
            className="car-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="car-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setSelectedCar(null)} aria-label="Закрыть">
              <span>Закрыть</span> ×
            </button>
            <div className="modal-image">
              <img src={selectedCar.image} alt={selectedCar.name} />
              <span>{selectedCar.year}</span>
            </div>
            <div className="modal-content">
              <p className="car-type">{selectedCar.category} · {selectedCar.owners}</p>
              <h2 id="car-modal-title">{selectedCar.name}</h2>
              <strong className="modal-price">{formatPrice(selectedCar.price)}</strong>
              <p className="modal-description">{selectedCar.description}</p>
              <dl className="modal-specs">
                <div><dt>Пробег</dt><dd>{formatMileage(selectedCar.mileage)}</dd></div>
                <div><dt>Двигатель</dt><dd>{selectedCar.engine}</dd></div>
                <div><dt>Мощность</dt><dd>{selectedCar.power}</dd></div>
                <div><dt>Коробка</dt><dd>{selectedCar.transmission}</dd></div>
                <div><dt>Привод</dt><dd>{selectedCar.drive}</dd></div>
                <div><dt>Цвет</dt><dd>{selectedCar.color}</dd></div>
              </dl>
              <div className="equipment">
                <small>Ключевое оснащение</small>
                <ul>{selectedCar.equipment.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <button className="button button-dark modal-button" type="button" onClick={() => requestOffer(selectedCar)}>
                Получить предложение <span>↗</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
