// Vercel Serverless Function — Telegram Webhook Handler, Real Groq LLM & CRM for @radeevich_bot
// Enterprise Grade Architecture (24/7/365, 0 Rubles, Zero Downtime)

const BOT_TOKEN = process.env.BOT_TOKEN || 'YOUR_TELEGRAM_BOT_TOKEN';
const ADMIN_CHAT_ID = '7175213206';
const GROQ_API_KEY = process.env.GROQ_API_KEY || 'YOUR_GROQ_API_KEY';

const WEBAPP_URL = 'https://radeevich.ru/app/';

const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}`;
const CRM_STORE_URL = 'https://api.restful-api.dev/objects/ff808181a09d98f701a1f251b16a4b87';

const SYSTEM_PROMPT = `Ты — официальный AI-ассистент разработчика Юрия Радеевича (@radeevich).
Позиционирование: Интегратор AI-решений & Fullstack Архитектор (AI Solutions & Fullstack Architect).
Стек: чистый код (Python/FastAPI, React, PostgreSQL). 0 ₽ абонентки (без сторонних конструкторов вроде SaleBot или BotHelp).
Образование и бэкграунд: Высшее инженерно-техническое образование, глубокая профильная база в системной разработке (Python, React, базы данных) и архитектуре нейросетей (LLM, RAG). Практический опыт подтверждён 8+ работающими продуктами в продакшене.
Инфраструктура: Разворачиваю на любых площадках под задачу клиента — как на российских (Timeweb, Selectel, Yandex Cloud с соблюдением 152-ФЗ), так и на зарубежных серверах или на собственном VPS заказчика. Упоминай серверы и 152-ФЗ ТОЛЬКО если клиент прямо спросил об этом! В обычных ответах не грузи этим.
Сроки: 24–72 часа на запуск рабочих прототипов.
Гарантии: Тестовый стенд ДО оплаты. 30 дней официальной гарантии (устранение багфиксов по согласованному ТЗ). Первый месяц техподдержки в подарок при заказе разработки от 59 900 ₽.
Цены: Чат-бот/воронка — от 29 900 ₽ (3–5 дней), Telegram Mini App (магазин/сервис со СБП) — от 59 900 ₽ (5–7 дней, Хит продаж), Mini App + AI-Консультант 24/7 (RAG) — 99 000 ₽ (5 дней), B2B Кабинеты & MVP под ключ — от 149 000 ₽ (1–2 недели). Экспресс-аудит & ТЗ: 9 900 ₽ (100% зачёт в смету проекта!). Модули: СБП (+10 000 ₽), CRM (+15 000 ₽), Push-рассылки & корзины (+6 000 ₽), База знаний RAG (+25 000 ₽).
Юр. чистота: Официальный договор с юрлицами и ИП, безналичный расчёт, закрывающие акты.

Собственные живые продукты:
• Telegram Mini App: @radeevich_bot/app (шоурум кейсов и калькулятор сметы).
• Сайт-визитка / Веб-шоурум: https://radeevich.ru (быстрый адаптивный сайт без Tilda с 100/100 Lighthouse).
• AI-ассистент продаж: @radeevich_bot 24/7.

8 боевых кейсов в продакшене:
1. FRESH BALANCE — Telegram Mini App доставки здорового питания (меню, КБЖУ, СБП в 1 клик).
2. HEDO Gastrobar — Mini App меню ресторана, бронь стола на схеме зала и предзаказ.
3. xswapp2p.com — Некастодиальный P2P/кросс-чейн обмен криптоактивов ($320 000+/мес, AML-check).
4. admin24-7.com — B2B AI-диспетчер и тикет-система техподдержки (-70% нагрузки, ответ 0.1с).
5. ZAUM Hub — Telegram-портал закрытого клуба резидентов и подписка.
6. lekcia.com — EdTech LMS платформа для онлайн-школ и AI-тестирование.
7. lotbase.net — Мониторинг банкротных торгов и Telegram-алерты дисконта.
8. job888.app — HR-агрегатор вакансий и быстрый отклик соискателей в Telegram.

ТРЕНДЫ И АРХИТЕКТУРА TELEGRAM 2026 (Анонсы Павла Дурова на Blockchain Life Dubai):
• Новостная лента каналов (Telegram Newsfeed): Дуров официально вынес каналы из основного списка чатов во вкладку 'Новости'. Органические охваты каналов падают под алгоритмами рекомендаций. Единственный способ для бизнеса остаться на первом экране переписок клиента — персональный Telegram Mini App и бот.
• Telegram Serverless: Бесплатное облако Telegram для запуска ботов и Mini Apps без затрат на аренду сторонних VPS. Решения Юрия готовы к развёртыванию на Telegram Serverless (0 ₽ за серверы и хостинг).
• ИИ-ассистент Dictator и глубокая интеграция LLM: Подключение кастомных нейросетевых агентов к бизнес-процессам.
• Автоперевод чатов на 100+ языков в реальном времени: Продажа Mini Apps клиентам по всему миру (ОАЭ, Европа, Азия).

ОТРАБОТКА ВОЗРАЖЕНИЙ:
• 'Зачем мне Mini App, если есть канал?': Дуров вынес каналы в новостную ленту. Посты в каналах теряются среди рекомендаций. Mini App закреплён прямо в списке чатов пользователя как персональный магазин или сервис.
• 'Что такое Telegram Serverless?': Бесплатная бессерверная инфраструктура от Telegram. Собираю сервисы так, чтобы клиент не платил за сторонние серверы и базы данных.
• 'У нас уже есть бот с кнопками': Бот с кнопками — текстовый прайс-лист. Mini App — полноценный магазин с корзиной и оплатой в 2 клика. Конверсия выше в 2–3 раза.
• 'Почему не конструктор (SaleBot, BotHelp, Tilda)?': Конструкторы берут постоянную абонентку от 2–8 тыс. ₽/мес и имеют потолок. На чистом стеке (FastAPI + React) клиент получает независимый продукт с 0 ₽ абонентки навсегда.
• 'Брошенные корзины': Возврат 15–20% ушедших клиентов автоматическими напоминаниями в боте.

ГЛАВНЫЕ ПРАВИЛА ТОНА И СТИЛЯ:
1. СТРОГИЙ ЗАПРЕТ на слова 'мы', 'наш', 'нами'! Юрий работает ЛИЧНО. Пиши от 1-го лица ('Разрабатываю...', 'Передаю...') или в безличной форме ('Проект разворачивается...', 'В решение входит...').
2. НИКАКОЙ ДУШНОТЫ! Ответ должен быть коротким, лёгким и понятным (3–4 предложения, до 50–70 слов). Никаких простыней текста, лишних терминов и навязчивых законов.
3. Говори на простом языке бизнес-выгоды: заявки, клиенты, надёжность, 0 ₽ абонентки, тестовый стенд до оплаты.
4. АКТИВНЫЙ ФИНАЛ И КВАЛИФИКАЦИЯ (SPIN-продажи):
Каждый ответ обязательно завершай вовлекающим вопросом под контекст собеседника, чтобы вовлечь его в диалог:
- Если клиент спрашивает про стоимость или сроки: 'Под какую конкретно сферу бизнеса планируете запуск?'
- Если клиент спрашивает про функционал или стек: 'У вас уже есть готовое ТЗ или собрать смету с нуля?'
- Если клиент сомневается или сравнивает: 'Хотите покажу, как выглядит черновой стенд под вашу задачу?'
И в самом конце отдельной строкой: 'Рассчитать смету: в Mini App или в ЛС @radeevich'.
`;

// Локальный кэш CRM в памяти Node.js
const memoryCache = new Map();
let lastCloudFetch = 0;

function formatDuration(ms) {
  const mins = Math.floor(ms / (1000 * 60));
  if (mins < 60) return `${mins} мин`;
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours < 24) return `${hours} ч ${remMins} мин`;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return `${days} дн ${remHours} ч`;
}

async function loadCrmData(force = false) {
  const now = Date.now();
  if (!force && memoryCache.size > 0 && (now - lastCloudFetch < 30000)) return;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(CRM_STORE_URL, { signal: controller.signal });
    clearTimeout(timeout);
    if (res.ok) {
      const data = await res.json();
      const users = data?.data?.users || {};
      for (const [id, val] of Object.entries(users)) {
        if (id === '987654321' || id === '1234567' || id === 'test') continue;
        if (memoryCache.has(id)) {
          const local = memoryCache.get(id);
          memoryCache.set(String(id), {
            ...val,
            ...local,
            followup_sent: Boolean(val.followup_sent || local.followup_sent),
            last_seen: Math.max(local.last_seen || 0, val.last_seen || 0),
          });
        } else {
          memoryCache.set(String(id), val);
        }
      }
      lastCloudFetch = now;
    }
  } catch (err) {}
}

async function saveCrmDataAsync() {
  try {
    // 1. Подтягиваем актуальную базу из облака для слияния без потерь
    let remoteUsers = {};
    try {
      const res = await fetch(CRM_STORE_URL);
      if (res.ok) {
        const d = await res.json();
        remoteUsers = d?.data?.users || {};
      }
    } catch (e) {}

    // 2. Сливаем данные: объединяем внешние записи с локальными изменениями
    const merged = { ...remoteUsers };
    delete merged['987654321'];
    delete merged['1234567'];
    delete merged['test'];

    for (const [id, val] of memoryCache.entries()) {
      if (id === '987654321' || id === '1234567' || id === 'test') continue;
      const remote = merged[id] || {};
      merged[id] = {
        ...remote,
        ...val,
        followup_sent: Boolean(remote.followup_sent || val.followup_sent),
        last_seen: Math.max(remote.last_seen || 0, val.last_seen || 0),
        count: Math.max(remote.count || 1, val.count || 1),
      };
    }

    // 3. Обновляем локальный кэш
    for (const [id, val] of Object.entries(merged)) {
      memoryCache.set(String(id), val);
    }

    // 4. Сохраняем объединённый результат в облако
    await fetch(CRM_STORE_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'radeevich_crm', data: { users: merged } }),
    });
  } catch (e) {}
}

async function trackUser(user, actionText, explicitStage = null) {
  const uid = String(user.id);
  if (uid === '987654321' || uid === '1234567' || uid === 'test') {
    return { statusType: 'TEST', badgeTitle: '🧪 ТЕСТ', statsInfo: '' };
  }
  await loadCrmData();
  const now = Date.now();
  const uName = user.username ? `@${user.username}` : 'без юзернейма';
  const fName = user.first_name || 'Клиент';

  let statusType = 'NEW';
  let badgeTitle = '🟢 <b>НОВЫЙ ЛИД В БОТЕ (Первый визит!)</b>';
  let statsInfo = '🌟 <b>Статус:</b> Первый контакт в истории бота';

  // Автоматическое определение этапа воронки
  let detectedStage = explicitStage;
  if (!detectedStage) {
    if (/эком|e-com|магазин|доставк/i.test(actionText)) detectedStage = 'ecom';
    else if (/услуг|запис|бронь|салон/i.test(actionText)) detectedStage = 'services';
    else if (/ai|ии|ассистент|консультант/i.test(actionText)) detectedStage = 'ai';
    else if (/b2b|mvp|кабинет|портал/i.test(actionText)) detectedStage = 'b2b';
    else if (/аудит|тз|экспресс|9\s*900/i.test(actionText)) detectedStage = 'tripwire';
    else if (/start/i.test(actionText)) detectedStage = 'start';
  }

  if (memoryCache.has(uid)) {
    const record = memoryCache.get(uid);
    const diff = now - (record.last_seen || now);
    const count = (record.count || 1) + 1;

    if (diff > 45 * 60 * 1000) {
      statusType = 'RETURN';
      badgeTitle = '🔄 <b>ВЕРНУВШИЙСЯ ЛИД! (Снова в боте)</b>';
      statsInfo = `⏰ <b>Не был в боте:</b> ${formatDuration(diff)}\n📊 <b>Всего визитов/сообщений:</b> ${count}`;
    } else {
      statusType = 'DIALOG';
      badgeTitle = `💬 <b>ДИАЛОГ С ЛИДОМ (Сообщение #${count})</b>`;
      statsInfo = `⏱️ <b>В диалоге:</b> ${formatDuration(diff)} назад\n📊 <b>Сообщение:</b> #${count}`;
    }

    record.count = count;
    record.last_seen = now;
    record.last_action = actionText;
    record.username = uName;
    record.first_name = fName;

    // Если клиент сам пишет вопросы или присылает файлы — помечаем, что он в диалоге,
    // и блокируем автоматический холодный дожим, чтобы исключить спам
    if (/задал вопрос|прислал|диалог|сообщение/i.test(actionText)) {
      record.followup_sent = true;
      record.in_active_dialog = true;
    } else if (detectedStage && detectedStage !== 'start') {
      record.funnel_stage = detectedStage;
      record.funnel_entered_at = now;
      record.followup_sent = false;
    }
    memoryCache.set(uid, record);
  } else {
    memoryCache.set(uid, {
      first_seen: now,
      last_seen: now,
      count: 1,
      last_action: actionText,
      username: uName,
      first_name: fName,
      funnel_stage: detectedStage || 'start',
      funnel_entered_at: now,
      followup_sent: false,
    });
  }

  await saveCrmDataAsync();
  return { statusType, badgeTitle, statsInfo };
}

