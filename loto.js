function getRandomNumber(min, max) {
    return Math.floor(min + Math.random() * (max - min + 1));
}

function getSportlotoNumbers(count, min, max) {
    const drawnNumbers = [];
    if (count > (max - min + 1)) {
        alert("Кол-во чисел больше, чем диапазон значений!")
        return -1;
    }
    while (count > 0) {
        const currentNumber = getRandomNumber(min, max);
        if (!drawnNumbers.includes(currentNumber)) {
            drawnNumbers.push(currentNumber);
            count--;
        }
    }
    return drawnNumbers.sort((a, b) => b - a);
}

function statistic(numbers) {
    const stat = numbers.reduce(function (res, currentNumber) {
        if (currentNumber % 2 === 0)
            res.evenNumbers++;
        else
            res.oddNumbers++;
        if (currentNumber < res.min)
            res.min = currentNumber
        if (currentNumber > res.max)
            res.max = currentNumber
        res.sum += currentNumber;
        return res;
    }, { min: Infinity, max: -Infinity, sum: 0, oddNumbers: 0, evenNumbers: 0 });
    stat.avg = Math.round(stat.sum / numbers.length * 10) / 10;
    delete stat.sum;
    return stat;
}

function formatStatistic(statistic) {
    return `Минимальное число: ${statistic.min}; \nМаксимальное число: ${statistic.max}; \nСреднее арифметическое: ${statistic.avg}; \nКол-во чётных чисел: ${statistic.evenNumbers};\nКол-во нечётных чисел: ${statistic.oddNumbers}.`;
}

function runSportloto() {
    const currentLottery = getSportlotoNumbers(5, 1, 36);
    if (currentLottery === -1) {
        return "Нет массива для подведения итогов!";
    }
    const statMessage = `Выигрышные номера: ${currentLottery.join(", ")}\n` + formatStatistic(statistic(currentLottery));
    alert(statMessage);
    console.log(statMessage);
    
}

runSportloto();
