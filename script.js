const categories = [
  {
    name: "История и традиции Нового года",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "Согласно распространённой легенде, Мартин Лютер — реформатор XVI века родом из Саксонии, переводчик Библии и автор церковных гимнов — первым принёс домой вечнозелёное дерево и украсил его зажжёнными свечами, чтобы показать детям красоту звёздного неба. В какой стране, по этой легенде, родилась традиция украшать ёлку?",
        answers: ["Франция", "Германия", "Англия", "Россия"],
        correct: 1,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "В конце XVII века этот российский правитель — великий реформатор — своим указом повелел отмечать Новый год 1 января, а не 1 сентября, и украшать дома ветвями хвойных деревьев. Кто издал этот указ в 1699 году?",
        answers: ["Екатерина II", "Иван Грозный", "Петр I", "Александр I"],
        correct: 2,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "В этой европейской стране, известной традицией позднего ужина и корридой, существует необычная новогодняя традиция: в новогоднюю ночь люди выходят на улицы, и специальные люди бросают в толпу мешки с конфетами и игрушками. Жители какой страны встречают Новый год таким образом?",
        answers: ["Италия", "Португалия", "Испания", "Швеция"],
        correct: 2,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "В Древнем Риме в конце декабря отмечали шумный праздник с обильными пирами, обменом подарками и переодеваниями — его считают предшественником современного Нового года; название этого праздника связано с именем римского бога земледелия и времени, чей храм стоял у подножия Капитолийского холма. Как назывался этот древнеримский праздник?",
        answers: ["Сатурналии", "Луперкалии", "Вакханалии", "Флоралии"],
        correct: 0,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "В этой скандинавской стране, известной сказками Андерсена и понятием «хюгге», есть традиция: в новогоднюю ночь люди разбивают о порог дома тарелку, чтобы привлечь в дом удачу и достаток. Жители какой страны соблюдают этот обычай?",
        answers: ["Польша", "Норвегия", "Дания", "Гренландия"],
        correct: 2,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "В Шотландии существует новогодний обычай под названием, которое переводится с английского как 'Первый шаг - счатливый' : после полуночи в дом первым должен войти определённый человек — по традиции высокий темноволосый мужчина с подарками. В чём суть этого обычая?",
        answers: [
          "Обмен подарками с первым гостем",
          "Прыжки через костёр",
          "Сжигание чучела во дворе",
          "Первый гость приносит удачу",
        ],
        correct: 3,
      },
    ],
  },
  {
    name: "Новогодние блюда и напитки",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "Для приготовления классического новогоднего салата оливье по традиционному рецепту нужны варёный картофель, морковь, яйца, солёные огурцы, зелёный горошек и майонез. Какой обязательный ингредиент часто добавляют в этот салат, хотя в советское время его иногда заменяли колбасой?",
        image: "image/Оливье.jpg",
        answer: "Говядина",
        answer: "Вареная говядина",
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "Для этого традиционного русского новогоднего напитка нужны мёд, вода и пряности — корица, гвоздика, имбирь, а так же сахар. О каком напитке идет речь?",
        image: "image/Сбитень.jpeg",
        answer: "Сбитень",
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "Какого ингредиента известного новогоднего рецепта не хватает на картинке?",
        image: "image/Селедка.jpg",
        answer: "Свекла",
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "Блюдо, изображенное на картинке упоминается в известном новогоднем советском фильме. Назовите блюдо",
        image: "image/Гадость.jpg",
        answer: "Заливная рыба",
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "Узвар - традиционный новогодний и рождественский напиток, известный на Руси до XVIII века состоит из воды, меда, тёрна, имбиря и корицы. Какой ингредиент не назван?",
        answers: ["Клюква", "Бадьян", "Сахар", "Апельсин"],
        correct: 0,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "Традиционным новогодним десертом этой страны является блюдо, которое называется буквально так же, как показано на картинке. Эта страна традиционно славится своими десертами, выпечкой и поеданием животных, которых боится один из участников. Назовите страну и десерт, изображенный картинке.",
        image: "image/Полено.jpg",
        answersPair: ["Франция", "Новогоднее полено"],
      },
    ],
  },
  {
    name: "Воный Дог",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "Выставьте буквы в правильном порядке и запишите получившеся слово",
        image: "image/Мороз.jpg",
        answer: "Мороз",
        correct: 0,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "Выставьте буквы в правильном порядке и запишите получившеся слово",
        image: "image/свеча.jpg",
        answer: "Свеча",
        correct: 0,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "Выставьте буквы в правильном порядке и запишите получившеся слово",
        image: "image/сочельник.jpg",
        answer: "Сочельник",
        correct: 0,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "Выставьте буквы в правильном порядке и запишите получившеся слово",
        image: "image/шампанское.jpg",
        answer: "Шампанское",
        correct: 0,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "Выставьте буквы в правильном порядке и запишите получившеся слово",
        image: "image/предновогодний.jpg",
        answer: "Предновогодний",
        correct: 0,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "Выставьте буквы в правильном порядке и запишите получившеся слово",
        image: "image/послепраздничный.png",
        answer: "Послепраздничный",
        correct: 0,
      },
    ],
  },
  {
    name: "Фильмы и мультфильмы",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "Этот советский фильм стал культовым для Нового Года: его герои попадают в баню, а затем оказываются на празднике, и всё это происходит в новогоднюю ночь. Как называется этот фильм?",
        answers: [
          "«Ирония судьбы»",
          "«Карнавальная ночь»",
          "«Чародеи»",
          "«Джентльмены удачи»",
        ],
        correct: 1,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "Название вымышленного города, где жили главные герои этого мультфильма, похоже на название норвежского города Arndal. Назовите мультфильм.",
        answers: [
          "Полярный экспрес",
          "Холодное сердце",
          "Как приручить дракона",
          "Энканто",
        ],
        correct: 1,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "Этот фильм 1990 года режиссёра Джона Хьюза рассказывает о семье, которая уехала из дома на Рождество. А в самом фильме состоялось камео нынешнего президента США. Как называется этот фильм?",
        answers: [
          "«Один дома»",
          "«Крепкий орешек»",
          "«Назад в будущее»",
          "«Гринч — похититель Рождества»",
        ],
        correct: 0,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "Этот фильм 2004 года режиссёра Роберта Земекиса рассказывает о мальчике, который в сочельник отправляется на Северный полюс, а помогает ему таинственный работник железной дороги. Как называется этот фильм?",
        answers: [
          "«Ёлки»",
          "«Золотой компас»",
          "«Полярный экспресс»",
          "Рожденственнская история",
        ],
        correct: 2,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "Эта серия фильмов английского режиссера Криса Коламбуса не является новогодней, но действие первых двух фильмов серии навевает атмосферу праздника, рождества и доброй сказки. Первый фильм серии вышел в 2001 году, а его пересмотр каждый Новый год стал негласной традицией у многих людей. Как называется серия этих фильмов?",
        answers: [
          "Гарри Поттер",
          "Один Дома",
          "Гринч",
          "Рождественская история",
        ],
        correct: 0,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "Этот мультфильм 2012 года рассказывает о группе легендарных персонажей, которые объединяются, чтобы защитить детей мира от злого духа, стремящегося лишить их веры в чудеса. Главным героем становится мальчик по имени Джек, который не помнит своего прошлого и постепенно осознаёт своё предназначение. Как называется этот фильм? ",
        answers: [
          "«Клаус»",
          "«Город Героев»",
          "«Хранители снов»",
          "«Рождественская история»",
        ],
        correct: 2,
      },
    ],
  },
  {
    name: "Обычаи разных стран",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "В этой стране, известной своими суровыми морозами и традицией долгих застолий, принято дарить подарки именно на Новый год, а не на Рождество, и делать это ровно в полночь под 12 ударов железных стрелок. Жители какой страны соблюдают эту традицию?",
        answers: ["Финлядния", "Дания", "Россия", "Северная Ирландия"],
        correct: 2,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "В этой стране, известной своими горами и клетчатыми элементами одежды, существует традиция: в новогоднюю ночь люди прыгают через костёр, чтобы очиститься от грехов и начать год с чистого листа; этот обычай связан с кельтскими корнями. Жители какой страны соблюдают этот обычай?",
        answers: ["Шотландия", "Чили", "Дания", "Норвегия"],
        correct: 0,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "В этой стране, известной своей знаменитой кухней, архитектурой и эмпульсивностью жителей, на Новый год принято выбрасывать старую мебель и вещи из окон, чтобы освободить место для нового и привлечь удачу; этот обычай особенно распространён на юге страны. Жители какой страны соблюдают этот обычай?",
        answers: ["Франция", "Грузия", "Греция", "Италия"],
        correct: 3,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "В Бразилии в новогоднюю ночь принято одеваться в белое и прыгать через семь волн на пляже, загадывая желание на каждой волне. Что ещё, согласно бразильской традиции, нужно сделать с цветами, чтобы желание исполнилось?",
        answers: [
          "Сжечь цветы на пляже",
          "Подарить цветы первому встречному",
          "Пустить цветы по воде",
          "Закопать цветы в песок",
        ],
        correct: 2,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "В Эквадоре в новогоднюю ночь сжигают чучело «Año Viejo», набитое старыми вещами. Согласно традиции, перед сжиганием чучело обязательно должно иметь одну особенность. Какую?",
        answers: [
          "Оно должно быть сделано из бумаги",
          "Оно должно быть одето в старую одежду",
          "Оно должно быть ростом с человека",
          "Оно должно иметь лицо политика",
        ],
        correct: 0,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "В Швеции на Новый год принято смотреть телевизионную трансляцию фильма «Один дома» и, согласно традиции, перед полночью читать стихи. Кто, согласно обычаю, должен читать эти стихи?",
        answers: [
          "Самый старший член семьи",
          "Глава семьи",
          "Все члены семьи по очереди",
          "Самый младший член семьи",
        ],
        correct: 3,
      },
    ],
  },
  {
    name: "Песни и музыка",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "Именно этой шведской музыкальной группой, основанной двумя семьями, был написан и исполнен неофицальный гимн Нового Года. Назовите эту музыкальную группу.",
        answers: ["Ace of Base", "Roxette", "ABBA", "Army of Lovers"],
        correct: 0,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "Эта песня группы «Дискотека Авария» стала новогодним гимном 90-х и 2000-х - она прозвучала в эфире более 585 тысяч раз. Как называется этот трек?",
        answers: [
          "«Новогодняя»",
          "«Новый год»",
          "«С Новым годом»",
          "«Зимняя сказка»",
        ],
        correct: 0,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "На картинке изображен припев популярной песни. Напишите название песни",
        image: "image/свечи и хлопушки.jpg",
        answer: "Новогодние игрушки, свечи и хлопушки",
        correct: 0,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "На картинке изображено название популярной песни. Напишите название песни ",
        image: "image/вьюга.jpg",
        answer: "Звенит январская вьюга",
        correct: 0,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "Эту песню написал и исполнил один из главных певцов и шоуменов XX века. Этот человек Славился «бархатным» баритоном, виртуозной техникой фразировки и ясной артикуляцией. Так же был под следствием ФБР из-за связи с американской мафией. Назовите песню.",
        audio: "audio/revers2.mp3",
        answer: "Let it snow",
        correct: 0,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "Эта российская певица выступает под псевдонимом, который совпадает с названием известного органического соедения -  C6H12O6, а эта песня - единственная новогодняя в ее репертуаре. Назовите песню.",
        audio: "audio/revers1.mp3",
        answer: "А снег идет",
        correct: 0,
      },
    ],
  },
  {
    name: "Персонажи, символы и мифы",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "В Скандинавии и Финляндии на Рождество изготавливают фигурку животного из последнего снопа урожая. Какое животное стало этим символом, если учесть, что в скандинавской мифологии с этим животным связан бог Тор?",
        answers: ["Снеговик", "Козёл", "Конь", "Петух"],
        correct: 1,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "В России этот фрукт стал новогодним символом не случайно: его яркий цвет напоминает о солнце, а пик сезона приходится как раз на декабрь. Какой это фрукт?",
        answers: ["Яблоко", "Апельсин", "Мандарин", "Груша"],
        correct: 2,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "В Китае на Новый год дарят красные конверты с деньгами. Интересно, что китайцы, которые верят в магию чисел и созвучий, подбирают сумму так, чтобы в ней не было цифры 4, но часто включают цифру 8. Чем можно объяснить такой выбор?",
        answers: [
          "4 — чётное число, а 8 — нечётное",
          "4 созвучно слову «смерть», а 8 — слову «процветание»",
          "4 связано с четырьмя сторонами света, а 8 — с восемью направлениями",
          "4 — число месяцев зимы, а 8 — число месяцев лета",
        ],
        correct: 1,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "На японском новогоднем украшении «кагами моти» сверху лежит мандарин. По-японски он называется «дайдай», что переводится как «из поколения в поколение». Какое пожелание заключает в себе этот мандарин?",
        answers: [
          "Долголетия и здоровья",
          "Богатства и процветания рода",
          "Солнца и тепла",
          "Чистоты и обновления",
        ],
        correct: 1,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "В Швеции в городе Евле с 1966 года устанавливают чучело гигантского соломенного козла. За это время его поджигали десятки раз, и каждый раз это становится новостным событием. Почему эта традиция привлекает внимание туристов и СМИ?",
        answers: [
          "Это древний языческий обряд очищения огнём",
          "Это способ борьбы с вредителями соломы",
          "Это современное развлечение, ставшее туристической достопримечательностью",
          "Это протест фермеров против коммерциализации праздника",
        ],
        correct: 2,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "В России главный новогодний символ — украшенная ёлка — появился не сразу. Пётр I в 1699 году ввёл обычай украшать дома ветвями хвойных деревьев, но сама ёлка как украшенное дерево с игрушками и гирляндами закрепилась только в XIX веке. Почему обычай украшать именно ёлку, а не, например, берёзу или дуб, прижился в России?",
        answers: [
          "Ёлка — единственное дерево, которое не сбрасывает иголки зимой",
          "Ёлка была священным деревом древних славян",
          "Ёлка стала символом вечной жизни и праздника, а её хвоя и запах создают ощущение торжества",
          "Ёлку было проще всего достать в городах",
        ],
        correct: 2,
      },
    ],
  },
  {
    name: "Шлакоблокунь",
    questions: [
      {
        points: 100,
        difficulty: "Лёгкий",
        text: "Назовите животное или предмет на картинке",
        image: "image/1.jpg",
        answer: "Тампони",
        correct: 0,
      },
      {
        points: 200,
        difficulty: "Лёгкий",
        text: "Назовите животное или предмет на картинке",
        image: "image/2.jpg",
        answer: "Колбасуля",
        correct: 0,
      },
      {
        points: 300,
        difficulty: "Средний",
        text: "Назовите животное или предмет на картинке",
        image: "image/3.jpg",
        answer: "Новогодняя осёлка",
        correct: 0,
      },
      {
        points: 400,
        difficulty: "Средний",
        text: "Назовите животное или предмет на картинке",
        image: "image/4.jpg",
        answer: "Пингвинишко",
        correct: 0,
      },
      {
        points: 500,
        difficulty: "Сложный",
        text: "Назовите животное или предмет на картинке",
        image: "image/5.jpeg",
        answer: "Русская самогончая",
        correct: 0,
      },
      {
        points: 600,
        difficulty: "Сложный",
        text: "Назовите животное или предмет на картинке",
        image: "image/6.jpg",
        answer: "Конфискат",
        correct: 0,
      },
    ],
  },
];

