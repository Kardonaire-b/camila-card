import { lazy, Suspense, memo, useCallback, useEffect, useLayoutEffect, useState, useRef, type ComponentType, type CSSProperties } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, EyeOff, Maximize, Minimize, Smartphone } from 'lucide-react';
import type { Lang } from '../translations/translations';
import Sky from './Sky';
import { ForestPaint, DistantForest, Lake, Homes, Frame } from './Valley';
import { randomSource } from './landscape';
import { enterForestFullscreen, leaveForestFullscreen } from './fullscreen';
import { firstPage, chapterHash, pagesPerChapter } from './chapters';
import './forest.css';

const studyStart = firstPage('#forest/study');
const atelierStart = firstPage('#forest/atelier');
const oakStart = firstPage('#forest/oak');
const replyStart = firstPage('#forest/reply');
const windowsStart = firstPage('#forest/windows');
const confessionStart = firstPage('#forest/confession');
const journeyStart = firstPage('#forest/journey');
const readingStart = firstPage('#forest/reading');
const answerStart = firstPage('#forest/answer');
const towerStart = firstPage('#forest/tower');
const beamStart = firstPage('#forest/beam');
const glowStart = firstPage('#forest/glow');
const pawsStart = firstPage('#forest/paws');
const cupsStart = firstPage('#forest/cups');
const endingStart = firstPage('#forest/ending');

const sceneLoaders = new Map<number, () => Promise<unknown>>();

function lazyScene<Props extends object>(start: number, load: () => Promise<{ default: ComponentType<Props> }>) {
    sceneLoaders.set(start, load);
    return lazy(load);
}

const Study = lazyScene(studyStart, () => import('./Study'));
const Atelier = lazyScene(atelierStart, () => import('./Atelier'));
const Oak = lazyScene(oakStart, () => import('./Oak'));
const FirstReply = lazyScene(replyStart, () => import('./FirstReply'));
const TwoWindows = lazyScene(windowsStart, () => import('./TwoWindows'));
const Confession = lazyScene(confessionStart, () => import('./Confession'));
const Journey = lazyScene(journeyStart, () => import('./Journey'));
const Reading = lazyScene(readingStart, () => import('./Reading'));
const Answer = lazyScene(answerStart, () => import('./Answer'));
const ForgottenTower = lazyScene(towerStart, () => import('./ForgottenTower'));
const FirstLight = lazyScene(beamStart, () => import('./FirstLight'));
const HerWindow = lazyScene(glowStart, () => import('./HerWindow'));
const TwoPanes = lazyScene(pawsStart, () => import('./TwoPanes'));
const TwoCups = lazyScene(cupsStart, () => import('./TwoCups'));
const Epilogue = lazyScene(endingStart, () => import('./Epilogue'));

// Mount inside Suspense to wait for the current scene before scheduling the next one.
function PreloadNextScene({ start }: { start: number }) {
    useEffect(() => {
        const load = sceneLoaders.get(start + pagesPerChapter);
        const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
        if (!load || connection?.saveData || connection?.effectiveType?.includes('2g')) return;

        let idle: number | undefined;
        const preload = () => {
            // A speculative request must not interrupt the page being read.
            void load().catch(() => {});
        };
        const timer = window.setTimeout(() => {
            if (window.requestIdleCallback) idle = window.requestIdleCallback(preload, { timeout: 1800 });
            else preload();
        }, 650);

        return () => {
            window.clearTimeout(timer);
            if (idle !== undefined) window.cancelIdleCallback(idle);
        };
    }, [start]);

    return null;
}

