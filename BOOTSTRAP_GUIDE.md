# 📖 Руководство по Bootstrap для лендинг-пейджа

## 🎯 Основные концепции Bootstrap

### 📱 Система сетки (Grid System)
Bootstrap использует 12-колоночную сетку:
- `Container` - контейнер, который центрирует и ограничивает ширину контента
- `Row` - горизонтальный ряд
- `Col` - колонка внутри ряда

```jsx
<Container>
  <Row>
    <Col lg={6}>Половина ширины на больших экранах</Col>
    <Col lg={6}>Вторая половина</Col>
  </Row>
</Container>
```

### 📏 Размеры экранов (Breakpoints)
- `xs` - очень маленькие экраны (< 576px)
- `sm` - маленькие экраны (≥ 576px)
- `md` - средние экраны (≥ 768px)
- `lg` - большие экраны (≥ 992px)
- `xl` - очень большие экраны (≥ 1200px)

### 🎨 Основные классы, используемые в проекте

#### 📐 Отступы и отбивки
- `m-*` - margin (внешние отступы)
- `p-*` - padding (внутренние отступы)
- `mb-4` - margin-bottom: 1.5rem
- `py-5` - padding по вертикали (top и bottom): 3rem

#### 🎯 Позиционирование
- `text-center` - центрирование текста
- `mx-auto` - центрирование блока по горизонтали
- `d-flex` - display: flex
- `justify-content-center` - выравнивание по центру
- `align-items-center` - вертикальное выравнивание по центру

#### 🎨 Цвета
- `text-primary` - основной цвет текста
- `bg-primary` - основной цвет фона
- `text-muted` - приглушенный цвет текста
- `bg-light` - светлый фон

#### 📝 Типографика
- `display-4`, `display-5` - большие заголовки
- `lead` - выделенный абзац
- `fw-bold` - жирный шрифт
- `fs-3` - размер шрифта

#### 🎭 Эффекты
- `shadow-sm` - легкая тень
- `rounded-3` - скругленные углы
- `border-0` - без границы

## 🏗️ Структура лендинг-пейджа

### 1. 🧭 Навигация (Navbar)
```jsx
<Navbar bg="white" expand="lg" className="shadow-sm py-3" fixed="top">
```
- `bg="white"` - белый фон
- `expand="lg"` - сворачивается на экранах меньше lg
- `fixed="top"` - фиксируется вверху страницы

### 2. 🦸 Герой-секция (Hero Section)
```jsx
<section className="hero-section">
  <Row className="min-vh-100 align-items-center">
```
- `min-vh-100` - минимальная высота 100% экрана
- `align-items-center` - вертикальное центрирование

### 3. 🃏 Карточки (Cards)
```jsx
<Card className="h-100 border-0 shadow-sm">
```
- `h-100` - одинаковая высота всех карточек
- `border-0` - убирает границу
- `shadow-sm` - добавляет легкую тень

### 4. 🎯 Кнопки (Buttons)
```jsx
<Button variant="primary" size="lg">
<Button variant="outline-primary" size="lg">
```
- `variant="primary"` - основной стиль кнопки
- `variant="outline-primary"` - контурная кнопка
- `size="lg"` - большой размер

## 🎨 Кастомизация цветов

В нашем проекте мы переопределили основной цвет Bootstrap:
```css
.text-primary { color: #6f42c1 !important; } /* Фиолетовый */
.bg-primary { background-color: #6f42c1 !important; }
```

## 📱 Адаптивность

### Адаптивные классы:
- `d-flex flex-column flex-md-row` - вертикально на мобильных, горизонтально на планшетах+
- `text-md-end` - выравнивание по правому краю только на средних экранах и больше

### CSS Media Queries:
```css
@media (max-width: 768px) {
  .display-4 { font-size: 2rem; }
  body { padding-top: 64px; }
}
```

## 🚀 Анимации и эффекты

### CSS анимации:
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### Hover эффекты:
```css
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

## 💡 Полезные советы

1. **Используйте утилитарные классы Bootstrap** вместо написания собственного CSS
2. **Следуйте мобильному подходу** - сначала стили для мобильных, потом для больших экранов
3. **Используйте семантические цвета** - primary, secondary, success, danger и т.д.
4. **Не забывайте про accessibility** - используйте правильные aria-атрибуты
5. **Тестируйте на разных размерах экранов** - Bootstrap предоставляет отличные инструменты для этого

## 🔗 Полезные ссылки

- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [React Bootstrap Components](https://react-bootstrap.github.io/components/alerts/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