let boysScore = 0;
let girlsScore = 0;
let currentTeam = null;
let currentQuestionId = null;
let lastIncorrectTeam = null;
let answered = new Set();

const board = document.getElementById("gameBoard");
const modal = document.getElementById("questionModal");
const categoryLabel = document.getElementById("questionCategory");
const pointsLabel = document.getElementById("questionPoints");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const closeButton = document.getElementById("closeQuestion");
const skipButton = document.getElementById("skipQuestion");
const winnerOverlay = document.getElementById("winnerOverlay");
const winnerTitle = document.getElementById("winnerTitle");
const winnerScore = document.getElementById("winnerScore");
const boysScoreElement = document.getElementById("boysScore");
const girlsScoreElement = document.getElementById("girlsScore");

function renderBoard() {
  board.innerHTML = "";

  categories.forEach((category, categoryIndex) => {
    const heading = document.createElement("div");
    heading.className = "category";
    heading.textContent = category.name;
    board.appendChild(heading);

    category.questions.forEach((question, questionIndex) => {
      const button = document.createElement("button");
      button.className = "points";
      button.textContent = question.points;
      button.dataset.id = `${categoryIndex}-${questionIndex}`;
      if (answered.has(button.dataset.id)) button.disabled = true;
      button.addEventListener("click", () =>
        openQuestion(categoryIndex, questionIndex),
      );
      board.appendChild(button);
    });
  });
}

