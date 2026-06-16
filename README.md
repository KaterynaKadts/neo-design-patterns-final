# Генератор резюме (Final)

Проєкт демонструє використання п'яти патернів проєктування для генерації резюме з JSON файлу.

## Патерни

1. **Facade (`ResumePage`)**: Надає єдину точку входу `init()`, яка приховує логіку завантаження даних, парсингу та рендеру сторінки.
2. **Template Method (`AbstractImporter`, `ResumeImporter`)**: Базовий клас задає алгоритм `importAndRender` (fetch -> validate -> map -> render). `ResumeImporter` реалізує конкретні кроки валідації та рендеру для резюме.
3. **Factory Method (`BlockFactory`)**: Централізовано створює інстанси відповідних блоків (`HeaderBlock`, `SkillsBlock`, тощо) на основі ключа з JSON.
4. **Composite (`ExperienceBlock`, `ProjectBlock`)**: `ExperienceBlock` виступає як контейнер, який ітерується та рекурсивно викликає `render()` у своїх дочірніх листових вузлів `ProjectBlock`.
5. **Decorator (`HighlightDecorator`)**: Динамічно розширює функціональність `ProjectBlock`, додаючи йому CSS-клас `.highlight` (якщо `isRecent: true`), не втручаючись у внутрішній код самого блоку.

## Запуск

1. `npm install`
2. `npm run dev`

## Як додати новий блок

1. Створіть інтерфейс для даних у `ResumeModel.ts`.
2. Створіть новий клас блоку (наприклад `CertificatesBlock`), який імплементує `IBlock`.
3. Додайте новий `case` в інструкцію `switch` всередині `BlockFactory.ts`.
4. Додайте ключ нового блоку в масив `keys` у методі `render()` класу `ResumeImporter.ts`.
