const scenarios = [
    { text: "Ваш аккаунт заблокирован! Перейдите по ссылке.", answer: false },
    { text: "Google сообщает о входе с нового устройства.", answer: true },
    { text: "Вы выиграли iPhone, получите по ссылке.", answer: false },
    { text: "Банк просит PIN через SMS-ссылку.", answer: false },
    { text: "Вы зашли на официальный сайт и меняете пароль.", answer: true },
    { text: "Срочно скачайте антивирус!", answer: false },
    { text: "Instagram отвечает на вашу заявку в приложении.", answer: true },
    { text: "Друг прислал странную ссылку.", answer: false },
    { text: "Ваш заказ задержан, подтвердите адрес.", answer: false },
    { text: "Приложение просит доступ к камере.", answer: true }
];

let current = 0;
let score = 0;

const scenarioEl = document.getElementById("scenario");
const resultEl = document.getElementById("result");

function loadScenario() {
    scenarioEl.textContent = scenarios[current].text;
    resultEl.textContent = "";
}

function answer(userAnswer) {
    if (userAnswer === scenarios[current].answer) {
        resultEl.textContent = "✅ Правильно!";
        score++;
    } else {
        resultEl.textContent = "❌ Неправильно!";
    }
}

function next() {
    current++;

    if (current < scenarios.length) {
        loadScenario();
    } else {
        scenarioEl.textContent = "Игра завершена!";
        resultEl.textContent = "Твой результат: " + score + " / " + scenarios.length;
    }
}