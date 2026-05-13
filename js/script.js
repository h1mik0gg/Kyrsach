const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const cursorGlow = document.getElementById("cursorGlow");
const page = document.body.dataset.page;
const STORAGE_THEME_KEY = "pulsearcade-theme";
const STORAGE_USER_KEY = "pulsearcade-user";
const STORAGE_FAV_KEY = "pulsearcade-favorites";
const STORAGE_LIKED_KEY = "pulsearcade-liked-news";
const STORAGE_HISTORY_KEY = "pulsearcade-news-history";
const STORAGE_SUBSCRIBED_TAGS_KEY = "pulsearcade-subscribed-tags";
const STORAGE_SUB_TAGS_LOCKED_KEY = "pulsearcade-subscribed-tags-locked";
const HISTORY_MAX_ITEMS = 50;

const newsData = [
  {
    id: "dota-patch-741",
    title: "Новый патч 7.41 в Dota 2 — ауры мертвы, да здравствует урон!",
    lead:
      "В ночь с 24 на 25 марта Valve представили фанатам новое, долгожданное обновление Dota 2. Патч получился глобальным. Авторы не поскупились на изменения, а любители «старой Доты» уже успели порадоваться в соцсетях возвращению ряда способностей и предметов.",
    body: `В ночь с 24 на 25 марта Valve представили фанатам новое, долгожданное обновление Dota 2. Патч получился глобальным. Авторы не поскупились на изменения, а любители «старой Доты» уже успели порадоваться в соцсетях возвращению ряда способностей и предметов.

Ключевым изменением стало удаление системы аспектов, введённой ранее. Их функциональность частично перераспределена между базовыми способностями героев, улучшениями от Aghanim's Scepter и Shard, а также врождёнными эффектами. Это упрощает вариативность билдов, делая силу персонажей более прямолинейной и предсказуемой.

Обновление также затронуло карту: изменено расположение парных порталов, а механика Терзателя усложнена за счёт увеличения урона с течением времени. Дополнительно переработаны расчёты вампиризма — теперь восстановление здоровья корректно учитывает итоговый нанесённый урон.

В игру добавлен ряд новых предметов, включая как полноценные артефакты, так и недорогие компоненты для ранней стадии. Среди них — предметы с антихил-эффектами, защитными щитами и новыми механиками контроля, что усиливает значение активных действий и контрпиков.

Серьёзные изменения коснулись и существующих артефактов. Black King Bar получил фиксированную длительность без позднего снижения, Refresher больше не обновляет предметы, а Shiva's Guard переработана и смещена в сторону более универсального защитного инструмента.

Баланс героев был пересмотрен комплексно. Ряд персонажей получил значительные переработки способностей и усиления, в то время как другие лишились части прежних сильных сторон, особенно связанных с аспектами и поздней стадией игры.

В целом патч 7.41 направлен на упрощение ключевых игровых систем, снижение влияния чрезмерной выживаемости и возвращение фокуса на базовые элементы Dota 2 — позиционирование, тайминги и эффективную реализацию урона.`,
    image: `access/image/news/${encodeURIComponent("patch 7.41.jpg")}`,
    video: "",
    tags: ["dota2", "patch", "valve"],
    popularity: 95,
    date: 10
  },
  {
    id: "gta6-gameplay-leak",
    title: "В сеть слили НАСТОЯЩИЙ геймплей Grand Theft Auto 6!",
    lead:
      "В сеть снова утекли материалы по Grand Theft Auto VI — на этот раз пользователи заметили короткий ролик, на котором якобы сотрудник Rockstar Games играет в новую часть GTA прямо в офисе студии на PlayStation 5. Видео моментально разлетелось по соцсетям, Reddit и TikTok, а затем начало быстро удаляться по жалобам правообладателей, что только усилило уверенность игроков в подлинности утечки.",
    body: `В сеть снова утекли материалы по Grand Theft Auto VI — на этот раз пользователи заметили короткий ролик, на котором якобы сотрудник Rockstar Games играет в новую часть GTA прямо в офисе студии на PlayStation 5. Видео моментально разлетелось по соцсетям, Reddit и TikTok, а затем начало быстро удаляться по жалобам правообладателей, что только усилило уверенность игроков в подлинности утечки.

На записи можно заметить несколько секунд геймплея с поездкой по улицам Vice City. Пользователи сразу обратили внимание на заметно улучшенное освещение, плотный городской трафик и более реалистичную физику автомобилей. Также фанаты сравнили интерфейс с ранними сливами 2022 года и пришли к выводу, что многие элементы HUD действительно совпадают с тем, что уже ранее появлялось в утекших билдах игры. Особенно активно обсуждают анимации NPC и общее ощущение «живого города» — прохожие реагируют на происходящее вокруг намного естественнее, чем в GTA V, а улицы выглядят гораздо более насыщенными и детализированными.

Несмотря на то что качество видео оставляет желать лучшего, игроки считают слив настоящим именно из-за реакции Rockstar. Ролики начали практически мгновенно удалять с разных платформ, а подобная практика обычно применяется только к реальным внутренним материалам компании. Многие также заметили, что графика выглядит именно как консольная версия для PS5, а не заранее подготовленный CGI-ролик или фанатская подделка.

Для Rockstar подобные ситуации уже давно не являются чем-то новым. Ещё в 2022 году студия пережила один из крупнейших сливов в истории игровой индустрии, когда в интернет попали десятки фрагментов ранней версии Grand Theft Auto VI с перестрелками, поездками по городу и внутренними инструментами разработчиков. Тогда компания официально подтвердила взлом и заявила, что утечка не повлияет на разработку игры.

Сейчас GTA VI остаётся одной из самых ожидаемых игр в мире, а релиз проекта официально запланирован на 2026 год для PlayStation 5 и Xbox Series X|S. Фанаты уверены, что по мере приближения выхода подобных сливов станет только больше, а любой новый кадр из игры моментально будет становиться главной темой обсуждений в интернете.`,
    image: `access/image/news/${encodeURIComponent("gta 6.png")}`,
    video: `access/video/${encodeURIComponent("gta 6.mp4")}`,
    tags: ["gta6", "rockstar", "leak", "ps5"],
    popularity: 98,
    date: 9
  },
  {
    id: "nte-release",
    title:
      "Дождались! Neverness to Everness наконец вышла – и это один из самых необычных аниме-экшенов последних лет",
    lead:
      "NTE наконец официально вышла и уже успела стать одной из самых обсуждаемых аниме-игр этого года. Новый проект от Hotta Studio, авторов Tower of Fantasy, стартовал сразу на PC, PlayStation 5, iOS и Android с полной кроссплатформой и бесплатной моделью распространения. Игроки ждали релиз несколько лет, а сама игра ещё до выхода собрала огромный хайп благодаря необычному сочетанию аниме-стилистики, открытого мира и элементов, напоминающих GTA и Persona.",
    body: `NTE наконец официально вышла и уже успела стать одной из самых обсуждаемых аниме-игр этого года. Новый проект от Hotta Studio, авторов Tower of Fantasy, стартовал сразу на PC, PlayStation 5, iOS и Android с полной кроссплатформой и бесплатной моделью распространения. Игроки ждали релиз несколько лет, а сама игра ещё до выхода собрала огромный хайп благодаря необычному сочетанию аниме-стилистики, открытого мира и элементов, напоминающих GTA и Persona.

События игры разворачиваются в огромном футуристическом городе Хетеро, где обычная жизнь соседствует с паранормальными явлениями и сверхъестественными аномалиями. Игроку предстоит взять на себя роль охотника на аномалии, который работает вместе с организацией Eibon Antique Shop и расследует загадочные происшествия по всему мегаполису. При этом Neverness to Everness делает огромную ставку не только на сюжет и бои, но и на полноценную городскую жизнь. В игре можно свободно перемещаться по огромному открытому миру, покупать и тюнинговать автомобили, участвовать в уличных гонках, заниматься побочными активностями, развивать отношения с персонажами и просто исследовать город.

Особенно сильно игроков впечатлила сама структура открытого мира. В отличие от большинства современных гача-RPG, здесь город ощущается действительно живым — на дорогах плотный трафик, NPC активно взаимодействуют с окружением, а на улицах постоянно происходят случайные события. Многие пользователи уже прозвали проект «аниме-GTA», поскольку в игре даже присутствуют элементы, напоминающие систему розыска и полицейские погони. При этом Neverness to Everness остаётся полноценным аниме-экшеном с быстрыми боями, эффектными способностями и большим количеством персонажей с уникальными стилями сражения.

Игра работает на Unreal Engine 5 и заметно выделяется визуально даже на фоне других крупных аниме-проектов. Разработчики сделали акцент на неоновом освещении, отражениях, плотной детализации улиц и атмосфере ночного мегаполиса. Особенно эффектно выглядят поездки по дождливым районам города с яркими вывесками и огромным количеством мелких деталей в окружении.

Как и ожидалось, Neverness to Everness использует гача-систему с выбиванием персонажей и оружия через баннеры, однако разработчики попытались сделать механику менее жёсткой по сравнению с конкурентами. Игроки уже отметили более лояльную систему гарантов и отсутствие классического «50 на 50» в некоторых баннерах, хотя без критики монетизации всё равно не обошлось.

На старте релиз встретили очень тепло — проект быстро ворвался в топы стриминговых платформ и соцсетей, а многие уже называют Neverness to Everness одной из самых необычных и амбициозных аниме-игр последних лет. Судя по первым отзывам, у Hotta Studio действительно получилось создать не просто очередную гача-RPG, а полноценный городской open world с огромным количеством механик и активностей, который заметно выделяется на фоне конкурентов.`,
    image: "access/image/news/nte.jpg",
    video: "",
    tags: ["nte", "neverness", "anime", "hotta", "open-world"],
    popularity: 86,
    date: 8
  },
  {
    id: "gamble-friends-million",
    title: "Инди-игра Gamble With Your Friends разошлась тиражом в миллион копий за 8 дней",
    lead:
      "Неожиданный хит Gamble With Your Friends продолжает стремительно набирать популярность — разработчики официально сообщили, что игра разошлась тиражом более миллиона копий всего за 8 дней после релиза. Для небольшого инди-проекта это практически феноменальный результат, особенно учитывая, что ещё до выхода о игре знало сравнительно небольшое количество людей.",
    body: `Неожиданный хит Gamble With Your Friends продолжает стремительно набирать популярность — разработчики официально сообщили, что игра разошлась тиражом более миллиона копий всего за 8 дней после релиза. Для небольшого инди-проекта это практически феноменальный результат, особенно учитывая, что ещё до выхода о игре знало сравнительно небольшое количество людей.

Gamble With Your Friends представляет собой хаотичную мультиплеерную party-игру, в которой игроки соревнуются друг с другом в серии азартных мини-игр, постоянно рискуя виртуальными деньгами, предметами и победой. Главная фишка проекта — атмосфера абсолютного безумия и постоянного предательства между друзьями. Здесь можно блефовать, подставлять других игроков, идти ва-банк и буквально за несколько секунд потерять всё, что удалось заработать за матч.

Игровой процесс построен вокруг быстрых раундов с большим количеством случайных событий и напряжённых моментов. Игрокам приходится постоянно принимать рискованные решения, угадывать действия соперников и рассчитывать, когда стоит остановиться, а когда наоборот — поставить всё на кон. Именно из-за этого каждая партия превращается в смесь весёлого хаоса, нервов и постоянных криков в голосовом чате. Многие сравнивают игру с комбинацией Mario Party, карточных азартных игр и классических кооперативных «убийц дружбы» вроде Lethal Company или Party Animals.

Отдельно пользователи хвалят проект за простоту освоения. В Gamble With Your Friends практически нет сложных правил или перегруженных механик — разобраться можно буквально за несколько минут, но при этом каждая катка остаётся непредсказуемой благодаря случайным событиям и поведению других игроков. Именно это, по мнению сообщества, и стало одной из главных причин вирусной популярности игры на Twitch, YouTube и TikTok.

После релиза проект моментально ворвался в топы Steam и начал собирать огромное количество положительных отзывов. Игроки особенно отмечают атмосферу вечеринок, огромное количество смешных ситуаций и тот факт, что практически каждая игровая сессия превращается в источник мемов и клипов. Многие стримеры также подхватили тренд, из-за чего популярность Gamble With Your Friends выросла буквально за считанные дни.

«Мы так рады, что наша игра получила столько положительных отзывов, что у нас просто нет слов. Мы знаем о наличии багов, в ближайших обновлениях они будут исправлены!», — заявили создатели.

Сами разработчики признались, что не ожидали настолько мощного старта. По их словам, серверы проекта в первые дни релиза несколько раз испытывали серьёзные нагрузки из-за огромного онлайна, а команда уже работает над новыми картами, режимами и дополнительными мини-играми. Судя по нынешним темпам роста аудитории, Gamble With Your Friends вполне может стать одним из самых громких инди-хитов года.`,
    image: `access/image/news/${encodeURIComponent("инди.webp")}`,
    video: "",
    tags: ["indie", "gamble", "steam", "party", "multiplayer"],
    popularity: 91,
    date: 11
  },
  {
    id: "subnautica-2-trailer",
    title: "Subnautica 2 получила свежий геймплейный трейлер",
    lead:
      "Разработчики Subnautica 2 представили новый геймплейный трейлер игры, показав сразу несколько свежих кадров подводного выживания, исследования океана и новых существ. После длительного затишья студия Unknown Worlds Entertainment наконец раскрыла больше деталей о продолжении одной из самых популярных survival-игр последних лет, а фанаты уже называют трейлер одним из самых атмосферных показов года.",
    body: `Разработчики Subnautica 2 представили новый геймплейный трейлер игры, показав сразу несколько свежих кадров подводного выживания, исследования океана и новых существ. После длительного затишья студия Unknown Worlds Entertainment наконец раскрыла больше деталей о продолжении одной из самых популярных survival-игр последних лет, а фанаты уже называют трейлер одним из самых атмосферных показов года.

В новом ролике разработчики сделали акцент на исследовании огромного подводного мира. Игрокам вновь предстоит выживать на далёкой океанической планете, добывать ресурсы, строить базы и постепенно погружаться всё глубже в неизведанные области океана. При этом Subnautica 2 заметно расширяет масштаб происходящего — в трейлере показали куда более крупные биомы, улучшенную систему течений, переработанную флору и огромное количество новых существ, многие из которых выглядят значительно опаснее обитателей из прошлых частей.

Особое внимание фанаты обратили на графику. Игра получила серьёзно обновлённое освещение, более реалистичную воду и детализированное окружение. Некоторые сцены в трейлере выглядят почти как полноценный CGI-фильм — особенно моменты с глубоководными локациями, гигантскими существами и подводными штормами. Атмосфера одиночества и постоянной опасности при этом никуда не исчезла — наоборот, разработчики явно делают упор именно на чувство неизвестности и страха перед глубиной.

Также трейлер впервые полноценно показал кооперативный режим. Теперь исследовать океан можно будет вместе с друзьями, совместно строить базы, собирать ресурсы и отправляться в опасные экспедиции. Игроки уже называют кооператив одной из самых ожидаемых особенностей новой части, поскольку фанаты давно просили добавить полноценное совместное прохождение в серию.

Судя по первым реакциям сообщества, новый трейлер только усилил интерес к игре. Пользователи активно обсуждают новых монстров, улучшенную систему строительства и общий масштаб проекта. Многие также отметили, что Subnautica 2 сохраняет фирменную атмосферу серии — смесь спокойного исследования, красивых подводных пейзажей и постоянного напряжения, когда за спиной в любой момент может появиться неизвестное существо.

Точная дата релиза Subnautica 2 пока всё ещё не раскрывается, однако разработчики подтвердили, что игра выйдет в раннем доступе на PC и Xbox Series X|S. Судя по реакции игроков на новый трейлер, проект уже сейчас считается одним из самых ожидаемых survival-релизов ближайших лет.`,
    image: `access/image/news/${encodeURIComponent("субнатика.jpeg")}`,
    video: `access/video/${encodeURIComponent("субнатика.mp4")}`,
    tags: ["subnautica", "survival", "trailer", "co-op", "unknown-worlds"],
    popularity: 93,
    date: 12
  },
  {
    id: "mk-film-trailer-crossover",
    title: '"Mortal Kombat 1" и "Mortal Kombat 2" объединили в свежем трейлере экранизации',
    lead:
      "Mortal Kombat и Mortal Kombat 2 неожиданно объединили в новом промо-трейлере, который одновременно рекламирует грядущую экранизацию и Mortal Kombat 1. В ролике зрителей буквально призывают «устроить себе выходные в стиле MK» — сначала посмотреть фильмы, а затем отправиться в файтинг, чтобы самостоятельно устроить кровавые поединки уже в игре.",
    body: `Mortal Kombat и Mortal Kombat 2 неожиданно объединили в новом промо-трейлере, который одновременно рекламирует грядущую экранизацию и Mortal Kombat 1. В ролике зрителей буквально призывают «устроить себе выходные в стиле MK» — сначала посмотреть фильмы, а затем отправиться в файтинг, чтобы самостоятельно устроить кровавые поединки уже в игре.

Новый трейлер активно связывает кинофраншизу и игровую серию воедино. В видео показали знакомых персонажей, сцены сражений из фильмов и кадры из Mortal Kombat 1, подчёркивая, насколько сильно современная игра вдохновляется атмосферой экранизаций. Особенно много внимания уделили визуальному стилю бойцов, добиваниям и фирменной жестокости серии, которая давно стала визитной карточкой Mortal Kombat.

Отдельный акцент сделали на Mortal Kombat 1: Definitive Edition — полном издании файтинга, вышедшем в мае 2025 года. Помимо всех DLC и дополнительного контента, версия включает эксклюзивные скины персонажей, созданные по мотивам киноадаптации. Игроки смогут использовать образы бойцов, вдохновлённые актёрами и костюмами из фильмов, что ещё сильнее объединяет игровую и киношную версии вселенной.

Фанаты серии уже активно обсуждают ролик в соцсетях, отмечая, что Warner Bros. явно пытается превратить Mortal Kombat в единую мультимедийную франшизу, где фильмы и игры напрямую поддерживают друг друга. Многие также считают, что подобная реклама отлично работает именно для MK, поскольку серия уже давно ассоциируется с кинематографичными драками, зрелищными добиваниями и узнаваемыми персонажами.

Премьера Mortal Kombat 2 ожидается в конце 2026 года, а разработчики Mortal Kombat 1 продолжают поддерживать игру новым контентом и косметическими наборами. Судя по реакции аудитории, идея совместить фильмы и файтинг в одной рекламной кампании оказалась вполне удачной — особенно для фанатов, которые одинаково любят и экранизации, и сами игры серии.`,
    image: "access/image/news/mk.jpg",
    video: "access/video/mk.mp4",
    tags: ["mortal-kombat", "mk", "trailer", "film", "warner"],
    popularity: 90,
    date: 13
  },
  {
    id: "zero-parades-dead-spies-trailer",
    title: "Zero Parades: For Dead Spies создателей Disco Elysium получила трейлер геймплейных механик",
    lead:
      "Студия ZA/UM представила новый трейлер Zero Parades: For Dead Spies, в котором разработчики впервые подробно показали основные геймплейные механики проекта. Новая игра от создателей Disco Elysium продолжает фирменный стиль студии — мрачную атмосферу, огромное количество диалогов, политические интриги и сложную ролевую систему, завязанную на выборе игрока.",
    body: `Студия ZA/UM представила новый трейлер Zero Parades: For Dead Spies, в котором разработчики впервые подробно показали основные геймплейные механики проекта. Новая игра от создателей Disco Elysium продолжает фирменный стиль студии — мрачную атмосферу, огромное количество диалогов, политические интриги и сложную ролевую систему, завязанную на выборе игрока.

События Zero Parades: For Dead Spies разворачиваются в мире шпионов, заговоров и скрытых конфликтов, где игроку предстоит взять на себя роль агента, оказавшегося втянутым в опасную политическую игру. Судя по трейлеру, разработчики сделали огромный упор именно на расследования, диалоги и психологическое давление, а не на экшен. Игрокам придётся собирать информацию, анализировать поведение персонажей, манипулировать собеседниками и принимать решения, которые напрямую влияют на развитие истории.

Одной из главных особенностей игры станет внутренняя система личности героя, напоминающая механики Disco Elysium. В трейлере показали, как разные черты характера буквально спорят между собой в голове персонажа, подталкивая игрока к различным решениям. Некоторые навыки помогают убеждать людей и получать скрытую информацию, тогда как другие могут привести к паранойе, агрессии или неожиданным последствиям во время расследований.

Также разработчики продемонстрировали интерфейс расследований, работу с уликами и систему социальных связей между персонажами. Судя по показанным кадрам, многие задания можно будет проходить несколькими способами — через дипломатию, обман, психологическое давление или прямые угрозы. Фанаты Disco Elysium уже отметили, что игра сохраняет узнаваемый стиль ZA/UM с огромным количеством текста, философских диалогов и мрачной атмосферы упадка.

Отдельно студия подтвердила, что Zero Parades: For Dead Spies выйдет 21 мая на PC и сразу получит текстовый перевод на русский язык. Позже в этом году релиз состоится и на PlayStation 5. Судя по первым реакциям сообщества, проект уже успел привлечь внимание поклонников Disco Elysium, которые давно ждали новую крупную RPG от ZA/UM.`,
    image: "access/image/news/zp.png",
    video: "access/video/zp.mp4",
    tags: ["za-um", "disco-elysium", "rpg", "trailer", "zero-parades"],
    popularity: 88,
    date: 14
  },
  {
    id: "re-requiem-leon-must-die",
    title: "Resident Evil Requiem получила обновление с мини-игрой Leon Must Die Forever",
    lead:
      "Resident Evil Requiem получила свежее обновление, которое добавило в игру новую мини-игру под названием Leon Must Die Forever. Разработчики из Capcom описывают режим как настоящий концентрат экшена без передышек — с бесконечными волнами врагов, таймером, несколькими уровнями сложности и полноценным финальным боссом в конце прохождения.",
    body: `Resident Evil Requiem получила свежее обновление, которое добавило в игру новую мини-игру под названием Leon Must Die Forever. Разработчики из Capcom описывают режим как настоящий концентрат экшена без передышек — с бесконечными волнами врагов, таймером, несколькими уровнями сложности и полноценным финальным боссом в конце прохождения.

В новом режиме игрокам предстоит взять под контроль Леона Кеннеди и выживать в серии всё более напряжённых боевых арен. Главная задача — продержаться как можно дольше, уничтожая врагов и стараясь уложиться в ограниченное время. По мере прохождения сложность начинает стремительно расти: противники становятся агрессивнее, ресурсов всё меньше, а количество врагов на экране заметно увеличивается.

Всего мини-игра предлагает пять уровней сложности — от относительно лёгкого режима для новичков до настоящего испытания для хардкорных фанатов серии. Разработчики явно сделали ставку на динамичный геймплей и постоянное давление на игрока, из-за чего Leon Must Die Forever больше напоминает классические аркадные режимы старых Resident Evil с упором на скорость, реакцию и эффективное управление ресурсами.

Отдельно игроки уже отметили, что режим заметно отличается от основной кампании Resident Evil Requiem. Если сюжетная часть делает упор на атмосферу, исследование и хоррор-напряжение, то новая мини-игра практически не даёт времени на передышку и превращает прохождение в непрерывный поток перестрелок, взрывов и схваток с мутантами.

Мини-игра открывается только после полного прохождения сюжетной кампании, что, по словам Capcom, должно стать дополнительной наградой для игроков. Фанаты серии уже активно сравнивают Leon Must Die Forever с культовыми бонусными режимами из прошлых частей Resident Evil и отмечают, что подобный контент отлично подходит для повторного прохождения и попыток побить собственные рекорды.

Судя по первым отзывам сообщества, обновление приняли довольно тепло. Игрокам понравился высокий темп режима, большое количество экшена и возможность снова сыграть за Леона в более аркадном формате. Многие также надеются, что в будущем Capcom расширит мини-игру новыми картами, персонажами и дополнительными испытаниями.`,
    image: "access/image/news/leon.avif",
    video: "access/video/leon.mp4",
    tags: ["resident-evil", "capcom", "leon", "update", "requiem"],
    popularity: 92,
    date: 15
  },
  {
    id: "repo-magic-customization-update",
    title: "R.E.P.O. получила крупное обновление с магией и огромной кастомизацией персонажей",
    lead:
      "R.E.P.O. получила крупное обновление, которое заметно расширило и без того хаотичный геймплей игры. Разработчики добавили в проект полноценную систему магии, и теперь привычные кооперативные забеги превращаются в настоящий магический беспредел с заклинаниями, физикой и полным отсутствием порядка.",
    body: `R.E.P.O. получила крупное обновление, которое заметно расширило и без того хаотичный геймплей игры. Разработчики добавили в проект полноценную систему магии, и теперь привычные кооперативные забеги превращаются в настоящий магический беспредел с заклинаниями, физикой и полным отсутствием порядка.

Главным нововведением стал магический посох, с помощью которого игроки могут кастовать самые разные заклинания. Среди них — антигравитация, создание чёрных дыр, мощные отталкивающие импульсы и другие способности, которые позволяют буквально швырять врагов, предметы и даже своих напарников по всей карте. Из-за этого привычные миссии стали ещё более непредсказуемыми, а кооператив теперь часто превращается в цепочку случайных фейлов и смешных ситуаций.

Помимо магии, в обновлении добавили систему кастомизации персонажей. Игроки теперь могут надевать мантии чародеев и другие тематические элементы экипировки, чтобы подчеркнуть свой «магический стиль». Несмотря на то, что внешний вид никак не влияет на геймплей, сообщество уже активно экспериментирует с образами и устраивает собственные мини-ролеплеи прямо во время матчей.

Обновление уже доступно для загрузки, и игроки быстро начали тестировать новые возможности. Судя по первым реакциям, магия идеально вписалась в безумную физику R.E.P.O., добавив ещё больше хаоса, неожиданных ситуаций и поводов для мемов. Многие считают, что именно такой уровень абсурда и делает игру особенно популярной среди стримеров и кооперативных компаний друзей.`,
    image: "access/image/news/repo.jpg",
    video: "",
    tags: ["repo", "indie", "coop", "update", "multiplayer"],
    popularity: 89,
    date: 16
  }
];