const copy = {
    ru: {
        endingTitle: 'Маяк, который не гаснет', toEnding: 'Перейти к эпилогу', backToCups: 'Вернуться к двум чашкам',
        fromHill: 'Посмотреть на два домика', onSill: 'Заглянуть в окно маяка', unfold: 'Увидеть весь лес',
        tradition: 'В грустные дни он зажигал в окне синюю свечу, а она присылала ему нарисованную звёздочку.',
        darkness: '«Я просто не хочу, чтобы ты оставалась в темноте одна», — сказал он.',
        beforeMeeting: 'И тогда он понял, что иногда любовь начинается задолго до встречи.',
        light: 'Послать луч', shineAgain: 'Повторить луч', lit: 'Луч достиг окна кошечки. Рядом со второй чашкой зажёгся огонёк.',
        cupsTitle: 'Две чашки', toCups: 'Заглянуть на вершину маяка', backToPaws: 'Вернуться к двум лапкам',
        showMoon: 'Найти луну между соснами', setCup: 'Поставить вторую чашку', savePlace: 'Оставить место для кошечки',
        twoCats: 'Найти двух котиков среди звёзд', untrace: 'Снова посмотреть на звёзды',
        pawsTitle: 'Две лапки и два стекла', toPaws: 'Увидеть обоих у окон', backToGlow: 'Вернуться к огоньку за озером',
        listen: 'Послушать ответ котика', touchGlass: 'Приложить лапку к стеклу',
        bringClose: 'Сблизить две лапки', makeWish: 'Загадать ещё одно желание',
        glowTitle: 'Свет достигает её окна', toGlow: 'Заглянуть в окно кошечки', backToBeam: 'Вернуться к первому лучу',
        wake: 'Коснуться золотого пятнышка', findBeacon: 'Посмотреть, откуда светит огонёк',
        sitByWindow: 'Сесть у круглого окна', partMist: 'Найти огонёк в тумане', driftMist: 'Напустить туман',
        beamTitle: 'Первый луч', toBeam: 'Подняться в фонарную комнату', backToTower: 'Вернуться к двери маяка',
        ignite: 'Зажечь фонарь маяка', followLight: 'Проследить за лучом', seeValley: 'Посмотреть на лес с высоты', sweep: 'Ещё раз провести лучом над лесом',
        remembered: 'Он не мог обещать, что она никогда не потеряется. И тут он вспомнил о башне на холме.',
        promise: '«Я не могу убрать все деревья с твоего пути, — написал он в следующем письме. — Не всегда могу быть рядом. Но я нашёл маяк».',
        towerTitle: 'Забытый маяк', toTower: 'Выйти к лесному холму', backToAnswer: 'Вернуться к ответу кошечки',
        approach: 'Подойти к башне', inspect: 'Рассмотреть погасший фонарь', climb: 'Подняться к двери',
        enterTower: 'Открыть дверь маяка', closeTower: 'Прикрыть дверь',
        answerTitle: 'Ответ, которого он ждал', toAnswer: 'Вернуться к домику под сосной', backToReading: 'Вернуться к кошечке у окна',
        openAnswer: 'Открыть конверт', finishAnswer: 'Дочитать ответ', embrace: 'Прижать письмо к груди', rereadAnswer: 'Перечитать ответ',
        readingTitle: 'Она читает признание', toReading: 'Заглянуть к кошечке на рассвете', backToJourney: 'Вернуться к полёту письма',
        untie: 'Развязать красную ниточку', lastLine: 'Задержаться на последней строчке',
        lookUp: 'Поднять глаза к окну', reread: 'Прочитать письмо ещё раз',
        journeyTitle: 'Письмо отправляется в путь', toJourney: 'Доверить письмо старому ветру', backToConfession: 'Перечитать признание',
        overPass: 'Взлететь над перевалом', overRiver: 'Спуститься к реке', deliver: 'Долететь до домика кошечки',
        flyAgain: 'Повторить полёт над лесом',
        confessionTitle: 'Самое трудное письмо', toConfession: 'Подойти к письменному столу', backToWindows: 'Вернуться к двум окнам',
        tryWriting: 'Взять перо', readConfession: 'Прочитать четвёртый лист', finishReading: 'Дочитать письмо',
        tieLetter: 'Сложить письмо и перевязать ниточкой', unfoldLetter: 'Развернуть письмо',
        windowsTitle: 'Два окна', toWindows: 'Увидеть оба окна', backToReply: 'Вернуться к первому ответу',
        sunset: 'Посмотреть на закат', pebble: 'Увидеть звёзды в камешке', pair: 'Увидеть огоньки в лесу',
        signalLeft: 'Мигнуть из окна котика', signalRight: 'Мигнуть из окна кошечки',
        replyTitle: 'Первый ответ', toReply: 'Найти письмо у сосны', backToOak: 'Вернуться к старому дубу',
        turnNote: 'Перевернуть листок и прочитать ответ', tuckNote: 'Положить письмо под камень',
        answer: 'Наверное, до конца понять невозможно. Но, может быть, самое важное не в том, чтобы понимать всё, а\u00a0в\u00a0том, чтобы хотеть понять?',
        oakTitle: 'Письмо в старом дубе', toOak: 'Заглянуть в книгу кошечки', toAtelier: 'Вернуться к кошечке',
        readNote: 'Прочитать письмо', placeNote: 'Положить письмо в дупло', sendNote: 'Отпустить письмо по ветру',
        replayWind: 'Повторить полёт письма',
        question: 'Как ты думаешь, можно\u00a0ли по-настоящему понять того, чью жизнь никогда не проживал?',
        rotateRoom: 'Поверни телефон, чтобы увидеть всю комнату',
        atelierTitle: 'На другом берегу', rain: 'Посмотреть на дождь', picture: 'Рассмотреть акварель',
        stone: 'Поднести камешек к свету', cross: 'Заглянуть в домик кошечки', back: 'Вернуться к котику',
        studyTitle: 'Под старой сосной', journal: 'Заглянуть в тетрадь', window: 'Посмотреть на звёзды',
        overview: 'Вернуться к общему плану', enter: 'Зайти в домик', return: 'Вернуться в лес',
        title: 'Бесконечный лес', exit: 'Вернуться к обложке сказки', hide: 'Скрыть текст и кнопки',
        expand: 'На весь экран', collapse: 'Выйти из полноэкранного режима',
        rotate: 'Поверни телефон, чтобы увидеть весь лес',
        left: 'Домик рыжего котика', right: 'Домик кошечки',
        previous: 'Назад', next: 'Дальше', replay: 'Сначала',
        lines: [
            'В бесконечном лесу можно было идти тысячу лет и ни разу не встретить одно и то же дерево.',
            'Под старой сосной жил рыжий котик. По вечерам он рассказывал звёздам свои истории.',
            'На другом краю леса, куда даже совы не знали дороги, жила серая кошечка. Она любила рисовать.',
            'У каждого были свои маленькие радости. Только вот поделиться ими было не с кем.',
            'В домике под старой сосной пахло чаем, деревом и чуть-чуть — свечным воском.',
            'Каждый вечер рыжий котик рисовал на полях тетради одну звезду. Сегодня их стало девять.',
            'Он поднял глаза и мысленно соединил звёзды. Над лесом торчали два знакомых ушка.',
            '«Интересно, кто-нибудь ещё видит этого кота?» — тихонько спросил он у звёзд.',
            'Серая кошечка хранила на пианино лесные камушки. Про каждый она могла рассказать целую историю.',
            'За окном накрапывал дождь. Капля скатилась по стеклу и потянула за собой звезду.',
            'Кошечка нарисовала эту звезду. Подумала немного и дорисовала рядом ещё одну.',
            'В прозрачном камешке зажглись обе. «Вот бы кому-нибудь показать», — подумала кошечка.',
            'Кошечка дочитала грустную книгу. Её герои так боялись непонимания, что перестали разговаривать.',
            'Кошечка долго сидела у окна. Потом записала свой вопрос. Только кому его задать?',
            'Она сложила листок, вышла из дома и оставила записку в дупле старого дуба.',
            'Говорили, что ветер уносит письма туда, где их ждут. Наутро дупло было пусто.',
            'Через несколько ночей котик возвращался домой и заметил между корнями сосны маленький листок.',
            'Он развернул листок, прочитал вопрос и задумался. Потом прочитал ещё раз.',
            'Кто же это написал? Котик перевернул листок и вывел на обороте несколько строк.',
            'Он прижал записку камнем. Утром она исчезла. Через несколько ночей кошечка получила ответ.',
            'Он писал о книгах, музыке и далёких странах. Она рисовала их для него. Письма становились длиннее.',
            '«Иногда я боюсь будущего», — написал он на закате. «Я тоже», — ответила она. Обоим стало легче.',
            '«Надо ей рассказать», — думал он на закате. А она гадала, что он придумает про её камешек.',
            'Два окна всё так же разделял целый лес. Только теперь он уже не казался бесконечным.',
            'Сменялись времена года. Он ждал её писем больше, чем солнца. А главного так и не сказал.',
            'Первый лист он скомкал. Потом второй. На третьем разлил чернила.',
            'Он взял четвёртый лист. На этот раз слова нашлись.',
            'Котик долго смотрел на последние три слова.',
            '«Только, пожалуйста, поосторожнее», — попросил котик старого ветра.',
            'Ведь в этом письме лежало его сердце. А другого у него не было.',
            'А дома котик ждал. Вдруг теперь, когда он сказал правду, между ними всё изменится?',
            'К рассвету ветер пересёк последнюю реку и бережно положил письмо на порог кошечки.',
            'Кошечка села у круглого окна. Красная ниточка никак не хотела развязываться.',
            'Она дочитала письмо до конца. Потом вернулась к тому месту, где он писал про дом.',
            'На бумагу упала слезинка. Кошечка улыбнулась и прочитала последние три слова ещё раз.',
            'Ей хотелось ответить сразу. Но как уместить на одном листочке всё, что она чувствовала?',
            'Однажды утром под дверью зашуршало. Котик сразу узнал её почерк.',
            'Он долго не решался открыть конверт. А когда открыл, внутри оказалось всего несколько строк.',
            'Котик прочитал письмо. Потом ещё раз, с самого начала.',
            'Он прижал письмо к груди и сел прямо на пол. Впервые за долгое время ему не хотелось ничего говорить.',
            'Однако любовь не сделала лес меньше. Бывали дни, когда ветер не приносил ни одного письма.',
            '«А если я потеряюсь и не найду дорогу к тебе?» — написала кошечка.',
            '«Здесь ведь нет кораблей», — говорили звери. И старый маяк посреди леса давно погас.',
            'В ту же ночь котик взял свой маленький фонарик и поднялся на холм.',
            'Всю ночь котик чистил стёкла и зеркало, чинил фонарь. Даже нос почернел от сажи.',
            'И вот, перед самым рассветом, в старом фонаре дрогнул огонёк. И разгорелся.',
            'Тёплый золотой луч медленно прошёл над верхушками сосен и скользнул по реке.',
            '«Когда в твоём лесу станет слишком темно, посмотри в мою сторону.\nЯ буду оставлять для тебя свет».',
            'На другом краю леса кошечка спала у окна. По столу к ней тихонько кралось золотое пятнышко.',
            'Оно дотронулось до её лапки. Кошечка приоткрыла один глаз. Кто это заглянул к ней среди ночи?',
            'Там, где за соснами кончалось озеро, горел крошечный золотой огонёк.',
            'Порой огонёк пропадал в тумане. Но теперь она знала, где его искать.',
            '«У меня внутри тоже есть темнота. А если ты увидишь её всю? Не испугаешься?»',
            '«Может быть, немного, — признался котик. — Но я ведь люблю не только ту часть тебя, которая умеет улыбаться».',
            'Кошечка молча приложила лапку к стеклу. И далеко-далеко, на маяке, котик сделал то же самое.',
            'На миг между ними не стало ни леса, ни гор. Только два тёплых стекла. И одно общее желание.',
            '«А что ты будешь делать, когда я наконец приду к тебе?» — однажды спросила кошечка.',
            '«Наверное, сначала забуду все слова. А потом покажу тебе, где луна смешно застревает между соснами».',
            '«А потом?» — «А потом мы просто посидим рядом. После стольких слов так хочется немного помолчать вместе».',
            '«Тогда оставь для меня местечко», — попросила кошечка. «Я уже оставил».',
            'Если однажды ты окажешься в том лесу, поднимись на самый высокий холм. Там стоит старый маяк.',
            'Говорят, его огонёк зажёг рыжий котик для серой кошечки. А встретились ли они наконец, никто не знает.',
            'Их сказка ещё не закончена. Но на подоконнике маяка всегда стоят две чашки.',
            'И сколько бы ни прошло времени, котик никогда не убирает вторую.',
        ],
    },
    es: {
        endingTitle: 'El faro que nunca se apaga', toEnding: 'Ir al epílogo', backToCups: 'Volver a las dos tazas',
        fromHill: 'Mirar las dos casitas', onSill: 'Asomarse a la ventana del faro', unfold: 'Ver todo el bosque',
        tradition: 'En los días tristes, él encendía una vela azul y ella le mandaba una estrellita dibujada.',
        darkness: '—Es que no quiero que te quedes sola en la oscuridad —le dijo él.',
        beforeMeeting: 'Y entonces entendió que a veces el amor empieza mucho antes de encontrarse.',
        light: 'Enviar un rayo de luz', shineAgain: 'Repetir el rayo', lit: 'El rayo llegó a la ventana de la gatita. Se encendió una lucecita junto a la segunda taza.',
        cupsTitle: 'Dos tazas', toCups: 'Subir a lo alto del faro', backToPaws: 'Volver a las dos patitas',
        showMoon: 'Buscar la luna entre los pinos', setCup: 'Poner la segunda taza', savePlace: 'Guardar un lugar para la gatita',
        twoCats: 'Encontrar a los dos gatitos entre las estrellas', untrace: 'Volver a mirar las estrellas',
        pawsTitle: 'Dos patitas y dos cristales', toPaws: 'Ver a los dos junto a sus ventanas', backToGlow: 'Volver a la luz del otro lado del lago',
        listen: 'Escuchar la respuesta del gatito', touchGlass: 'Apoyar la patita en el cristal',
        bringClose: 'Acercar las dos patitas', makeWish: 'Pedir otro deseo',
        glowTitle: 'La luz llega a su ventana', toGlow: 'Asomarse a la ventana de la gatita', backToBeam: 'Volver al primer rayo de luz',
        wake: 'Tocar la manchita dorada', findBeacon: 'Ver de dónde viene la luz',
        sitByWindow: 'Sentarse junto a la ventana redonda', partMist: 'Buscar la lucecita en la niebla', driftMist: 'Dejar que vuelva la niebla',
        beamTitle: 'El primer rayo de luz', toBeam: 'Subir a la linterna del faro', backToTower: 'Volver a la puerta del faro',
        ignite: 'Encender el faro', followLight: 'Seguir el rayo de luz', seeValley: 'Ver el bosque desde lo alto', sweep: 'Volver a iluminar el bosque',
        remembered: 'No podía prometerle que nunca se perdería. Y entonces se acordó de la torre de la colina.',
        promise: '«No puedo sacar todos los árboles de tu camino —le escribió en la carta siguiente—. No siempre puedo estar con vos. Pero encontré un faro».',
        towerTitle: 'El faro olvidado', toTower: 'Ir a la colina del bosque', backToAnswer: 'Volver a la respuesta de la gatita',
        approach: 'Acercarse a la torre', inspect: 'Mirar el farol apagado', climb: 'Subir hasta la puerta',
        enterTower: 'Abrir la puerta del faro', closeTower: 'Entornar la puerta',
        answerTitle: 'La respuesta que tanto esperaba', toAnswer: 'Volver a la casita bajo el pino', backToReading: 'Volver con la gatita junto a la ventana',
        openAnswer: 'Abrir el sobre', finishAnswer: 'Terminar de leer la respuesta', embrace: 'Apretar la carta contra el pecho', rereadAnswer: 'Volver a leer la respuesta',
        readingTitle: 'Ella lee la declaración', toReading: 'Visitar a la gatita al amanecer', backToJourney: 'Volver al viaje de la carta',
        untie: 'Desatar el hilo rojo', lastLine: 'Detenerse en la última línea',
        lookUp: 'Levantar la vista hacia la ventana', reread: 'Volver a leer la carta',
        journeyTitle: 'La carta emprende el viaje', toJourney: 'Confiarle la carta al viejo viento', backToConfession: 'Volver a leer la declaración',
        overPass: 'Volar sobre las cumbres', overRiver: 'Bajar hasta el río', deliver: 'Llegar a la casita de la gatita',
        flyAgain: 'Repetir el vuelo sobre el bosque',
        confessionTitle: 'La carta más difícil', toConfession: 'Acercarse al escritorio', backToWindows: 'Volver a las dos ventanas',
        tryWriting: 'Tomar la pluma', readConfession: 'Leer la cuarta hoja', finishReading: 'Seguir leyendo la carta',
        tieLetter: 'Doblar la carta y atarla con un hilo', unfoldLetter: 'Desdoblar la carta',
        windowsTitle: 'Dos ventanas', toWindows: 'Ver las dos ventanas', backToReply: 'Volver a la primera respuesta',
        sunset: 'Mirar el atardecer', pebble: 'Ver las estrellas en la piedrita', pair: 'Ver las luces del bosque',
        signalLeft: 'Hacer una señal desde la ventana del gatito', signalRight: 'Hacer una señal desde la ventana de la gatita',
        replyTitle: 'La primera respuesta', toReply: 'Encontrar la carta junto al pino', backToOak: 'Volver al viejo roble',
        turnNote: 'Dar vuelta la hoja y leer la respuesta', tuckNote: 'Dejar la carta debajo de la piedra',
        answer: 'Quizás sea imposible entender del todo a alguien. Pero ¿y si lo más importante no es entenderlo todo, sino querer entender?',
        oakTitle: 'La carta en el viejo roble', toOak: 'Ver el libro de la gatita', toAtelier: 'Volver con la gatita',
        readNote: 'Leer la carta', placeNote: 'Dejar la carta en el hueco', sendNote: 'Dejar que el viento se lleve la carta',
        replayWind: 'Volver a ver el vuelo de la carta',
        question: '¿Vos creés que se puede entender de verdad a alguien sin haber vivido su vida?',
        rotateRoom: 'Girá el teléfono para ver toda la habitación',
        atelierTitle: 'En la otra orilla', rain: 'Mirar la lluvia', picture: 'Ver la acuarela',
        stone: 'Mirar la piedra a contraluz', cross: 'Entrar en la casita de la gatita', back: 'Volver con el gatito',
        studyTitle: 'Bajo el viejo pino', journal: 'Mirar el cuaderno', window: 'Mirar las estrellas',
        overview: 'Volver a ver la habitación', enter: 'Entrar en la casita', return: 'Volver al bosque',
        title: 'El bosque infinito', exit: 'Volver a la portada del cuento', hide: 'Ocultar el texto y los controles',
        expand: 'Pantalla completa', collapse: 'Salir de pantalla completa',
        rotate: 'Girá el teléfono para ver todo el bosque',
        left: 'Casita del gatito pelirrojo', right: 'Casita de la gatita',
        previous: 'Atrás', next: 'Continuar', replay: 'Volver a empezar',
        lines: [
            'En el bosque infinito, uno podía caminar mil años sin encontrarse dos veces con el mismo árbol.',
            'Bajo un viejo pino vivía un gatito pelirrojo. Por las noches les contaba cuentos a las estrellas.',
            'En el otro extremo del bosque, adonde ni los búhos sabían llegar, vivía una gatita gris. Le encantaba pintar.',
            'Cada uno tenía sus pequeñas alegrías. Solo les faltaba alguien con quien compartirlas.',
            'En la casita bajo el viejo pino olía a té, a madera y un poquito a cera de vela.',
            'Cada noche, el gatito pelirrojo dibujaba una estrella en el margen de su cuaderno. Esa noche ya eran nueve.',
            'Levantó la vista y unió las estrellas con la imaginación. Sobre el bosque asomaban dos orejitas conocidas.',
            '«¿Alguien más verá a este gato?», les preguntó bajito a las estrellas.',
            'La gatita gris guardaba piedritas del bosque sobre el piano. Cada una tenía su historia.',
            'Afuera lloviznaba. Una gota resbaló por el vidrio y se llevó una estrella.',
            'La gatita pintó esa estrella. Lo pensó un momento y pintó otra a su lado.',
            'Las dos brillaron dentro de una piedrita transparente. «Ojalá pudiera mostrársela a alguien», pensó.',
            'En el libro de la gatita, los personajes dejaron de hablarse por miedo a que no los entendieran.',
            'La gatita se quedó un rato junto a la ventana. Después escribió su pregunta. ¿A quién se la haría?',
            'Dobló el papelito, salió de casa y lo dejó en el hueco de un viejo roble.',
            'Decían que el viento llevaba las cartas adonde alguien las esperaba. Al amanecer, el hueco estaba vacío.',
            'Unas noches después, al volver a casa, el gatito vio un papelito entre las raíces del pino.',
            'Desdobló el papel, leyó la pregunta y se quedó pensando. Después la leyó otra vez.',
            '¿Quién la habría escrito? El gatito dio vuelta la hoja y escribió unas líneas al dorso.',
            'Dejó la hojita bajo una piedra. A la mañana ya no estaba. Unas noches después, la gatita recibió la respuesta.',
            'Él le escribía de libros, música y países lejanos. Ella se los dibujaba. Las cartas eran cada vez más largas.',
            '«A veces me da miedo el futuro», le escribió al atardecer. «A mí también», dijo ella. Los dos se sintieron un poquito más tranquilos.',
            '«Tengo que contárselo», pensaba él al ver un atardecer. Ella ya se imaginaba qué diría él de su piedrita.',
            'Entre sus ventanas seguía habiendo un bosque entero. Pero ya no parecía infinito.',
            'Pasaron las estaciones. Él esperaba sus cartas más que al sol. Y aún no le había dicho lo más importante.',
            'Arrugó la primera hoja. Después la segunda. En la tercera derramó la tinta.',
            'Tomó la cuarta hoja. Esta vez encontró las palabras.',
            'El gatito se quedó mirando un largo rato las últimas dos palabras.',
            '«Por favor, tené mucho cuidado», le pidió el gatito al viejo viento.',
            'Es que en esa carta iba su corazón. Y no tenía otro.',
            'El gatito esperaba en casa. ¿Y si ahora que le había dicho la verdad cambiaba todo entre los dos?',
            'Al amanecer, el viento cruzó el último río y dejó la carta con cuidado en el umbral de la gatita.',
            'La gatita se sentó junto a la ventana redonda. El hilito rojo no se dejaba desatar.',
            'Leyó la carta hasta el final. Después volvió a la parte donde él hablaba del hogar.',
            'Una lágrima cayó sobre el papel. La gatita sonrió y volvió a leer las últimas dos palabras.',
            'Quería contestarle enseguida. Pero ¿cómo iba a caber todo lo que sentía en una sola hojita?',
            'Una mañana oyó el roce del papel bajo la puerta. El gatito reconoció enseguida la letra de ella.',
            'Tardó mucho en animarse a abrir el sobre. Y cuando lo abrió, adentro solo había unas pocas líneas.',
            'El gatito leyó la carta. Y después la volvió a leer, desde el principio.',
            'Apretó la carta contra el pecho y se sentó en el suelo. Por primera vez en mucho tiempo, no tenía ganas de decir nada.',
            'Pero el amor no achicó el bosque. Había días en que el viento no traía ni una sola carta.',
            '«¿Y si un día me pierdo y no encuentro el camino hacia vos?», le escribió la gatita.',
            '«Pero acá no hay barcos», decían los animales. El faro del bosque se había apagado hacía años.',
            'Esa misma noche el gatito tomó su farolito y subió a la colina.',
            'Pasó la noche limpiando los vidrios y el espejo, arreglando el farol. Hasta la nariz se le llenó de hollín.',
            'Y justo antes del amanecer, una lucecita tembló dentro del viejo farol. Y fue creciendo.',
            'Un cálido rayo dorado pasó despacio sobre las copas de los pinos y rozó el río.',
            '«Cuando tu bosque se vuelva demasiado oscuro, mirá hacia donde estoy.\nVoy a dejar una luz encendida para vos».',
            'En el otro extremo del bosque, la gatita dormía junto a la ventana. Una manchita dorada se acercaba despacito por la mesa.',
            'Le rozó la patita. La gatita entreabrió un ojo. ¿Quién se asomaba a su ventana en plena noche?',
            'Allá, donde terminaba el lago, detrás de los pinos, brillaba una diminuta luz dorada.',
            'A veces la niebla escondía la lucecita. Pero ahora ella sabía dónde buscarla.',
            '—¿Sabés? Dentro de mí también hay oscuridad. ¿Y si un día la ves toda? ¿No te vas a asustar?',
            '—Tal vez un poquito —admitió el gatito—. Pero no solo amo la parte de vos que sabe sonreír.',
            'Sin decir nada, la gatita apoyó la patita en el cristal. Y allá lejos, en el faro, el gatito hizo lo mismo.',
            'Por un instante desaparecieron el bosque y las montañas. Solo quedaron dos cristales tibios. Y un mismo deseo.',
            '—¿Y qué vas a hacer cuando por fin llegue a tu casa? —le preguntó un día la gatita.',
            '—Seguro que al principio me voy a quedar sin palabras. Después te voy a mostrar cómo se queda atrapada la luna entre los pinos.',
            '—¿Y después? —Nos sentamos juntitos. Después de tantas palabras, qué lindo va a ser quedarnos un ratito en silencio.',
            '—Entonces guardame un lugarcito —le pidió la gatita.\n—Ya te lo guardé.',
            'Si algún día llegás a ese bosque, subí a la colina más alta. Ahí está el viejo faro.',
            'Dicen que el gatito pelirrojo encendió esa luz para la gatita gris. Nadie sabe si al fin se encontraron.',
            'Su historia aún no terminó. Pero en el alféizar de la ventana del faro siempre hay dos tazas.',
            'Y por más tiempo que pase, el gatito nunca retira la segunda.',
        ],
    },
};

