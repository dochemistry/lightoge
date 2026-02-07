// ============================================================================
// МАССИВ С 50 ЗАДАНИЯМИ ОГЭ-2025
// ============================================================================
const tasks = [
    // Задания 1-10
    {
        id: 1, number: 1, topic: "encoding", difficulty: "easy",
        question: "В кодировке КОИ-8 каждый символ кодируется 8 битами. Ученица написала текст (в нём нет лишних пробелов): «Предметы мебели: пуф, стул, диван, кресло, кровать, тумбочка, оттоманка, полукресло, раскладушка». Ученица удалила из списка название одного предмета, а также лишние запятую и пробел. При этом размер нового предложения в данной кодировке оказался на 13 байт меньше, чем размер исходного предложения. Напишите в ответе удалённое название предмета.",
        answer: "раскладушка",
        explanation: "Каждое слово удаляется вместе с запятой и пробелом (2 символа). 13 байт - 2 символа = 11 символов в удалённом слове. В списке только 'раскладушка' имеет 11 букв. Значит, удалено слово 'раскладушка'."
    },
    {
        id: 2, number: 2, topic: "logic", difficulty: "easy",
        question: "Напишите наименьшее натуральное число x, для которого истинно высказывание: НЕ (x < 10) И (x чётное).",
        answer: "10",
        explanation: "НЕ (x < 10) означает x ≥ 10. Условие (x чётное) добавляет требование чётности. Наименьшее натуральное число, удовлетворяющее обоим условиям: 10."
    },
    {
        id: 3, number: 3, topic: "binary", difficulty: "easy",
        question: "Переведите число 204 из десятичной системы счисления в двоичную систему счисления. В ответе укажите двоичное число.",
        answer: "11001100",
        explanation: "Чтобы перевести число 204 из десятичной системы в двоичную, будем последовательно делить его на 2 и записывать остатки от деления в обратном порядке."
    },
    {
        id: 4, number: 4, topic: "binary", difficulty: "easy",
        question: "Вычислите сумму двоичных чисел: 101011₂ + 110110₂. Ответ запишите в десятичной системе.",
        answer: "97",
        explanation: "101011₂ = 43₁₀ (32+8+2+1), 110110₂ = 54₁₀ (32+16+4+2). Сумма: 43 + 54 = 97₁₀."
    },
    {
        id: 5, number: 5, topic: "alg", difficulty: "easy",
        question: "Исполнитель Калькулятор имеет две команды: 1. прибавь 3, 2. умножь на 2. Сколько есть программ, которые число 3 преобразуют в число 30?",
        answer: "38",
        explanation: "Задача требует небольшого логического рассуждения и подбор"
    },
    {
        id: 6, number: 6, topic: "logic", difficulty: "easy",
        question: "Напишите наименьшее натуральное число x, для которого истинно высказывание: ((x > 3) И НЕ (x < 4)) ИЛИ (x < 1).",
        answer: "4",
        explanation: "Упрощаем выражение: НЕ (x < 4) равно x ≥ 4, поэтому (x > 3) И (x ≥ 4) для натуральных чисел означает x ≥ 4. Часть (x < 1) для натуральных x ложна. Итог: выражение истинно при x ≥ 4. Наименьшее натуральное x — 4."
    },
    {
        id: 7, number: 7, topic: "binary", difficulty: "easy",
        question: "Переведите число 110110 из двоичной системы счисления в десятичную систему счисления.",
        answer: "54",
        explanation: "Переводим двоичное число в десятичное, суммируя произведения каждой цифры на соответствующую степень двойки"
    },
    {
        id: 8, number: 8, topic: "encoding", difficulty: "medium",
        question: "Для передачи по каналу связи сообщения, состоящего только из букв А, Б, В, Г, решили использовать неравномерный по длине код: A=1, Б=01, В=001. Как нужно закодировать букву Г, чтобы длина кода была минимальной и допускалось однозначное разбиение кодированного сообщения на буквы?",
        answer: "000",
        explanation: "Для того, чтобы сообщение, записанное с помощью неравномерного по длине кода, однозначно раскодировалось, требуется, чтобы никакой код не был началом другого (более длинного) кода."
    },
    {
        id: 9, number: 9, topic: "encoding", difficulty: "easy",
        question: "В одной из кодировок Unicode каждый символ кодируется 16 битами. Вова написал текст (в нём нет лишних пробелов): «Алый, синий, фуксия, красный, янтарный, оранжевый, фиолетовый,  канареечный, баклажановый – цвета». Ученик вычеркнул из списка название одного цвета. Заодно он вычеркнул ставшие лишними запятую и пробел – два пробела не должны идти подряд. При этом размер нового предложения в данной кодировке оказался на 12 байт меньше, чем размер исходного предложения. Напишите в ответе вычеркнутое название цвета.",
        answer: "Алый",
        explanation: "Каждый символ в Unicode кодируется 16 битами (2 байтами). Размер уменьшился на 12 байт, значит, удалено 12 / 2 = 6 символов. Удалили название цвета (k символов), запятую и пробел, всего k + 2 = 6, откуда k = 4. В списке только «Алый» состоит из 4 букв."
    },
    {
        id: 10, number: 10, topic: "binary", difficulty: "easy",
        question: "Вычислите значение выражения: 101101₂ ÷ 101₂ + 1101₂ × 11₂. Ответ запишите в десятичной системе.",
        answer: "48",
        explanation: "101101₂ = 45₁₀, 101₂ = 5₁₀, 45 ÷ 5 = 9. 1101₂ = 13₁₀, 11₂ = 3₁₀, 13 × 3 = 39. Сумма: 9 + 39 = 48₁₀."
    },
    // Задания 11-20
    {
        id: 11, number: 11, topic: "alg", difficulty: "easy",
        question: "У исполнителя Делитель две команды, которым присвоены номера: 1. раздели на 2; 2. прибавь 1. Первая из них уменьшает число на экране в 2 раза, вторая увеличивает его на 1. Исполнитель работает только с натуральными числами. Составьте алгоритм получения из числа 23 числа 4, содержащий не более 5 команд. В ответе запишите только номера команд.",
        answer: "21112",
        explanation: ""
    },
    {
        id: 12, number: 12, topic: "logic", difficulty: "easy",
        question: "Определите наименьшее натуральное число x, для которого логическое выражение истинно: (НЕ (x ≥ 15) И НЕ (x < 8)) И (x нечётное).",
        answer: "9",
        explanation: "8 ≤ x < 15 и x — нечётное."
    },
    {
        id: 13, number: 13, topic: "encoding", difficulty: "medium",
        question: "По каналу связи передаются сообщения, содержащие только семь букв: А, Б, Г, И, Н, Р, Т. Для передачи используется двоичный код, удовлетворяющий условию Фано. Кодовые слова для некоторых букв известны: Г — 110, И — 01, Т — 10. Какое наименьшее количество двоичных знаков потребуется для кодирования слова БАРАБАН?",
        answer: "23",
        explanation: "Букву А закодируем кодовым словом 000, поскольку буква А повторяется в слове БАРАБАН 3 раза. Букву Б закодируем кодовым словом 001, поскольку буква Б повторяется в слове БАРАБАН 2 раза. Буквы Р и Н закодируем кодовыми словами 1110 и 1111 соответственно. Тогда наименьшее количество двоичных знаков, которые потребуются для кодирования слова БАРАБАН, равно 3 + 3 + 4 +3 + 3 + 3 + 4  =  23."
    },
    {
        id: 14, number: 14, topic: "encoding", difficulty: "medium",
        question: "По каналу связи передаются сообщения, содержащие только заглавные русские буквы. Для передачи используется двоичный код, удовлетворяющий условию Фано. Кодовые слова для некоторых букв известны: А — 010, Б — 101, В — 1001, Г — 111, Д — 0110, Е — 110. Какое наименьшее количество двоичных знаков потребуется для кодирования слова ЛИЛИЯ?",
        answer: "16",
        explanation: "Буква Л повторяется в слове ЛИЛИЯ 2 раза. Закодируем её кодовым словом 000. Буква И повторяется в слове ЛИЛИЯ 2 раза. Закодируем её кодовым словом 001. Букву Я закодировать кодовым словом длины 3 нельзя, поскольку будет нарушено условие Фано. Значит, букву Я закодируем кодовым словом 0111. Тогда ответ  — 3 · 4 + 4 = 16. Заметим, что остальные буквы можно будет закодировать кодами длины не менее 5, начинающимися с 1000."
    },
    {
        id: 15, number: 15, topic: "address", difficulty: "easy",
        question: "Костя записал IP-адрес школьного сервера на листке бумаги и положил его в карман куртки. Костина мама случайно постирала куртку вместе с запиской. После стирки Костя обнаружил в кармане четыре обрывка с фрагментами IP-адреса. Эти фрагменты обозначены буквами А(.33), Б(3.232), В(3.20) и Г(23):",
        answer: "ГВБА",
        explanation: "IP-адрес представляет собой четыре разделенных точками числа, каждое из которых не больше 255."
    },
    {
        id: 16, number: 16, topic: "binary", difficulty: "easy",
        question: "Сколько нулей в двоичной записи числа 255?",
        answer: "0",
        explanation: "255₁₀ = 11111111₂. В записи 8 единиц и 0 нулей."
    },
    {
        id: 17, number: 17, topic: "binary", difficulty: "easy",
        question: "Некоторое число в двоичной системе счисления записывается как 11010010. Запишите это число в десятичной системе.",
        answer: "210",
        explanation: "На ОГЭ можно решать такие задачи одной строчкой в питоне: print(int(str(11010010), 2))"
    },
    {
        id: 18, number: 18, topic: "logic", difficulty: "medium",
        question: "Определите количество натуральных двузначных чисел x, для которых ЛОЖНО логическое высказывание: НЕ (x четное) И НЕ (x кратно 13).",
        answer: "49",
        explanation: ""
    },
    {
        id: 19, number: 19, topic: "encoding", difficulty: "medium",
        question: "Для передачи сообщений, содержащих только буквы К, Л, М, Н, О, П, Р, решили использовать неравномерный двоичный код, в котором никакое кодовое слово не является началом другого кодового слова. Это условие обеспечивает возможность однозначной расшифровки закодированных сообщений. Известны кодовые слова, использованные для некоторых букв: К — 11, Л — 000, П — 0010, Р — 1011. Какое кодовое слово надо назначить для буквы М, чтобы код удовлетворял указанному условию и при этом длина слова МОЛОКО после кодирования была наименьшей? Если таких кодов несколько, укажите код с наименьшим числовым значением.",
        answer: "100",
        explanation: "Буква О повторяется в слове МОЛОКО три раза, поэтому закодируем букву О кодом 01. Букву М можем закодировать кодовым словом 100, условие Фано не нарушено, и для буквы Н останется код 1010. Таким образом, ответ — 100."
    },
    {
        id: 20, number: 20, topic: "alg", difficulty: "easy",
        question: "У исполнителя Гамма две команды, которым присвоены номера: 1. прибавь 3; 2. умножь на b. (b — неизвестное натуральное число; b ≥ 2). Выполняя первую из них, Гамма увеличивает число на экране на 3, а выполняя вторую, умножает это число на b. Программа для исполнителя Гамма — это последовательность номеров команд. Известно, что программа 11211 переводит число 1 в число 97. Определите значение b.",
        answer: "13",
        explanation: ""
    },
    // Задания 21-30
    {
        id: 21, number: 21, topic: "excel", difficulty: "hard",
        question: "В системе счисления с основанием p выполняется равенство 12×13=222 Найдите основание p. Ответ запишите в десятичной системе.",
        answer: "4",
        explanation: "Этой задачи нет в ОГЭ"
    },
    {
        id: 22, number: 22, topic: "logic", difficulty: "easy",
        question: "Напишите наибольшее трехзначное число x, для которого истинно высказывание: НЕ (первая цифра нечетная) И НЕ (x делится на 3).",
        answer: "899",
        explanation: "Логическое «И» истинно тогда, когда истинны оба высказывания. Запишем выражение в виде(первая цифра четная) И (число не делится на 3)."
    },
    {
        id: 23, number: 23, topic: "address", difficulty: "medium",
        question: "Доступ к файлу img.bmp, находящемуся на сервере pic.kz, осуществляется по протоколу http. Запишите адрес указанного файла в сети Интернет.",
        answer: "http://pic.kz/img.bmp",
        explanation: ""
    },
    {
        id: 24, number: 24, topic: "logic", difficulty: "medium",
        question: "Найдите наименьшее натуральное число x, для которого ложно высказывание: (x * x ≥ 81) И (x < 10)",
        answer: "1",
        explanation: "Выражение ложно для всех чисел, кроме 9."
    },
    {
        id: 25, number: 25, topic: "logic", difficulty: "easy",
        question: "Напишите наибольшее трехзначное число х, для которого истинно высказывание: НЕ (Первая цифра четная) И (х делится на 3).",
        answer: "999",
        explanation: "Логическое «И» истинно тогда, когда истинны оба высказывания. Запишем выражение в виде(первая цифра нечетная) И (число делится на 3)."
    },
    {
        id: 26, number: 26, topic: "address", difficulty: "medium",
        question: "Доступ к файлу Mozart.mp3, находящемуся на сервере classic.ru, осуществляется по протоколу http. Запишите адрес указанного файла в сети Интернет.",
        answer: "http://classic.ru/Mozart.mp3",
        explanation: ""
    },
    {
        id: 27, number: 27, topic: "encoding", difficulty: "medium",
        question: "Для кодирования растрового рисунка, напечатанного с использованием шести красок, применили неравномерный двоичный код. Для кодирования цветов используются кодовые слова. Белый — 0, Зелёный — 11111, Фиолетовый — 11110, Красный — 1110, Чёрный — 10. Укажите кратчайшее кодовое слово для кодирования синего цвета, при котором код будет допускать однозначное декодирование.",
        answer: "110",
        explanation: "кодовые слова, начинающиеся с 0, мы взять не можем, поскольку Белый уже закодирован кодовым словом 0. Кодовое слово 10 занято Чёрным. Кодовые слова, состоящие только из единиц, составить нельзя, иначе однозначное декодирование будет негарантированно."
    },
    {
        id: 28, number: 28, topic: "encoding", difficulty: "hard",
        question: "Ученица составляет 5-буквенные слова из букв ГЕПАРД. При этом в каждом слове ровно одна буква Г, слово не может начинаться на букву А и заканчиваться буквой Е. Какое количество слов может составить ученица?",
        answer: "2200",
        explanation: "Этой задачи нет в ОГЭ"
    },
    {
        id: 29, number: 29, topic: "alg", difficulty: "hard",
        question: "Алгоритм вычисления значения функции F(n), где n — натуральное число, задан следующими рекуррентными соотношениями: F(n) = 2 при n = 1; F(n) = F(n – 1) · n при n ≥ 2. Чему равно значение функции F(5)? В ответе запишите только натуральное число.",
        answer: "240",
        explanation: "Этой задачи нет в ОГЭ"
    },
    {
        id: 30, number: 30, topic: "logic", difficulty: "easy",
        question: "Напишите натуральное число x, для которого ложно высказывание: (x < 4) ИЛИ НЕ (x < 5).",
        answer: "4",
        explanation: "Логическое «ИЛИ» ложно только тогда, когда ложны оба высказывания. Запишем выражение в виде (X < 4) ИЛИ (X ≥ 5)."
    },
    // Задания 31-40
    {
        id: 31, number: 31, topic: "search", difficulty: "easy",
        question: "В таблице приведены запросы и количество страниц(тыс.), которые нашел поисковый сервер по этим запросам в некотором сегменте Интернета: фрегат & эсминец = 500; фрегат = 2000; эсминец = 2500. Сколько страниц (в тысячах) будет найдено по запросу фрегат | эсминец?",
        answer: "4000",
        explanation: "m(фрегат|эсминец) = m(фрегат) + m(эсминец) − m(фрегат & эсминец) = 2000 + 2500 − 500 = 4000."
    },
    {
        id: 32, number: 32, topic: "search", difficulty: "easy",
        question: "В таблице приведены запросы и количество найденных по ним страниц некоторого сегмента сети Интернет. Динамо & (Зенит | Спартак) = 840; Динамо & Зенит = 530; Динамо & Зенит & Спартак = 130. Какое количество страниц (в тысячах) будет найдено по запросу Динамо & Спартак",
        answer: "440",
        explanation: "Решаем с помощью кругов Эйлера"
    },
    {
        id: 33, number: 33, topic: "encoding", difficulty: "easy",
        question: "По каналу связи передаются сообщения, содержащие только четыре буквы: А, Б, В, Г; для передачи используется двоичный код, удовлетворяющий условию Фано. Для букв Б, В, Г используются такие кодовые слова: Б — 101; В — 110; Г — 0. Укажите кратчайшее кодовое слово для буквы А, при котором код будет допускать однозначное декодирование. Если таких кодов несколько, укажите код с наибольшим числовым значением.",
        answer: "111",
        explanation: "Для трёх букв кодовые слова уже известны, осталось подобрать для оставшейся буквы такое кодовое слово, которое будет являться кратчайшим и удовлетворять условию Фано. Кодовым словом не могут быть ни 0, ни 1, потому что есть кодовые слова, начинающиеся с 0 и 1. Для оставшейся буквы можно использовать кодовые слова 100 и 111."
    },
    {
        id: 34, number: 34, topic: "binary", difficulty: "easy",
        question: "Вычислите: 1011 × 110 + 1001 ÷ 11. В двоичной системе счисления. Ответ запишите в десятичной системе.",
        answer: "69",
        explanation: ""
    },
    {
        id: 35, number: 35, topic: "logic", difficulty: "easy",
        question: "Для какого наибольшего целого числа X истинно высказывание: (X < 100) И (X > 50) И (X чётное)?",
        answer: "98",
        explanation: "X должно быть меньше 100, больше 50 и чётным. Наибольшее такое число: 98."
    },
    {
        id: 36, number: 36, topic: "search", difficulty: "easy",
        question: "В таблице приведены запросы и количество найденных по ним страниц(в тыс.) некоторого сегмента сети Интернет. (теннис | бадминтон) & гольф = 790; теннис & гольф = 555; теннис & бадминтон & гольф = 220. Какое количество страниц (в тысячах) будет найдено по запросу бадминтон & гольф",
        answer: "455",
        explanation: "Решаем с помощью кругов Эйлера"
    },
    {
        id: 37, number: 37, topic: "logic", difficulty: "medium",
        question: "Автомат получает на вход трёхзначное число. По этому числу строится новое число по следующим правилам: 1. Складываются первая и вторая цифры. 2. Складываются вторая и третья цифры. 3. Полученные два числа записываются друг за другом в порядке убывания. Пример: Исходное число: 348. Суммы: 3+4=7, 4+8=12. Результат: 127. Укажите наименьшее число, при обработке которого автомат выдаёт результат 1412.",
        answer: "395",
        explanation: "Этой задачи нет на ОГЭ"
    },
    {
        id: 38, number: 38, topic: "binary", difficulty: "hard",
        question: "— Как вам мой сайт? — Существует теория о том, что если тысяче обезьян дать по печатной машинке, то за тысячу лет они напишут все сонеты Шекспира.... — Шекспир Шекспиром, а что насчет моих задач? — Три обезьяны, десять минут.",
        answer: ":)",
        explanation: "Иногда нужно отвлечься от долгого прорешивания задач, чтобы материал лучше осваивался"
    },
    {
        id: 39, number: 39, topic: "excel", difficulty: "easy",
        question: "Напишите наименьшее целое число x, для которого истинно высказывание: (X > 2) И НЕ (X > 13).",
        answer: "3",
        explanation: "Запишем выражение в виде (X > 2) И (X <= 13)."
    },
    {
        id: 40, number: 40, topic: "binary", difficulty: "easy",
        question: "Сколько единиц в двоичной записи числа 1023?",
        answer: "10",
        explanation: "1023₁₀ = 1024-1 = 2¹⁰-1 = 1111111111₂ (10 единиц)."
    },
    // Задания 41-50
    {
        id: 41, number: 41, topic: "logic", difficulty: "hard",
        question: "Для хранения произвольного растрового изображения размером 1024 × 1024 пикселей отведено 512 Кбайт памяти, при этом для каждого пикселя хранится двоичное число — код цвета этого пикселя. Для каждого пикселя для хранения кода выделено одинаковое количество бит. Сжатие данных не производится. Какое максимальное количество цветов можно использовать в изображении?",
        answer: "16",
        explanation: "Объём растрового изображения находится как произведение количества пикселов в изображении на объём памяти x, необходимый для хранения цвета одного пиксела: 1024 · 1024 · x = 512 · 210 · 23 бит, откуда x =  29 · 210 · 23 : (220) = 22 бит = 4 бита. Значит, в изображении можно использовать не более 24 = 16 цветов."
    },
    {
        id: 42, number: 42, topic: "graphs", difficulty: "hard",
        question: "Автомат получает на вход четырёхзначное число. По этому числу строится новое число по следующим правилам: 1. Перемножаются первая и вторая, а также третья и четвёртая цифры исходного числа. 2. Полученные два числа записываются друг за другом в порядке убывания (без разделителей). Пример. Исходное число: 2466. Произведения: 2 · 4 = 8; 6 · 6 = 36. Результат: 368. Укажите наименьшее число, в результате обработки которого автомат выдаст число 124.",
        answer: "1426",
        explanation: "Задачи нет в ОГЭ"
    },
    {
        id: 43, number: 43, topic: "binary", difficulty: "hard",
        question: "Все 5-буквенные слова, составленные из букв А, Н, П, записаны в алфавитном порядке. Вот начало списка: 1. ААААА; 2. ААААН; 3. ААААП; 4. АААНА; 5. АААНН; Запишите слово, которое стоит на 201-м месте от начала списка.",
        answer: "ПННАП",
        explanation: "Представим алфавит в качестве троичной системы счисления и поймем, как будет записываться число 200(стоящее на 201 месте)"
    },
    {
        id: 44, number: 44, topic: "alg", difficulty: "hard",
        question: "Алгоритм вычисления значения функции F(n), где n — натуральное число, задан следующими соотношениями: F(1) = 1; F(n) = F(n − 1) + n, если n > 1. Чему равно значение функции F(30)? В ответе запишите только натуральное число.",
        answer: "465",
        explanation: "Решить задачу можно с помощью рекурсии"
    },
    {
        id: 45, number: 45, topic: "excel", difficulty: "easy",
        question: "Дан фрагмент электронной таблицы. В ячейке A1 записано число 5, в B1 - число 3. В ячейку C1 записали формулу =A1^2+B1*2. Какое значение будет отображено в C1?",
        answer: "31",
        explanation: "5²=25, 3*2=6. Сумма: 25+6=31."
    },
    {
        id: 46, number: 46, topic: "binary", difficulty: "easy",
        question: "Переведите число 45 из десятичной системы в двоичную.",
        answer: "101101",
        explanation: "45/2=22(1), 22/2=11(0), 11/2=5(1), 5/2=2(1), 2/2=1(0), 1/2=0(1). Остатки снизу вверх: 101101."
    },
    {
        id: 47, number: 47, topic: "logic", difficulty: "hard",
        question: "Сколько существует различных наборов значений логических переменных x1, x2, x3, x4, при которых выражение (x1∧x2)∨(¬x3∧x4) истинно?",
        answer: "7",
        explanation: ""
    },
    {
        id: 48, number: 48, topic: "alg", difficulty: "hard",
        question: "Исполнитель РазДва преобразует число на экране. У исполнителя есть две команды, которым присвоены номера: 1) Прибавить 1; 2) Умножить на 2. Первая команда увеличивает число на экране на 1, вторая умножает его на 2. Программа для исполнителя РазДва — это последовательность команд. Укажите наименьшее натуральное число, которое нельзя получить из исходного числа 1, выполнив программу исполнителя РазДва, содержащую не более пяти команд.",
        answer: "15",
        explanation: ""
    },
    {
        id: 49, number: 49, topic: "encoding", difficulty: "medium",
        question: "Для передачи по каналу связи сообщения, состоящего только из символов А, Б, В, Г, использовали равномерный двоичный код: А-00, Б-01, В-10, Г-11. Если таким способом закодировать последовательность символов БАГВ и записать результат в шестнадцатеричном коде, то получится:",
        answer: "4E",
        explanation: "Б=01, А=00, Г=11, В=10. Последовательность: 01 00 11 10 = 01001110₂ = 4E₁₆."
    },
    {
        id: 50, number: 50, topic: "alg", difficulty: "hard",
        question: "У исполнителя Квадратор две команды: 1. возведи в квадрат, 2. прибавь 2. Сколько есть программ, которые число 1 преобразуют в число 25?",
        answer: "5",
        explanation: ""
    }
];