let currentNewsIndex = 0;
let headlineNewsIndex = 0;
let lastNewsFilteredList = null;
let subTagsPickerSelection = new Set();
let subTagsModalListenersBound = false;

function refreshNewsListUi() {
  if (page === "news" && lastNewsFilteredList) renderNews(lastNewsFilteredList);
  if (page === "home") initHomeRecommended();
  if (page === "profile") renderProfileLists();
}

function readIdList(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeIdList(key, ids) {
  localStorage.setItem(key, JSON.stringify(ids));
}

function recordNewsView(id) {
  if (!id) return;
  let list = readIdList(STORAGE_HISTORY_KEY);
  list = list.filter((x) => x !== id);
  list.unshift(id);
  writeIdList(STORAGE_HISTORY_KEY, list.slice(0, HISTORY_MAX_ITEMS));
}

function readSubscribedTags() {
  return readIdList(STORAGE_SUBSCRIBED_TAGS_KEY);
}

function writeSubscribedTags(tags) {
  writeIdList(STORAGE_SUBSCRIBED_TAGS_KEY, tags);
}

function isSubscribedTagsLocked() {
  return localStorage.getItem(STORAGE_SUB_TAGS_LOCKED_KEY) === "true";
}

function setSubscribedTagsLocked(locked) {
  if (locked) localStorage.setItem(STORAGE_SUB_TAGS_LOCKED_KEY, "true");
  else localStorage.removeItem(STORAGE_SUB_TAGS_LOCKED_KEY);
}

function refreshNewsCardsForSubscriptions() {
  if (page === "news" && lastNewsFilteredList) renderNews(lastNewsFilteredList);
  if (page === "home") initHomeRecommended();
}

function refreshProfileIfActive() {
  if (page === "profile") renderProfileLists();
}

function isFavorite(id) {
  return readIdList(STORAGE_FAV_KEY).includes(id);
}

function toggleFavorite(id) {
  const list = readIdList(STORAGE_FAV_KEY);
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  writeIdList(STORAGE_FAV_KEY, next);
}

function isLiked(id) {
  return readIdList(STORAGE_LIKED_KEY).includes(id);
}

function toggleLike(id) {
  const list = readIdList(STORAGE_LIKED_KEY);
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  writeIdList(STORAGE_LIKED_KEY, next);
}

function likeCount(item) {
  return isLiked(item.id) ? 1 : 0;
}

function setFavButtonState(button, favorited) {
  if (!button) return;
  button.setAttribute("aria-pressed", favorited ? "true" : "false");
  button.setAttribute(
    "aria-label",
    favorited ? "Убрать из избранного" : "Добавить в избранное"
  );
  button.textContent = "Избранное";
  button.classList.toggle("btn--ghost", !favorited);
}

function setLikeButtonState(button, liked, count) {
  if (!button) return;
  button.setAttribute("aria-pressed", liked ? "true" : "false");
  button.classList.toggle("is-liked", liked);
  const countEl = button.querySelector(".btn__like-count");
  if (countEl) countEl.textContent = String(count);
}

function syncNewsActionUi(item) {
  const favorited = isFavorite(item.id);
  const liked = isLiked(item.id);
  const count = likeCount(item);

  setFavButtonState(document.getElementById("modalFavBtn"), favorited);
  setLikeButtonState(document.getElementById("modalLikeBtn"), liked, count);

  const hFav = document.getElementById("headlineFavBtn");
  const hLike = document.getElementById("headlineLikeBtn");
  if (hFav && hFav.dataset.newsId === item.id) {
    setFavButtonState(hFav, favorited);
  }
  if (hLike && hLike.dataset.newsId === item.id) {
    setLikeButtonState(hLike, liked, count);
  }
}

function fillModalArticle(item) {
  const title = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalText");
  const imgWrap = document.getElementById("modalImageWrap");
  const img = document.getElementById("modalImage");
  const videoWrap = document.getElementById("modalVideoWrap");
  const video = document.getElementById("modalVideo");

  if (title) title.textContent = item.title;

  if (bodyEl) {
    bodyEl.innerHTML = "";
    const parts = String(item.body || "")
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    parts.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bodyEl.appendChild(p);
    });
  }

  const hasVideo = Boolean(item.video);
  const hasImage = Boolean(item.image);
  const showImageInModal = hasImage && !hasVideo;

  if (imgWrap && img) {
    imgWrap.classList.toggle("is-hidden", !showImageInModal);
    if (showImageInModal) {
      img.src = item.image;
      img.alt = item.title;
    } else {
      img.removeAttribute("src");
      img.alt = "";
    }
  }

  if (videoWrap && video) {
    videoWrap.classList.toggle("is-hidden", !hasVideo);
    if (hasVideo) {
      video.innerHTML = "";
      const source = document.createElement("source");
      source.src = item.video;
      source.type = "video/mp4";
      video.appendChild(source);
      video.load();
    } else {
      video.pause();
      video.removeAttribute("src");
      video.innerHTML = "";
    }
  }

  syncNewsActionUi(item);
}

