const button = document.getElementById("btn"); //достаем кнопку
const nameColor = document.querySelector(".colorbox_color"); //и названия цветов

const hex = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
];

const generateHex = () => {
  let hexColor = "#"; //начальная переменная с цветом
  for (let i = 0; i < 6; i++) { //пока не наберется 6 символов
    hexColor += hex[getRandomNumber()]; //добавляем к решетке по одному символу из массива хекс
  }
  return hexColor; //возвращаем результат
};

button.addEventListener("click", () => {
  //если по кнопке происходит клик
  let hexColor = generateHex(); //чтобы не вызывать функцции несколько раз, сделаем переменную, которая будет совпадать
  document.body.style.backgroundColor = hexColor; //меняем фон
  nameColor.textContent = hexColor; //меняем нзвание
});

const getRandomNumber = () => {
  return Math.floor(Math.random() * hex.length); //округление (псевдорандом * размер массива)
};