// ============================================================================
// ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ДЛЯ ПАГИНАЦИИ
// ============================================================================
let currentPage = 1;
const tasksPerPage = 10;
let filteredTasks = [...tasks];

// ============================================================================
// ОСНОВНЫЕ ФУНКЦИИ ДЛЯ СТРАНИЦЫ ЗАДАНИЙ
// ============================================================================

// Инициализация страницы заданий
function initTasksPage() {
    if (!document.getElementById('tasksGrid')) return;

    // Загружаем задачи
    renderTasks();
    updateStats();

    // Настройка фильтров
    document.getElementById('topicFilter').addEventListener('change', filterTasks);
    document.getElementById('difficultyFilter').addEventListener('change', filterTasks);
    document.getElementById('resetFilters').addEventListener('click', resetFilters);

    // Настройка пагинации
    document.getElementById('prevPage').addEventListener('click', () => changePage(-1));
    document.getElementById('nextPage').addEventListener('click', () => changePage(1));

    // Загрузка статистики из localStorage
    loadStats();
}

// Отображение задач на странице
function renderTasks() {
    const tasksGrid = document.getElementById('tasksGrid');
    if (!tasksGrid) return;

    // Очистка сетки
    tasksGrid.innerHTML = '';

    // Вычисляем, какие задачи показывать на текущей странице
    const startIndex = (currentPage - 1) * tasksPerPage;
    const endIndex = startIndex + tasksPerPage;
    const tasksToShow = filteredTasks.slice(startIndex, endIndex);

    // Создаем карточки задач
    tasksToShow.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card animate-fade-in';
        taskCard.innerHTML = `
            <div class="task-header">
                <div class="task-number">${task.number}</div>
                <div class="task-topic">${getTopicName(task.topic)}</div>
            </div>
            <div class="task-body">
                <div class="task-question">${task.question}</div>
                ${task.options ? `<div class="task-options">
                    ${task.options.map((opt, i) =>
                        `<div class="option">${String.fromCharCode(65 + i)}) ${opt}</div>`
                    ).join('')}
                </div>` : ''}
                <div class="task-difficulty ${getDifficultyClass(task.difficulty)}">
                    ${getDifficultyName(task.difficulty)}
                </div>
                <input type="text" class="answer-input" placeholder="Введите ваш ответ..." data-task-id="${task.id}">
                <div class="answer-buttons">
                    <button class="btn-secondary check-answer" data-task-id="${task.id}">Проверить</button>
                    <button class="btn-secondary show-answer" data-task-id="${task.id}">Показать ответ</button>
                </div>
                <div class="task-answer" id="answer-${task.id}">
                    <div class="answer-header">Правильный ответ:</div>
                    <div class="answer-text">${task.answer}</div>
                    <div class="answer-explanation">${task.explanation}</div>
                </div>
            </div>
        `;

        tasksGrid.appendChild(taskCard);
    });

    // Обновление информации о странице
    const totalPages = Math.max(1, Math.ceil(filteredTasks.length / tasksPerPage));
    document.getElementById('pageInfo').textContent =
        `Страница ${currentPage} из ${totalPages}`;

    // Настройка кнопок пагинации
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage === totalPages;

    // Добавление обработчиков событий для новых кнопок
    document.querySelectorAll('.check-answer').forEach(btn => {
        btn.addEventListener('click', function() {
            const taskId = parseInt(this.getAttribute('data-task-id'));
            checkAnswer(taskId);
        });
    });

    document.querySelectorAll('.show-answer').forEach(btn => {
        btn.addEventListener('click', function() {
            const taskId = parseInt(this.getAttribute('data-task-id'));
            showAnswer(taskId);
        });
    });
}