function initFloatingLogosBackground() {
  // На маленьких экранах фоновые логотипы выглядят огромными и мешают чтению.
  if (window.innerWidth <= 760) return;
  const logos = [
    "icons8-assassins-creed-logo-100.png",
    "icons8-baldurs-gate-3-100.png",
    "icons8-counter-strike-100.png",
    "icons8-dead-by-daylight-100.png",
    "icons8-doom-logo-100.png",
    "icons8-dota-2-100.png",
    "icons8-epic-games-100.png",
    "icons8-fall-guys-100.png",
    "icons8-fallout-100.png",
    "icons8-fortnite-100.png",
    "icons8-genshin-impact-100.png",
    "icons8-grand-theft-auto-v-100.png",
    "icons8-mortal-kombat-100.png",
    "icons8-nintendo-switch-logo-100.png",
    "icons8-red-dead-redemption-2-100.png",
    "icons8-rockstar-games-100.png",
    "icons8-skyrim-100.png",
    "icons8-steam-100.png",
    "icons8-witcher-100.png",
    "icons8-xbox-100.png"
  ];

  const layer = document.createElement("div");
  layer.className = "floating-logos";
  document.body.prepend(layer);

  const floatingNodes = [];
  const lanes = Math.max(7, Math.min(12, Math.floor(window.innerWidth / 150)));
  const perLane = 9;
  const duration = 44;

  for (let lane = 0; lane < lanes; lane += 1) {
    for (let step = 0; step < perLane; step += 1) {
      const index = lane * perLane + step;
      const node = document.createElement("div");
      const image = document.createElement("img");
      node.className = "floating-logo";
      image.src = `access/image/logofon/${logos[index % logos.length]}`;
      image.alt = "";

      // Ровные параллельные дорожки по диагонали без хаотичных пересечений.
      const centerOffset = lane - (lanes - 1) / 2;
      const laneShiftX = centerOffset * 18;
      const laneShiftY = centerOffset * 13;
      const startX = -52 + laneShiftX;
      const startY = 132 + laneShiftY;
      const endX = 132 + laneShiftX;
      const endY = -36 + laneShiftY;

      node.style.setProperty("--start-x", `${startX}vw`);
      node.style.setProperty("--start-y", `${startY}vh`);
      node.style.setProperty("--end-x", `${endX}vw`);
      node.style.setProperty("--end-y", `${endY}vh`);
      node.style.setProperty("--travel-duration", `${duration}s`);
      node.style.setProperty("--travel-delay", `${-((step * duration) / perLane + lane * 1.1)}s`);
      node.style.setProperty("--logo-size", "52px");
      node.style.setProperty("--logo-opacity", "0.22");

      node.appendChild(image);
      layer.appendChild(node);
      floatingNodes.push({ node, image });
    }
  }

  window.addEventListener("pointermove", (event) => {
    floatingNodes.forEach((item) => {
      const rect = item.node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - event.clientX;
      const dy = cy - event.clientY;
      const distance = Math.hypot(dx, dy);
      const radius = 160;

      if (distance < radius) {
        const force = (radius - distance) / radius;
        const pushX = (dx / (distance || 1)) * force * 14;
        const pushY = (dy / (distance || 1)) * force * 14;
        item.image.style.setProperty("--push-x", `${pushX}px`);
        item.image.style.setProperty("--push-y", `${pushY}px`);
        item.image.style.setProperty("--logo-blur", `${0.2 + force * 1.2}px`);
      } else {
        item.image.style.setProperty("--push-x", "0px");
        item.image.style.setProperty("--push-y", "0px");
        item.image.style.setProperty("--logo-blur", "0px");
      }
    });
  });
}