function openQuestion(categoryIndex, questionIndex) {
  const category = categories[categoryIndex];
  const question = category.questions[questionIndex];
  const id = `${categoryIndex}-${questionIndex}`;
  currentQuestionId = id;

  categoryLabel.textContent = category.name;
  pointsLabel.textContent = `${question.difficulty} · ${question.points} очков`;
  questionText.textContent = question.text;
  feedback.textContent = "";
  closeButton.hidden = true;
  currentTeam = null;
  lastIncorrectTeam = null;
  answersContainer.innerHTML = "";

  document
    .querySelectorAll(".team-button")
    .forEach((button) => button.classList.remove("active"));

  if (categoryIndex === 7) {
    const imageWrap = document.createElement("div");
    imageWrap.className = "image-answer-wrap";

    if (question.image) {
      const preview = document.createElement("img");
      preview.className = "question-image";
      preview.alt = "Изображение для вопроса";
      preview.src = question.image;
      imageWrap.appendChild(preview);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "image-placeholder";
      placeholder.textContent = "Поле для изображения";
      imageWrap.appendChild(placeholder);
    }

    const form = document.createElement("form");
    form.className = "text-answer-form";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "text-answer-input";
    input.placeholder = "Введите ответ";
    input.autocomplete = "off";

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "text-answer-submit";
    submit.textContent = "Проверить ответ";

    form.append(imageWrap, input, submit);
    answersContainer.appendChild(form);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isCorrect =
        question.answer &&
        input.value.trim().toLocaleLowerCase("ru") ===
          question.answer.trim().toLocaleLowerCase("ru");
      chooseTextAnswer(isCorrect, question, id, [input]);
    });
  } else if (categoryIndex === 5 && questionIndex >= 4) {
    const audioWrap = document.createElement("div");
    audioWrap.className = "music-answer-wrap";

    const audio = document.createElement("audio");
    audio.className = "question-audio";
    audio.controls = true;
    if (question.audio) audio.src = question.audio;
    audioWrap.appendChild(audio);

    const form = document.createElement("form");
    form.className = "text-answer-form";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "text-answer-input";
    input.placeholder = "Введите название песни";
    input.autocomplete = "off";

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "text-answer-submit";
    submit.textContent = "Проверить ответ";

    form.append(input, submit);
    audioWrap.appendChild(form);
    answersContainer.appendChild(audioWrap);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isCorrect =
        question.answer &&
        input.value.trim().toLocaleLowerCase("ru") ===
          question.answer.trim().toLocaleLowerCase("ru");
      chooseTextAnswer(isCorrect, question, id, [input]);
    });
  } else if (
    (categoryIndex === 1 && questionIndex !== 4) ||
    categoryIndex === 2 ||
    (categoryIndex === 5 && (questionIndex === 2 || questionIndex === 3))
  ) {
    const imageWrap = document.createElement("div");
    imageWrap.className = "question-image-wrap";

    if (question.image) {
      const image = document.createElement("img");
      image.className = "question-image";
      image.src = question.image;
      image.alt = "Изображение для вопроса";
      imageWrap.appendChild(image);
    } else if (categoryIndex === 1) {
      const image = document.createElement("img");
      image.className = "question-image";
      image.src = "";
      image.alt = "Изображение новогоднего блюда";
      imageWrap.appendChild(image);
    } else if (categoryIndex !== 2) {
      imageWrap.innerHTML =
        '<span class="image-placeholder">Шаблон для изображения</span>';
    }

    const form = document.createElement("form");
    form.className = "text-answer-form";

    const inputs = [];

    if (question.answersPair) {
      ["Страна", "Десерт"].forEach((placeholder) => {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "text-answer-input";
        input.placeholder = placeholder;
        input.autocomplete = "off";
        inputs.push(input);
      });
    } else {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "text-answer-input";
      input.placeholder = "Введите ответ";
      input.autocomplete = "off";
      inputs.push(input);
    }

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "text-answer-submit";
    submit.textContent = "Проверить ответ";

    if (categoryIndex === 2) {
      if (question.image) form.append(imageWrap);
      form.append(...inputs, submit);
    } else {
      form.append(imageWrap, ...inputs, submit);
    }
    answersContainer.appendChild(form);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const isCorrect = question.answersPair
        ? inputs.every((input, index) => {
            const userAnswer = input.value.trim();
            return (
              userAnswer.toLocaleLowerCase("ru") ===
              question.answersPair[index].trim().toLocaleLowerCase("ru")
            );
          })
        : question.answer &&
          inputs[0].value.trim().toLocaleLowerCase("ru") ===
            question.answer.trim().toLocaleLowerCase("ru");
      chooseTextAnswer(isCorrect, question, id, inputs);
    });
  } else {
    question.answers.forEach((answer, answerIndex) => {
      const button = document.createElement("button");
      button.className = "answer";
      button.textContent = `${"АБВГДЕ"[answerIndex]}. ${answer}`;
      button.addEventListener("click", () =>
        chooseAnswer(answerIndex, question, id, button),
      );
      answersContainer.appendChild(button);
    });
  }

  modal.hidden = false;
}