// Проверка ответа пользователя
function checkAnswer(taskId) {
    const task = tasks.find(t => t.id === taskId);
    const input = document.querySelector(`.answer-input[data-task-id="${taskId}"]`);
    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = task.answer.toString().toLowerCase();

    if (!userAnswer) {
        alert('Введите ответ для проверки');
        return;
    }

    if (userAnswer === correctAnswer) {
        alert('✅ Правильно!');
        updateStats(true);
    } else {
        alert(`❌ Неправильно. Попробуйте еще раз.`);
        updateStats(false);
    }
}

// Показать правильный ответ
function showAnswer(taskId) {
    const answerDiv = document.getElementById(`answer-${taskId}`);
    answerDiv.classList.add('answer-show');

    // Прокрутка к ответу
    answerDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Обновление статистики (считаем как просмотренное задание)
    updateStats(null);
}

// Фильтрация задач
function filterTasks() {
    const topicFilter = document.getElementById('topicFilter').value;
    const difficultyFilter = document.getElementById('difficultyFilter').value;

    filteredTasks = tasks.filter(task => {
        const topicMatch = topicFilter === 'all' || task.topic === topicFilter;
        const difficultyMatch = difficultyFilter === 'all' || task.difficulty === difficultyFilter;
        return topicMatch && difficultyMatch;
    });

    currentPage = 1;
    renderTasks();
}