function getAuthUser() {
  const raw = localStorage.getItem(STORAGE_USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function setAuthUser(user) {
  localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
}

function clearAuthUser() {
  localStorage.removeItem(STORAGE_USER_KEY);
}

function initAccountNavigation() {
  const accountNavLink = document.getElementById("accountNavLink");
  if (!accountNavLink) return;

  const isAuthed = Boolean(getAuthUser());
  accountNavLink.textContent = isAuthed ? "Личный кабинет" : "Вход/Регистрация";
  accountNavLink.href = isAuthed ? "profile.html" : "auth.html";

  if (page === "auth" && !isAuthed) accountNavLink.classList.add("active");
  if (page === "profile" && isAuthed) accountNavLink.classList.add("active");
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const header = document.querySelector("header.site-header");
  if (!toggle || !mobileNav || !header) return;

  const linksHost = mobileNav.querySelector(".mobile-nav__links");
  if (!linksHost) return;

  linksHost.innerHTML = "";

  const left = header.querySelector(".nav--left");
  const right = header.querySelector(".nav--right");

  const cloneLinks = (nav) => {
    if (!nav) return;
    nav.querySelectorAll("a").forEach((a) => {
      const c = a.cloneNode(true);
      c.removeAttribute("id");
      c.classList.remove("active");
      linksHost.appendChild(c);
    });
  };

  cloneLinks(left);
  cloneLinks(right);

  const updateMobileThemeIcon = (btn) => {
    const current = root.getAttribute("data-theme") || "dark";
    btn.textContent = current === "dark" ? "Тема: ☀" : "Тема: ☾";
  };

  if (themeToggle) {
    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "mobile-nav__action";
    updateMobileThemeIcon(themeBtn);
    themeBtn.addEventListener("click", () => {
      themeToggle.click();
      updateMobileThemeIcon(themeBtn);
    });
    linksHost.appendChild(themeBtn);
  }

  const open = () => {
    mobileNav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Закрыть меню");
  };
  const close = () => {
    mobileNav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Открыть меню");
  };

  toggle.addEventListener("click", () => {
    if (mobileNav.classList.contains("is-open")) close();
    else open();
  });

  mobileNav.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest("a")) close();
  });

  document.addEventListener("click", (e) => {
    if (!mobileNav.classList.contains("is-open")) return;
    const t = e.target;
    if (!(t instanceof Node)) return;
    if (header.contains(t)) return;
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    close();
  });
}

