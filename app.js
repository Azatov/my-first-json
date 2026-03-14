// // === ЗАДАЧА №1: Регулярные выражения (Только цифры) ===
// const containsOnlyDigits = (str) => {
//     const regExp = /^\d+$/;
//     return regExp.test(str);

// };

// console.log("--- Задача 1 ---");
// console.log("12345:", containsOnlyDigits("12345")); // true
// console.log("12a45:", containsOnlyDigits("12a45")); // false


// === ЗАДАЧА №2: setInterval (Прошла секунда) ===
// Мы закомментируем этот вызов, чтобы он не спамил в консоль вместе со следующей задачей
//
//
//  const startTimer = () => {
//     let seconds = 0;
//
//      const intervalID = setInterval(() => { seconds++;
//
//          console.log("Прошла секунда");
//
//          if (seconds === 3) {
//              clearInterval(intervalID);
//              console.log("Таймер остановлен")
//          }
//      }, 1000);
//  };
//  startTimer();



// === ЗАДАЧА №3: Интервал от 1 до 10 с остановкой ===
//
// const count = () => {
//     console.log("--- Задача 3: Отсчет запущен ---");
//     let i = 1;
//     const interval = setInterval(() => {
//         // Здесь обязательно должны быть обратные кавычки: ` `
//         console.log(`Число: ${i}`);
//
//         if (i === 10) {
//             clearInterval(interval);
//             console.log("--- Отсчет окончен ---");
//         }
//         i++;
//     }, 1000);
// };
//
// count();

//
//
// === ЗАДАЧА №4: DOM и classList (Квадрат) ===
// const box = document.getElementById('myBox');
// if (box) {
//     box.addEventListener('click', () => {
//         box.classList.toggle('active')
//
//     });
// }
//
//
// === ЗАДАЧА №5: XHR GET Запрос ===
const getData = () => {
    const xhr = new XMLHttpRequest();

    //Тепер "url" - это просто путь к файлу в этой же папке
    xhr.open('GET', 'data.json');
    xhr.responseType = 'json';

    xhr.onload = function ()  {
        if (xhr.status === 200) {
            //Превращаем текст из файла в объект
            const data = xhr.response;

            console.log("--- Задача 5: Данные получены ---");
            console.log(data); //Выведет весь объект {key1: "value", .
            console.log(data.key1);
        //    console.log(xhr.response);
        } else {
            console.error("не удалось прочитать файл. Статус:", xhr.status);
        }
    };
    xhr.send();
};

getData();