// Сброс фильтров
function resetFilters() {
    document.getElementById('topicFilter').value = 'all';
    document.getElementById('difficultyFilter').value = 'all';
    filterTasks();
}

// Изменение страницы
function changePage(direction) {
    const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
    const newPage = currentPage + direction;

    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderTasks();
    }
}

// ============================================================================
// СИСТЕМА СТАТИСТИКИ
// ============================================================================

// Обновление статистики
function updateStats(isCorrect = null) {
    // Загрузка текущей статистики
    let stats = JSON.parse(localStorage.getItem('ogeStats')) || {
        completed: 0,
        correct: 0,
        total: tasks.length
    };

    // Обновление статистики если передан результат
    if (isCorrect === true) {
        stats.correct++;
        if (stats.completed < tasks.length) stats.completed++;
    } else if (isCorrect === false) {
        if (stats.completed < tasks.length) stats.completed++;
    }

    // Сохранение статистики
    localStorage.setItem('ogeStats', JSON.stringify(stats));

    // Отображение статистики
    displayStats(stats);
}

// Отображение статистики на странице
function displayStats(stats) {
    const totalElem = document.getElementById('totalTasks');
    const completedElem = document.getElementById('completedTasks');
    const correctElem = document.getElementById('correctAnswers');
    const successElem = document.getElementById('successRate');

    if (totalElem) totalElem.textContent = stats.total;
    if (completedElem) completedElem.textContent = stats.completed;
    if (correctElem) correctElem.textContent = stats.correct;

    if (successElem) {
        const successRate = stats.completed > 0 ? Math.round((stats.correct / stats.completed) * 100) : 0;
        successElem.textContent = `${successRate}%`;
    }
}