function initAuthPage() {
  if (page !== "auth") return;
  if (getAuthUser()) {
    window.location.replace("profile.html");
    return;
  }

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  if (!loginForm || !registerForm) return;

  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") === "register" ? "register" : "login";
  const isRegister = mode === "register";
  loginForm.classList.toggle("is-hidden", isRegister);
  registerForm.classList.toggle("is-hidden", !isRegister);

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = loginForm.elements.email.value.trim();
    const login = loginForm.elements.login.value.trim();
    const password = loginForm.elements.password.value.trim();
    if (!email || !login || !password) return;
    setAuthUser({ email, login });
    window.location.href = "profile.html";
  });

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = registerForm.elements.email.value.trim();
    const login = registerForm.elements.login.value.trim();
    const password = registerForm.elements.password.value.trim();
    const interests = registerForm.elements.interests.value.trim();
    if (!email || !login || !password) return;
    setAuthUser({ email, login, interests });
    window.location.href = "profile.html";
  });
}

function initProfilePage() {
  if (page !== "profile") return;
  if (!getAuthUser()) {
    window.location.replace("auth.html?mode=login");
    return;
  }

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    clearAuthUser();
    window.location.href = "index.html";
  });

  renderProfileLists();
  renderSubscriptionsTags();
  initSubscribedTagsModal();
}