function chooseAnswer(answerIndex, question, id, selectedButton) {
  if (answered.has(id)) return;
  if (!currentTeam) {
    feedback.textContent = "Сначала выберите отвечающую команду";
    return;
  }

  const isCorrect = answerIndex === question.correct;
  const answerButtons = [...answersContainer.children];

  if (isCorrect) {
    answered.add(id);
    answerButtons.forEach((button) => {
      button.disabled = true;
    });
    selectedButton.classList.add("correct");
    if (currentTeam === "boys") boysScore += question.points;
    else girlsScore += question.points;
    feedback.textContent = `Верно! +${question.points} очков`;
    launchConfetti();
  } else {
    selectedButton.classList.add("wrong");
    lastIncorrectTeam = currentTeam;
    if (currentTeam === "boys") boysScore -= question.points;
    else girlsScore -= question.points;
    boysScoreElement.textContent = boysScore;
    girlsScoreElement.textContent = girlsScore;
    switchTurn();
    feedback.textContent = `Неверно. −${question.points} очков. Ход переходит к другой команде`;
    return;
  }

  boysScoreElement.textContent = boysScore;
  girlsScoreElement.textContent = girlsScore;
  closeButton.hidden = false;
  renderBoard();
}

function chooseTextAnswer(isCorrect, question, id, inputs) {
  if (answered.has(id)) return;
  if (!currentTeam) {
    feedback.textContent = "Сначала выберите отвечающую команду";
    return;
  }

  if (isCorrect) {
    answered.add(id);
    inputs.forEach((input) => {
      input.disabled = true;
      input.classList.add("correct");
    });
    const submit = inputs[inputs.length - 1]?.nextElementSibling;
    if (submit) submit.disabled = true;
    if (currentTeam === "boys") boysScore += question.points;
    else girlsScore += question.points;
    feedback.textContent = `Верно! +${question.points} очков`;
    launchConfetti();
  } else {
    lastIncorrectTeam = currentTeam;
    if (currentTeam === "boys") boysScore -= question.points;
    else girlsScore -= question.points;
    inputs.forEach((input) => {
      input.classList.remove("wrong");
      input.value = "";
    });
    boysScoreElement.textContent = boysScore;
    girlsScoreElement.textContent = girlsScore;
    switchTurn();
    feedback.textContent = `Неверно. −${question.points} очков. Ход переходит к другой команде`;
    return;
  }

  boysScoreElement.textContent = boysScore;
  girlsScoreElement.textContent = girlsScore;
  closeButton.hidden = false;
  renderBoard();
}