// Загрузка статистики
function loadStats() {
    const stats = JSON.parse(localStorage.getItem('ogeStats')) || {
        completed: 0,
        correct: 0,
        total: tasks.length
    };
    displayStats(stats);
}

// ============================================================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================================================

function getTopicName(topicCode) {
    const topics = {
        'encoding': 'Кодирование',
        'logic': 'Логика',
        'address': 'Адрес',
        'binary': 'Системы счисления',
        'alg': 'Алгоритмы',
        'excel': 'Электронные таблицы',
        'programming': 'Программирование'
    };
    return topics[topicCode] || topicCode;
}

function getDifficultyName(difficulty) {
    const difficulties = {
        'easy': 'Лёгкая',
        'medium': 'Средняя',
        'hard': 'Высокая'
    };
    return difficulties[difficulty] || difficulty;
}

function getDifficultyClass(difficulty) {
    return `difficulty-${difficulty}`;
}

// ============================================================================
// ЧАТ-БОТ
// ============================================================================

// Инициализация чат-бота
function initChatBot() {
    if (!document.getElementById('taskSelector')) return;

    // Загрузка списка заданий для выбора
    loadTaskSelector();

    // Настройка кнопок частых вопросов
    document.querySelectorAll('.question-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const questionType = this.getAttribute('data-question');
            askQuestion(questionType);
        });
    });

    // Настройка кнопки отправки
    document.getElementById('sendButton').addEventListener('click', sendMessage);
    document.getElementById('userInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });

    // Выбор задания
    document.getElementById('taskSelector').addEventListener('click', function(e) {
        if (e.target.classList.contains('task-option')) {
            selectTask(parseInt(e.target.getAttribute('data-task-id')));
        }
    });
}