function renderSubscriptionsTags() {
  const wrap = document.getElementById("subscriptionsTagsList");
  if (!wrap) return;
  wrap.innerHTML = "";
  const tags = readSubscribedTags();
  const locked = isSubscribedTagsLocked();
  if (!tags.length) {
    setSubscribedTagsLocked(false);
    const p = document.createElement("p");
    p.className = "muted subscriptions-tags__empty";
    p.textContent =
      "Подписки ещё не настроены: нажмите «Добавить», выберите теги и подтвердите кнопкой «Выбрать».";
    wrap.appendChild(p);
    updateSubscriptionsToolbarState();
    return;
  }
  tags.forEach((tag) => {
    if (locked) {
      const a = document.createElement("a");
      a.className = "subscriptions-chip subscriptions-chip--locked";
      a.href = `news.html?q=${encodeURIComponent(tag)}`;
      a.setAttribute("aria-label", `Открыть ленту новостей по тегу ${tag}`);
      const hash = document.createElement("span");
      hash.className = "subscriptions-chip__hash";
      hash.textContent = "#";
      const text = document.createElement("span");
      text.className = "subscriptions-chip__text";
      text.textContent = tag;
      a.append(hash, text);
      wrap.appendChild(a);
      return;
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "subscriptions-chip";
    btn.setAttribute("aria-label", `Убрать подписку на тег ${tag}`);
    const hash = document.createElement("span");
    hash.className = "subscriptions-chip__hash";
    hash.textContent = "#";
    const text = document.createElement("span");
    text.className = "subscriptions-chip__text";
    text.textContent = tag;
    const rm = document.createElement("span");
    rm.className = "subscriptions-chip__remove";
    rm.setAttribute("aria-hidden", "true");
    rm.textContent = "×";
    btn.append(hash, text, rm);
    btn.addEventListener("click", () => {
      writeSubscribedTags(tags.filter((t) => t !== tag));
      renderSubscriptionsTags();
      refreshNewsCardsForSubscriptions();
      if (page === "profile") renderProfileLists();
    });
    wrap.appendChild(btn);
  });
  updateSubscriptionsToolbarState();
}

function updateSubscriptionsToolbarState() {
  const addBtn = document.getElementById("openSubTagsBtn");
  const saveBtn = document.getElementById("saveSubTagsBtn");
  const tags = readSubscribedTags();
  const locked = isSubscribedTagsLocked();
  if (addBtn) addBtn.textContent = locked ? "Изменить" : "Добавить";
  if (!saveBtn) return;
  if (locked) {
    saveBtn.textContent = "Сохранено";
    saveBtn.disabled = true;
    saveBtn.className = "btn btn--ghost btn--compact";
  } else {
    saveBtn.textContent = "Сохранить";
    saveBtn.disabled = tags.length === 0;
    saveBtn.className =
      tags.length > 0 ? "btn btn--compact" : "btn btn--ghost btn--compact";
  }
}

function handleOpenSubscriptionsPicker() {
  if (isSubscribedTagsLocked()) {
    setSubscribedTagsLocked(false);
    renderSubscriptionsTags();
    refreshNewsCardsForSubscriptions();
    if (page === "profile") renderProfileLists();
  }
  openSubscribedTagsModal();
}

function getAllNewsTagsSorted() {
  return [...new Set(newsData.flatMap((n) => n.tags))].sort((a, b) => a.localeCompare(b, "ru"));
}

function buildSubTagsPicker(container) {
  if (!container) return;
  container.innerHTML = "";
  getAllNewsTagsSorted().forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sub-tag-btn";
    btn.textContent = `#${tag}`;
    btn.dataset.tag = tag;
    if (subTagsPickerSelection.has(tag)) btn.classList.add("is-selected");
    btn.addEventListener("click", () => {
      if (subTagsPickerSelection.has(tag)) subTagsPickerSelection.delete(tag);
      else subTagsPickerSelection.add(tag);
      btn.classList.toggle("is-selected", subTagsPickerSelection.has(tag));
    });
    container.appendChild(btn);
  });
}

function openSubscribedTagsModal() {
  const dialog = document.getElementById("subTagsModal");
  const picker = document.getElementById("subTagsPicker");
  if (!dialog || !picker) return;
  subTagsPickerSelection = new Set(readSubscribedTags());
  buildSubTagsPicker(picker);
  if (!dialog.open) dialog.showModal();
}

function closeSubscribedTagsModal() {
  document.getElementById("subTagsModal")?.close();
}

