
const book = {
    title: "2025",
    author: "ALEKSANDR",
    year: 2025,
    getSummary() {
        return (
            `title:  ${this.title}  
            \nyear:  ${this.year}  
            \nauthor: ${this.author}`  )
    }
}

console.log(book.getSummary());



// const numbers = Array.from({length: 10}, () => Math.floor(Math.random() * 100));
// console.log("Массив чисел:", numbers);

// function getMax(arr) {
//     return Math.max(...arr);
// }

// console.log("Максимальное значение:", getMax(numbers));


// const jsonString = `[
//     {"username": "GACHI", "email": "GACHI@gmail.com"},
//     {"username": "SANYA", "email": "SANYA@gmail.com"},
//     {"username": "MILANOCHKA", "email": "MILANOCHKA@gmail.com"}
// ]`;

// const users = JSON.parse(jsonString);

// console.log("Список пользователей:");
// users.forEach(user => {
//     console.log(" -", user.username);
// });