// Загрузка списка заданий в селектор
function loadTaskSelector() {
    const taskSelector = document.getElementById('taskSelector');
    taskSelector.innerHTML = '';

    // Показываем все 50 заданий для выбора
    for (let i = 1; i <= 50; i++) {
        const taskOption = document.createElement('div');
        taskOption.className = 'task-option';
        taskOption.setAttribute('data-task-id', i);
        taskOption.textContent = `Задание ${i}`;
        taskSelector.appendChild(taskOption);
    }
}

// Выбор задания
let selectedTaskId = null;

function selectTask(taskId) {
    selectedTaskId = taskId;

    // Снятие выделения со всех заданий
    document.querySelectorAll('.task-option').forEach(option => {
        option.classList.remove('selected');
    });

    // Выделение выбранного задания
    const selectedOption = document.querySelector(`.task-option[data-task-id="${taskId}"]`);
    selectedOption.classList.add('selected');

    // Обновление информации о выбранном задании
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        document.getElementById('selectedTaskInfo').innerHTML =
            `<strong>Выбрано задание ${taskId}:</strong><br>${task.question}`;
    }

    // Активация поля ввода
    document.getElementById('userInput').disabled = false;
    document.getElementById('sendButton').disabled = false;
    document.getElementById('userInput').focus();

    // Добавление сообщения от бота
    addBotMessage(`Выбрано задание ${taskId}. Теперь вы можете задать вопрос по нему или выбрать один из частых вопросов слева.`);
}