function initSubscribedTagsModal() {
  if (subTagsModalListenersBound) return;
  subTagsModalListenersBound = true;

  document.getElementById("openSubTagsBtn")?.addEventListener("click", handleOpenSubscriptionsPicker);
  document.getElementById("subTagsCancelBtn")?.addEventListener("click", closeSubscribedTagsModal);
  document.getElementById("subTagsSaveBtn")?.addEventListener("click", () => {
    const next = [...subTagsPickerSelection].sort((a, b) => a.localeCompare(b, "ru"));
    writeSubscribedTags(next);
    if (!next.length) setSubscribedTagsLocked(false);
    closeSubscribedTagsModal();
    renderSubscriptionsTags();
    refreshNewsCardsForSubscriptions();
    if (page === "profile") renderProfileLists();
  });

  document.getElementById("saveSubTagsBtn")?.addEventListener("click", () => {
    if (!readSubscribedTags().length) return;
    setSubscribedTagsLocked(true);
    renderSubscriptionsTags();
    refreshNewsCardsForSubscriptions();
    if (page === "profile") renderProfileLists();
  });

  const subModal = document.getElementById("subTagsModal");
  subModal?.addEventListener("click", (event) => {
    if (event.target === subModal) closeSubscribedTagsModal();
  });
}

function initTheme() {
  const updateThemeIcon = () => {
    if (!themeToggle) return;
    const current = root.getAttribute("data-theme") || "dark";
    themeToggle.textContent = current === "dark" ? "☀" : "☾";
  };

  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  updateThemeIcon();
  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_THEME_KEY, next);
    updateThemeIcon();
  });
}

function initCursorGlow() {
  if (!cursorGlow) return;
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

function initRevealOnScroll() {
  const nodes = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.2 });
  nodes.forEach((node) => observer.observe(node));
}

function initLoader() {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loaderProgress");
  if (!loader || !bar) return;
  let value = 0;
  const timer = setInterval(() => {
    value += 20;
    bar.style.width = `${value}%`;
    if (value >= 100) {
      clearInterval(timer);
      loader.classList.add("hidden");
    }
  }, 150);
}

function openNewsModal(index = 0) {
  const modal = document.getElementById("newsModal");
  if (!modal) return;
  currentNewsIndex = Math.max(0, Math.min(index, newsData.length - 1));
  const item = newsData[currentNewsIndex];
  if (!item) return;
  recordNewsView(item.id);
  fillModalArticle(item);
  if (!modal.open) modal.showModal();
  refreshProfileIfActive();
}

function closeNewsModal() {
  const modal = document.getElementById("newsModal");
  modal?.close();
  const video = document.getElementById("modalVideo");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.innerHTML = "";
  }
}

function initModalAndHotkeys() {
  document.getElementById("readHeadlineBtn")?.addEventListener("click", () => openNewsModal(headlineNewsIndex));
  document.getElementById("closeModalBtn")?.addEventListener("click", closeNewsModal);

  document.getElementById("modalFavBtn")?.addEventListener("click", () => {
    const item = newsData[currentNewsIndex];
    if (!item) return;
    toggleFavorite(item.id);
    syncNewsActionUi(item);
    refreshNewsListUi();
  });

  document.getElementById("modalLikeBtn")?.addEventListener("click", () => {
    const item = newsData[currentNewsIndex];
    if (!item) return;
    toggleLike(item.id);
    syncNewsActionUi(item);
    refreshNewsListUi();
  });

  const modal = document.getElementById("newsModal");
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeNewsModal();
  });

  window.addEventListener("keydown", (event) => {
    const sub = document.getElementById("subTagsModal");
    if (sub?.open && event.key === "Escape") {
      event.preventDefault();
      closeSubscribedTagsModal();
      return;
    }

    const m = document.getElementById("newsModal");
    if (!m) return;

    if (event.key === "Escape" && m.open) closeNewsModal();
    if (!m.open) return;

    if (event.key === "ArrowRight") {
      currentNewsIndex = (currentNewsIndex + 1) % newsData.length;
      openNewsModal(currentNewsIndex);
    }
    if (event.key === "ArrowLeft") {
      currentNewsIndex = (currentNewsIndex - 1 + newsData.length) % newsData.length;
      openNewsModal(currentNewsIndex);
    }
  });
}

function initNewsOfDay() {
  const title = document.getElementById("headlineTitle");
  const lead = document.getElementById("headlineLead");
  const img = document.getElementById("headlineImage");
  const placeholder = document.getElementById("headlineMediaPlaceholder");
  const hFav = document.getElementById("headlineFavBtn");
  const hLike = document.getElementById("headlineLikeBtn");

  headlineNewsIndex = Math.floor(Math.random() * newsData.length);
  const item = newsData[headlineNewsIndex];
  if (!item) return;

  if (title) title.textContent = item.title;
  if (lead) lead.textContent = item.lead;

  if (img && placeholder) {
    if (item.image) {
      img.src = item.image;
      img.alt = item.title;
      img.classList.remove("is-hidden");
      placeholder.classList.add("is-hidden");
    } else {
      img.removeAttribute("src");
      img.classList.add("is-hidden");
      placeholder.classList.remove("is-hidden");
    }
  }

  if (hFav) {
    hFav.dataset.newsId = item.id;
    setFavButtonState(hFav, isFavorite(item.id));
    hFav.onclick = () => {
      toggleFavorite(item.id);
      syncNewsActionUi(item);
      refreshNewsListUi();
    };
  }
  if (hLike) {
    hLike.dataset.newsId = item.id;
    hLike.onclick = () => {
      toggleLike(item.id);
      syncNewsActionUi(item);
      refreshNewsListUi();
    };
    setLikeButtonState(hLike, isLiked(item.id), likeCount(item));
  }
}

function bindFormProgress(form, progressBar) {
  if (!form || !progressBar) return;

  const updateProgress = () => {
    const fields = form.querySelectorAll("input, textarea, select");
    if (!fields.length) return;
    let filled = 0;
    fields.forEach((field) => {
      if (field.value.trim()) filled += 1;
    });
    progressBar.style.width = `${(filled / fields.length) * 100}%`;
  };

  form.addEventListener("input", updateProgress);
  form.addEventListener("change", updateProgress);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Форма отправлена (заглушка).");
    form.reset();
    updateProgress();
  });
  updateProgress();
}

function initFormProgress() {
  bindFormProgress(document.getElementById("suggestForm"), document.getElementById("formProgress"));
}

function initContactFormProgress() {
  bindFormProgress(document.getElementById("contactForm"), document.getElementById("contactFormProgress"));
}

