function goToRecommendation() {
    window.location.href = "rec.html";
}

const fruitImages = {
    Persimmon: "images/persimmon.jpg",
    Strawberry: "images/strawberry.jpg",
    Banana: "images/bananas.jpg",
    Tomato: "images/tomato.jpg",
    Pear: "images/pear.jpg",
    Durian: "images/durian.jpg",
    Blackberry: "images/blackberry.jpg",
    Lingonberry: "images/lingonberry.jpg",
    Kiwi: "images/kiwi.jpg",
    Lychee: "images/lychee.jpg",
    Pineapple: "images/pineapple.jpg",
    Fig: "images/fig.jpg",
    Gooseberry: "images/gooseberry.jpg",
    Passionfruit: "images/passionfruit.jpg",
    Plum: "images/plum.jpg",
    Orange: "images/orange.jpg",
    GreenApple: "images/greenapple.jpg",
    Raspberry: "images/raspberry.jpg",
    Watermelon: "images/watermelon.jpg",
    Lemon: "images/lemon.jpg",
    Mango: "images/mango.jpg",
    Blueberry: "images/blueberry.jpg",
    Apple: "images/apple.jpg",
    Guava: "images/guave.jpg",
    Apricot: "images/apricot.jpg",
    Melon: "images/melon.jpg",
    Tangerine: "images/tangerine.jpg",
    Pitahaya: "images/pitahaya.jpg",
    Lime: "images/lime.jpg",
    Pomegranate: "images/pomegranate.jpg",
    Dragonfruit: "images/dragonfruit.jpg",
    Grape: "images/grape.jpg",
    Morus: "images/morus.jpg",
    Feijoa: "images/feijoa.jpg",
    Avocado: "images/avocado.jpg",
    Kiwifruit: "images/kiwifruit.jpg",
    Cranberry: "images/cranberry.jpg",
    Cherry: "images/cherry.jpg",
    Peach: "images/peach.jpg",
    Jackfruit: "images/jackfruit.jpg",
    "Horned Melon": "images/hornedmelon.jpg",
    Hazelnut: "images/hazelnut.jpg",
    Pomelo: "images/pomelo.jpg",
    Mangosteen: "images/mangosteen.jpg",
    Pumpkin: "images/pumpkin.jpg",
    "Japanese Persimmon": "images/japanesepersimmon.jpg",
    Papaya: "images/papaya.jpg",
    Annona: "images/annona.jpg",
    "Ceylon Gooseberry": "images/ceylongooseberry.jpg"
};

let globalFruitData = [];

function getFruits() {

    fetch("https://www.fruityvice.com/api/fruit/all")

    .then(response => response.json())
    .then(data => {
        globalFruitData = data;

        let output = "<table border='1'>";
        output += "<tr><th>Name</th><th>Calories</th><th>Sugar</th><th>Carbs</th><th>Protein</th></tr>";

        data.forEach(fruit => {
            const imgSrc = fruitImages[fruit.name] || "images/default.jpg"
            output += `
                <tr>
                    <td>
                    <img src="${imgSrc}" alt="${fruit.name}" width="70" height="70" justify-content: center>
                    ${fruit.name}
                    </td>
                    <td>${fruit.nutritions.calories}</td>
                    <td>${fruit.nutritions.sugar}</td>
                    <td>${fruit.nutritions.carbohydrates}</td>
                    <td>${fruit.nutritions.protein}</td>
                </tr>
            `;
        });

        output += "</table>";

        document.getElementById("fruitData").innerHTML = output;

        // CALL CALCULATIONS
        calculateAverageCalories(data);
        findHighestSugar(data);

    });

}

function recommendFruit() {

    const goal = document.getElementById("healthGoal").value;

    if (!goal || globalFruitData.length === 0) {
        alert("Please load fruits first and select a goal.");
        return;
    }

    let selectedFruit = [];

    if (goal === "weightLoss") {
        selectedFruit =  globalFruitData.sort((a, b) =>
            a.nutritions.calories - b.nutritions.calories).slice(0, 3);
    }

    if (goal === "lowSugar") {
        selectedFruit =  globalFruitData.sort((a, b) =>
            a.nutritions.sugar - b.nutritions.sugar).slice(0, 3);
    }

    if (goal === "energy") {
        selectedFruit =  globalFruitData.sort((a, b) =>
            b.nutritions.carbohydrates - a.nutritions.carbohydrates).slice(0, 3);
    }

    if (goal === "muscle") {
        selectedFruit = globalFruitData.sort((a, b) =>
            b.nutritions.protein - a.nutritions.protein).slice(0, 3);
    }

    document.getElementById("recommendationResult").innerHTML =
    "( ˙꒳​˙)⸝⋆｡°✩ Recommended Fruits: <b>" + selectedFruit.map(f => f.name).join(", ") + "✩°｡⋆⸜(˙꒳​˙ )" + "</b>";
}

//calculations
function calculateAverageCalories(data) {

    let total = 0;

    data.forEach(fruit => {
        total += fruit.nutritions.calories;
    });

    let average = total / data.length;

    document.getElementById("averageCalories").innerHTML =
        "｡‧˚ʚAverage Calories: " + average.toFixed(2) + "ɞ˚‧｡";
}

function findHighestSugar(data) {

    let highest = data[0];

    data.forEach(fruit => {
        if (fruit.nutritions.sugar > highest.nutritions.sugar) {
            highest = fruit;
        }
    });

    document.getElementById("highestSugar").innerHTML =
        "｡‧˚ʚHighest Sugar Fruit: " + highest.name + "ɞ˚‧｡";
}