function switchTurn() {
  currentTeam = currentTeam === "boys" ? "girls" : "boys";
  document.querySelectorAll(".team-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.team === currentTeam);
  });
  closeButton.hidden = true;
}

function closeQuestionModal() {
  if (modal.hidden || modal.classList.contains("closing")) return;

  modal.classList.add("closing");
  window.setTimeout(() => {
    modal.classList.remove("closing");
    modal.hidden = true;
    checkGameFinished();
  }, 280);
}

function teamDisplayName(team) {
  return document.querySelector(`.${team}-name`).textContent;
}

function checkGameFinished() {
  const total = categories.reduce((sum, c) => sum + c.questions.length, 0);
  if (answered.size < total) return;

  let text;
  if (boysScore === girlsScore) text = "Ничья! Победила дружба";
  else {
    const winner = boysScore > girlsScore ? "boys" : "girls";
    text = `Победила команда «${teamDisplayName(winner)}»!`;
  }
  winnerTitle.textContent = text;
  winnerScore.textContent = `${teamDisplayName("boys")}: ${boysScore} — ${teamDisplayName("girls")}: ${girlsScore}`;
  winnerOverlay.hidden = false;
  launchConfetti(true);
}

function launchConfetti(big = false) {
  const canvas = document.createElement("canvas");
  canvas.className = "confetti-canvas";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const colors = [
    "#ff4d6d",
    "#ffd166",
    "#06d6a0",
    "#4cc9f0",
    "#c77dff",
    "#ffffff",
  ];
  const count = big ? 400 : 220;
  const pieces = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = (Math.random() * 0.5 + 0.5) * (big ? 26 : 22);
    return {
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      w: Math.random() * 8 + 6,
      h: Math.random() * 5 + 4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  });
  const start = performance.now();
  const duration = big ? 4500 : 3000;

  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = Math.max(0, Math.min(1, (duration - elapsed) / 800));
    pieces.forEach((p) => {
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.45;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (elapsed < duration) requestAnimationFrame(frame);
    else canvas.remove();
  }
  requestAnimationFrame(frame);
}