// Задать предопределенный вопрос
function askQuestion(questionType) {
    if (!selectedTaskId) {
        addBotMessage("Пожалуйста, сначала выберите задание из списка слева.");
        return;
    }

    const task = tasks.find(t => t.id === selectedTaskId);
    if (!task) return;

    let answer = "";

    switch(questionType) {
        case 'how-to-solve':
            answer = `🔍 <strong>Как решать задание ${task.number}:</strong><br><br>
                     <strong>Алгоритм решения:</strong><br>
                     1. Внимательно прочитайте условие<br>
                     2. ${getSolvingStrategy(task.topic)}<br>
                     3. Проверьте полученный ответ<br><br>
                     ${task.explanation ? "<strong>Пояснение:</strong><br>" + task.explanation : ""}`;
            break;
        case 'theory':
            answer = `📚 <strong>Теория для задания ${task.number}:</strong><br><br>
                     ${getTopicTheory(task.topic)}`;
            break;
        case 'algorithm':
            answer = `⚙️ <strong>Алгоритм решения задания ${task.number}:</strong><br><br>
                     1. ${getAlgorithmSteps(task.topic).split('. ')[0] || "Проанализируйте условие"}<br>
                     2. ${getAlgorithmSteps(task.topic).split('. ')[1] || "Примените соответствующие правила"}<br>
                     3. ${getAlgorithmSteps(task.topic).split('. ')[2] || "Запишите ответ"}<br><br>
                     ${task.explanation ? "<strong>Пример:</strong><br>" + task.explanation : ""}`;
            break;
        case 'example':
            answer = `📝 <strong>Пример решения для задания ${task.number}:</strong><br><br>
                     ${task.explanation || "Смотрите объяснение в разделе 'Показать ответ' на странице заданий."}`;
            break;
        case 'answer':
            answer = `✅ <strong>Правильный ответ для задания ${task.number}:</strong> <span style="color: #004643; font-weight: bold;">${task.answer}</span><br><br>
                     ${task.explanation ? "<strong>Объяснение:</strong><br>" + task.explanation : ""}`;
            break;
        default:
            answer = "Извините, я не понял ваш вопрос. Попробуйте задать его по-другому.";
    }

    addBotMessage(answer);
}

// Отправка пользовательского сообщения
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();

    if (!message) return;
    if (!selectedTaskId) {
        addBotMessage("Пожалуйста, сначала выберите задание из списка слева.");
        return;
    }

    // Добавление сообщения пользователя
    addUserMessage(message);

    // Очистка поля ввода
    userInput.value = '';

    // Ответ бота (простая имитация ИИ)
    setTimeout(() => {
        const botResponse = generateBotResponse(message, selectedTaskId);
        addBotMessage(botResponse);
    }, 1000);
}

// Генерация ответа бота
function generateBotResponse(message, taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return "Задание не найдено.";

    const lowerMessage = message.toLowerCase();

    // Простой анализ вопроса
    if (lowerMessage.includes('как реш') || lowerMessage.includes('как реши')) {
        return `🔍 <strong>Чтобы решить задание ${taskId}, нужно:</strong><br>
                1. ${getSolvingStrategy(task.topic).split('. ')[0] || "Внимательно прочитать условие"}<br>
                2. ${getSolvingStrategy(task.topic).split('. ')[1] || "Применить соответствующие правила"}<br>
                3. Проверить ответ<br><br>
                ${task.explanation ? "<strong>Подробнее:</strong><br>" + task.explanation : ""}`;
    } else if (lowerMessage.includes('ответ') || lowerMessage.includes('правильн')) {
        return `✅ <strong>Правильный ответ для задания ${taskId}:</strong> <span style="color: #004643; font-weight: bold;">${task.answer}</span><br><br>
                ${task.explanation ? "<strong>Объяснение:</strong><br>" + task.explanation : ""}`;
    } else if (lowerMessage.includes('объясн') || lowerMessage.includes('почему')) {
        return task.explanation || `📚 <strong>Объяснение для задания ${taskId}:</strong><br>${getTopicTheory(task.topic)}`;
    } else if (lowerMessage.includes('теори') || lowerMessage.includes('правил')) {
        return `📚 <strong>Теория для задания ${taskId} (${getTopicName(task.topic)}):</strong><br>${getTopicTheory(task.topic)}`;
    } else if (lowerMessage.includes('пример')) {
        return `📝 <strong>Пример для задания ${taskId}:</strong><br>${task.explanation || "Смотрите объяснение в разделе 'Показать ответ'."}`;
    } else {
        return `🤖 <strong>По заданию ${taskId} я могу рассказать:</strong><br>
                1) Как решать (спросите "как решить")<br>
                2) Необходимую теорию ("какая теория нужна")<br>
                3) Алгоритм решения ("алгоритм")<br>
                4) Пример ("пример")<br>
                5) Правильный ответ ("ответ")<br><br>
                Задайте конкретный вопрос или выберите из списка слева.`;
    }
}

