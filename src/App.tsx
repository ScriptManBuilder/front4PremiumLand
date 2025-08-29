import React from 'react';
import { Container, Row, Col, Button, Card, Navbar, Nav } from 'react-bootstrap';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar expand="lg" className="navbar-glass py-3" fixed="top">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-premium-primary fs-2">
            ✨ PremiumLand
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="premium-navbar-nav" />
          
          <Navbar.Collapse id="premium-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home" className="nav-link-premium mx-3">Головна</Nav.Link>
              <Nav.Link href="#features" className="nav-link-premium mx-3">Можливості</Nav.Link>
              <Nav.Link href="#about" className="nav-link-premium mx-3">Про нас</Nav.Link>
              <Nav.Link href="#contact" className="nav-link-premium mx-3">Контакти</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <section id="home" className="hero-section">
        <Container>
          <Row className="min-vh-100 align-items-center">
            <Col lg={6} className="animate-fade-left">
              <h1 className="hero-title">
                Створюємо <span className="text-hero-minimal">майбутнє</span> вашого бізнесу
              </h1>
              
              <p className="hero-subtitle">
                Трансформуємо ваші ідеї в інноваційні цифрові рішення за допомогою передових технологій та безмежної творчості.
              </p>
              
              <div className="d-flex flex-column flex-md-row gap-4 mb-5">
                <Button className="btn-premium">
                  🚀 Почати проект
                </Button>
                <Button className="btn-outline-premium">
                  📊 Переглянути кейси
                </Button>
              </div>
              
              <div className="premium-stats-container mt-5">
                <Row className="g-4">
                  <Col xs={4}>
                    <div className="premium-stat-card">
                      <div className="premium-stat-icon">🏆</div>
                      <div className="premium-stat-number">500+</div>
                      <div className="premium-stat-label">Успішних проектів</div>
                      <div className="premium-stat-glow"></div>
                    </div>
                  </Col>
                  <Col xs={4}>
                    <div className="premium-stat-card">
                      <div className="premium-stat-icon">⭐</div>
                      <div className="premium-stat-number">98%</div>
                      <div className="premium-stat-label">Задоволених клієнтів</div>
                      <div className="premium-stat-glow"></div>
                    </div>
                  </Col>
                  <Col xs={4}>
                    <div className="premium-stat-card">
                      <div className="premium-stat-icon">🕐</div>
                      <div className="premium-stat-number">24/7</div>
                      <div className="premium-stat-label">Експертна підтримка</div>
                      <div className="premium-stat-glow"></div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
            
            <Col lg={6} className="text-center animate-fade-right">
              <div className="position-relative">
                <div className="glass-card p-5 mb-4">
                  <div className="premium-icon mb-4">
                    🎯
                  </div>
                  <h4 className="text-white mb-3">Інноваційні рішення</h4>
                  <p className="text-white-50 mb-0">
                    Перетворюємо складні завдання на елегантні рішення
                  </p>
                </div>
                
                <div className="position-absolute top-0 end-0" style={{transform: 'translate(20px, -20px)'}}>
                  <div className="glass-card p-3" style={{animation: 'float 6s ease-in-out infinite'}}>
                    <div style={{fontSize: '1.5rem'}}>💡</div>
                  </div>
                </div>
                
                <div className="position-absolute bottom-0 start-0" style={{transform: 'translate(-20px, 20px)'}}>
                  <div className="glass-card p-3" style={{animation: 'float 8s ease-in-out infinite reverse'}}>
                    <div style={{fontSize: '1.5rem'}}>⚡</div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ========== ПРЕМИУМ СЕКЦИЯ ВОЗМОЖНОСТЕЙ ========== */}
      {/* 
        Премиум секция с стеклянными карточками и современными анимациями
        - premium-section-alt - альтернативный фон с градиентом
        - animate-fade-up - анимация появления
      */}
      <section id="features" className="premium-section premium-section-alt">
        <Container>
          {/* Премиум заголовок секции */}
          <Row className="mb-5">
            <Col lg={8} className="mx-auto text-center animate-fade-up">
              <h2 className="section-title">Наші супер-можливості</h2>
              <p className="lead text-muted fs-5">
                Революційні інструменти та підходи для масштабування вашого бізнесу в цифрову епоху
              </p>
            </Col>
          </Row>
          
          {/* Премиум карточки возможностей */}
          <Row className="g-5">
            {/* Карточка 1 - AI & Машинное обучение */}
            <Col lg={4} md={6} className="animate-fade-up" style={{animationDelay: '0.1s'}}>
              <div className="glass-card p-5 h-100 text-center">
                <div className="premium-icon mb-4">
                  🤖
                </div>
                <h4 className="fw-bold mb-3 text-premium-primary">AI та машинне навчання</h4>
                <p className="text-muted mb-4">
                  Інтегруємо штучний інтелект для автоматизації процесів та прогнозування
                </p>
                <ul className="list-unstyled text-start">
                  <li className="mb-2"><i className="text-success me-2">✓</i> Предиктивна аналітика</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Чат-боти та асистенти</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Обробка даних</li>
                </ul>
              </div>
            </Col>
            
            {/* Карточка 2 - Cloud & DevOps */}
            <Col lg={4} md={6} className="animate-fade-up" style={{animationDelay: '0.2s'}}>
              <div className="glass-card p-5 h-100 text-center">
                <div className="premium-icon mb-4">
                  ☁️
                </div>
                <h4 className="fw-bold mb-3 text-premium-primary">Cloud та DevOps</h4>
                <p className="text-muted mb-4">
                  Сучасна хмарна інфраструктура з автоматичним розгортанням
                </p>
                <ul className="list-unstyled text-start">
                  <li className="mb-2"><i className="text-success me-2">✓</i> AWS/Azure/GCP</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Docker та Kubernetes</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> CI/CD пайплайни</li>
                </ul>
              </div>
            </Col>
            
            {/* Карточка 3 - UX/UI Design */}
            <Col lg={4} md={6} className="animate-fade-up" style={{animationDelay: '0.3s'}}>
              <div className="glass-card p-5 h-100 text-center">
                <div className="premium-icon mb-4">
                  🎨
                </div>
                <h4 className="fw-bold mb-3 text-premium-primary">UX/UI Дизайн</h4>
                <p className="text-muted mb-4">
                  Створюємо користувацькі інтерфейси, які закохують у ваш продукт
                </p>
                <ul className="list-unstyled text-start">
                  <li className="mb-2"><i className="text-success me-2">✓</i> Дизайн-системи</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Прототипування</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> A/B тестування</li>
                </ul>
              </div>
            </Col>
            
            {/* Карточка 4 - Blockchain */}
            <Col lg={4} md={6} className="animate-fade-up" style={{animationDelay: '0.4s'}}>
              <div className="glass-card p-5 h-100 text-center">
                <div className="premium-icon mb-4">
                  ⛓️
                </div>
                <h4 className="fw-bold mb-3 text-premium-primary">Blockchain</h4>
                <p className="text-muted mb-4">
                  Децентралізовані рішення для максимальної безпеки та прозорості
                </p>
                <ul className="list-unstyled text-start">
                  <li className="mb-2"><i className="text-success me-2">✓</i> Smart контракти</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> DeFi платформи</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> NFT маркетплейси</li>
                </ul>
              </div>
            </Col>
            
            {/* Карточка 5 - Mobile Apps */}
            <Col lg={4} md={6} className="animate-fade-up" style={{animationDelay: '0.5s'}}>
              <div className="glass-card p-5 h-100 text-center">
                <div className="premium-icon mb-4">
                  📱
                </div>
                <h4 className="fw-bold mb-3 text-premium-primary">Мобільні додатки</h4>
                <p className="text-muted mb-4">
                  Нативні та кросплатформені додатки для iOS та Android
                </p>
                <ul className="list-unstyled text-start">
                  <li className="mb-2"><i className="text-success me-2">✓</i> React Native</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Flutter</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Нативна розробка</li>
                </ul>
              </div>
            </Col>
            
            {/* Карточка 6 - Data Analytics */}
            <Col lg={4} md={6} className="animate-fade-up" style={{animationDelay: '0.6s'}}>
              <div className="glass-card p-5 h-100 text-center">
                <div className="premium-icon mb-4">
                  📊
                </div>
                <h4 className="fw-bold mb-3 text-premium-primary">Аналітика даних</h4>
                <p className="text-muted mb-4">
                  Перетворюємо ваші дані на стратегічні переваги
                </p>
                <ul className="list-unstyled text-start">
                  <li className="mb-2"><i className="text-success me-2">✓</i> Big Data обробка</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Дашборди та звіти</li>
                  <li className="mb-2"><i className="text-success me-2">✓</i> Real-time аналітика</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ========== ПРЕМИУМ СЕКЦИЯ О КОМПАНИИ ========== */}
      {/* 
        Премиум секция с интерактивными элементами и продвинутой анимацией
        - premium-section - основной класс премиум секции
        - animate-fade-up - анимация появления
      */}
      <section id="about" className="premium-section">
        <Container>
          <Row className="align-items-center">
            {/* Левая колонка с контентом */}
            <Col lg={6} className="animate-fade-left">
              <div className="mb-4">
                <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-semibold">
                  🏆 Про нашу компанію
                </span>
              </div>
              
              <h2 className="section-title text-start">
                Інновації — це наша <span className="text-premium-primary">ДНК</span>
              </h2>
              
              <p className="lead text-muted mb-4 fs-5">
                Ми не просто команда розробників — ми архітектори цифрового майбутнього, які перетворюють найсміливіші ідеї в реальність.
              </p>
              
              {/* Премиум статистики в секции О нас */}
              <div className="about-stats-container mb-5">
                <Row className="g-3">
                  <Col xs={6}>
                    <div className="about-stat-card">
                      <div className="about-stat-icon">🚀</div>
                      <div className="about-stat-number">500+</div>
                      <div className="about-stat-label">Успішних проектів</div>
                    </div>
                  </Col>
                  <Col xs={6}>
                    <div className="about-stat-card">
                      <div className="about-stat-icon">💎</div>
                      <div className="about-stat-number">98%</div>
                      <div className="about-stat-label">Задоволених клієнтів</div>
                    </div>
                  </Col>
                </Row>
              </div>
              
              {/* Премиум достижения */}
              <div className="achievement-list">
                <div className="achievement-item mb-4 p-3 rounded-3" style={{background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))'}}>
                  <Row className="align-items-center">
                    <Col xs={2}>
                      <div className="achievement-icon">🚀</div>
                    </Col>
                    <Col xs={10}>
                      <h6 className="fw-bold mb-1">Технологічні лідери</h6>
                      <p className="text-muted mb-0 small">Використовуємо найпередовіші технології</p>
                    </Col>
                  </Row>
                </div>
                
                <div className="achievement-item mb-4 p-3 rounded-3" style={{background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))'}}>
                  <Row className="align-items-center">
                    <Col xs={2}>
                      <div className="achievement-icon">⚡</div>
                    </Col>
                    <Col xs={10}>
                      <h6 className="fw-bold mb-1">Agile методологія</h6>
                      <p className="text-muted mb-0 small">Швидка розробка та гнучкість</p>
                    </Col>
                  </Row>
                </div>
                
                <div className="achievement-item mb-4 p-3 rounded-3" style={{background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))'}}>
                  <Row className="align-items-center">
                    <Col xs={2}>
                      <div className="achievement-icon">🎯</div>
                    </Col>
                    <Col xs={10}>
                      <h6 className="fw-bold mb-1">Результат-орієнтованість</h6>
                      <p className="text-muted mb-0 small">Фокус на бізнес-цілях клієнта</p>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
            
            {/* Правая колонка с интерактивными элементами */}
            <Col lg={6} className="animate-fade-right">
              <div className="position-relative">
                {/* Главная карточка команды */}
                <div className="glass-card p-5 mb-4">
                  <div className="text-center mb-4">
                    <div className="premium-icon mb-3">
                      👥
                    </div>
                    <h4 className="fw-bold text-premium-primary">Наша команда</h4>
                  </div>
                  
                  <Row className="text-center">
                    <Col xs={4}>
                      <div className="team-member mb-3">
                        <div className="member-avatar mx-auto mb-2" style={{width: '60px', height: '60px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>
                          👨‍💻
                        </div>
                        <small className="text-muted">Розробники</small>
                      </div>
                    </Col>
                    <Col xs={4}>
                      <div className="team-member mb-3">
                        <div className="member-avatar mx-auto mb-2" style={{width: '60px', height: '60px', background: 'linear-gradient(135deg, #f093fb, #f5576c)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>
                          🎨
                        </div>
                        <small className="text-muted">Дизайнери</small>
                      </div>
                    </Col>
                    <Col xs={4}>
                      <div className="team-member mb-3">
                        <div className="member-avatar mx-auto mb-2" style={{width: '60px', height: '60px', background: 'linear-gradient(135deg, #2c3e50, #3498db)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem'}}>
                          📊
                        </div>
                        <small className="text-muted">Аналітики</small>
                      </div>
                    </Col>
                  </Row>
                </div>
                
                {/* Плавающие элементы */}
                <div className="position-absolute top-0 end-0" style={{transform: 'translate(30px, -30px)'}}>
                  <div className="glass-card p-3" style={{animation: 'float 8s ease-in-out infinite'}}>
                    <div className="text-center">
                      <div style={{fontSize: '1.2rem'}}>💡</div>
                      <small className="text-muted">Ідеї</small>
                    </div>
                  </div>
                </div>
                
                <div className="position-absolute bottom-0 start-0" style={{transform: 'translate(-30px, 30px)'}}>
                  <div className="glass-card p-3" style={{animation: 'float 10s ease-in-out infinite reverse'}}>
                    <div className="text-center">
                      <div style={{fontSize: '1.2rem'}}>🏆</div>
                      <small className="text-muted">Нагороди</small>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ========== ПРЕМИУМ КОНТАКТНАЯ СЕКЦИЯ ========== */}
      {/* 
        Эффектная контактная секция с градиентным фоном и интерактивными элементами
        - contact-section - кастомный класс с анимированным фоном
        - premium-section - базовые стили премиум секции
      */}
      <section id="contact" className="contact-section premium-section text-white">
        <Container>
          <Row>
            <Col lg={10} className="mx-auto text-center">
              {/* Премиум бейдж */}
              <div className="mb-4">
                <span className="badge bg-white bg-opacity-20 text-white px-4 py-2 rounded-pill fw-semibold">
                  🚀 Готові до запуску?
                </span>
              </div>
              
              {/* Премиум заголовок */}
              <h2 className="display-4 fw-bold mb-4">
                Давайте створимо щось <span style={{background: 'linear-gradient(45deg, #fff, #f0f0f0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>неймовірне</span> разом
              </h2>
              
              <p className="lead mb-5 fs-4" style={{color: 'rgba(255,255,255,0.9)'}}>
                Готові перетворити ваші ідеї в реальність? Наша команда експертів чекає можливості працювати з вами
              </p>
              
              {/* Премиум кнопки действия */}
              <div className="d-flex flex-column flex-lg-row justify-content-center gap-4 mb-5">
                <Button className="btn-premium" size="lg">
                  💬 Обговорити проект
                </Button>
                <Button className="btn-outline-premium" size="lg">
                  📋 Отримати пропозицію
                </Button>
              </div>
              
              {/* Контактная информация */}
              <Row className="justify-content-center">
                <Col md={4} className="mb-4">
                  <div className="glass-card p-4 h-100">
                    <div className="premium-icon mb-3" style={{width: '60px', height: '60px', fontSize: '1.5rem'}}>
                      📧
                    </div>
                    <h6 className="fw-bold text-white mb-2">Email</h6>
                    <p className="text-white-50 mb-0">hello@premiumland.com</p>
                  </div>
                </Col>
                <Col md={4} className="mb-4">
                  <div className="glass-card p-4 h-100">
                    <div className="premium-icon mb-3" style={{width: '60px', height: '60px', fontSize: '1.5rem'}}>
                      📱
                    </div>
                    <h6 className="fw-bold text-white mb-2">Телефон</h6>
                    <p className="text-white-50 mb-0">+1234567890</p>
                  </div>
                </Col>
                <Col md={4} className="mb-4">
                  <div className="glass-card p-4 h-100">
                    <div className="premium-icon mb-3" style={{width: '60px', height: '60px', fontSize: '1.5rem'}}>
                      💬
                    </div>
                    <h6 className="fw-bold text-white mb-2">Telegram</h6>
                    <p className="text-white-50 mb-0">@premiumland_support</p>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ========== ПРЕМИУМ ФУТЕР ========== */}
      {/* 
        Стильный футер с градиентным фоном и дополнительной информацией
        - premium-footer - кастомный класс с градиентом
      */}
      <footer className="premium-footer text-white py-5">
        <Container>
          <Row className="align-items-center">
            {/* Левая часть с логотипом и описанием */}
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="d-flex align-items-center mb-3">
                <h4 className="fw-bold text-premium-primary mb-0">✨ PremiumLand</h4>
              </div>
              <p className="text-white-50 mb-3">
                Створюємо цифрові рішення, які змінюють світ на краще
              </p>
              
              {/* Социальные сети */}
              <div className="d-flex gap-3">
                <Button variant="outline-light" size="sm" className="rounded-circle" style={{width: '40px', height: '40px', padding: '0'}}>
                  📘
                </Button>
                <Button variant="outline-light" size="sm" className="rounded-circle" style={{width: '40px', height: '40px', padding: '0'}}>
                  📸
                </Button>
                <Button variant="outline-light" size="sm" className="rounded-circle" style={{width: '40px', height: '40px', padding: '0'}}>
                  🐦
                </Button>
                <Button variant="outline-light" size="sm" className="rounded-circle" style={{width: '40px', height: '40px', padding: '0'}}>
                  💼
                </Button>
              </div>
            </Col>
            
            {/* Правая часть с дополнительными ссылками */}
            <Col lg={6}>
              <Row>
                <Col md={6} className="mb-3">
                  <h6 className="fw-bold text-white mb-3">Послуги</h6>
                  <ul className="list-unstyled">
                    <li><a href="#" className="text-white-50 text-decoration-none small">Веб-розробка</a></li>
                    <li><a href="#" className="text-white-50 text-decoration-none small">Мобільні додатки</a></li>
                    <li><a href="#" className="text-white-50 text-decoration-none small">UI/UX Дизайн</a></li>
                    <li><a href="#" className="text-white-50 text-decoration-none small">Консалтинг</a></li>
                  </ul>
                </Col>
                <Col md={6} className="mb-3">
                  <h6 className="fw-bold text-white mb-3">Компанія</h6>
                  <ul className="list-unstyled">
                    <li><a href="#" className="text-white-50 text-decoration-none small">Про нас</a></li>
                    <li><a href="#" className="text-white-50 text-decoration-none small">Команда</a></li>
                    <li><a href="#" className="text-white-50 text-decoration-none small">Кар'єра</a></li>
                    <li><a href="#" className="text-white-50 text-decoration-none small">Контакти</a></li>
                  </ul>
                </Col>
              </Row>
            </Col>
          </Row>
          
          <hr className="my-4" style={{borderColor: 'rgba(255,255,255,0.2)'}} />
          
          {/* Нижняя часть футера */}
          <Row className="align-items-center">
            <Col md={6}>
              <p className="mb-0 text-white-50 small">
                &copy; 2025 PremiumLand. Усі права захищені.
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <p className="mb-0 text-white-50 small">
                Створено з 💜 та інноваційними технологіями
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
}

export default App;