closeButton.addEventListener("click", closeQuestionModal);

skipButton.addEventListener("click", () => {
  if (modal.hidden || !currentQuestionId) return;

  answered.add(currentQuestionId);
  if (lastIncorrectTeam) {
    boysScoreElement.textContent = boysScore;
    girlsScoreElement.textContent = girlsScore;
  }
  renderBoard();
  closeQuestionModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeQuestionModal();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeQuestionModal();
});

document.querySelectorAll(".team-button").forEach((button) => {
  button.addEventListener("click", () => {
    currentTeam = button.dataset.team;
    document
      .querySelectorAll(".team-button")
      .forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    feedback.textContent = "";
  });
});

function setupTeamPhoto(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);

  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      preview.innerHTML = "";
      preview.style.backgroundImage = `url('${reader.result}')`;
      preview.style.backgroundSize = "cover";
      preview.style.backgroundPosition = "center";

      const team = previewId === "boysPreview" ? "boys" : "girls";
      [
        team === "boys" ? "boysChoicePhoto" : "girlsChoicePhoto",
        team === "boys" ? "boysScorePhoto" : "girlsScorePhoto",
      ].forEach((id) => {
        const target = document.getElementById(id);
        target.style.backgroundImage = preview.style.backgroundImage;
        target.style.backgroundSize = "cover";
        target.style.backgroundPosition = "center";
      });
    });
    reader.readAsDataURL(file);
  });
}

