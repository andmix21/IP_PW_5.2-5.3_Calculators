// Функция вычисляет дискриминант и корни квадратного уравнения
function square(a, b, c) {
    // Вычисление дискриминанта по формуле D = b^2 - 4ac
    const d = b * b - 4 * a * c;
    // Если дискриминант положительный, уравнение имеет два корня
    if (d > 0) {
        // Вычисление первого корня
        const x1 = (-b + Math.sqrt(d)) / (2 * a);
        // Вычисление второго корня
        const x2 = (-b - Math.sqrt(d)) / (2 * a);
        // Возврат дискриминанта и обоих корней
        return { d: d, x1: x1, x2: x2 };
    }
    // Если дискриминант равен нулю, уравнение имеет один корень
    if (d === 0) {
        // Вычисление единственного корня
        const x1 = -b / (2 * a);
        // Возврат дискриминанта и корня
        return { d: d, x1: x1 };
    }
    // Если дискриминант отрицательный - корней нет
    return { d: d };
}

// Ожидание загрузки HTML-документа перед обращением к его элементам
document.addEventListener('DOMContentLoaded', function () {
    // Получение элементов страницы по их идентификаторам
    const form = document.getElementById('equationForm');
    const result = document.getElementById('result');
    const inputA = document.getElementById('inputA');
    const inputB = document.getElementById('inputB');
    const inputC = document.getElementById('inputC');
    
    // Функция округляет число до четырех знаков после запятой
    function fmt(x) {
        return +x.toFixed(4);
    }

    // Обработка отправки формы
    form.addEventListener('submit', function (event) {
        // Отмена стандартной отправки формы, чтобы страница не перезагружалась
        event.preventDefault();

        // Получение значений полей и преобразование их в числа
        const a = parseFloat(inputA.value);
        const b = parseFloat(inputB.value);
        const c = parseFloat(inputC.value);

        // Проверка, что все введенные значения являются числами
        if (isNaN(a) || isNaN(b) || isNaN(c)) {
            // Вывод сообщения, если введены некорректные значения
            result.innerHTML = '<div class="alert alert-warning">Заполните все поля числами.</div>';
            return;
        }

        // Проверка, что коэффициент A не равен нулю
        if (a === 0) {
            // Вывод сообщения, если уравнение не является квадратным
            result.innerHTML = '<div class="alert alert-warning">Коэффициент А не может быть равен нулю - уравнение не квадратное.</div>';
            return;
        }

        // Вычисление дискриминанта и корней
        const res = square(a, b, c);

        // Если дискриминант положительный, выводятся два корня
        if (res.d > 0) {
            result.innerHTML = 'D = b<sup>2</sup> − 4ac = ' + fmt(res.d) + '<br>D > 0 - два корня:' + '<br>x<sub>1</sub> = ' + fmt(res.x1) + '<br>x<sub>2</sub> = ' + fmt(res.x2);
        }
        // Если дискриминант равен нулю, выводится один корень
        else if (res.d === 0) {
            result.innerHTML = 'D = b<sup>2</sup> − 4ac = 0' + '<br>D = 0 - один корень:' + '<br>x = ' + fmt(res.x1);
        }
        // Если дискриминант отрицательный, выводится сообщение об отсутствии корней
        else {
            result.innerHTML = 'D = b<sup>2</sup> − 4ac = ' + fmt(res.d) + '<br>Корней нет. D < 0';
        }
    });
});