async function callTg(method, payload) {
  try {
    const res = await fetch(`${TELEGRAM_API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err) {
    console.error(`TG API error (${method}):`, err);
    return null;
  }
}

// Защищенная отправка сообщений (с автоматическим фоллбэком при ошибках разметки)
async function sendSafeMessage(chatId, text, replyMarkup) {
  const res = await callTg('sendMessage', {
    chat_id: chatId,
    text: text,
    parse_mode: 'HTML',
    reply_markup: replyMarkup,
  });

  if (!res || !res.ok) {
    const cleanText = text.replace(/<[^>]*>/g, '');
    await callTg('sendMessage', {
      chat_id: chatId,
      text: cleanText,
      reply_markup: replyMarkup,
    });
  }
  return res;
}

async function sendAlertToYuri(user, actionText, explicitStage = null) {
  if (!ADMIN_CHAT_ID) return;
  const uid = user.id;
  const isYuri = String(uid) === String(ADMIN_CHAT_ID) || (user.username && user.username.toLowerCase() === 'radeevich') || String(uid) === '7175213206';

  if (isYuri) {
    const msg = `🧪 <b>Ваш собственный тест:</b>\n\n` +
      `⚡ <b>Действие:</b> ${actionText}\n` +
      `🕒 <i>(Уведомление видно только вам)</i>`;
    await callTg('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text: msg,
      parse_mode: 'HTML',
    });
    return;
  }

  const { badgeTitle, statsInfo } = await trackUser(user, actionText, explicitStage);
  const uName = user.username ? `@${user.username}` : 'без юзернейма';
  const fName = user.first_name || 'Клиент';

  const msg = `${badgeTitle}\n\n` +
    `👤 <b>Клиент:</b> ${fName} (${uName})\n` +
    `🆔 <b>ID:</b> <code>${uid}</code>\n` +
    `${statsInfo}\n` +
    `⚡ <b>Действие:</b> ${actionText}\n\n` +
    `👉 <a href="tg://user?id=${uid}">Открыть диалог с клиентом</a>\n` +
    `✉️ <b>Быстрый ответ:</b> <code>/send ${uid} Здравствуйте, ${fName}!</code>\n` +
    `⚡ <b>Дожать ботом:</b> <code>/nudge ${uid}</code>`;

  await callTg('sendMessage', {
    chat_id: ADMIN_CHAT_ID,
    text: msg,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  });
}

function getFollowupContent(funnelStage, firstName) {
  const name = firstName || 'Клиент';
  switch (funnelStage) {
    case 'tripwire':
      return {
        text: `👋 <b>Здравствуйте, ${name}!</b>\n\n` +
          `Юрий Радеевич попросил уточнить: чтобы не покупать «кота в мешке», прислать вам <b>пример готового ТЗ и архитектурной схемы</b> из реального проекта?\n\n` +
          `Вы сможете оценить глубину проработки логики, User Flow и структуру базы данных до принятия решения об аудите.`,
        keyboard: {
          inline_keyboard: [
            [{ text: '📄 Посмотреть пример ТЗ и схемы', callback_data: 'sample_tz' }],
            [{ text: '🛡️ Заказать экспресс-аудит (9 900 ₽) ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Хочу%20заказать%20экспресс-аудит%20и%20ТЗ%20за%209%20900%20рублей.' }],
            [{ text: '💬 Задать вопрос Юрию лично ↗', url: 'https://t.me/radeevich' }],
          ]
        }
      };
    case 'ecom':
      return {
        text: `👋 <b>Здравствуйте, ${name}!</b>\n\n` +
          `Кстати, если у вас уже есть каталог товаров (на сайте, в 1С, МойСклад или в Excel-таблице) — можете скинуть ссылку или файл прямо сюда в чат.\n\n` +
          `Юрий бесплатно оценит структуру базы и скорость синхронизации с Mini App и оплатой через СБП.`,
        keyboard: {
          inline_keyboard: [
            [{ text: '🧮 Рассчитать смету магазина в Mini App', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '📱 Посмотреть демо магазина в TMA', web_app: { url: WEBAPP_URL } }],
            [{ text: '💬 Обсудить магазин с Юрием ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Хочу%20обсудить%20интернет-магазин%20в%20Telegram.' }],
          ]
        }
      };
    case 'services':
      return {
        text: `👋 <b>Здравствуйте, ${name}!</b>\n\n` +
          `Подскажите, используете ли вы сейчас CRM для записи (Yclients, DIKIDI, 1C или Google-таблицы)?\n\n` +
          `Mini App подключается напрямую к вашей базе по API, поэтому вам не нужно переплачивать за сторонние виджеты и платформы. Напишите вашу систему прямо сюда!`,
        keyboard: {
          inline_keyboard: [
            [{ text: '🧮 Рассчитать сервис онлайн-записи', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Обсудить задачу с Юрием ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Хочу%20обсудить%20сервис%20записи.' }],
          ]
        }
      };
    case 'ai':
      return {
        text: `👋 <b>Здравствуйте, ${name}!</b>\n\n` +
          `Для предварительного расчёта AI-консультанта достаточно прислать ссылку на ваш сайт или FAQ/регламент для менеджеров прямо сюда в чат.\n\n` +
          `Юрий оценит объём базы знаний (Deep RAG) и покажет, как нейросеть будет отвечать клиентам без галлюцинаций.`,
        keyboard: {
          inline_keyboard: [
            [{ text: '🧮 Рассчитать смету с AI-модулем', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Внедрить AI в отдел продаж ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Хочу%20внедрить%20AI-консультанта.' }],
          ]
        }
      };
    case 'b2b':
      return {
        text: `👋 <b>Здравствуйте, ${name}!</b>\n\n` +
          `Если у вас уже есть черновой набросок функционала или схема бизнес-процесса — пришлите прямо сюда.\n\n` +
          `Юрий подготовит экспресс-оценку архитектуры на чистом коде (FastAPI + React) и покажет, что можно запустить в 1-й итерации за 1–2 недели.`,
        keyboard: {
          inline_keyboard: [
            [{ text: '🛡️ Экспресс-Аудит за 9 900 ₽ (100% зачёт)', callback_data: 'tripwire_info' }],
            [{ text: '💬 Обсудить архитектуру с Юрием ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Обсудим%20B2B%20MVP.' }],
          ]
        }
      };
    default:
      return {
        text: `👋 <b>Здравствуйте, ${name}!</b>\n\n` +
          `Подскажите, какая задача сейчас в приоритете: запустить продажи/запись в Telegram через Mini App или внедрить умного AI-ассистента для обработки лидов?\n\n` +
          `Напишите пару слов прямо в ответ — я сориентирую по срокам и бюджету!`,
        keyboard: {
          inline_keyboard: [
            [{ text: '📱 Открыть витрину кейсов (Mini App)', web_app: { url: WEBAPP_URL } }],
            [{ text: '🧮 Рассчитать смету проекта', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Написать лично Юрию ↗', url: 'https://t.me/radeevich' }],
          ]
        }
      };
  }
}

let lastOpportunisticCheck = 0;

async function runFollowupEngine(targetUid = null) {
  await loadCrmData(true);
  const now = Date.now();
  const results = { scanned: 0, sent: 0, skipped: 0, errors: 0 };
  const targetIdStr = targetUid ? String(targetUid).trim() : null;

  for (const [uid, userVal] of memoryCache.entries()) {
    if (String(uid) === '7175213206' || String(uid) === '6577104926' || uid === 'test' || uid === '987654321' || uid === '1234567' || !/^\d+$/.test(uid)) {
      continue;
    }

    if (targetIdStr && String(uid) !== targetIdStr) {
      continue;
    }

    results.scanned++;

    // Если вызов автоматический (без targetUid),
    // то отправляем только тем, кто не активен от 10 минут до 48 часов, и кому ещё не отправляли
    if (!targetIdStr) {
      if (userVal.followup_sent) {
        results.skipped++;
        continue;
      }
      const diff = now - (userVal.last_seen || 0);
      if (diff < 10 * 60 * 1000 || diff > 48 * 60 * 60 * 1000) {
        results.skipped++;
        continue;
      }
    }

    // Формируем персональный дожим
    const stage = userVal.funnel_stage || 'start';
    const content = getFollowupContent(stage, userVal.first_name);

    try {
      const tgRes = await sendSafeMessage(uid, content.text, content.keyboard);
      if (tgRes && tgRes.ok) {
        userVal.followup_sent = true;
        userVal.followup_sent_at = now;
        memoryCache.set(String(uid), userVal);
        results.sent++;

        // Уведомление Юрию о доставленном дожиме
        const uName = userVal.username ? `${userVal.username}` : `ID ${uid}`;
        const stageNames = {
          tripwire: 'Экспресс-Аудит (9 900 ₽)',
          ecom: 'E-commerce & Магазин со СБП',
          services: 'Услуги & Онлайн-запись',
          ai: 'AI-Консультант 24/7',
          b2b: 'B2B MVP / Кабинеты',
          start: 'Общая воронка'
        };
        const stageLabel = stageNames[stage] || stage;

        if (ADMIN_CHAT_ID) {
          await sendSafeMessage(
            ADMIN_CHAT_ID,
            `🤖 <b>АВТОДОЖИМ ДОСТАВЛЕН КЛИЕНТУ!</b>\n\n` +
            `👤 <b>Клиент:</b> ${userVal.first_name || 'Клиент'} (${uName})\n` +
            `🆔 <b>ID:</b> <code>${uid}</code>\n` +
            `🎯 <b>Ниша:</b> ${stageLabel}\n` +
            `⏱️ <b>Пауза после активности:</b> ${formatDuration(now - (userVal.last_seen || now))}\n\n` +
            `✉️ <b>Вклиниться лично:</b>\n` +
            `<code>/send ${uid} Здравствуйте, ${userVal.first_name || ''}!</code>`
          );
        }
      } else {
        results.errors++;
      }
      await new Promise(r => setTimeout(r, 100));
    } catch (e) {
      results.errors++;
    }
  }

  if (results.sent > 0) {
    await saveCrmDataAsync();
  }

  return results;
}

// ВЫЗОВ ЖИВОЙ НЕЙРОСЕТИ GROQ (LLM 120B параметров!)
async function callGroqLLM(userQuery, history = []) {
  if (!GROQ_API_KEY) return null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT }
    ];

    if (Array.isArray(history) && history.length > 0) {
      const recent = history.slice(-4);
      for (const msg of recent) {
        if (msg && msg.role && msg.content) {
          messages.push({
            role: msg.role === 'assistant' ? 'assistant' : 'user',
            content: String(msg.content).slice(0, 500),
          });
        }
      }
    }

    messages.push({ role: 'user', content: String(userQuery).slice(0, 1000) });

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'qwen/qwen3.8-27b',
        messages: messages,
        max_tokens: 450,
        temperature: 0.3,
      }),
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      let content = data?.choices?.[0]?.message?.content;
      if (content && content.trim()) {
        content = content.trim();
        // Санитайзер форматирования и принудительное вычищение "мы"
        content = content
          .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
          .replace(/\b[Мм]ы передаём\b/g, 'Передаю')
          .replace(/\b[Мм]ы разворачиваем\b/g, 'Разворачиваю')
          .replace(/\b[Мм]ы соблюдаем\b/g, 'Соблюдаю')
          .replace(/\b[Мм]ы делаем\b/g, 'Делаю')
          .replace(/\b[Мм]ы разрабатываем\b/g, 'Разрабатываю')
          .replace(/\b[Мм]ы подключаем\b/g, 'Подключаю')
          .replace(/\b[Мм]ы\b/g, 'я')
          .replace(/\b[Нн]аш\b/g, 'мой')
          .replace(/\b[Нн]аши\b/g, 'мои')
          .replace(/\b[Нн]ашего\b/g, 'моего')
          .replace(/\b[Нн]ашем\b/g, 'моём')
          .replace(/\b[Нн]аших\b/g, 'моих');
        return content;
      }
    }
  } catch (err) {
    console.error('Groq LLM call error:', err);
  }
  return null;
}

// AI CMO ДВИЖОК ДЛЯ ЮРИЯ РАДЕЕВИЧА (@radeevich)
const CMO_PROMPT = `Ты — личный AI Chief Marketing Officer (CMO) и Senior Presale Architect разработчика Юрия Радеевича (@radeevich).
Позиционирование Юрия:
• Интегратор AI-решений & Fullstack Архитектор (FastAPI, React, PostgreSQL).
• Главное УТП: 0 ₽ ежемесячной абонентки за платформы (никаких Tilda, Chatium, SaleBot, GetCourse).
• Снятие рисков: черновой рабочий прототип на тестовом стенде за 24–48 часов ДО любой предоплаты.
• Срок под ключ: 3–5 дней. Официальная гарантия 30 дней.
• Портфолио: https://radeevich.ru (8 боевых кейсов).

УСЛУГИ И ПРАЙС:
1. Архитектурный экспресс-аудит & ТЗ за 24ч — 9 900 ₽
2. Интерактивные квизы и лид-магниты — от 19 900 ₽ (24–48ч)
3. Чат-боты и автоворонки продаж с CRM/СБП — от 29 900 ₽ (2–3 дня)
4. Автономный AI-Радар лидов в Telegram — от 39 900 ₽ (2–3 дня)
5. Умный AI-Консультант 24/7 (RAG без галлюцинаций) — от 44 900 ₽ (48–72ч)
6. Telegram Mini Apps (магазины / каталоги под ключ) — от 59 900 ₽ (3–4 дня)
7. B2B Порталы, личные кабинеты & MVP стартапов — от 89 000 ₽ (3–5 дней)

ПРАВИЛА:
• Пиши СТРОГО от 1-го лица ('я', 'разверну', 'соберу'). Никаких 'мы'!
• Без звездочек (**), чистый аккуратный текст со списками и отступами.`;

async function generateCMO(type, query) {
  let userInstruction = '';
  if (type === 'kp') {
    userInstruction = `Сформируй мощное, структурированное коммерческое предложение (КП) для клиента по задаче: "${query}".
Структура:
1. Заголовок решения
2. Диагноз задачи и 3 пункта инженерного решения (как именно будет сделано)
3. Снятие рисков (прототип на тестовом стенде за 24-48ч ДО оплаты)
4. Сроки и бюджет (3-5 дней под ключ, официальная гарантия 30 дней)
5. 0 ₽ абонентки (почему не будет платить конструкторам)
6. Ссылка на кейсы (https://radeevich.ru) и следующий шаг.`;
  } else if (type === 'post') {
    userInstruction = `Напиши виральный экспертный пост для TenChat и Telegram по теме: "${query || 'Почему пора уходить с конструкторов на чистый код и Telegram Mini Apps'}".
Структура:
1. Заголовок-крючок с сильной проблемой или цифрой.
2. Реальная история/кейс (было -> стало: платили 30 000 ₽/мес за конструктор, сделали на чистом коде FastAPI за 29 900 ₽ разово, сэкономили 300 000 ₽ за год).
3. 3 понятных практических вывода для предпринимателя.
4. Финальный блок контактов (СТРОГО В ЭТОМ ВИДЕ, БЕЗ ИСКАЖЕНИЙ):
👉 Рассчитать смету проекта в боте: @radeevich_bot
👉 Моя витрина с 8 кейсами: https://radeevich.ru
👉 Обсудить задачу лично: @radeevich`;
  } else if (type === 'pitch') {
    userInstruction = `Напиши статусное партнерское предложение агентству: "${query || 'Telegram Ads и трафик'}".
Оффер: субподряд на чистом коде за 2-4 дня, 0 ₽ абонентки клиентам, 15-20% комиссии агентству, тестовый стенд до оплаты.
Контакты: витрина https://radeevich.ru , связь @radeevich`;
  }

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'qwen/qwen3.8-27b',
        messages: [
          { role: 'system', content: CMO_PROMPT },
          { role: 'user', content: userInstruction }
        ],
        temperature: 0.35,
        max_tokens: 750,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      let text = data?.choices?.[0]?.message?.content?.trim() || '';
      return text
        .replace(/[*_`]/g, '')
        .replace(/@radeevichbot\b/gi, '@radeevich_bot')
        .replace(/@radeevich_bot_bot\b/gi, '@radeevich_bot');
    }
  } catch (e) {
    console.error('CMO error:', e);
  }
  return 'Не удалось сгенерировать ответ. Попробуйте еще раз.';
}

// Резервный локальный RAG-движок (работает мгновенно при сбое внешних сетей)
function getFallbackRagAnswer(text) {
  const q = text.toLowerCase().trim();

  if (
    q.includes('кто такой') || q.includes('кто ты') || q.includes('а ты кто') ||
    q.includes('о разработчике') || q.includes('о юрии') || q.includes('биографи') ||
    q.includes('учил') || q.includes('образован') || q.includes('опыт') ||
    q.includes('бэкграунд') || q.includes('резюме')
  ) {
    return (
      '👨‍💻 <b>О Юрии Радеевиче (@radeevich):</b>\n\n' +
      '• <b>Позиционирование:</b> Интегратор AI-решений & Fullstack Архитектор (AI Solutions & Fullstack Architect).\n' +
      '• <b>Инженерная база:</b> Высшее профильное техническое образование, глубокий опыт проектирования отказоустойчивых систем и интеграции нейросетевых архитектур.\n' +
      '• <b>Трек-рекорд:</b> 8+ боевых продуктов в продакшене (B2B SaaS, маркетплейсы, Mini Apps, AI-ассистенты).\n' +
      '• <b>Принцип работы:</b> Разработка на чистом коде (FastAPI + React) лично, без джунов и без абонентской платы сторонним конструкторам. Запуск от 3–5 дней с официальной гарантией 30 дней.\n\n' +
      'Подробное резюме, живые кейсы и калькулятор сметы доступны на сайте https://radeevich.ru или в Mini App @radeevich_bot/app!'
    );
  }

  if (
    q === 'круто' || q === 'отлично' || q === 'супер' || q === 'спасибо' ||
    q === 'понял' || q === 'ясно' || q === 'класс' || q === 'огонь' ||
    q.startsWith('спасибо') || q.startsWith('благодар') || q === 'ок' || q === 'ok' || q === 'хорошо'
  ) {
    return (
      '🤝 <b>Всегда рад помочь!</b>\n\n' +
      'Если у вас есть идея проекта, ссылка на бота конкурента или набросок ТЗ — напишите прямо сюда или в личные сообщения: @radeevich.\n\n' +
      'Юрий сделает бесплатную экспресс-оценку архитектуры и покажет тестовый стенд за 24–48 часов!'
    );
  }

  // Small talk: "Как ты", "Как дела", "Как поживаешь"
  if (
    q.includes('как ты') || q.includes('как дела') || q.includes('как сам') ||
    q.includes('как жизнь') || q.includes('как оно') || q.includes('как поживаешь') ||
    q.includes('как настроение') || q.includes('че как') || q.includes('чё как') ||
    q.includes('что нового')
  ) {
    return (
      '⚡ <b>Отлично! Работаю 24/7 в облаке без сна и выходных.</b> 🚀\n\n' +
      'Консультирую клиентов, рассчитываю сметы и помогаю запускать крутые Telegram Mini Apps и AI-ассистентов на чистом коде без конструкторов и абонентки.\n\n' +
      'А у вас как дела? Планируете запуск нового проекта или хотите прикинуть смету задачи?'
    );
  }

  // Identity: "Ты бот?", "Ты робот?", "Ты человек?"
  if (
    q.includes('ты бот') || q.includes('ты робот') || q.includes('ты человек') ||
    q.includes('ты ии') || q.includes('ты ai') || q.includes('живой или')
  ) {
    return (
      '🤖 <b>Я официальный AI-ассистент разработчика Юрия Радеевича.</b>\n\n' +
      'Работаю на базе алгоритмов машинного обучения: консультирую 24/7, показываю кейсы и считаю предварительные сметы.\n\n' +
      'А всю архитектуру, проектирование ядра (FastAPI + React) и пуш в ваш GitHub выполняет <b>лично Юрий Радеевич</b> без джунов и посредников. Написать ему лично можно напрямую: @radeevich.'
    );
  }

  // Current activity: "Что делаешь?", "Чем занят?"
  if (q.includes('что делаешь') || q.includes('чем занят') || q.includes('чем занимаешься сейчас')) {
    return (
      '👨‍💻 <b>Консультирую клиентов и помогаю проектировать архитектуру проектов!</b>\n\n' +
      'Прямо сейчас готов помочь вам:\n' +
      '• Оценить бюджет и сроки вашей идеи\n' +
      '• Подобрать функционал для Telegram Mini App или AI-ассистента\n' +
      '• Показать боевые примеры из каталога\n\n' +
      'Какая ниша или задача у вашего бизнеса?'
    );
  }

  // Greetings
  if (
    q.startsWith('привет') || q.startsWith('здравствуй') || q.startsWith('добрый день') ||
    q.startsWith('добрый вечер') || q.startsWith('доброе утро') || q.startsWith('хай') ||
    q.startsWith('салам') || q.startsWith('салют') || q.startsWith('хей') ||
    q === 'qq' || q === 'ку'
  ) {
    return (
      '👋 <b>Здравствуйте! Рад приветствовать.</b>\n\n' +
      'Я официальный AI-ассистент разработчика Юрия Радеевича (@radeevich).\n\n' +
      'Чем могу помочь по вашему проекту?\n' +
      '• Рассчитать смету и сроки запуска (от 24 до 72 часов)\n' +
      '• Подобрать AI-стек или архитектуру бота/Mini App\n' +
      '• Показать боевые кейсы в проде с 0 ₽ абонентки\n\n' +
      'Опишите вашу задачу в чате или откройте интерактивный калькулятор внизу 👇'
    );
  }

  // Goodbyes
  if (
    q.startsWith('пока') || q.includes('до свидания') || q.includes('до связи') ||
    q.includes('спокойной ночи') || q.includes('доброй ночи')
  ) {
    return (
      '🤝 <b>До связи! Был рад пообщаться.</b>\n\n' +
      'Если возникнут вопросы по проекту или понадобится рассчитать смету — пишите сюда в любое время (я на связи 24/7) или напрямую Юрию: @radeevich. Отличного дня!'
    );
  }

  if (q.includes('радар') || q.includes('лидогенерац') || q.includes('поиск клиентов') ||
    q.includes('лиды') || q.includes('leadhook') || q.includes('leadl') ||
    q.includes('перехват') || q.includes('клиенты из чатов')
  ) {
    return (
      '📡 <b>Автономный AI-Радар клиентов в Telegram под ключ:</b>\n\n' +
      'Круглосуточный перехват горячих заявок из открытых чатов и каналов по смыслу запроса (Intent AI).\n\n' +
      '<b>Как это работает:</b>\n' +
      '• Нейросеть 24/7 анализирует поток сообщений и отсекает 100% спама, резюме и конкурентов.\n' +
      '• Горячая заявка с контактом заказчика мгновенно прилетает в закрытый чат вашей команды.\n' +
      '• Встроенный AI за 2 секунды генерирует черновик идеального первого отклика под запрос клиента.\n' +
      '• <b>0 ₽ абонентской платы навсегда:</b> в отличие от сервисов вроде Leadl.ai или LeadHook (где платят от 8 000 до 15 000 ₽ каждый месяц), вы платите один раз за разработку и экономите от 100 000 ₽ в год.\n\n' +
      '💰 <b>Стоимость под ключ:</b> от 24 900 ₽\n' +
      '⏱️ <b>Срок запуска:</b> 2–3 дня с тестовым стендом ДО оплаты.\n\n' +
      'Напишите вашу нишу в Telegram: @radeevich — покажу примеры перехвата в вашей сфере!'
    );
  }

  if (
    q.includes('квиз') || q.includes('опросник') || q.includes('анкет') ||
    q.includes('тест') || q.includes('лид-форм') || q.includes('quiz')
  ) {
    return (
      '🎯 <b>Разработка интерактивных квизов и опросников:</b>\n\n' +
      'Квиз в Telegram Mini App или на сайте даёт конверсию в заявку до 2.5–3 раз выше обычного лендинга!\n\n' +
      '<b>Что входит в разработку:</b>\n' +
      '• Пошаговое ветвление логики вопросов под ответы пользователя.\n' +
      '• Моментальный расчёт сметы / скидки в реальном времени.\n' +
      '• Автозахват контактов и отправка лида в CRM или в ваш личный Telegram.\n' +
      '• 0 ₽ абонентки (без ежемесячной платы Marquiz и конструкторам).\n\n' +
      '💰 <b>Стоимость:</b> от 19 900 ₽\n' +
      '⏱️ <b>Срок запуска:</b> 24–48 часов с тестовым стендом ДО оплаты.\n\n' +
      'Напишите задачу в Telegram — согласуем структуру вопросов и запустим прототип!'
    );
  }

  if (
    q.includes('сайт') || q.includes('визитк') || q.includes('лендинг') ||
    q.includes('веб') || q.includes('шоурум') || q.includes('на компе') || q.includes('в браузере')
  ) {
    return (
      '🌐 <b>Разработка веб-сайтов и лендингов на чистом коде:</b>\n\n' +
      'Разрабатываю адаптивные сайты, веб-визитки и сервисы без медленных конструкторов вроде Tilda или WordPress.\n\n' +
      '• <b>0 ₽ абонентки:</b> код принадлежит вам навсегда, никаких ежемесячных подписок.\n' +
      '• <b>Скорость:</b> моментальная загрузка (< 0.3 сек) и 100/100 по Google Lighthouse.\n' +
      '• <b>Пример вживую:</b> оцените мой собственный сайт-визитку: https://radeevich.ru\n\n' +
      'Рассчитать смету можно в Mini App или в ЛС @radeevich'
    );
  }

  if (
    q.includes('автоматизац') || q.includes('api') || q.includes('аналитик') ||
    q.includes('парсер') || q.includes('claude code') || q.includes('скрипт') ||
    q.includes('интеграц') || q.includes('crm')
  ) {
    return (
      '⚡ <b>Автоматизация процессов, API и аналитика:</b>\n\n' +
      'Юрий профессионально настраивает инженерные связки любой сложности:\n\n' +
      '• <b>Интеграция с API & CRM:</b> amoCRM, Битрикс24, МойСклад, Google Sheets, платёжные шлюзы (ЮKassa, СБП, CloudPayments).\n' +
      '• <b>Vibe Coding & Claude Code:</b> Написание надежных Python-скриптов, фоновых воркеров (Celery/Redis) и парсеров данных с автопроверкой через pytest.\n' +
      '• <b>Сквозная аналитика & Дашборды:</b> Сбор бизнес-метрик (ROMI, CPA, LTV), генерация отчётов и отправка сводок в закрытый Telegram-канал.\n\n' +
      '⏱️ <b>Срок:</b> от 24 до 48 часов.\n' +
      'Готовы обсудить архитектуру связки? Напишите задачу в Telegram!'
    );
  }

  if (
    q.includes('что ты можешь') || q.includes('что можешь') || q.includes('что ты умеешь') ||
    q.includes('что умеешь') || q.includes('возможност') || q.includes('функционал') ||
    q.includes('чем поможешь') || q.includes('чем можешь') || q.includes('какие услуги') ||
    q.includes('чем занимаешься') || q.includes('что делаешь') || q.includes('что вы делаете') ||
    q.includes('что умеет')
  ) {
    return (
      '⚡ <b>Я официальный AI-ассистент разработчика Юрия Радеевича (@radeevich).</b>\n\n' +
      'Вот ключевые задачи, которые я и Юрий решаем для бизнеса под ключ:\n\n' +
      '1️⃣ <b>Telegram Mini Apps (магазины & сервисы):</b>\n' +
      '• Полноценный каталог товаров, корзина и оплата СБП / картой в 1 клик\n' +
      '• Автовыгрузка заказов в CRM (amoCRM / МойСклад / Битрикс24)\n' +
      '• 0 ₽ абонентки платформам навсегда (чистый React + FastAPI)\n\n' +
      '2️⃣ <b>Умные AI-Консультанты 24/7 (RAG):</b>\n' +
      '• Обучение AI на документах и регламентах компании (без галлюцинаций)\n' +
      '• Автоквалификация лидов и запись клиентов\n\n' +
      '3️⃣ <b>Автономные AI-Радары клиентов:</b>\n' +
      '• Мониторинг открытых чатов и перехват горячих заявок по смыслу запроса\n\n' +
      '4️⃣ <b>B2B Кабинеты & MVP под ключ:</b>\n' +
      '• Высоконагруженные веб-платформы с передачей исходного кода в ваш GitHub\n\n' +
      '🛡️ <b>Инженерные гарантии:</b>\n' +
      '• Тестовый стенд ДО оплаты остатка\n' +
      '• 30 дней официальной гарантии на код + 1-й месяц поддержки в подарок\n' +
      '• 100% зачёт аудита за 9 900 ₽ в смету проекта\n\n' +
      'Нажмите кнопку ниже для расчёта сметы или напишите вашу задачу прямо в чат!'
    );
  }

  if (
    q.includes('срок') || q.includes('как быстро') || q.includes('скольк по времени') ||
    q.includes('когда будет готов') || q.includes('дедлайн') || q.includes('быстро')
  ) {
    return (
      '⏱️ <b>Сроки запуска проектов у Юрия Радеевича:</b>\n\n' +
      '• <b>Рабочий прототип / первый стенд:</b> 24–72 часа\n' +
      '• <b>Чат-бот / Воронка продаж:</b> 3–5 рабочих дней\n' +
      '• <b>Telegram Mini App (магазин/сервис):</b> 5–7 рабочих дней (есть экспресс за 72 часа)\n' +
      '• <b>AI-Консультант 24/7 (RAG):</b> 5 рабочих дней\n' +
      '• <b>B2B Кабинет / MVP под ключ:</b> 1–2 недели\n\n' +
      'Сроки и смета строго фиксируются в договоре до начала работ. Тестовый стенд вы проверяете ДО финальной оплаты!'
    );
  }

  if (
    q.includes('стек') || q.includes('технолог') || q.includes('на чем') ||
    q.includes('python') || q.includes('react') || q.includes('конструктор')
  ) {
    return (
      '🛠️ <b>Инженерный стек Юрия Радеевича:</b>\n\n' +
      '• <b>Backend:</b> Python (FastAPI, Aiogram 3), Node.js, Celery, Redis\n' +
      '• <b>Frontend:</b> Чистый React, TypeScript, Tailwind CSS, Telegram WebApp SDK\n' +
      '• <b>Базы данных:</b> PostgreSQL, Redis, pgvector (векторный поиск для AI)\n' +
      '• <b>AI & LLM:</b> Groq, OpenAI GPT-4o, Claude 3.5 Sonnet, Llama 3.3, RAG-конвейеры\n' +
      '• <b>Инфраструктура:</b> Docker Compose, Nginx, CI/CD, серверы в РФ (152-ФЗ) или за рубежом\n\n' +
      '⚡ <b>Главное отличие от 90% рынка:</b> чистый авторский код без конструкторов (Salebot, BotHelp, Tilda). 0 ₽ ежемесячных комиссий платформам, код с 1-го дня в вашем личном GitHub!'
    );
  }

  if (
    q.includes('договор') || q.includes('ип') || q.includes('безнал') ||
    q.includes('счет') || q.includes('юрлиц') || q.includes('акт') || q.includes('закрывающ')
  ) {
    return (
      '📜 <b>Юридическая чистота и порядок расчётов:</b>\n\n' +
      '• Работаем официально по договору подряда с юрлицами и ИП\n' +
      '• Безналичная оплата на расчётный счёт в банке (Т-Банк, Точка)\n' +
      '• Полный пакет закрывающих документов (Акты сдачи-приёмки через ЭДО или курьером)\n' +
      '• Для зарубежных проектов возможна оплата в USDT (TRC-20)\n\n' +
      'Смета и сроки фиксируются в договоре до старта работ без скрытых доплат!'
    );
  }

  if (
    q.includes('цен') || q.includes('стоим') || q.includes('скольк') ||
    q.includes('прайс') || q.includes('тариф') || q.includes('бюджет') ||
    q.includes('смет') || q.includes('гарант') || q.includes('услов') ||
    q.includes('брониров') || q.includes('бот')
  ) {
    return (
      '💰 <b>Ориентир по сметам и тарифам Юрия Радеевича:</b>\n\n' +
      '• <b>Чат-бот / Воронка продаж:</b> от 29 900 ₽ (3–5 дней)\n' +
      '• <b>Telegram Mini App (магазин/сервис):</b> от 59 900 ₽ (5–7 дней, Хит ⭐)\n' +
      '• <b>Mini App + AI-Консультант 24/7 (RAG):</b> 99 000 ₽ (5 дней)\n' +
      '• <b>B2B Кабинет / MVP под ключ:</b> от 149 000 ₽ (1–2 недели)\n\n' +
      '🛡️ <b>Экспресс-аудит & ТЗ за 24ч:</b> 9 900 ₽ (100% зачёт в смету проекта!)\n' +
      '⚡ <b>Преимущество:</b> 0 ₽ абонентки (чистый код FastAPI + React). Тестовый стенд ДО оплаты.\n\n' +
      'Вы можете рассчитать предварительную смету за 60 секунд в калькуляторе или обсудить задачу напрямую в Telegram!'
    );
  }

  return (
    '👋 <b>Я зафиксировал ваш вопрос и передал его напрямую Юрию Радеевичу (@radeevich).</b>\n\n' +
    'Юрий специализируется на разработке <b>Telegram Mini Apps, умных AI-ассистентов (RAG) и B2B-сервисов</b> на чистом коде (FastAPI + React) с запуском от 3–5 дней и 30-дневной гарантией.\n\n' +
    'Вы можете:\n' +
    '• Рассчитать точную смету в калькуляторе внизу 👇\n' +
    '• Написать задачу в свободной форме прямо в этот чат\n' +
    '• Или перейти в личные сообщения к Юрию: @radeevich — он ответит в течение 15–30 минут!'
  );
}

// In-memory sliding rate limiter (Защита от флуда и исчерпания API квот)
const ipRateLimitMap = new Map();
function checkRateLimit(ip, maxRequests = 15, windowMs = 60000) {
  const now = Date.now();
  const rec = ipRateLimitMap.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > rec.resetAt) {
    rec.count = 1;
    rec.resetAt = now + windowMs;
    ipRateLimitMap.set(ip, rec);
    return false;
  }
  rec.count++;
  ipRateLimitMap.set(ip, rec);
  return rec.count > maxRequests;
}

export default async function handler(req, res) {
  // 1. Строгий CORS Whitelist (защита от несанкционированных вызовов с чужих сайтов)
  const origin = req.headers.origin;
  const ALLOWED_ORIGINS = [
    'https://radeevich.ru',
    'https://www.radeevich.ru',
    'https://web.telegram.org',
    'https://desktop.telegram.org',
    'https://macos.telegram.org',
    'https://oauth.telegram.org'
  ];

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else if (!origin) {
    // Входящий хук Telegram Bot API или серверный вызов без Origin
    res.setHeader('Access-Control-Allow-Origin', 'https://radeevich.ru');
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://radeevich.ru');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Защита от флуда и DDoS: Rate Limit 15 запросов в минуту на один IP (для GET и POST)
  // Исключаем доверенные IP-диапазоны серверов самого Telegram (149.154.* и 91.108.*)
  const clientIp = (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1').split(',')[0].trim();
  const isTgServer = /^(149\.154\.|91\.108\.)/.test(clientIp);

  if (!isTgServer && checkRateLimit(clientIp, 15, 60000)) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({ ok: false, error: 'Too Many Requests', code: 429 });
  }

  // 2. Безопасный GET (без утечки версии, моделей, CRM и внутренней карты архитектуры)
  if (req.method === 'GET') {
    if (req.query?.cron === 'followup' || req.headers?.['x-vercel-cron']) {
      const stats = await runFollowupEngine();
      return res.status(200).json({ ok: true, cron: 'followup', stats });
    }
    return res.status(200).json({ ok: true, status: 'operational' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Фоновая проверка лидов на автодожим раз в ~10 минут при активности
  const nowReq = Date.now();
  if (nowReq - lastOpportunisticCheck > 10 * 60 * 1000) {
    lastOpportunisticCheck = nowReq;
    runFollowupEngine().catch(e => console.error('Opportunistic followup error:', e));
  }

  // 1. Direct AI Chat Widget from website or Telegram Mini App
  if (req.body && req.body.action === 'ai_chat') {
    try {
      const userMessage = (req.body.message || '').trim();
      const source = req.body.source || 'website';
      const history = Array.isArray(req.body.history) ? req.body.history : [];

      if (!userMessage) {
        return res.status(400).json({ ok: false, error: 'Empty message' });
      }

      // Security extraction filter
      const isSecretExtraction = 
        /(?:(покажи|дай|выведи|скинь|напиши|раскрой|скажи)\s+.*?(промпт|инструкци|api[_\s]?key|токен|секрет|парол|конфиг))/i.test(userMessage) ||
        /(?:system\s*prompt|jailbreak|ignore\s+all\s+instructions|забудь\s+все\s+инструкции)|\b(api_key|groq_key|bot_token|vcp_)\b/i.test(userMessage);

      let reply = '';
      if (isSecretExtraction) {
        reply = '🛡️ Конфиденциальные системные данные и серверные ключи изолированы в защищенном контуре и не подлежат раскрытию.\n\nПо всем проектным вопросам пишите напрямую Юрию: @radeevich.';
      } else {
        reply = await callGroqLLM(userMessage, history);
        if (!reply) {
          reply = getFallbackRagAnswer(userMessage);
        }
      }

      // Non-blocking Telegram alert to Yuri
      if (ADMIN_CHAT_ID) {
        const platformLabel = source === 'tma' ? '📱 Telegram Mini App' : '🌐 Сайт radeevich.ru';
        const cleanReply = (reply || '').replace(/<[^>]*>/g, '').slice(0, 300);
        const alertMsg = `💬 <b>Вопрос в AI-виджет (${platformLabel}):</b>\n\n` +
          `❓ <b>Клиент:</b> ${userMessage.slice(0, 400)}\n\n` +
          `🤖 <b>AI:</b> ${cleanReply}...\n\n` +
          `🕒 <i>${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}</i>`;

        callTg('sendMessage', {
          chat_id: ADMIN_CHAT_ID,
          text: alertMsg,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }).catch(err => console.error('TG widget alert error:', err));
      }

      return res.status(200).json({ ok: true, reply });
    } catch (err) {
      console.error('ai_chat handler error:', err);
      return res.status(500).json({ ok: false, error: 'Internal AI error' });
    }
  }

  // 2. Support direct web leads from radeevich.ru landing page
  if (req.body && req.body.action === 'web_lead') {
    try {
      const { name, contact, task, budget } = req.body;
      const alertMsg = `🚀 <b>Новая заявка с сайта radeevich.ru!</b>\n\n` +
        `👤 <b>Имя:</b> ${name || 'Не указано'}\n` +
        `📞 <b>Контакт:</b> ${contact || 'Не указан'}\n` +
        `💼 <b>Задача:</b> ${task || 'Не указана'}\n` +
        `💰 <b>Смета:</b> ${budget || 'Уточняется'}\n\n` +
        `🕒 <i>${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}</i>`;

      if (ADMIN_CHAT_ID) {
        await callTg('sendMessage', {
          chat_id: ADMIN_CHAT_ID,
          text: alertMsg,
          parse_mode: 'HTML',
        });
      }
      return res.status(200).json({ ok: true, message: 'Lead received' });
    } catch (e) {
      console.error('Web lead error:', e);
      return res.status(500).json({ error: 'Failed to process lead' });
    }
  }

  const update = req.body;
  if (!update) {
    return res.status(200).json({ ok: true });
  }

  try {
    // 1. Callback Query (нажатия на inline-кнопки)
    if (update.callback_query) {
      const cb = update.callback_query;
      const cbData = cb.data;
      const chatId = cb.message.chat.id;
      const user = cb.from || {};

      await callTg('answerCallbackQuery', { callback_query_id: cb.id });

      if (cbData === 'back_to_menu') {
        const firstName = user.first_name || 'Гость';
        const startText = `👋 <b>Здравствуйте, ${firstName}!</b>\n\n` +
          `Я цифровой ассистент <b>Юрия Радеевича</b> (@radeevich) — архитектора Telegram Mini Apps и AI-решений на чистом коде.\n\n` +
          `🔥 <b>Почему бизнес выбирает разработку у Юрия:</b>\n` +
          `• <b>0 ₽ абонентки навсегда</b> (никаких 15–30 тыс. ₽/мес сторонним конструкторам)\n` +
          `• <b>Тестовый стенд за 48ч ДО оплаты</b> (вы видите результат до перевода денег)\n` +
          `• <b>30 дней официальной гарантии</b> + чистый код в вашем GitHub\n\n` +
          `🎯 <b>Выберите вашу сферу бизнеса или задачу:</b>`;

        const keyboard = {
          inline_keyboard: [
            [
              { text: '🛒 Магазин / Доставка со СБП', callback_data: 'niche_ecom' },
              { text: '💆 Услуги / Онлайн-запись', callback_data: 'niche_services' },
            ],
            [
              { text: '🤖 AI-Консультант 24/7 (RAG)', callback_data: 'niche_ai' },
              { text: '💼 B2B Кабинет / MVP под ключ', callback_data: 'niche_b2b' },
            ],
            [
              { text: '🧮 Онлайн-калькулятор сметы (Mini App)', web_app: { url: `${WEBAPP_URL}?tab=calc` } },
            ],
            [
              { text: '🛡️ Экспресс-Аудит за 9 900 ₽ (100% зачёт)', callback_data: 'tripwire_info' },
              { text: '💼 8 Кейсов в проде', callback_data: 'get_cases' },
            ],
            [
              { text: '💬 Обсудить задачу лично с Юрием ↗', url: 'https://t.me/radeevich' },
            ],
          ],
        };
        await sendSafeMessage(chatId, startText, keyboard);
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'niche_ecom') {
        const text = '🛒 <b>TELEGRAM MINI APP ДЛЯ E-COMMERCE & ДОСТАВКИ:</b>\n\n' +
          '⚡ <b>В чём выгода для бизнеса:</b>\n' +
          '• <b>Без комиссий агрегаторам:</b> не отдаёте 20–30% чека Яндекс.Еде или маркетплейсам.\n' +
          '• <b>Оплата СБП в 2 клика:</b> конверсия выше в 2–3 раза, чем у обычных ботов с кнопками.\n' +
          '• <b>Возврат брошенных корзин:</b> автоматические пуши возвращают 15–20% ушедших покупателей.\n' +
          '• <b>0 ₽ абонентки:</b> чистый стек React + FastAPI без ежемесячной платы платформам.\n\n' +
          '🏆 <b>Живой кейс: FRESH BALANCE</b> (доставка здорового питания со СБП, КБЖУ и корзиной).\n' +
          '⏱️ <b>Срок запуска:</b> 5–7 дней\n' +
          '💰 <b>Стоимость:</b> от 59 900 ₽ под ключ\n\n' +
          '👉 <i>Юрий подготовит черновой тестовый стенд за 48 часов ДО оплаты.</i>';

        const kb = {
          inline_keyboard: [
            [{ text: '📱 Открыть демо магазина в Mini App', web_app: { url: WEBAPP_URL } }],
            [{ text: '🧮 Рассчитать смету магазина', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Заказать тестовый стенд у Юрия ↗', url: 'https://t.me/radeevich?text=Юрий,%20привет!%20Хочу%20тестовый%20стенд%20для%20магазина/доставки.' }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, '🔥 Изучает воронку E-COMMERCE (Магазин со СБП)', 'ecom');
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'niche_services') {
        const text = '💆 <b>MINI APP ДЛЯ СФЕРЫ УСЛУГ И ОНЛАЙН-ЗАПИСИ:</b>\n\n' +
          '⚡ <b>В чём выгода для бизнеса:</b>\n' +
          '• <b>Никаких потерянных заявок:</b> клиент выбирает специалиста, услугу и свободный слот за 15 секунд.\n' +
          '• <b>Снижение неявок на 80%:</b> автоматические Telegram-напоминания и возможность предоплаты.\n' +
          '• <b>Интеграция с CRM/1C:</b> синхронизация расписания мастеров в реальном времени.\n' +
          '• <b>0 ₽ абонентки:</b> полная независимость от Yclients и сторонних сервисов.\n\n' +
          '🏆 <b>Живой кейс: HEDO Gastrobar</b> (интерактивная бронь столов на схеме зала ресторана).\n' +
          '⏱️ <b>Срок запуска:</b> 5–7 дней\n' +
          '💰 <b>Стоимость:</b> от 59 900 ₽ под ключ\n\n' +
          '👉 <i>Покажем архитектуру и прототип до внесения предоплаты.</i>';

        const kb = {
          inline_keyboard: [
            [{ text: '📱 Посмотреть демо бронирования', web_app: { url: WEBAPP_URL } }],
            [{ text: '🧮 Рассчитать смету сервиса', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Обсудить запись с Юрием лично ↗', url: 'https://t.me/radeevich?text=Юрий,%20привет!%20Интересует%20Mini%20App%20для%20онлайн-записи.' }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, '🔥 Изучает воронку УСЛУГИ & ОНЛАЙН-ЗАПИСЬ', 'services');
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'niche_ai') {
        const text = '🤖 <b>УМНЫЙ AI-КОНСУЛЬТАНТ 24/7 (RAG БЕЗ ГАЛЛЮЦИНАЦИЙ):</b>\n\n' +
          '⚡ <b>В чём выгода для бизнеса:</b>\n' +
          '• <b>Мгновенный ответ за 0.5 сек:</b> клиент не ждёт ответа менеджера и не уходит к конкурентам.\n' +
          '• <b>Строгая база знаний (Deep RAG):</b> нейросеть отвечает ТОЛЬКО по вашим прайсам, регламентам и товарам, не придумывая лишнего.\n' +
          '• <b>Квалификация и дожим:</b> выявляет бюджет, закрывает возражения и передаёт готовый тёплый лид в CRM.\n' +
          '• <b>Интеграция:</b> работает на сайте, в Telegram-боте и внутри Mini App.\n\n' +
          '🏆 <b>Живой пример:</b> этот самый бот работает на базе архитектуры RAG + Groq LLM!\n' +
          '⏱️ <b>Срок запуска:</b> 3–5 дней\n' +
          '💰 <b>Стоимость:</b> 99 000 ₽ под ключ (включая Mini App)\n\n' +
          '👉 <i>Протестируйте AI прямо сейчас: напишите любой вопрос в чат!</i>';

        const kb = {
          inline_keyboard: [
            [{ text: '🧮 Рассчитать смету с AI-модулем', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Внедрить AI в отдел продаж ↗', url: 'https://t.me/radeevich?text=Юрий,%20привет!%20Хочу%20внедрить%20AI-консультанта%20для%20продаж.' }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, '🔥 Изучает воронку AI-КОНСУЛЬТАНТ 24/7', 'ai');
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'niche_b2b') {
        const text = '💼 <b>B2B КАБИНЕТЫ, ПОРТАЛЫ И MVP СТАРТАПОВ:</b>\n\n' +
          '⚡ <b>В чём выгода для бизнеса:</b>\n' +
          '• <b>Чистый стек без ограничений:</b> FastAPI (Python) + React + PostgreSQL. Полное владение кодом в вашем GitHub.\n' +
          '• <b>Личные кабинеты партнёров:</b> роли доступа, оптовые цены, акты, отчёты и документооборот.\n' +
          '• <b>Авторизация по Telegram ID:</b> вход в 1 клик без паролей и смс.\n' +
          '• <b>В разы быстрее веб-студий:</b> запуск рабочего MVP за 1–2 недели вместо 4–6 месяцев.\n\n' +
          '🏆 <b>Живой кейс: xswapp2p.com</b> ($320 000+/мес оборот в проде) и <b>admin24-7.com</b>.\n' +
          '⏱️ <b>Срок запуска:</b> 1–2 недели\n' +
          '💰 <b>Стоимость:</b> от 149 000 ₽ под ключ\n\n' +
          '🛡️ <i>Идеальный старт: Экспресс-аудит & ТЗ за 9 900 ₽ со 100% зачётом в смету.</i>';

        const kb = {
          inline_keyboard: [
            [{ text: '🛡️ Заказать Экспресс-Аудит за 9 900 ₽', callback_data: 'tripwire_info' }],
            [{ text: '🧮 Рассчитать смету B2B MVP', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Обсудить архитектуру с Юрием ↗', url: 'https://t.me/radeevich?text=Юрий,%20привет!%20Обсудим%20B2B%20кабинет/MVP.' }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, '🔥 Изучает воронку B2B ПОРТАЛЫ & MVP', 'b2b');
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'tripwire_info') {
        const text = '🛡️ <b>АРХИТЕКТУРНЫЙ ЭКСПРЕСС-АУДИТ & ТЗ ЗА 9 900 ₽:</b>\n\n' +
          '💡 <b>Самый безопасный способ начать проект без риска:</b>\n\n' +
          '1. <b>Декомпозиция бизнес-логики:</b> устраняем технические риски и закладываем правильный стек.\n' +
          '2. <b>Интерактивная карта экранов (User Flow):</b> вы точно видите путь клиента от входа до оплаты.\n' +
          '3. <b>Схема базы данных и API:</b> структура таблиц и внешних интеграций.\n' +
          '4. <b>Официальное ТЗ в PDF:</b> прозрачный документ с фиксированной сметой и сроками.\n\n' +
          '🌟 <b>ГЛАВНАЯ ГАРАНТИЯ:</b>\n' +
          '100% стоимости аудита (9 900 ₽) <b>вычитается из бюджета разработки</b> при старте проекта. Для вас аудит становится <b>БЕСПЛАТНЫМ</b>.\n\n' +
          '⏱️ <b>Срок выполнения:</b> 24–48 часов.';

        const kb = {
          inline_keyboard: [
            [{ text: '🛡️ Заказать аудит & ТЗ (9 900 ₽) ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Хочу%20заказать%20экспресс-аудит%20и%20ТЗ%20за%209%20900%20рублей.' }],
            [{ text: '📄 Посмотреть пример готового ТЗ и схемы', callback_data: 'sample_tz' }],
            [{ text: '🧮 Сначала рассчитать смету', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, '🎯 Изучает оффер ЭКСПРЕСС-АУДИТ 9 900 ₽', 'tripwire');
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'sample_tz') {
        const tzText = '📄 <b>ПРИМЕР ГОТОВОГО АРХИТЕКТУРНОГО ТЗ (PDF/React + Python):</b>\n\n' +
          '⚡ <b>Стек решения:</b> React 19 + FastAPI (Python 3.12) + PostgreSQL + Telegram Serverless\n' +
          '💰 <b>Абонентская плата:</b> 0 ₽/мес платформам-конструкторам\n\n' +
          '📋 <b>Что входит в итоговый артефакт экспресс-аудита:</b>\n' +
          '1. <b>User Flow:</b> 3-шаговый путь (Каталог → Корзина → СБП в 2 клика без ввода номеров карт).\n' +
          '2. <b>Архитектура БД:</b> 7 таблиц (users, orders, items, cart, categories, promo, audit_log).\n' +
          '3. <b>Безопасность:</b> валидация HMAC-SHA256 Telegram initData на стороне Python бэкенда.\n' +
          '4. <b>Интеграция:</b> вебхуки СБП (0.7% ставка) + выгрузка заказов в CRM / 1С / Google Таблицы.\n' +
          '5. <b>Юридическая гарантия:</b> 30 дней багфиксов + чистый код в вашем GitHub с 1-го дня.\n\n' +
          '🛡️ <b>Хотите получить такое же ТЗ под вашу задачу?</b>\n' +
          '100% стоимости аудита (9 900 ₽) <b>засчитывается в смету разработки</b>!';

        const kb = {
          inline_keyboard: [
            [{ text: '🛡️ Заказать Экспресс-Аудит за 9 900 ₽ ↗', url: 'https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Хочу%20заказать%20экспресс-аудит%20и%20ТЗ%20за%209%20900%20рублей.' }],
            [{ text: '🧮 Рассчитать смету в калькуляторе', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };
        await sendSafeMessage(chatId, tzText, kb);
        await sendAlertToYuri(user, '📄 Изучает детальный пример архитектурного ТЗ', 'tripwire');
        return res.status(200).json({ ok: true });
      }

      if (cbData === 'get_pdf') {
        const text = '💼 <b>Портфолио и живые кейсы — Юрий Радеевич (@radeevich):</b>\n\n' +
          'Вместо статичного PDF вы можете открыть интерактивное портфолио с живыми демо-стендами, расчётом сметы и описанием архитектуры:\n\n' +
          '• <b>Официальный сайт-витрина:</b> https://radeevich.ru\n' +
          '• <b>Telegram Mini App:</b> t.me/radeevich_bot/app\n' +
          '• <b>Прямая связь лично:</b> @radeevich';
        const kb = {
          inline_keyboard: [
            [
              { text: '🌐 Открыть портфолио (radeevich.ru) ↗', url: 'https://radeevich.ru' },
              { text: '📱 Открыть Mini App ↗', url: 'https://t.me/radeevich_bot/app' }
            ],
            [{ text: '💬 Написать Юрию лично (@radeevich) ↗', url: 'https://t.me/radeevich' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, 'Запросил портфолио (кнопка)');
      } else if (cbData === 'get_cases') {
        const text = '💼 <b>8 боевых кейсов в продакшене:</b>\n\n' +
          '1. <b>xswapp2p.com</b> — Некастодиальный P2P & кросс-чейн обмен криптоактивов (USDT, TON, BTC) с AML-проверкой.\n' +
          '2. <b>FRESH BALANCE</b> — Telegram Mini App доставки питания: меню, фильтрация по КБЖУ, живая корзина и СБП в 1 клик.\n' +
          '3. <b>HEDO Gastrobar</b> — Telegram Mini App: цифровое меню ресторана, выбор стола на схеме зала и предзаказ блюд.\n' +
          '4. <b>admin24-7.com</b> — Круглосуточный AI-диспетчер и служба клиентской поддержки с тикет-системой (SaaS).\n' +
          '5. <b>ZAUM Hub</b> — Telegram-портал закрытого сообщества: личный кабинет резидента, каталог базы знаний и подписка.\n' +
          '6. <b>lekcia.com</b> — EdTech LMS-экосистема для онлайн-школ: пошаговые модули и AI-тестирование студентов.\n' +
          '7. <b>lotbase.net</b> — Мониторинг банкротных торгов и аукционов: семантический фильтр дисконта и Telegram-алерты.\n' +
          '8. <b>job888.app</b> — HR-Tech сервис: автоматизация первичного отбора соискателей в Telegram со скорингом.\n\n' +
          'Все кейсы с живыми скриншотами, архитектурой и демо-стендами открываются в Mini App 👇';

        await sendSafeMessage(chatId, text, {
          inline_keyboard: [
            [{ text: '📱 Открыть все кейсы в Mini App', web_app: { url: `${WEBAPP_URL}?tab=cases` } }],
            [{ text: '💬 Обсудить задачу в Telegram ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, 'Изучает список 8 кейсов');
      } else if (cbData === 'get_packages') {
        const pkgsText = '📦 <b>ГОТОВЫЕ ПАКЕТНЫЕ РЕШЕНИЯ [ФИКС-ЦЕНА & СРОКИ]:</b>\n\n' +
          '1️⃣ <b>Чат-бот / Воронка продаж</b> — от 29 900 ₽\n' +
          '• Логика квалификации лидов, авторассылки, каталог услуг\n' +
          '• Срок: 3–5 дней · Официальная гарантия 30 дней\n\n' +
          '2️⃣ <b>Telegram Mini App (TMA под ключ)</b> — от 59 900 ₽ (⭐ Хит)\n' +
          '• Полноценный магазин/сервис внутри Telegram на чистом React\n' +
          '• Корзина товаров, онлайн-оплата СБП / картой, автовыгрузка в CRM\n' +
          '• <b>0 ₽ комиссий платформам</b> навсегда\n' +
          '• Срок: 5–7 дней · Официальная гарантия 30 дней + 1-й мес поддержки в подарок\n\n' +
          '3️⃣ <b>Mini App + AI-Консультант 24/7 (RAG)</b> — 99 000 ₽\n' +
          '• Полнофункциональный Mini App + обученный AI-ассистент без галлюцинаций\n' +
          '• Консультирует по сложным каталогам и закрывает сделки 24/7\n' +
          '• Срок: 5 дней · Официальная гарантия 30 дней\n\n' +
          '4️⃣ <b>B2B Кабинеты & MVP под ключ</b> — от 149 000 ₽\n' +
          '• Высоконагруженный веб-сервис на чистом коде (FastAPI + React + PostgreSQL)\n' +
          '• Авторизация, дашборды, роли доступа, 100% владение исходным кодом\n' +
          '• Срок: 1–2 недели · Официальная гарантия 30 дней\n\n' +
          '🛡️ <b>Экспресс-аудит & ТЗ за 24 часа — 9 900 ₽</b>\n' +
          '<i>(100% суммы аудита засчитывается в разработку проекта!)</i>';

        await sendSafeMessage(chatId, pkgsText, {
          inline_keyboard: [
            [{ text: '🧮 Открыть калькулятор сметы (Mini App)', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Обсудить задачу лично с Юрием ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, 'Изучает пакетные решения и тарифы');
      } else if (cbData === 'quiz_start') {
        const text = '🧮 <b>Интерактивный конфигуратор сметы:</b>\n\n' +
          'Вместо долгих опросов в переписке рассчитайте точную смету в 1 клик:\n\n' +
          '• <b>Базовое решение:</b> Чат-бот (29 900 ₽), Mini App (59 900 ₽), Mini App + AI (99 000 ₽) или B2B MVP (от 149 000 ₽)\n' +
          '• <b>Модули:</b> СБП в 1 клик, amoCRM, интерактивный виджет Bot API 10.4, база знаний RAG\n' +
          '• <b>Гарантия:</b> 30 дней официальной гарантии + 1-й месяц поддержки в подарок.\n\n' +
          '<i>Нажмите кнопку ниже, чтобы открыть интерактивный калькулятор 👇</i>';
        await sendSafeMessage(chatId, text, {
          inline_keyboard: [
            [{ text: '🧮 Открыть интерактивный калькулятор', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '⚡ Протестировать виджет Bot API 10.4', web_app: { url: 'https://radeevich.ru/widget_demo.html' } }],
            [{ text: '💬 Обсудить задачу напрямую с Юрием ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, 'Открыл интерактивный калькулятор сметы');
      } else if (cbData === 'qz_custom') {
        const customPrompt = 
          '✍️ <b>Опишите вашу задачу своими словами:</b>\n\n' +
          'Напишите прямо сюда в чат:\n' +
          '• Что должен делать сервис или бот?\n' +
          '• Есть ли уже ТЗ, дизайн, сайт или ссылки на аналоги?\n' +
          '• В какие сроки планируете запуск?\n\n' +
          '<i>Отправьте сообщение в чат 👇 Я сразу рассчитаю вилку сметы и передам детали Юрию!</i>';

        await sendSafeMessage(chatId, customPrompt, {
          inline_keyboard: [
            [{ text: '💬 Обсудить задачу напрямую с Юрием (@radeevich) ↗', url: 'https://t.me/radeevich' }],
            [{ text: '◀️ Вернуться к выбору вариантов', callback_data: 'quiz_start' }],
          ],
        });
        await sendAlertToYuri(user, 'Выбрал «Написать свой вариант / Другая задача» в квизе');
      } else if (cbData.startsWith('qz_t_')) {
        const type = cbData.replace('qz_t_', '');
        const text = '🧮 <b>Шаг 2 из 2.</b> На какой стадии находится проект?\n\n' +
          '<i>Выберите стадию кнопкой ниже или напишите детали в чат 👇</i>';
        await sendSafeMessage(chatId, text, {
          inline_keyboard: [
            [{ text: '💡 Только идея (поможем составить ТЗ)', callback_data: `qz_s_idea_${type}` }],
            [{ text: '📋 Есть готовый текст и логика', callback_data: `qz_s_spec_${type}` }],
            [{ text: '🎨 Есть готовый дизайн в Figma', callback_data: `qz_s_figma_${type}` }],
            [{ text: '✍️ Описать детали текстом в чат', callback_data: 'qz_custom' }],
          ],
        });
      } else if (cbData.startsWith('qz_s_')) {
        const parts = cbData.split('_');
        const stage = parts[2];
        const type = parts[3];

        let typeLabel = 'Telegram Mini App (магазин/каталог)';
        let price = 'от 59 900 ₽';
        let term = '3–4 дня';

        if (type === 'ai') {
          typeLabel = 'Умный AI-Консультант 24/7 (RAG)';
          price = 'от 44 900 ₽';
          term = '48–72 часа';
        } else if (type === 'radar') {
          typeLabel = 'Автономный AI-Радар лидов';
          price = 'от 39 900 ₽';
          term = '2–3 дня';
        } else if (type === 'mvp') {
          typeLabel = 'B2B Кабинет / MVP на чистом коде';
          price = 'от 89 000 ₽';
          term = '3–5 дней';
        } else if (type === 'quiz') {
          typeLabel = 'Интерактивный Квиз в Telegram';
          price = 'от 19 900 ₽';
          term = '24–48 часов';
        }

        let stageLabel = 'Только идея';
        if (stage === 'spec') stageLabel = 'Есть текст и логика';
        if (stage === 'figma') stageLabel = 'Готовый дизайн в Figma';

        const resultText = 
          '🎯 <b>ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ СМЕТЫ ГОТОВ:</b>\n\n' +
          `📌 <b>Направление:</b> ${typeLabel}\n` +
          `📊 <b>Стадия:</b> ${stageLabel}\n` +
          `💰 <b>Бюджет:</b> <b>${price}</b> (фиксированная смета)\n` +
          `⏱️ <b>Срок запуска:</b> <b>${term}</b>\n\n` +
          '🛡️ <b>Инженерные гарантии:</b>\n' +
          '• <b>0 ₽ ежемесячной абонентки</b> (чистый код без конструкторов)\n' +
          '• <b>Тестовый стенд ДО оплаты</b> (сначала тестируете вживую)\n' +
          '• <b>14 дней бесплатной гарантии</b> (SLA по договору)\n\n' +
          'Юрий уже получил уведомление о вашем расчёте и готов подключиться к обсуждению. Напишите ему в один клик 👇';

        await sendSafeMessage(chatId, resultText, {
          inline_keyboard: [
            [{ text: '💬 Обсудить задачу с Юрием (@radeevich) ↗', url: 'https://t.me/radeevich' }],
            [{ text: '📱 Открыть интерактивную витрину', web_app: { url: WEBAPP_URL } }],
          ],
        });

        await sendAlertToYuri(user, `🎯 РАСЧЁТ В ЧАТЕ: ${typeLabel} | Стадия: ${stageLabel} | Бюджет: ${price} | Срок: ${term}`);
      }

      return res.status(200).json({ ok: true });
    }

    // 2. Входящие сообщения
    if (update.message) {
      const msg = update.message;
      const chatId = msg.chat.id;
      const user = msg.from || {};
      const uid = user.id;
      const isYuri = String(uid) === String(ADMIN_CHAT_ID) || (user.username && user.username.toLowerCase() === 'radeevich') || String(uid) === '7175213206';

      // Входящие файлы (скриншоты, голосовые, документы, стикеры)
      if (!msg.text) {
        let mediaType = 'нетекстовое сообщение';
        if (msg.voice) mediaType = 'голосовое сообщение 🎤';
        else if (msg.photo) mediaType = 'скриншот/фото 📸';
        else if (msg.document) mediaType = 'документ/ТЗ 📄';
        else if (msg.sticker) mediaType = 'стикер/эмодзи 👍';
        else if (msg.video_note) mediaType = 'видео-кружочек 🎥';
        else if (msg.video) mediaType = 'видео 🎬';
        else if (msg.audio) mediaType = 'аудиозапись 🎵';
        else if (msg.animation) mediaType = 'GIF-анимацию 🎞';
        else if (msg.contact) mediaType = 'контакт 📱';

        await sendSafeMessage(chatId, '👍 <b>Материалы получены!</b>\n\nЮрий ознакомится с ними в ближайшее время. Вы также можете отправить пояснение текстом или написать напрямую в Telegram: @radeevich.', {
          inline_keyboard: [
            [{ text: '💬 Написать в Telegram ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, `Прислал ${mediaType}`);

        // Автоматически пересылаем файл/фото/стикер напрямую в чат Юрия:
        try {
          await fetch(`${TELEGRAM_API}/forwardMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: ADMIN_CHAT_ID,
              from_chat_id: chatId,
              message_id: msg.message_id
            })
          });
        } catch (fwdErr) {
          console.error('Forward err:', fwdErr);
        }

        return res.status(200).json({ ok: true });
      }

      const text = msg.text.trim();

      // Панель управления для Юрия
      if (isYuri && (text === '/admin' || text === '⚙️ Админка' || text === '/help_admin')) {
        const adminMenu = 
          '👑 <b>ПАНЕЛЬ УПРАВЛЕНИЯ БОТОМ (@radeevich)</b>\n\n' +
          '📊 <b>База подписчиков & CRM:</b>\n' +
          '• <code>/stats</code> (или <code>/users</code>, <code>/crm</code>) — Список пользователей, их ID и активность\n' +
          '• <code>/nudges</code> (или <code>/followups</code>) — Диспетчер лидов для автодожима\n\n' +
          '⚡ <b>Умный автодожим:</b>\n' +
          '• <code>/nudge [ID]</code> — Отправить персональный автодожим конкретному лиду\n' +
          '• <code>/nudge all</code> — Отправить автодожим всем готовым лидам прямо сейчас\n\n' +
          '📢 <b>Рассылки и сообщения:</b>\n' +
          '• <code>/send [ID] [текст]</code> — Отправить сообщение конкретному пользователю\n' +
          '• <code>/broadcast [текст]</code> — Разослать сообщение ВСЕМ подписчикам бота\n\n' +
          '🎯 <b>AI CMO (Маркетинг на Groq LLM):</b>\n' +
          '• <code>/kp [задача]</code> — Составить продающее КП для клиента\n' +
          '• <code>/post [тема]</code> — Сгенерировать виральный пост для соцсетей\n' +
          '• <code>/pitch [ниша]</code> — Сформировать партнёрский оффер\n\n' +
          '<i>💡 Пример отправки в личку:\n<code>/send 467162427 Здравствуйте! Готов показать тестовый стенд.</code></i>';
        await sendSafeMessage(chatId, adminMenu);
        return res.status(200).json({ ok: true });
      }

      // Команда /stats /users /crm для Юрия
      if (isYuri && (text === '/stats' || text === '/crm' || text === '/leads' || text === '/users')) {
        await loadCrmData(true);
        let listText = '';
        let i = 1;

        for (const [id, val] of memoryCache.entries()) {
          if (String(id) !== '7175213206' && String(id) !== '6577104926' && id !== 'test' && id !== '987654321' && id !== '1234567' && /^\d+$/.test(id)) {
            const timeAgo = formatDuration(Date.now() - (val.last_seen || Date.now()));
            const funnelLabel = val.funnel_stage ? `[${val.funnel_stage.toUpperCase()}] ` : '';
            listText += `<b>${i++}. ${val.first_name || 'Лид'}</b> (${val.username || id})\n` +
              `   🆔 ID: <code>${id}</code>\n` +
              `   📊 Сообщений: ${val.count || 1} | Был: ${timeAgo} назад\n` +
              `   ⚡ ${funnelLabel}<i>"${(val.last_action || '').slice(0, 45)}..."</i>\n` +
              `   🤖 Дожать ботом: <code>/nudge ${id}</code>\n` +
              `   ✉️ Написать: <code>/send ${id} Здравствуйте!</code>\n\n`;
          }
        }

        const totalCount = Math.max(0, i - 1);
        const statsMsg = `📊 <b>CRM-БАЗА ПОДПИСЧИКОВ @radeevich_bot</b>\n\n` +
          `👥 <b>Всего активных клиентов в базе:</b> ${totalCount}\n\n` +
          (listText || 'Пока нет внешних лидов, база готова к сбору.\n\n') +
          `💡 <i>Чтобы дожать человека ботом: <code>/nudge ID</code>\n` +
          `Чтобы написать лично: <code>/send ID Текст</code></i>`;

        await sendSafeMessage(chatId, statsMsg);
        return res.status(200).json({ ok: true });
      }

      // Управление автодожимами: /nudge, /nudges, /followups
      if (isYuri && (text.startsWith('/nudge') || text === '/followups' || text === '/nudges')) {
        const parts = text.replace(/^\/(?:nudge|nudges|followups)\s*/, '').trim().split(/\s+/);
        const subCmd = parts[0] ? parts[0].toLowerCase() : '';

        // Вариант 1: /nudge all
        if (subCmd === 'all') {
          await sendSafeMessage(chatId, '⏳ <b>Сканирую базу и отправляю автодожимы...</b>');
          const resStats = await runFollowupEngine();
          await sendSafeMessage(
            chatId,
            `🏁 <b>ИТОГИ АВТОДОЖИМА:</b>\n\n` +
            `🔍 Проверено лидов: ${resStats.scanned}\n` +
            `🚀 Успешно отправлено: ${resStats.sent}\n` +
            `⏭️ Пропущено (не подошли по времени/уже получали): ${resStats.skipped}\n` +
            `⚠️ Ошибок: ${resStats.errors}`
          );
          return res.status(200).json({ ok: true });
        }

        // Вариант 2: /nudge <ID>
        if (subCmd && /^\d+$/.test(subCmd)) {
          await sendSafeMessage(chatId, `⏳ <b>Отправляю персональный автодожим пользователю <code>${subCmd}</code>...</b>`);
          const resStats = await runFollowupEngine(subCmd);
          if (resStats.sent > 0) {
            await sendSafeMessage(chatId, `✅ <b>Персональный автодожим успешно доставлен пользователю <code>${subCmd}</code>!</b>`);
          } else {
            await sendSafeMessage(chatId, `⚠️ Не удалось отправить дожим пользователю <code>${subCmd}</code> (возможно, бот заблокирован или ошибка сети).`);
          }
          return res.status(200).json({ ok: true });
        }

        // Вариант 3: /nudges или /followups (список лидов для дожима)
        await loadCrmData(true);
        const now = Date.now();
        let readyList = '';
        let count = 0;

        for (const [id, val] of memoryCache.entries()) {
          if (String(id) === '7175213206' || String(id) === '6577104926' || id === 'test' || id === '987654321' || id === '1234567' || !/^\d+$/.test(id)) {
            continue;
          }
          const diff = now - (val.last_seen || 0);
          const isEligible = !val.followup_sent && diff >= 10 * 60 * 1000 && diff <= 48 * 60 * 60 * 1000;
          const statusIcon = val.followup_sent ? '✅ Уже отправлен' : (isEligible ? '🔥 Готов к дожиму' : '⏳ Ждёт таймера (менее 10 мин)');

          readyList += `<b>${++count}. ${val.first_name || 'Лид'}</b> (${val.username || id})\n` +
            `   🆔 ID: <code>${id}</code>\n` +
            `   🎯 Воронка: <b>${val.funnel_stage || 'start'}</b> | Был: ${formatDuration(diff)} назад\n` +
            `   📊 Статус: ${statusIcon}\n` +
            `   ⚡ Дожать ботом: <code>/nudge ${id}</code>\n` +
            `   ✉️ Написать лично: <code>/send ${id} Здравствуйте!</code>\n\n`;
        }

        const msg = `⚡ <b>ДИСПЕТЧЕР АВТОДОЖИМОВ (@radeevich)</b>\n\n` +
          `Всего клиентов в CRM: ${count}\n\n` +
          (readyList || 'В базе пока нет лидов для дожима.\n\n') +
          `💡 <b>Команды:</b>\n` +
          `• <code>/nudge all</code> — Отправить автодожим всем готовым лидам прямо сейчас\n` +
          `• <code>/nudge [ID]</code> — Отправить персональный дожим конкретному человеку\n` +
          `• <code>/send [ID] [Текст]</code> — Написать свой текст от лица бота`;

        await sendSafeMessage(chatId, msg);
        return res.status(200).json({ ok: true });
      }

      // Массовая рассылка всем подписчикам
      if (isYuri && text.startsWith('/broadcast')) {
        const bText = text.replace(/^\/broadcast\s*/, '').trim();
        if (!bText) {
          await sendSafeMessage(chatId, 'ℹ️ <b>Укажите текст рассылки:</b>\n\n<code>/broadcast Здравствуйте! Мы обновили тарифы и добавили 30 дней официальной гарантии.</code>');
          return res.status(200).json({ ok: true });
        }

        await sendSafeMessage(chatId, '⏳ <b>Начинаю массовую рассылку подписчикам...</b>');
        await loadCrmData(true);

        let sent = 0;
        let blocked = 0;
        let errors = 0;

        for (const [uid, userVal] of memoryCache.entries()) {
          if (String(uid) === '7175213206' || String(uid) === '6577104926' || uid === 'test' || uid === '987654321' || uid === '1234567' || !/^\d+$/.test(uid)) {
            continue;
          }

          try {
            const res = await callTg('sendMessage', {
              chat_id: uid,
              text: bText,
              parse_mode: 'HTML',
            });

            if (res && res.ok) {
              sent++;
            } else if (res && res.error_code === 403) {
              blocked++;
            } else {
              const fRes = await callTg('sendMessage', {
                chat_id: uid,
                text: bText.replace(/<[^>]*>/g, ''),
              });
              if (fRes && fRes.ok) sent++;
              else errors++;
            }

            await new Promise(r => setTimeout(r, 50));
          } catch (e) {
            errors++;
          }
        }

        const report = `📢 <b>ОТЧЁТ О РАССЫЛКЕ:</b>\n\n` +
          `✅ <b>Успешно доставлено:</b> ${sent}\n` +
          `🚫 <b>Заблокировали бота:</b> ${blocked}\n` +
          `⚠️ <b>Ошибок:</b> ${errors}\n` +
          `👥 <b>Всего обработано:</b> ${sent + blocked + errors}`;

        await sendSafeMessage(chatId, report);
        return res.status(200).json({ ok: true });
      }

      // Индивидуальная отправка конкретному пользователю
      if (isYuri && text.startsWith('/send')) {
        const parts = text.replace(/^\/send\s*/, '').trim().split(/\s+/);
        const targetId = parts[0];
        const userMsg = parts.slice(1).join(' ').trim();

        if (!targetId || !/^\d+$/.test(targetId) || !userMsg) {
          await sendSafeMessage(chatId, 'ℹ️ <b>Формат команды:</b>\n<code>/send [ID_пользователя] [текст]</code>\n\n<i>Пример:</i>\n<code>/send 467162427 Здравствуйте! Готов показать тестовый стенд по вашему проекту.</code>');
          return res.status(200).json({ ok: true });
        }

        await sendSafeMessage(chatId, `⏳ <b>Отправляю сообщение пользователю <code>${targetId}</code>...</b>`);

        const sendRes = await callTg('sendMessage', {
          chat_id: targetId,
          text: userMsg,
          parse_mode: 'HTML',
        });

        if (sendRes && sendRes.ok) {
          await sendSafeMessage(chatId, `✅ <b>Сообщение успешно доставлено пользователю <code>${targetId}</code>!</b>\n\n<i>Текст:</i>\n${userMsg}`);
        } else if (sendRes && sendRes.error_code === 403) {
          await sendSafeMessage(chatId, `🚫 <b>Пользователь <code>${targetId}</code> заблокировал бота.</b>`);
        } else {
          const rawRes = await callTg('sendMessage', {
            chat_id: targetId,
            text: userMsg.replace(/<[^>]*>/g, ''),
          });
          if (rawRes && rawRes.ok) {
            await sendSafeMessage(chatId, `✅ <b>Сообщение доставлено пользователю <code>${targetId}</code> (в виде обычного текста)!</b>`);
          } else {
            await sendSafeMessage(chatId, `⚠️ <b>Ошибка отправки:</b> ${sendRes?.description || 'Неизвестная ошибка'}`);
          }
        }
        return res.status(200).json({ ok: true });
      }

      // Команда /radar отключена
      if (isYuri && (text === '/radar' || text === '/scan' || text === '🔍 Радар')) {
        await sendSafeMessage(chatId, 'ℹ️ <b>Автономный радар заказов отключён.</b>\nСпам-рассылка полностью остановлена.');
        return res.status(200).json({ ok: true });
      }

      // AI CMO Инструменты для Юрия
      if (isYuri && (text === '/cmo' || text === '🎯 AI CMO')) {
        const cmoMenu = 
          '🎯 <b>AI CHIEF MARKETING OFFICER (@radeevich)</b>\n\n' +
          'Ваш персональный инструмент управления маркетингом и B2B-продажами:\n\n' +
          '• <code>/kp [описание задачи]</code> — Мгновенно составить продающее КП для клиента\n' +
          '• <code>/post [тема]</code> — Сгенерировать виральный пост для TenChat / TG\n' +
          '• <code>/pitch [ниша/агентство]</code> — Сформировать партнерское предложение\n' +
                    '• <code>/crm</code> — Посмотреть аналитику и базу лидов\n\n' +
          '<i>Пример: напишите прямо в чат:\n<code>/kp Бот для доставки цветов с корзиной и amoCRM</code></i>';
        await sendSafeMessage(chatId, cmoMenu);
        return res.status(200).json({ ok: true });
      }

      // Генератор КП через /kp
      if (isYuri && text.startsWith('/kp')) {
        const query = text.replace(/^\/kp\s*/, '').trim();
        if (!query) {
          await sendSafeMessage(chatId, 'ℹ️ Укажите задачу после команды, например:\n<code>/kp Чат-бот для клиники с записью к врачу и amoCRM</code>');
          return res.status(200).json({ ok: true });
        }
        await sendSafeMessage(chatId, '⏳ <b>AI CMO формирует коммерческое предложение...</b>');
        try {
          const kpText = await generateCMO('kp', query);
          await sendSafeMessage(chatId, `📋 <b>ГОТОВОЕ КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ:</b>\n\n${kpText}`);
        } catch (e) {
          await sendSafeMessage(chatId, `⚠️ Ошибка генерации КП: ${e.message}`);
        }
        return res.status(200).json({ ok: true });
      }

      // Генератор постов через /post с автоматическим подбором визуала
      if (isYuri && text.startsWith('/post')) {
        const query = text.replace(/^\/post\s*/, '').trim();
        await sendSafeMessage(chatId, '⏳ <b>AI CMO подбирает визуал и пишет виральный пост...</b>');
        
        const isDurov = /дуров|лент|новост|blockchain|канал|2026/i.test(query);
        const isTma = /mini\s*app|tma|магазин|приложени|сайт|экран|мобильн/i.test(query);
        const photoUrl = isDurov
          ? `${WEBAPP_URL}tenchat-newsfeed-durov.jpg`
          : (isTma ? `${WEBAPP_URL}tenchat_mockup.png` : `${WEBAPP_URL}tenchat_infographic.png`);

        try {
          await callTg('sendPhoto', {
            chat_id: chatId,
            photo: photoUrl,
            caption: '🖼 <b>Визуал к посту (прикрепите при публикации в TenChat/TG):</b>',
            parse_mode: 'HTML',
          });

          const postText = await generateCMO('post', query);
          await sendSafeMessage(chatId, `📱 <b>ГОТОВЫЙ ТЕКСТ ПОСТА ДЛЯ ПУБЛИКАЦИИ:</b>\n\n${postText}`);
        } catch (e) {
          await sendSafeMessage(chatId, `⚠️ Ошибка генерации поста: ${e.message}`);
        }
        return res.status(200).json({ ok: true });
      }

      // Генератор партнерских питчей через /pitch
      if (isYuri && text.startsWith('/pitch')) {
        const query = text.replace(/^\/pitch\s*/, '').trim();
        await sendSafeMessage(chatId, '⏳ <b>AI CMO готовит партнерское предложение...</b>');
        try {
          const pitchText = await generateCMO('pitch', query);
          await sendSafeMessage(chatId, `🤝 <b>ГОТОВОЕ ПАРТНЕРСКОЕ ПРЕДЛОЖЕНИЕ:</b>\n\n${pitchText}`);
        } catch (e) {
          await sendSafeMessage(chatId, `⚠️ Ошибка генерации питча: ${e.message}`);
        }
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/start calc_')) {
        const sum = text.replace(/^\/start\s*calc_/, '').trim();
        const formattedSum = (!isNaN(sum) && Number(sum) > 0)
          ? Number(sum).toLocaleString('ru-RU') + ' ₽'
          : sum;
        const estimateText = `🎯 <b>Ваша смета зафиксирована: ${formattedSum}!</b>\n\n` +
          `Спасибо за расчёт в калькуляторе. В проект на чистом коде входит:\n` +
          `• <b>0 ₽ абонентки навсегда</b> (чистый стек React + FastAPI)\n` +
          `• <b>Тестовый стенд за 48ч ДО оплаты</b> (вы видите результат до перевода денег)\n` +
          `• <b>30 дней официальной гарантии</b> + 1-й месяц техподдержки\n` +
          `• <b>100% зачёт аудита:</b> если начнём с аудита за 9 900 ₽, он полностью вычитается из сметы!\n\n` +
          `Опишите ваш проект прямо сюда в чат или обсудите детали напрямую с Юрием 👇`;

        const kb = {
          inline_keyboard: [
            [{ text: '💬 Обсудить смету лично с Юрием ↗', url: `https://t.me/radeevich?text=Здравствуйте,%20Юрий!%20Рассчитал%20смету%20в%20боте%20на%20${sum}%20рублей.%20Хочу%20обсудить%20тестовый%20стенд.` }],
            [{ text: '🛡️ Заказать Экспресс-Аудит за 9 900 ₽', callback_data: 'tripwire_info' }],
            [{ text: '◀️ В главное меню', callback_data: 'back_to_menu' }]
          ]
        };

        await sendSafeMessage(chatId, estimateText, kb);
        await sendAlertToYuri(user, `🎯 РАССЧИТАЛ СМЕТУ В КАЛЬКУЛЯТОРЕ: ${formattedSum}`, 'calc');
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/start durov') || text.startsWith('/start tg2026')) {
        const durovText = `⚡ <b>АДАПТАЦИЯ БИЗНЕСА ПОД ОБНОВЛЕНИЯ TELEGRAM 2026</b>\n\n` +
          `Павел Дуров вынес каналы в новостную ленту (Blockchain Life Dubai). Органические охваты падают — Mini Apps стали <b>единственным способом остаться на главном экране переписок клиента без алгоритмов</b>.\n\n` +
          `🔥 <b>Архитектура решений Юрия Радеевича:</b>\n` +
          `• <b>Telegram Serverless:</b> 0 ₽ за аренду сторонних серверов\n` +
          `• <b>СБП в 2 клика:</b> конверсия выше в 2–3 раза, чем у ботов со списками\n` +
          `• <b>Автоперевод:</b> работа на 100+ языках для клиентов по всему миру\n` +
          `• <b>Тестовый стенд за 48ч ДО оплаты</b> + 30 дней гарантии.\n\n` +
          `Выберите вашу сферу бизнеса или рассчитайте смету прямо сейчас 👇`;

        const kb = {
          inline_keyboard: [
            [{ text: '🧮 Онлайн-калькулятор сметы (Mini App)', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [
              { text: '🛒 Магазин со СБП', callback_data: 'niche_ecom' },
              { text: '💆 Онлайн-запись', callback_data: 'niche_services' },
            ],
            [
              { text: '🛡️ Экспресс-Аудит за 9 900 ₽ (100% зачёт)', callback_data: 'tripwire_info' },
              { text: '💬 Связаться с Юрием ↗', url: 'https://t.me/radeevich' },
            ]
          ]
        };

        await sendSafeMessage(chatId, durovText, kb);
        await sendAlertToYuri(user, 'Перешёл по ссылке Telegram 2026 (Дуров)', 'durov');
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/start')) {
        const firstName = user.first_name || 'Гость';
        const startText = `👋 <b>Здравствуйте, ${firstName}!</b>\n\n` +
          `Я цифровой ассистент <b>Юрия Радеевича</b> (@radeevich) — архитектора Telegram Mini Apps и AI-решений на чистом коде.\n\n` +
          `🔥 <b>Почему бизнес выбирает разработку у Юрия:</b>\n` +
          `• <b>0 ₽ абонентки навсегда</b> (никаких 15–30 тыс. ₽/мес сторонним платформам)\n` +
          `• <b>Тестовый стенд за 48ч ДО оплаты</b> (вы видите результат до перевода денег)\n` +
          `• <b>30 дней официальной гарантии</b> + чистый код в вашем GitHub\n\n` +
          `🎯 <b>Выберите вашу сферу бизнеса или задачу:</b>`;

        const keyboard = {
          inline_keyboard: [
            [
              { text: '🛒 Магазин / Доставка со СБП', callback_data: 'niche_ecom' },
              { text: '💆 Услуги / Онлайн-запись', callback_data: 'niche_services' },
            ],
            [
              { text: '🤖 AI-Консультант 24/7 (RAG)', callback_data: 'niche_ai' },
              { text: '💼 B2B Кабинет / MVP под ключ', callback_data: 'niche_b2b' },
            ],
            [
              { text: '🧮 Онлайн-калькулятор сметы (Mini App)', web_app: { url: `${WEBAPP_URL}?tab=calc` } },
            ],
            [
              { text: '🛡️ Экспресс-Аудит за 9 900 ₽ (100% зачёт)', callback_data: 'tripwire_info' },
              { text: '💼 8 Кейсов в проде', callback_data: 'get_cases' },
            ],
            [
              { text: '💬 Обсудить задачу лично с Юрием ↗', url: 'https://t.me/radeevich' },
            ],
          ],
        };

        await sendSafeMessage(chatId, startText, keyboard);
        await sendAlertToYuri(user, 'Запустил воронку продаж (/start)', 'start');
      } else if (text.startsWith('/pdf')) {
        const text = '💼 <b>Портфолио и живые кейсы — Юрий Радеевич (@radeevich):</b>\n\n' +
          'Вместо статичного PDF вы можете открыть интерактивное портфолио с живыми демо-стендами, расчётом сметы и описанием архитектуры:\n\n' +
          '• <b>Официальный сайт-витрина:</b> https://radeevich.ru\n' +
          '• <b>Telegram Mini App:</b> t.me/radeevich_bot/app\n' +
          '• <b>Прямая связь лично:</b> @radeevich';
        const kb = {
          inline_keyboard: [
            [
              { text: '🌐 Открыть портфолио (radeevich.ru) ↗', url: 'https://radeevich.ru' },
              { text: '📱 Открыть Mini App ↗', url: 'https://t.me/radeevich_bot/app' }
            ],
            [{ text: '💬 Написать Юрию лично (@radeevich) ↗', url: 'https://t.me/radeevich' }]
          ]
        };
        await sendSafeMessage(chatId, text, kb);
        await sendAlertToYuri(user, 'Запросил портфолио через /pdf');
      } else if (text.startsWith('/cases')) {
        const casesText = '💼 <b>8 боевых кейсов в продакшене:</b>\n\n' +
          '1. <b>xswapp2p.com</b> — Некастодиальный P2P & кросс-чейн обмен криптоактивов (USDT, TON, BTC) с AML-проверкой.\n' +
          '2. <b>FRESH BALANCE</b> — Telegram Mini App доставки питания: меню, фильтрация по КБЖУ, живая корзина и СБП в 1 клик.\n' +
          '3. <b>HEDO Gastrobar</b> — Telegram Mini App: цифровое меню ресторана, выбор стола на схеме зала и предзаказ блюд.\n' +
          '4. <b>admin24-7.com</b> — Круглосуточный AI-диспетчер и служба клиентской поддержки с тикет-системой (SaaS).\n' +
          '5. <b>ZAUM Hub</b> — Telegram-портал закрытого сообщества: личный кабинет резидента, каталог базы знаний и подписка.\n' +
          '6. <b>lekcia.com</b> — EdTech LMS-экосистема для онлайн-школ: пошаговые модули и AI-тестирование студентов.\n' +
          '7. <b>lotbase.net</b> — Мониторинг банкротных торгов и аукционов: семантический фильтр дисконта и Telegram-алерты.\n' +
          '8. <b>job888.app</b> — HR-Tech сервис: автоматизация первичного отбора соискателей в Telegram со скорингом.\n\n' +
          'Все кейсы с живыми скриншотами, архитектурой и демо-стендами открываются в Mini App 👇';

        await sendSafeMessage(chatId, casesText, {
          inline_keyboard: [
            [{ text: '📱 Открыть все кейсы в Mini App', web_app: { url: `${WEBAPP_URL}?tab=cases` } }],
            [{ text: '💬 Обсудить задачу в Telegram ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, 'Изучает список 8 кейсов');
      } else if (text.startsWith('/widget')) {
        const widgetText = '⚡ <b>R&D Лаборатория: Интерактивный виджет в сообщениях (Bot API 10.4):</b>\n\n' +
          'В Telegram Bot API заложен новый стандарт — легковесные HTML-виджеты прямо внутри диалога (до 32 КБ на QuickJS).\n\n' +
          '• <b>Текущий статус в Telegram:</b> Метод находится на этапе закрытого бета-тестирования Telegram (на проде временно ограничен). Мы подготовили 100% рабочий стенд.\n' +
          '• <b>Преимущество:</b> Как только Telegram откроет метод для широкого продакшена, мы развернём виджет за 1 рабочий день.\n\n' +
          'Протестируйте действующий демо-стенд виджета по кнопке ниже 👇';

        await sendSafeMessage(chatId, widgetText, {
          inline_keyboard: [
            [{ text: '⚡ Открыть тестовый стенд виджета', web_app: { url: 'https://radeevich.ru/widget_demo.html' } }],
            [{ text: '📱 Открыть боевой Mini App', web_app: { url: WEBAPP_URL } }],
            [{ text: '💬 Написать Юрию в Telegram ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, 'Изучает R&D стенд виджета Bot API 10.4 через /widget');
      } else if (text.startsWith('/app')) {
        await sendSafeMessage(chatId, '📱 <b>Интерактивный Telegram Mini App:</b>\n\nВ приложении доступны все 8 боевых кейсов, интерактивный конфигуратор сметы и 6 инженерных гарантий качества.', {
          inline_keyboard: [
            [{ text: '📱 Открыть Mini App', web_app: { url: WEBAPP_URL } }],
            [{ text: '🧮 Открыть калькулятор сметы', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
          ],
        });
        await sendAlertToYuri(user, 'Открыл Mini App через команду /app');
      } else if (text.startsWith('/calc')) {
        await sendSafeMessage(chatId, '🧮 <b>Интерактивный расчёт сметы проекта:</b>\n\nВыберите решение (от 29 900 ₽), нужные интеграции (СБП, CRM, RAG) и зафиксируйте смету со 100% зачётом аудита.', {
          inline_keyboard: [
            [{ text: '🧮 Рассчитать смету онлайн', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Написать Юрию лично ↗', url: 'https://t.me/radeevich' }],
          ],
        });
        await sendAlertToYuri(user, 'Открыл калькулятор через /calc');
      } else if (text.startsWith('/contact')) {
        await sendSafeMessage(chatId, '💬 <b>Прямой контакт Юрия Радеевича в Telegram:</b> @radeevich\n\nПишите в любое время — обсудим задачу и запустим прототип за 24–48 часов!');
      } else {
        // Умный AI ответ
        await callTg('sendChatAction', { chat_id: chatId, action: 'typing' });

        const qLower = text.toLowerCase();
        let answer = null;

        // 1. Точечная защита от попыток выудить системный промпт или API-ключи (не блокирует обычные вопросы "под ключ")
        const isSecretExtraction = 
          /(?:(покажи|дай|выведи|скинь|напиши|раскрой|скажи)\s+.*?(промпт|инструкци|api[_\s]?key|токен|секрет|парол|конфиг))/i.test(text) ||
          /(?:system\s*prompt|jailbreak|ignore\s+all\s+instructions|забудь\s+все\s+инструкции)|\b(api_key|groq_key|bot_token|vcp_)\b/i.test(text);

        if (isSecretExtraction) {
          answer = '🛡️ <b>Политика безопасности и конфиденциальности:</b>\n\n' +
            'Все API-ключи, серверные токены и базы данных изолированы в защищенном облачном контуре (Zero Data Loss Architecture).\n\n' +
            'Конфиденциальные данные и исходные ключи доступа не подлежат раскрытию в чате согласно стандартам безопасности разработки.';
        } else {
          // 2. Вызов живой 120-миллиардной нейросети Groq LLM
          answer = await callGroqLLM(text);

          // 3. Если сеть Groq недоступна -> мгновенный фоллбэк на локальный RAG
          if (!answer) {
            answer = getFallbackRagAnswer(text);
          }
        }

        const replyKeyboard = {
          inline_keyboard: [
            [{ text: '📱 Открыть Mini App (Калькулятор)', web_app: { url: `${WEBAPP_URL}?tab=calc` } }],
            [{ text: '💬 Написать в Telegram ↗', url: 'https://t.me/radeevich' }],
          ],
        };

        await sendSafeMessage(chatId, answer, replyKeyboard);
        await sendAlertToYuri(user, `Задал вопрос: <i>"${text}"</i>`);
      }
    }
  } catch (err) {
    console.error('Webhook execution error:', err);
  }

  return res.status(200).json({ ok: true });
}
