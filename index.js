const { Telegraf, Markup } = require('telegraf')
require('dotenv').config()

const bot = new Telegraf(process.env.BOT_TOKEN)

const ZBT_END_DATE = new Date('2026-04-02T00:00:00Z')

const REGULAR_CODES = [
  'KM7PX2V9RQ', 'RJ4NL8WZ3T', 'XB6TH1CM5F', 'WQ9FD3KN7S', 'YS2GB5PV8D',
  'TZ8HC4JR1L', 'LM3UE7SA6P', 'NV5IF9OT2B', 'QK1YG6BW4H', 'PC4XJ2EU9M'
]
const SPECIAL_CODE = 'NIKITASISGOAT26'

const userLangs = new Map()
const awaitingCode = new Map()

const messages = {
  ru: {
    welcome:
      '🤖 *Это официальный бот Invoice Manager от Gera\'s Team.*\n\n' +
      '💼 Создавай профессиональные инвойсы за считанные секунды\n' +
      '📊 Управляй клиентами и отслеживай платежи\n' +
      '🌍 Поддержка нескольких валют и языков\n' +
      '🔔 Получай эксклюзивные новости и обновления первым\n\n' +
      'Выбери опцию 👇',
    zbtBtn: '📝 ЗБТ',
    zbtMenu:
      '🧪 *Закрытое бета-тестирование Invoice Manager*\n\n' +
      'Стань одним из первых, кто опробует приложение до официального релиза!\n\n' +
      '🎯 Твой фидбек напрямую влияет на развитие продукта\n' +
      '🐛 Находи баги и получай признание от команды\n' +
      '🚀 Первым получай доступ к новым функциям\n' +
      '🎁 Участники ЗБТ получат эксклюзивные бонусы после релиза',
    registerBtn: '📝 Регистрация на ЗБТ',
    zbtEnded:
      '❌ *Закрытое бета-тестирование завершено*\n\n' +
      'Закрытое бета-тестирование Invoice Manager завершилось 03.04.2026.',
    zbtActive:
      '✅ *Закрытое бета-тестирование активно*\n\n' +
      'Добро пожаловать в закрытое бета-тестирование!\nОжидай дальнейших инструкций.',
    alreadyBtn: '✅ Я уже участник',
    memberMenu:
      '🎉 *Добро пожаловать, участник закрытого бета-тестирования!*\n\n' +
      'Спасибо что был с нами с самого начала 🙌\n' +
      'Выбери что тебя интересует 👇',
    bugBtn: '🐛 Сообщить о баге',
    prizeBtn: '🎁 Забрать приз',
    enterCode:
      '🔐 *Введите секретный код*\n\n' +
      'Секретный код можно получить от Основателя проекта.\n\n' +
      '_Введите код в следующем сообщении:_',
    codeCorrect:
      '🎊 *Поздравляем!*\n\n' +
      'Код подтверждён! Твой приз уже ждёт тебя 🎁\n' +
      'Свяжись с Основателем для получения награды.',
    codeWrong:
      '❌ *Неверный код*\n\n' +
      'Проверь код и попробуй ещё раз.\n\n' +
      '_Секретный код можно получить от Основателя проекта._',
  },
  en: {
    welcome:
      '🤖 *This is the official Invoice Manager bot by Gera\'s Team.*\n\n' +
      '💼 Create professional invoices in seconds\n' +
      '📊 Manage clients and track payments effortlessly\n' +
      '🌍 Multi-currency and multi-language support\n' +
      '🔔 Get exclusive news and updates before anyone else\n\n' +
      'Choose an option 👇',
    zbtBtn: '📝 CBT',
    zbtMenu:
      '🧪 *Invoice Manager Closed Beta Testing*\n\n' +
      'Be one of the first to try the app before the official release!\n\n' +
      '🎯 Your feedback directly shapes the product\n' +
      '🐛 Find bugs and get recognition from the team\n' +
      '🚀 Get access to new features before anyone else\n' +
      '🎁 Beta testers will receive exclusive bonuses after release',
    registerBtn: '📝 Register for Closed Beta',
    zbtEnded:
      '❌ *Closed Beta Testing is over*\n\n' +
      'Closed Beta Testing of Invoice Manager ended on 03.04.2026.',
    zbtActive:
      '✅ *Closed Beta Testing is active*\n\n' +
      'Welcome to the Closed Beta Testing!\nAwait further instructions.',
    alreadyBtn: '✅ I\'m already a participant',
    memberMenu:
      '🎉 *Welcome, Closed Beta Testing participant!*\n\n' +
      'Thank you for being with us from the very beginning 🙌\n' +
      'Choose what interests you 👇',
    bugBtn: '🐛 Report a Bug',
    prizeBtn: '🎁 Claim your Prize',
    enterCode:
      '🔐 *Enter the Secret Code*\n\n' +
      'The secret code can be obtained from the Founder of the project.\n\n' +
      '_Enter the code in the next message:_',
    codeCorrect:
      '🎊 *Congratulations!*\n\n' +
      'Code confirmed! Your prize is waiting for you 🎁\n' +
      'Contact the Founder to receive your reward.',
    codeWrong:
      '❌ *Wrong code*\n\n' +
      'Check the code and try again.\n\n' +
      '_The secret code can be obtained from the Founder of the project._',
  }
}

