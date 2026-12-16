
import { useState } from 'react'
import './App.css'

const interrogations = {
  'Нина Соколова': [
    {
      question: 'Кем вам приходился Марк Белов?',
      answer: 'Мы дружили. Познакомились примерно два года назад, когда он только приехал в Каменск. Сначала просто общались, потом стали довольно близкими друзьями. Я иногда помогала ему с фотографиями для статей.'
    },
    {
      question: 'Чем Марк занимался в последнее время?',
      answer: 'Писал статьи. Последние месяцы особенно увлёкся историей с железной дорогой. Говорил, что там происходит что-то странное. Я не очень понимала подробности, но он был этим буквально одержим.'
    },
    {
      question: 'Замечали ли вы изменения в его поведении?',
      answer: 'Да. Он стал каким-то напряжённым. Иногда мог посреди разговора отвлечься на телефон, проверить сообщения. Я спрашивала, что случилось, но он отшучивался.'
    },
    {
      question: 'Когда вы виделись с ним в последний раз?',
      answer: 'Шестнадцатого февраля. Мы встретились в кафе «Стрелка». Ничего особенного, просто поговорили. Я даже сделала несколько фотографий.'
    },
    {
      question: 'Говорил ли Марк, что ему кто-то угрожает?',
      answer: 'Напрямую — нет. Но однажды он сказал, что ему посоветовали оставить расследование. Я спросила, кто именно, но он не ответил.'
    },
    {
      question: 'Что вы помните о встрече в кафе 16 февраля?',
      answer: 'Марк был немного рассеянным. Несколько раз смотрел на входную дверь. Я ещё пошутила, что он кого-то ждёт. Он только отмахнулся.'
    },
    {
      question: 'Вы заметили кого-нибудь подозрительного в кафе?',
      answer: 'Нет, специально ни за кем не следила. Там были обычные посетители. Я вообще не думала, что эта встреча когда-нибудь станет частью расследования.'
    },
    {
      question: 'Можете ли вы опознать мужчину на заднем плане фотографии?',
      answer: 'Подождите… Кажется, я видела его раньше. Но не могу вспомнить где. На самой фотографии он выглядит знакомым.'
    },
    {
      question: 'Получали ли вы после смерти Марка какие-либо сообщения?',
      answer: 'Да. С незнакомого номера. Всего несколько слов: «Не лезь в это дело». Я сначала подумала, что это какая-то глупая шутка.'
    },
    {
      question: 'Сохранились ли у вас фотографии с той встречи?',
      answer: 'Да, конечно. Я уже передала их следствию. На одной из них, кажется, есть мужчина, которого вы ищете.'
    }
  ],

  'Дима Кравцов': [
    {
      question: 'Кем вам приходился Марк Белов?',
      answer: 'Другом. Познакомились, когда он писал статью про депо. Сначала просто общались, потом стали иногда встречаться. Нормальный был парень.'
    },
    {
      question: 'Когда вы виделись с ним в последний раз?',
      answer: 'Кажется, пятнадцатого февраля. Он хотел кое-что узнать про работу депо. Потом ещё переписывались, но лично я его больше не видел.'
    },
    {
      question: 'Знал ли Марк о каких-нибудь нарушениях на железной дороге?',
      answer: 'Знал. Спрашивал про списанные вагоны, почему некоторые из них продолжают появляться на путях. Я ему сказал, что лучше не лезть. Тут не всё так просто.'
    },
    {
      question: 'Вы сами замечали что-нибудь подозрительное?',
      answer: 'Бывало. Вагоны списывают, а потом они куда-то исчезают. Иногда видел, как на территории бывшего ВРЗ что-то происходит. Но доказательств у меня нет.'
    },
    {
      question: 'Знакомы ли вы с Виктором Семёновым?',
      answer: 'Конечно. Он мастер депо. Работает давно, многие его знают. С «ТрансЛогистиком» он постоянно крутится, хотя официально я не знаю, по каким вопросам.'
    },
    {
      question: 'Обсуждал ли Марк с вами Семёнова?',
      answer: 'Да. Спрашивал, можно ли ему доверять. Я ответил, что не стал бы. Семёнов слишком близко общается с нужными людьми.'
    },
    {
      question: 'Знаете ли вы, с кем Марк собирался встретиться вечером 17 февраля?',
      answer: 'Нет. Он мне ничего не говорил. Хотя в тот день я видел его сообщение, он куда-то торопился.'
    },
    {
      question: 'Почему вы сразу не рассказали следствию о нарушениях в депо?',
      answer: 'А вы бы рассказали? У меня работа, семья. Я не хочу оказаться следующим, кому начнут задавать неудобные вопросы.'
    }
  ]
}