function createNewsCard(item, globalIndex) {
  const card = document.createElement("article");
  card.className = "card news-card";

  const visual = document.createElement("div");
  visual.className = "news-card__visual";
  if (item.image) {
    const image = document.createElement("img");
    image.className = "news-card__img";
    image.src = item.image;
    image.alt = "";
    image.loading = "lazy";
    visual.appendChild(image);
  } else {
    visual.classList.add("news-card__visual--placeholder");
    const ph = document.createElement("span");
    ph.className = "muted";
    ph.textContent = "Нет обложки";
    visual.appendChild(ph);
  }

  const h3 = document.createElement("h3");
  h3.textContent = item.title;

  const tagsP = document.createElement("p");
  tagsP.className = "muted";
  tagsP.style.fontSize = "0.85rem";
  tagsP.textContent = `Теги: ${item.tags.join(", ")}`;

  const excerpt = document.createElement("p");
  excerpt.className = "news-card__excerpt";
  excerpt.textContent = item.lead;

  const actions = document.createElement("div");
  actions.className = "news-actions news-actions--spread";

  const readBtn = document.createElement("button");
  readBtn.type = "button";
  readBtn.className = "btn";
  readBtn.textContent = "Читать далее";
  readBtn.addEventListener("click", () => openNewsModal(globalIndex));

  const cluster = document.createElement("div");
  cluster.className = "news-actions__cluster";

  const likeBtn = document.createElement("button");
  likeBtn.type = "button";
  likeBtn.className = "btn btn--ghost btn--compact btn--like";
  likeBtn.setAttribute("aria-label", "Лайк");
  likeBtn.setAttribute("aria-pressed", isLiked(item.id) ? "true" : "false");
  likeBtn.classList.toggle("is-liked", isLiked(item.id));
  const likeIcon = document.createElement("span");
  likeIcon.className = "btn__like-icon";
  likeIcon.setAttribute("aria-hidden", "true");
  likeIcon.textContent = "♥";
  const likeSpan = document.createElement("span");
  likeSpan.className = "btn__like-count";
  likeSpan.textContent = String(likeCount(item));
  likeBtn.append(likeIcon, likeSpan);
  likeBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleLike(item.id);
    setLikeButtonState(likeBtn, isLiked(item.id), likeCount(item));
    refreshNewsListUi();
  });

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = "btn btn--ghost btn--compact news-actions__fav";
  setFavButtonState(favBtn, isFavorite(item.id));
  favBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFavorite(item.id);
    setFavButtonState(favBtn, isFavorite(item.id));
    refreshNewsListUi();
  });

  cluster.append(readBtn, likeBtn);
  actions.append(cluster, favBtn);
  card.append(visual, h3, tagsP, excerpt, actions);
  return card;
}

function newsItemsByIds(ids) {
  return ids.map((id) => newsData.find((n) => n.id === id)).filter(Boolean);
}

function renderProfileNewsList(containerEl, ids, emptyText) {
  if (!containerEl) return;
  containerEl.innerHTML = "";
  const items = newsItemsByIds(ids);
  if (!items.length) {
    containerEl.classList.remove("cards");
    containerEl.classList.remove("profile-list--single");
    const empty = document.createElement("p");
    empty.className = "muted profile-list__empty";
    empty.textContent = emptyText;
    containerEl.appendChild(empty);
    return;
  }
  containerEl.classList.add("cards");
  containerEl.classList.toggle("profile-list--single", items.length === 1);
  items.forEach((item) => {
    const globalIndex = newsData.findIndex((n) => n.id === item.id);
    containerEl.appendChild(createNewsCard(item, globalIndex));
  });
}

function renderProfileLists() {
  if (page !== "profile") return;
  renderProfileNewsList(
    document.getElementById("profileFavoritesList"),
    readIdList(STORAGE_FAV_KEY),
    "В этой секции появятся материалы, отмеченные кнопкой «Избранное»."
  );
  renderProfileNewsList(
    document.getElementById("profileLikedList"),
    readIdList(STORAGE_LIKED_KEY),
    "Здесь будут материалы с отметкой «нравится» (сердечко)."
  );
  renderProfileNewsList(
    document.getElementById("profileHistoryList"),
    readIdList(STORAGE_HISTORY_KEY),
    "Список заполняется автоматически после открытия полного текста новости в отдельном окне."
  );
}

function renderNews(list) {
  const grid = document.getElementById("newsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  list.forEach((item) => {
    const globalIndex = newsData.findIndex((n) => n.id === item.id);
    grid.appendChild(createNewsCard(item, globalIndex));
  });
}

function pickRecommendedNews(count) {
  const headlineItem = newsData[headlineNewsIndex];
  const excludeIds = new Set(headlineItem ? [headlineItem.id] : []);

  const likedIds = readIdList(STORAGE_LIKED_KEY);
  const candidates = newsData.filter((n) => !excludeIds.has(n.id));

  if (!likedIds.length) {
    const shuffled = [...candidates].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  const likedItems = likedIds
    .map((id) => newsData.find((n) => n.id === id))
    .filter(Boolean);
  const tagSet = new Set();
  likedItems.forEach((it) => {
    it.tags.forEach((t) => tagSet.add(t));
  });

  const scored = candidates
    .map((n) => ({
      item: n,
      score: tagSet.size ? n.tags.filter((t) => tagSet.has(t)).length : 0
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.item.popularity - a.item.popularity;
    });

  const picked = [];
  for (const { item } of scored) {
    if (picked.length >= count) break;
    picked.push(item);
  }

  const pool = () => candidates.filter((n) => !picked.some((p) => p.id === n.id));
  while (picked.length < count && pool().length) {
    const rest = pool();
    rest.sort((a, b) => b.popularity - a.popularity || b.date - a.date);
    picked.push(rest[0]);
  }

  return picked;
}

function initHomeRecommended() {
  const wrap = document.getElementById("recommendedList");
  if (!wrap) return;
  wrap.innerHTML = "";
  const recommendedCount = 2;
  pickRecommendedNews(recommendedCount).forEach((item) => {
    const globalIndex = newsData.findIndex((n) => n.id === item.id);
    wrap.appendChild(createNewsCard(item, globalIndex));
  });
}

function initNewsSearchPage() {
  const search = document.getElementById("newsSearch");
  const sort = document.getElementById("newsSort");
  const hintsWrap = document.getElementById("searchHints");
  if (!search || !sort || !hintsWrap) return;

  const params = new URLSearchParams(window.location.search);
  const preset = params.get("q");
  if (preset) search.value = preset;

  const tags = [...new Set(newsData.flatMap((n) => n.tags))];
  hintsWrap.innerHTML = "";
  tags.forEach((tag) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `#${tag}`;
    button.addEventListener("click", () => {
      search.value = tag;
      applyFilters();
    });
    hintsWrap.appendChild(button);
  });

  const applyFilters = () => {
    const query = search.value.trim().toLowerCase();
    let filtered = newsData.filter((item) => {
      const target = `${item.title} ${item.tags.join(" ")} ${item.lead}`.toLowerCase();
      return target.includes(query);
    });

    if (sort.value === "popular") filtered.sort((a, b) => b.popularity - a.popularity);
    if (sort.value === "new") filtered.sort((a, b) => b.date - a.date);
    if (sort.value === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));

    lastNewsFilteredList = filtered;
    renderNews(filtered);
  };

  search.addEventListener("input", applyFilters);
  sort.addEventListener("change", applyFilters);
  applyFilters();
}

function boot() {
  initFloatingLogosBackground();
  initAccountNavigation();
  initAuthPage();
  initProfilePage();
  initTheme();
  initMobileNav();
  initCursorGlow();
  initRevealOnScroll();
  initModalAndHotkeys();

  if (page === "home") {
    initLoader();
    initFormProgress();
    initNewsOfDay();
    initHomeRecommended();
  }
  if (page === "news") initNewsSearchPage();
  if (page === "contacts") initContactFormProgress();
}

boot();