async function sendSpecialAnimation(ctx) {
  await ctx.reply('⚙️ *Инициализация системы выдачи призов...*', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply('🔐 *Верификация личности участника...*\n\n`Scanning biometrics...`\n`Checking soul integrity...`\n`Measuring vibe...`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3500))

  await ctx.reply('✅ *Личность подтверждена.*\n\n`VIBE: Immaculate ✓`\n`SOUL: Present ✓`\n`GOAT Status: Detected ✓`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply('🌐 *Подключаемся к серверу призов...*\n\n`SERVER: prize-vault.gerateam.io`\n`Location: Засекреченный бункер, где-то под Уралом 🇷🇺`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('📡 *Установка соединения...*\n\n`[Пинг сервера: 12ms... OK]`\n`[SSL: OK]`\n`[Firewall bypass: OK]`\n`[ФСБ bypass: ...]`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3500))

  await ctx.reply('`[ФСБ bypass: OK ✓]`\n\n_(не спрашивай как)_', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply('🗄️ *Открываем хранилище призов...*\n\n_Вводим 47-значный пароль вручную..._\n\n`••••••••••••••••••••••••••••••••••••••••••••••`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('🤦 *Неверный пароль. Осталось попыток: 2*\n\n_Пробуем ещё раз..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply('`••••••••••••••••••••••••••••••••••••••••••••••`\n\n✅ *Хранилище открыто.*\n\n_Ну наконец-то._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply('😱 *СТОП.*\n\n`ОБНАРУЖЕНА АНОМАЛИЯ В ФАЙЛЕ ПРИЗА`\n\n_Проводим экстренный анализ..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('🔬 *Результаты анализа:*\n\n`Размер файла: 847 ТБ`\n`Тип содержимого: НЕИЗВЕСТНО`\n`Радиационный фон: В НОРМЕ`\n`Биологическая угроза: ОТСУТСТВУЕТ`\n`Уровень крутости: OFF THE CHARTS 📈`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('📦 *Начинаем загрузку приза...*\n\n`░░░░░░░░░░ 0%`\n\n_Это может занять некоторое время..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 2000))

  await ctx.reply('`██░░░░░░░░ 20%`\n\n_Идёт загрузка..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 2500))

  await ctx.reply('`████░░░░░░ 40%`\n\n_Ещё немного..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 2500))

  await ctx.reply('`██████░░░░ 60%`\n\n_Почти..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 2500))

  await ctx.reply('⚠️ *ВНИМАНИЕ*\n\n`Telegram начинает перегреваться`\n`CPU телефона: 🔥 97%`\n`Батарея: тает как мороженое`\n\n_Продолжаем..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3500))

  await ctx.reply('`████████░░ 80%`\n\n_ДЕРЖИСЬ_', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply('`█████████░ 95%`\n\n_ТЫ ПОЧТИ У ЦЕЛИ..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3500))

  await ctx.reply('`██████████ 99%`\n\n_..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 5000))

  await ctx.reply('`██████████ 99%`\n\n_..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('`██████████ 99%`\n\n_ну же..._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 5000))

  await ctx.reply('💥 *КРИТИЧЕСКАЯ ОШИБКА НА 99%*\n\n```\nFATAL ERROR: PRIZE_TOO_SWAG\nat deliverPrize() → EXPLODED\nat Telegram.send() → REFUSED\nat Universe.handle() → LAUGHED AND CRASHED\n```\n\n_Telegram физически не может передать такой приз_ 😭', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('🔧 *Подключаем резервный сервер...*\n\n`BACKUP-01: offline`\n`BACKUP-02: offline`\n`BACKUP-03: куда-то пропал`\n`BACKUP-04: в отпуске`\n`BACKUP-05: ответил "не сейчас"`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('🤖 *Запрашиваем помощь у ИИ...*\n\n`ChatGPT: "Не моя проблема"`\n`Gemini: [нет ответа]`\n`Claude: "Я бы помог, но у меня корпоративная этика"`\n\n_Всё. Мы одни._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4500))

  await ctx.reply('😤 *Последняя попытка. Используем максимальную мощность серверов...*\n\n`Подключаем дата-центр в Антарктиде...`\n`Задействуем суперкомпьютер NASA...`\n`Будим Маска...`', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('🌋 *ВСЁ СЛОМАЛОСЬ.*\n\n`Антарктида: замёрзла`\n`NASA: в ауте`\n`Маск: заблокировал нас в Twitter`\n\n_Приз настолько огромный, что сломал половину интернета_', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 4000))

  await ctx.reply('😮‍💨 *...*\n\n_ладно._', { parse_mode: 'Markdown' })
  await new Promise(r => setTimeout(r, 3000))

  await ctx.reply(
    '🎉 *ДА ЛАДНО, ВСЁ ОК!*\n\n' +
    'Никитулька ты прошёл через настоящий цифровой ад и заслуживаешь всё 🏆\n\n' +
    'Приз настолько огромный, что его можно вручить только лично.\n' +
    'Так же держи свой промокод на Business Plan: `' + 'NIKITULKATOP' + '`.\n' +
    'Telegram не вывезет — это уже доказано наукой 🔬\n\n' +
    '👑 Напиши Основателю прямо сейчас:\nhttps://t.me/geoisr311',
    { parse_mode: 'Markdown' }
  )
}

function sendWelcome(ctx, lang) {
  const msg = messages[lang]
  ctx.reply(msg.welcome, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback(msg.zbtBtn, 'zbt_menu')],
    ])
  })
}

bot.start((ctx) => {
  const userId = ctx.from.id
  const lang = userLangs.get(userId)
  if (lang) {
    sendWelcome(ctx, lang)
  } else {
    ctx.reply(
      '🌐 Choose your language / Выберите язык:',
      Markup.inlineKeyboard([
        Markup.button.callback('🇷🇺 Русский', 'lang_ru'),
        Markup.button.callback('🇬🇧 English', 'lang_en'),
      ])
    )
  }
})

bot.action('lang_ru', (ctx) => {
  userLangs.set(ctx.from.id, 'ru')
  ctx.answerCbQuery()
  sendWelcome(ctx, 'ru')
})

bot.action('lang_en', (ctx) => {
  userLangs.set(ctx.from.id, 'en')
  ctx.answerCbQuery()
  sendWelcome(ctx, 'en')
})

bot.action('zbt_menu', (ctx) => {
  const lang = userLangs.get(ctx.from.id) || 'ru'
  ctx.answerCbQuery()
  ctx.reply(messages[lang].zbtMenu, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback(messages[lang].registerBtn, 'register_zbt')],
    ])
  })
})

bot.action('register_zbt', (ctx) => {
  const lang = userLangs.get(ctx.from.id) || 'ru'
  const now = new Date()
  const isEnded = now >= ZBT_END_DATE
  ctx.answerCbQuery()
  if (isEnded) {
    ctx.reply(messages[lang].zbtEnded, {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback(messages[lang].alreadyBtn, 'already_member')],
      ])
    })
  } else {
    ctx.reply(messages[lang].zbtActive, { parse_mode: 'Markdown' })
  }
})

bot.action('already_member', (ctx) => {
  const lang = userLangs.get(ctx.from.id) || 'ru'
  ctx.answerCbQuery()
  ctx.reply(messages[lang].memberMenu, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback(messages[lang].bugBtn, 'report_bug')],
      [Markup.button.callback(messages[lang].prizeBtn, 'claim_prize')],
    ])
  })
})

