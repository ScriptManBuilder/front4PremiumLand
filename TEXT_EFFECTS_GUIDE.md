# 🎨 Премиум текстовые эффекты - Руководство

## ✨ Все доступные стили для текста

### 1. 🌈 `.text-premium-rainbow` - Радужный градиент
```css
.text-premium-rainbow {
  background: linear-gradient(45deg, #ff0000, #ff8c00, #ffd700, #00ff00, #00bfff, #0080ff, #8000ff, #ff00ff, #ff0000);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: rainbowShift 3s linear infinite;
}
```
**Где использовать:** Главные заголовки, особо важные слова
**Эффект:** Плавно переливающийся радужный градиент

### 2. 💫 `.text-premium-neon` - Неоновое свечение
```css
.text-premium-neon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  text-shadow: 0 0 20px rgba(102, 126, 234, 0.8);
  animation: neonPulse 2s ease-in-out infinite alternate;
}
```
**Где использовать:** Логотипы, навигация, призывы к действию
**Эффект:** Пульсирующее неоновое свечение

### 3. ✨ `.text-premium-glow` - Светящийся градиент
```css
.text-premium-glow {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  filter: drop-shadow(0 0 20px rgba(102, 126, 234, 0.5));
}
```
**Где использовать:** Статистики, важные числа, ключевые слова
**Эффект:** Мягкое свечение с hover эффектом

### 4. 🎯 `.text-premium-3d` - 3D эффект
```css
.text-premium-3d {
  text-shadow: 0 1px 0 rgba(255,255,255,0.1), 0 5px 10px rgba(0,0,0,0.3);
  transform: perspective(500px) rotateX(15deg);
}
```
**Где использовать:** Заголовки секций, выделение брендов
**Эффект:** Объемный 3D эффект с перспективой

### 5. 🔥 `.text-premium-primary` - Анимированный градиент
```css
.text-premium-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  animation: shimmer 3s ease-in-out infinite;
}
```
**Где использовать:** Заголовки карточек, подзаголовки
**Эффект:** Переливающийся градиент с анимацией

## 🎨 Как использовать в JSX

### Примеры применения:

```jsx
{/* Главный заголовок с радужным эффектом */}
<h1 className="hero-title">
  Создаем <span className="text-premium-rainbow">будущее</span> вашего бизнеса
</h1>

{/* Логотип с неоновым свечением */}
<Navbar.Brand className="text-premium-neon">
  ✨ PremiumLand
</Navbar.Brand>

{/* Статистики со свечением */}
<div className="stat-number text-premium-glow">500+</div>

{/* Важное слово с 3D эффектом */}
<h2>Инновации — это наша <span className="text-premium-3d">ДНК</span></h2>

{/* Заголовки карточек с анимацией */}
<h4 className="text-premium-primary">AI & Машинное обучение</h4>
```

## 💡 Советы по использованию

### ✅ Хорошие практики:
1. **Не переборщите** - используйте максимум 2-3 разных эффекта на странице
2. **Иерархия** - самый яркий эффект для самого важного элемента
3. **Читаемость** - убедитесь, что текст остается читаемым
4. **Производительность** - анимации могут влиять на производительность

### 🎯 Рекомендуемое распределение:
- **Логотип:** `text-premium-neon`
- **Главный заголовок:** `text-premium-rainbow`
- **Важные слова:** `text-premium-glow`
- **Заголовки секций:** `text-premium-3d`
- **Заголовки карточек:** `text-premium-primary`

### 📱 Адаптивность:
Все эффекты автоматически адаптируются под мобильные устройства благодаря CSS media queries.

### 🔧 Кастомизация:
Вы можете легко изменить цвета в CSS переменных:
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
```

## 🚀 Результат
С этими эффектами ваш лендинг выглядит как современный премиум сайт с профессиональными анимациями и стилями!