function App() {
  const [activePage, setActivePage] = useState('Главная')
  const [caseOpened, setCaseOpened] = useState(false)
  const [investigationStarted, setInvestigationStarted] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [selectedQuestion, setSelectedQuestion] = useState(null)

  const menu = [
    'Главная',
    'Архив дел',
    'Мои материалы',
    'Мой прогресс',
    'Справочник',
    'Настройки'
  ]

  function openCase() {
    setCaseOpened(true)
    setInvestigationStarted(false)
    setSelectedPerson(null)
    setSelectedQuestion(null)
  }

  function goHome() {
    setCaseOpened(false)
    setInvestigationStarted(false)
    setSelectedPerson(null)
    setSelectedQuestion(null)
    setActivePage('Главная')
  }

  function choosePerson(person) {
    setSelectedPerson(person)
    setSelectedQuestion(null)
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span>CF</span>
          <div>
            <h2>CASE FILES</h2>
            <small>СЛУЖЕБНЫЙ АРХИВ</small>
          </div>
        </div>

        <div className="menu-title">НАВИГАЦИЯ</div>

        <nav>
          {menu.map((item) => (
            <button
              key={item}
              className={activePage === item && !caseOpened ? 'active' : ''}
              onClick={() => {
                setActivePage(item)
                setCaseOpened(false)
                setInvestigationStarted(false)
                setSelectedPerson(null)
                setSelectedQuestion(null)
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot"></span>
          Система активна
          <small>CASE FILES · 2026</small>
        </div>
      </aside>

      <main className="content">
        <header>
          <div>
            <span className="eyebrow">
              ЕДИНАЯ СИСТЕМА РАССЛЕДОВАНИЙ
            </span>
            <h1>
              {selectedPerson
                ? 'Допрос'
                : investigationStarted
                  ? 'Расследование'
                  : caseOpened
                    ? 'Карточка дела'
                    : activePage}
            </h1>
          </div>
          <div className="profile">СЛЕДОВАТЕЛЬ</div>
        </header>

        {selectedPerson ? (
          <section className="case-detail">
            <button
              className="back-button"
              onClick={() => choosePerson(null)}
            >
              ← НАЗАД К СПИСКУ
            </button>

            <span className="eyebrow">ДЕЛО № 001 · ДОПРОС</span>
            <h2>{selectedPerson}</h2>

            <div className="detail-description">
              <h3>Протокол допроса</h3>
              <p>
                Выберите вопрос, чтобы получить ответ
                допрашиваемого.
              </p>
            </div>

            <div className="detail-description">
              <h3>Вопросы</h3>

              {interrogations[selectedPerson].map((item, index) => (
                <button
                  key={index}
                  className="open-case-button"
                  onClick={() => setSelectedQuestion(index)}
                  style={{ display: 'block', marginBottom: '10px' }}
                >
                  {index + 1}. {item.question}
                </button>
              ))}
            </div>

            {selectedQuestion !== null && (
              <div className="detail-description">
                <span className="eyebrow">ОТВЕТ ДОПРАШИВАЕМОГО</span>
                <h3>
                  {interrogations[selectedPerson][selectedQuestion].question}
                </h3>
                <p>
                  «{interrogations[selectedPerson][selectedQuestion].answer}»
                </p>
              </div>
            )}
          </section>
        ) : investigationStarted ? (
          <section className="case-detail">
            <button
              className="back-button"
              onClick={() => setInvestigationStarted(false)}
            >
              ← НАЗАД К ДЕЛУ
            </button>

            <span className="eyebrow">ДЕЛО № 001 · РАССЛЕДОВАНИЕ</span>
            <h2>Последняя остановка</h2>

            <div className="detail-description">
              <h3>Материалы расследования</h3>
              <p>
                Изучайте документы, собирайте улики
                и устанавливайте связи.
              </p>
            </div>

            <div className="detail-description">
              <h3>Допросы</h3>
              <p>
                Выберите человека, чтобы начать или
                продолжить допрос.
              </p>

              {Object.keys(interrogations).map((person) => (
                <button
                  key={person}
                  className="open-case-button"
                  style={{ display: 'block', marginBottom: '10px' }}
                  onClick={() => choosePerson(person)}
                >
                  {person.toUpperCase()} →
                </button>
              ))}
            </div>
          </section>
        ) : caseOpened ? (
          <section className="case-detail">
            <button className="back-button" onClick={goHome}>
              ← НАЗАД К ГЛАВНОЙ
            </button>

            <div className="detail-top">
              <div className="detail-photo">
                <span>ФОТОГРАФИЯ МЕСТА ПРОИСШЕСТВИЯ</span>
                <strong>КАМЕНСК / ЖЕЛЕЗНОДОРОЖНЫЙ УЧАСТОК</strong>
              </div>

              <div className="detail-info">
                <span className="eyebrow">ДЕЛО № 001 · УБИЙСТВО</span>
                <h2>Последняя остановка</h2>
                <p>
                  Гибель независимого журналиста
                  Марка Белова.
                </p>

                <div className="detail-status">
                  <span className="status-dot"></span>
                  ОЖИДАЕТ РАССЛЕДОВАНИЯ
                </div>
              </div>
            </div>

            <div className="detail-facts">
              <div>
                <small>ПОГИБШИЙ</small>
                <strong>Марк Белов, 27 лет</strong>
              </div>
              <div>
                <small>МЕСТО</small>
                <strong>Город Каменск</strong>
              </div>
              <div>
                <small>ТИП ПРОИСШЕСТВИЯ</small>
                <strong>Железнодорожный инцидент</strong>
              </div>
              <div>
                <small>СТАТУС ДЕЛА</small>
                <strong>Не начато</strong>
              </div>
            </div>

            <div className="detail-description">
              <span className="eyebrow">ОБСТОЯТЕЛЬСТВА</span>
              <h3>Краткая информация</h3>
              <p>
                Марк Белов — независимый журналист,
                проживавший в Каменске последние два года.
                Его смерть первоначально связывают
                с несчастным случаем на железной дороге.
              </p>
              <p>
                Однако обстоятельства происшествия
                вызывают вопросы. Следствию предстоит
                установить, что произошло в действительности.
              </p>
            </div>

            <button
              className="start-button"
              onClick={() => setInvestigationStarted(true)}
            >
              НАЧАТЬ РАССЛЕДОВАНИЕ →
            </button>
          </section>
        ) : activePage === 'Главная' ? (
          <>
            <section className="welcome">
              <span>ДОБРО ПОЖАЛОВАТЬ В СИСТЕМУ</span>
              <h2>Каждая деталь имеет значение.</h2>
              <p>
                Изучайте материалы, сопоставляйте факты
                и восстанавливайте ход событий.
              </p>
            </section>

            <section className="stats">
              <div className="stat">
                <small>ВСЕГО ДЕЛ</small>
                <strong>01</strong>
              </div>
              <div className="stat">
                <small>РАССЛЕДУЕТСЯ</small>
                <strong>00</strong>
              </div>
              <div className="stat">
                <small>ЗАВЕРШЕНО</small>
                <strong>00</strong>
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <h2>Последние дела</h2>
                <span>АРХИВ · 2026</span>
              </div>

              <div className="case-card">
                <div className="case-image">
                  <span>CF / 001</span>
                  <small>КАМЕНСК</small>
                </div>

                <div className="case-info">
                  <span>ДЕЛО № 001 · УБИЙСТВО</span>
                  <h3>Последняя остановка</h3>
                  <p>
                    Город Каменск. Обстоятельства гибели
                    журналиста Марка Белова.
                  </p>
                  <small>СТАТУС: ОЖИДАЕТ РАССЛЕДОВАНИЯ</small>

                  <button
                    className="open-case-button"
                    onClick={openCase}
                  >
                    ОТКРЫТЬ ДЕЛО →
                  </button>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="placeholder">
            <span>РАЗДЕЛ СИСТЕМЫ</span>
            <h2>{activePage}</h2>
            <p>Раздел находится в разработке.</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