function layout() {
    const ratio = window.innerWidth / window.innerHeight;
    const width = Math.max(1050, Math.min(2320, ratio * 890));
    const height = width / ratio;
    const distance = Math.min(width * .277, 590);
    return { width, height, distance, compact: ratio > 1 && window.innerHeight <= 570, viewBox: `${800 - width / 2} ${488 - height * .54} ${width} ${height}` };
}

const Fireflies = memo(function Fireflies() {
    const random = randomSource(471);
    return (
        <div className="forest-flies" aria-hidden="true">
            {Array.from({ length: 42 }, (_, i) => (
                <i key={i} style={{
                    left: random() * 100 + '%', top: 53 + random() * 45 + '%',
                    width: (1.5 + random() * 2.8) + 'px',
                    animationDuration: 5 + random() * 6 + 's', animationDelay: -random() * 11 + 's',
                }} />
            ))}
        </div>
    );
});

const Panorama = memo(function Panorama({ width, height, distance, viewBox }: ReturnType<typeof layout>) {
    return (
        <div className="forest-scene" aria-hidden="true">
            <svg viewBox={viewBox} className="forest-sky"><Sky height={height} /></svg>
            <svg viewBox={viewBox} className="forest-hills">
                <ForestPaint />
                <DistantForest />
            </svg>
            <svg viewBox={viewBox} className="forest-lake">
                <g transform={`translate(0 490) scale(1 ${Math.min(1.25, Math.max(1, height / 900))}) translate(0 -490)`}>
                    <Lake />
                </g>
            </svg>
            <svg viewBox={viewBox} className="forest-homes"><Homes distance={distance} height={height} opening /></svg>
            <svg viewBox={viewBox} className="forest-frame"><Frame width={width} height={height} /></svg>
            <Fireflies />
        </div>
    );
});

