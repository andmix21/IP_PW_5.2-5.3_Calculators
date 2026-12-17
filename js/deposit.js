/// Вычисляет итоговую сумму вклада и обновляет интерфейс
function calculate() {
    // Получение значений из полей формы
    const amountInput = document.getElementById('depositAmount');
    const monthsSelect = document.getElementById('depositMonths');
    const interestInput = document.getElementById('depositInterest');

    // Парс чисел (защита от пустых полей)
    const initial = parseFloat(amountInput.value) || 0;
    const months = parseFloat(monthsSelect.value) || 0;
    const interestPercent = parseFloat(interestInput.value) || 0;

    // Перевод процентов в долю (5% - 0.05), срок из месяцев в годы (30 месяцев - 2.5 года)
    const interest = interestPercent / 100;
    const years = months / 12;

    // Расчет по формуле сложных процентов
    const result = Math.round(initial * Math.pow(1 + interest, years));

    // Вывод текстовых значений в DOM
    document.getElementById('beforeValue').textContent = initial;
    document.getElementById('afterValue').textContent = result;

    // Обновление высоты столбиков
    const barBefore = document.getElementById('barBefore');
    const barAfter = document.getElementById('barAfter');

    // Рассчет высоты пропорционально итоговой сумме (максимальная высота контейнера 150px)
    // Если result === 0, ставится 0, чтобы избежать деления на ноль
    if (result > 0) {
        // Базовая высота для "Было" (пропорционально начальной сумме)
        const heightBefore = Math.max(10, Math.round((initial / result) * 150));
        // Итоговая высота всегда максимум (150px)
        barBefore.style.height = heightBefore + 'px';
        barAfter.style.height = '150px';
    }
    else {
        barBefore.style.height = '0px';
        barAfter.style.height = '0px';
    }
}

// Добавление слушателей событий на форму
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('depositForm');

    // Перехват отправки формы по кнопке "Рассчитать" и Enter в полях
    form.addEventListener('submit', function (event) {
        // Отмена стандартной отправки формы, чтобы страница не перезагружалась
        event.preventDefault();

        // Расчет и обновление интерфейса
        calculate();
    });
});