bot.action('report_bug', (ctx) => {
  ctx.answerCbQuery()
  ctx.reply(
    '🐛 *Сообщить о баге*\n\nПерейди по ссылке и опиши проблему:\nhttps://t.me/geoisr311',
    { parse_mode: 'Markdown' }
  )
})

bot.action('claim_prize', (ctx) => {
  const lang = userLangs.get(ctx.from.id) || 'ru'
  awaitingCode.set(ctx.from.id, true)
  ctx.answerCbQuery()
  ctx.reply(messages[lang].enterCode, { parse_mode: 'Markdown' })
})

bot.on('text', async (ctx) => {
  const userId = ctx.from.id
  const lang = userLangs.get(userId) || 'ru'

  if (awaitingCode.get(userId)) {
    const input = ctx.message.text.trim()

    if (input === SPECIAL_CODE) {
      awaitingCode.delete(userId)
      sendSpecialAnimation(ctx).catch(console.error)
    } else if (REGULAR_CODES.includes(input)) {
      awaitingCode.delete(userId)
      const claimCode = 'CLAIM-' + Math.random().toString(36).substring(2, 8).toUpperCase()
      if (lang === 'ru') {
        ctx.reply(
          '🎊 *Поздравляем! Код подтверждён!*\n\n' +
          '🎁 Твой уникальный код для получения приза:\n\n' +
          '`' + claimCode + '`\n\n' +
          '📩 Отправь этот код Основателю, и он засчитает тебе подарок:\n' +
          'https://t.me/geoisr311',
          { parse_mode: 'Markdown' }
        )
      } else {
        ctx.reply(
          '🎊 *Congratulations! Code confirmed!*\n\n' +
          '🎁 Your unique prize claim code:\n\n' +
          '`' + claimCode + '`\n\n' +
          '📩 Send this code to the Founder and he will credit your prize:\n' +
          'https://t.me/geoisr311',
          { parse_mode: 'Markdown' }
        )
      }
    } else {
      ctx.reply(messages[lang].codeWrong, { parse_mode: 'Markdown' })
    }
  }
})

bot.launch()
console.log('Bot is running...')

process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))