document.getElementById("startButton").addEventListener("click", () => {
  const boysName =
    document.getElementById("boysName").value.trim() || "Мальчики";
  const girlsName =
    document.getElementById("girlsName").value.trim() || "Девочки";

  document
    .querySelectorAll(".boys-name")
    .forEach((element) => (element.textContent = boysName));
  document
    .querySelectorAll(".girls-name")
    .forEach((element) => (element.textContent = girlsName));

  ["boysChoicePhoto", "boysScorePhoto"].forEach((id) => {
    const target = document.getElementById(id);
    if (target) target.style.backgroundImage = "url('image/Тимофей.jpg')";
  });
  ["girlsChoicePhoto", "girlsScorePhoto"].forEach((id) => {
    const target = document.getElementById(id);
    if (target) target.style.backgroundImage = "url('image/Ксюха.jpg')";
  });

  document.getElementById("startScreen").hidden = true;
  document.getElementById("game").hidden = false;
});

document.getElementById("winnerClose").addEventListener("click", () => {
  winnerOverlay.hidden = true;
});

document.getElementById("restartButton").addEventListener("click", () => {
  winnerOverlay.hidden = true;
  boysScore = 0;
  girlsScore = 0;
  currentTeam = null;
  answered = new Set();

  boysScoreElement.textContent = "0";
  girlsScoreElement.textContent = "0";
  modal.classList.remove("closing");
  modal.hidden = true;
  feedback.textContent = "";
  document
    .querySelectorAll(".team-button")
    .forEach((button) => button.classList.remove("active"));

  renderBoard();
  document.getElementById("game").hidden = true;
  document.getElementById("startScreen").hidden = false;
});

renderBoard();