// Добавление сообщения бота
function addBotMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';

    const time = new Date().toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="message-sender">ОГЭ-бот</div>
            <div class="message-text">${text}</div>
            <div class="message-time">${time}</div>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Добавление сообщения пользователя
function addUserMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';

    const time = new Date().toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <div class="message-sender">Вы</div>
            <div class="message-text">${text}</div>
            <div class="message-time">${time}</div>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Вспомогательные функции для ответов бота
function getSolvingStrategy(topic) {
    const strategies = {
        'encoding': 'Определите тип кодирования (равномерное/неравномерное), проверьте условие Фано, подсчитайте размер сообщения.',
        'logic': 'Постройте таблицу истинности или проанализируйте логическое выражение по частям. Используйте законы логики.',
        'address': 'Запомните правило составления ip-адресов, адресов электронной почты и сайтов',
        'binary': 'Переведите все числа в одну систему счисления (обычно десятичную), выполните действие, результат переведите обратно.',
        'alg': 'Прочитайте описание исполнителя, определите доступные команды. Составляйте алгоритм от конечного состояния к начальному.',
        'excel': 'Внимательно изучите формулы, учитывайте абсолютные и относительные ссылки. Симулируйте вычисления по шагам.',
        'programming': 'Анализируйте программу построчно. Определите условия срабатывания ветвлений и циклов.'
    };
    return strategies[topic] || 'Внимательно прочитайте условие и примените соответствующие правила.';
}

function getTopicTheory(topic) {
    const theories = {
        'encoding': 'Информационный вес символа: N=2^i. Равномерное кодирование: все коды одинаковой длины. Неравномерное кодирование: коды разной длины, должно удовлетворять условию Фано (никакое кодовое слово не является началом другого).',
        'logic': 'Логические операции: И (конъюнкция), ИЛИ (дизъюнкция), НЕ (отрицание), импликация (→), эквивалентность (≡). Законы де Моргана: ¬(A∧B)=¬A∨¬B, ¬(A∨B)=¬A∧¬B.',
        'address': 'Каждая часть ip-адреса не должна превышать 255',
        'binary': 'Системы счисления: позиционные (десятичная, двоичная, восьмеричная, шестнадцатеричная). Перевод между системами: разложение по степеням основания или деление с остатком.',
        'alg': 'Исполнители: Черепаха, Робот, Чертежник, Калькулятор. Команды: перемещение, поворот, арифметические операции. Циклы и условия.',
        'excel': 'Формулы начинаются со знака =. Относительные ссылки меняются при копировании, абсолютные ($) - нет. Функции: СУММ, СРЗНАЧ, ЕСЛИ, ВПР.',
        'programming': 'Основные конструкции: переменные, условия (if), циклы (for, while), функции. Типы данных: целые, вещественные, строковые, логические.'
    };
    return theories[topic] || 'Необходимо знать основные понятия и методы по данной теме.';
}

function getAlgorithmSteps(topic) {
    const steps = {
        'encoding': '1. Определите алфавит и мощность. 2. Найдите информационный вес одного символа. 3. Подсчитайте общий информационный объём.',
        'logic': '1. Выпишите все переменные. 2. Постройте таблицу истинности. 3. Найдите строки, где выражение истинно/ложно.',
        'address': '1. Определите тип адреса. 2. Расставьте буквы или составьте строку. 3. Перепроверьте',
        'binary': '1. Переведите все числа в десятичную систему. 2. Выполните арифметическое действие. 3. Переведите результат обратно.',
        'alg': '1. Поймите команды исполнителя. 2. Определите целевое состояние. 3. Постройте обратный ход или переберите варианты.',
        'excel': '1. Прочитайте формулу. 2. Определите ячейки-аргументы. 3. Выполните вычисления по порядку операций.'
    };
    return steps[topic] || '1. Проанализируйте условие. 2. Примените соответствующие правила. 3. Проверьте ответ.';
}

// ============================================================================
// ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// ============================================================================
document.addEventListener('DOMContentLoaded', function() {
    // Определяем, на какой странице мы находимся
    const path = window.location.pathname;

    if (path.includes('tasks.html') || path.endsWith('tasks.html')) {
        initTasksPage();
    } else if (path.includes('chat.html') || path.endsWith('chat.html')) {
        initChatBot();
    }

    // Общая инициализация для всех страниц
    loadStats();
});

// ============================================================================
// ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ УЛУЧШЕНИЯ ПОЛЬЗОВАТЕЛЬСКОГО ОПЫТА
// ============================================================================

// Функция для отображения уведомления
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
        animation: fadeIn 0.3s, fadeOut 0.3s 2.7s;
    `;

    document.body.appendChild(notification);

    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Функция для сохранения прогресса
function saveProgress(taskId, status) {
    let progress = JSON.parse(localStorage.getItem('ogeProgress')) || {};
    progress[taskId] = {
        status: status, // 'correct', 'incorrect', 'viewed'
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('ogeProgress', JSON.stringify(progress));
}

// Функция для загрузки прогресса
function loadProgress() {
    return JSON.parse(localStorage.getItem('ogeProgress')) || {};
}

// Функция для подсветки решенных заданий
function highlightCompletedTasks() {
    const progress = loadProgress();
    document.querySelectorAll('.task-card').forEach(card => {
        const taskId = parseInt(card.querySelector('.check-answer').getAttribute('data-task-id'));
        if (progress[taskId] && progress[taskId].status === 'correct') {
            card.style.border = '2px solid #4CAF50';
        }
    });
}

// Вызов функции подсветки при загрузке страницы заданий
if (document.getElementById('tasksGrid')) {
    setTimeout(highlightCompletedTasks, 500);
}