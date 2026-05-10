function Cat(breed, age, gender, color, name, photo, isSleeping) {
  this.breed = breed;
  this.age = age;
  this.gender = gender;
  this.color = color;
  this.name = name;
  this.photo = photo;
  this.isSleeping = isSleeping;

  this.askFood = function () {
    if (this.isSleeping) {
      console.log(this.name + " спить і не може просити їсти 😴");
    } else {
      console.log(this.name + " просить їсти 🐟");
    }
  };

  this.sleep = function () {
    this.isSleeping = true;
    console.log(this.name + " ліг спати 😴");
  };

  // Метод прокинутися
  this.wakeUp = function () {
    this.isSleeping = false;
    console.log(this.name + " прокинувся 🐱");
  };
}

const cat1 = new Cat(
  "Британець",
  3,
  "Хлопчик",
  "Сірий",
  "Барсік",
  "./img/cat.jpg",
  false,
);

const cat2 = new Cat(
  "Сфінкс",
  2,
  "Дівчинка",
  "Бежевий",
  "Муся",
  "./img/cat2.jpg",
  true,
);

const cat3 = new Cat(
  "Мейн-кун",
  5,
  "Хлопчик",
  "Рудий",
  "Том",
  "./img/cat3.jpg",
  false,
);

const cat4 = new Cat(
  "Персидський",
  1,
  "Дівчинка",
  "Білий",
  "Луна",
  "./img/cat4.jpg",
  false,
);

const cats = [cat1, cat2, cat3, cat4];

console.log(cats);

cat1.askFood();
cat2.askFood();

cat2.wakeUp();
cat2.askFood();

cat3.sleep();

const container = document.getElementById("cats");

cats.forEach((cat) => {
  container.innerHTML += `
    <div class="cat-card">
      <h2>${cat.name}</h2>

      <img src="${cat.photo}" alt="${cat.name}">

      <p><b>Порода:</b> ${cat.breed}</p>
      <p><b>Вік:</b> ${cat.age}</p>
      <p><b>Стать:</b> ${cat.gender}</p>
      <p><b>Колір:</b> ${cat.color}</p>

      <p>
        <b>Стан:</b>
        ${cat.isSleeping ? "Спить 😴" : "Не спить 🐱"}
      </p>
    </div>
  `;
});