export default function Forest({ lang, onExit, onRead }: { lang: Lang; onExit: () => void; onRead: () => void }) {
    const t = copy[lang];
    const [frame, setFrame] = useState(layout);
    const [step, showPage] = useState(() => Math.max(0, firstPage(location.hash)));
    const hash = chapterHash(step);
    const titles = {
        '#forest': t.title, '#forest/study': t.studyTitle, '#forest/atelier': t.atelierTitle,
        '#forest/oak': t.oakTitle, '#forest/reply': t.replyTitle, '#forest/windows': t.windowsTitle,
        '#forest/confession': t.confessionTitle, '#forest/journey': t.journeyTitle,
        '#forest/reading': t.readingTitle, '#forest/answer': t.answerTitle,
        '#forest/tower': t.towerTitle,
        '#forest/beam': t.beamTitle,
        '#forest/glow': t.glowTitle,
        '#forest/paws': t.pawsTitle,
        '#forest/cups': t.cupsTitle,
        '#forest/ending': t.endingTitle,
    };
    const title = titles[hash];
    const indoors = (hash === '#forest/oak' && step < oakStart + 2) || hash === '#forest/study' || hash === '#forest/atelier' || hash === '#forest/reading' || hash === '#forest/answer' || hash === '#forest/glow';
    const [hidden, setHidden] = useState(false);
    const [fullscreen, setFullscreen] = useState(!!document.fullscreenElement);
    const start = useRef<{ x: number; y: number } | null>(null);
    const handledGesture = useRef(false);
    const last = t.lines.length - 1;
    const focus = step === 1 ? 1 : step === 2 ? -1 : 0;
    const book = useRef<HTMLElement>(null);
    const caption = useRef<HTMLElement>(null);
    // Reserve the actual caption height, including wrapped translations and safe areas.
    useLayoutEffect(() => {
        const frame = book.current;
        const footer = caption.current;
        if (!frame || !footer || step < readingStart || step >= towerStart) return;
        const measure = () => {
            const edge = footer.getBoundingClientRect().top + parseFloat(getComputedStyle(footer).paddingTop);
            frame.style.setProperty('--reading-space', edge + 'px');
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(footer);
        observer.observe(frame);
        return () => {
            observer.disconnect();
            frame.style.removeProperty('--reading-space');
        };
    }, [step, hidden]);

    const [door, setDoor] = useState<'closed' | 'open' | 'entering'>('closed');
    const [letter, setLetter] = useState<'open' | 'folded' | 'sending'>('open');
    // The letter and the door also animate when advancing by key, swipe or chapter mark.
    const setStep = useCallback((target: number) => {
        const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (animate && step === beamStart - 1 && target === beamStart && door !== 'open') {
            setDoor('entering');
            return;
        }
        setDoor('closed');
        if (animate && step === journeyStart - 1 && target === journeyStart && letter !== 'folded') {
            setLetter('sending');
            return;
        }
        setLetter('open');
        showPage(target);
    }, [step, letter, door]);
    const change = useCallback((direction: number) => {
        if (step === last && direction > 0) return;
        setStep(step === 0 && direction < 0 ? last : step + direction);
    }, [step, setStep, last]);

    useEffect(() => {
        if (letter !== 'sending' && door !== 'entering') return;
        const entering = door === 'entering';
        const timer = window.setTimeout(() => {
            setDoor('closed');
            setLetter('open');
            showPage(entering ? beamStart : journeyStart);
        }, entering ? 1150 : 1350);
        return () => window.clearTimeout(timer);
    }, [letter, door]);

    useEffect(() => {
        // Keep the current location shareable without adding a history entry per page.
        if (location.hash !== hash) history.replaceState(history.state, '', hash);
    }, [hash]);

    useEffect(() => {
        function followLink() {
            const page = firstPage(location.hash);
            if (page >= 0) { setDoor('closed'); setLetter('open'); showPage(page); }
        }
        window.addEventListener('hashchange', followLink);
        return () => window.removeEventListener('hashchange', followLink);
    }, []);

    useEffect(() => {
        let resizeFrame = 0;
        function resize() {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(() => setFrame(layout()));
        }
        function onFullscreen() { setFullscreen(!!document.fullscreenElement); }
        function keyboard(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                if (hidden) setHidden(false);
                else if (!document.fullscreenElement) onExit();
            }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                setHidden(false);
                const direction = e.key === 'ArrowLeft' ? -1 : 1;
                change(direction);
            }
        }
        window.addEventListener('resize', resize);
        window.addEventListener('keydown', keyboard);
        document.addEventListener('fullscreenchange', onFullscreen);
        return () => {
            cancelAnimationFrame(resizeFrame);
            window.removeEventListener('resize', resize);
            window.removeEventListener('keydown', keyboard);
            document.removeEventListener('fullscreenchange', onFullscreen);
        };
    }, [hidden, onExit, change]);

    // Keep translation below half the zoom surplus so no plane exposes its edge.
    const pan = focus * (frame.distance / frame.width * 162 - 14.6);
    const style = {
        '--pan': pan + '%', '--zoom': focus ? 1.62 : 1,
        '--lift': focus ? '-6%' : '0%',
    } as CSSProperties;

    const enter = {
        [studyStart]: t.enter, [atelierStart]: t.cross, [oakStart]: t.toOak, [replyStart]: t.toReply,
        [windowsStart]: t.toWindows, [confessionStart]: t.toConfession, [journeyStart]: t.toJourney,
        [readingStart]: t.toReading, [answerStart]: t.toAnswer, [towerStart]: t.toTower,
        [beamStart]: t.toBeam,
        [glowStart]: t.toGlow,
        [pawsStart]: t.toPaws,
        [cupsStart]: t.toCups,
        [endingStart]: t.toEnding,
    };
    const leave = {
        [studyStart]: t.return, [atelierStart]: t.back, [oakStart]: t.toAtelier, [replyStart]: t.backToOak,
        [windowsStart]: t.backToReply, [confessionStart]: t.backToWindows, [journeyStart]: t.backToConfession,
        [readingStart]: t.backToJourney, [answerStart]: t.backToReading, [towerStart]: t.backToAnswer,
        [beamStart]: t.backToTower,
        [glowStart]: t.backToBeam,
        [pawsStart]: t.backToGlow,
        [cupsStart]: t.backToPaws,
        [endingStart]: t.backToCups,
    };
    const captionPair: Partial<Record<number, [string, string, string]>> = {
        [towerStart + 1]: [t.lines[step], t.remembered, 'story-pair'],
        [glowStart - 1]: [t.promise, t.lines[step], 'story-pair promise'],
        [pawsStart - 1]: [t.lines[step], t.tradition, 'story-dialogue'],
        [pawsStart]: [t.darkness, t.lines[step], 'story-dialogue'],
        [endingStart - 1]: [t.lines[step], t.beforeMeeting, 'story-dialogue'],
    };
    const pair = captionPair[step];
    const next = enter[step + 1] ?? t.next;
    const previous = leave[step] ?? t.previous;
    const startPage = firstPage(hash);
    const hintOnFirstPage = hash === '#forest/oak' || hash === '#forest/reading' || hash === '#forest/answer' || hash === '#forest/tower' || hash === '#forest/glow';
    const scene = {
        aspect: frame.width / frame.height, hidden, labels: t,
        step: step - startPage, onStep: (i: number) => setStep(startPage + i),
    };

    return (
        <main ref={book} className="forest" style={style} data-step={step} aria-label={title}
            onClickCapture={e => {
                // A touch can emit a click on a button revealed by the same pointerup.
                if (handledGesture.current && e.detail > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                }
                handledGesture.current = false;
            }}
            onPointerDown={e => {
                handledGesture.current = false;
                start.current = null;
                if (!e.isPrimary || e.button !== 0) return;
                const button = (e.target as Element).closest('button');
                if (button && !button.matches('.confession-page')) return;
                (button ?? e.currentTarget).setPointerCapture(e.pointerId);
                start.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerCancel={() => { start.current = null; }}
            onPointerUp={e => {
                if (!start.current) return;
                const dx = e.clientX - start.current.x;
                const dy = e.clientY - start.current.y;
                start.current = null;
                if ((e.target as Element).closest('.confession-page') && Math.abs(dx) <= 48) return;
                handledGesture.current = true;
                if (hidden) setHidden(false);
                else if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) change(dx < 0 ? 1 : -1);
                else if (step !== last && Math.abs(dx) + Math.abs(dy) < 14) change(1);
            }}
        >
            <Suspense fallback={null}>
                {hash === '#forest' && <Panorama {...frame} />}
                {hash === '#forest/study' && <Study {...scene} lang={lang} />}
                {hash === '#forest/atelier' && <Atelier {...scene} />}
                {hash === '#forest/oak' && <Oak {...scene} />}
                {hash === '#forest/reply' && <FirstReply {...scene} />}
                {hash === '#forest/windows' && <TwoWindows {...scene} />}
                {hash === '#forest/confession' && <Confession {...scene} lang={lang} folded={letter !== 'open'}
                    onFold={() => setLetter(letter === 'open' ? 'folded' : 'open')} />}
                {hash === '#forest/journey' && <Journey {...scene} />}
                {hash === '#forest/reading' && <Reading {...scene} lang={lang} />}
                {hash === '#forest/answer' && <Answer {...scene} lang={lang} />}
                {hash === '#forest/tower' && <ForgottenTower {...scene} open={door !== 'closed'}
                    toggleDoor={() => setDoor(door === 'closed' ? 'open' : 'closed')} />}
                {hash === '#forest/beam' && <FirstLight {...scene} />}
                {hash === '#forest/glow' && <HerWindow {...scene} />}
                {hash === '#forest/paws' && <TwoPanes {...scene} compact={frame.compact} />}
                {hash === '#forest/cups' && <TwoCups {...scene} compact={frame.compact} />}
                {hash === '#forest/ending' && <Epilogue {...scene} onRead={onRead} lang={lang} closing={t.lines[last]} onReplay={() => setStep(0)} />}
                <PreloadNextScene start={startPage} />
            </Suspense>
            {!hidden && (
                <>
                    <header className="forest-tools">
                        <button aria-label={t.exit} title={t.exit} onClick={onExit}><ArrowLeft /></button>
                        <button aria-label={t.hide} title={t.hide} onClick={() => setHidden(true)}><EyeOff /></button>
                        {document.fullscreenEnabled && <button aria-label={fullscreen ? t.collapse : t.expand} title={fullscreen ? t.collapse : t.expand}
                            onClick={fullscreen ? leaveForestFullscreen : enterForestFullscreen}>
                            {fullscreen ? <Minimize /> : <Maximize />}
                        </button>}
                    </header>
                    {!['#forest/confession', '#forest/beam', '#forest/paws', '#forest/cups', '#forest/ending'].includes(hash) && (!hintOnFirstPage || scene.step === 0) && (
                        <div className="forest-rotate"><Smartphone size={15} />{indoors ? t.rotateRoom : t.rotate}</div>
                    )}
                    {hash === '#forest' && <div className="forest-homes forest-hotspots">
                        {[t.left, t.right].map((label, i) => (
                            <button key={label} aria-label={label} title={label}
                                tabIndex={focus && step !== i + 1 ? -1 : 0}
                                onClick={() => setStep(step === i + 1 ? 0 : i + 1)}
                                style={{
                                    left: 50 + (i ? 1 : -1) * frame.distance / frame.width * 100 + '%',
                                    top: 54 + (i ? -39 : 41) / frame.height * 100 + '%',
                                    width: 180 / frame.width * 100 + '%', height: 120 / frame.height * 100 + '%',
                                }}
                            />
                        ))}
                    </div>}
                    {step !== last && <footer ref={caption} className="forest-story">
                        <h1>{title}</h1>
                        <p key={step} aria-live="polite">
                            {pair ? (
                                <span className={pair[2]}>
                                    <span>{pair[0]}</span><span>{pair[1]}</span>
                                </span>
                            ) : t.lines[step]}
                        </p>
                        <nav aria-label={t.title}>
                            <button aria-label={previous} title={previous} onClick={() => change(-1)}><ChevronLeft /></button>
                            {t.lines.map((line, i) => (
                                <button className="forest-mark" key={line} aria-label={titles[chapterHash(i)] + ', ' + (i + 1)} title={titles[chapterHash(i)]}
                                    data-chapter={chapterHash(i) === hash ? 'active' : undefined}
                                    aria-current={i === step ? 'step' : undefined} onClick={() => setStep(i)} />
                            ))}
                            <button aria-label={next} title={next} onClick={() => change(1)}>
                                <ChevronRight />
                            </button>
                        </nav>
                    </footer>}
                </>
            )}
        </main>
    );
}
