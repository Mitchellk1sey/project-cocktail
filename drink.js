let drinks = [
  {
    name: "Peppermint Mocha",
    main: "Coffee, Peppermint, Cocoa",
    recipe: "Mix coffee, milk, cocoa, and peppermint syrup. Top with whipped cream.",
    calories: 250,
    img: "peppermint.png"
  },
  {
    name: "Cranberry Spritz (Mocktail)",
    main: "Cranberry Juice, Lime, Sparkling Water",
    recipe: "Mix cranberry juice and lime, add sparkling water. Garnish with cranberries.",
    calories: 90,
    img: "cranberry.png"
  },
  {
    name: "Gingerbread Latte",
    main: "Coffee, Gingerbread Syrup, Milk",
    recipe: "Steam milk with syrup, pour over coffee, sprinkle cinnamon.",
    calories: 220,
    img: "gingerbread.png"
  },
  {
    name: "Pomegranate Punch",
    main: "Pomegranate Juice, Orange Juice, Lemon Soda",
    recipe: "Mix juices and soda over ice. Add pomegranate seeds.",
    calories: 110,
    img: "pomegranate.png"
  },
  {
    name: "Sugar Cookie Mocktail",
    main: "Vanilla Syrup, Cream Soda, Milk",
    recipe: "Shake milk and syrup, top with cream soda, rim with sugar.",
    calories: 180,
    img: "Mocktail.png"
  }
];

$(document).ready(function() {
  for (let i = 0; i < drinks.length; i++) {
    $("#drinks").append(`
        <div class="card" id="card${i}">
        <img src="${drinks[i].img}">
        <h4>${drinks[i].name}</h4>
        <p>${drinks[i].main}</p>
        </div>
    `);
  }

  $(".card").mouseover(function() {
    let i = $(this).attr("id").replace("card", "");
    $(this).find("h4").text("Recipe:");
    $(this).find("p").text(drinks[i].recipe);
  });

  $(".card").click(function() {
    let i = $(this).attr("id").replace("card", "");
    $(this).find("p").text("Calories: " + drinks[i].calories);
  });

  $(".card").mouseout(function() {
    let i = $(this).attr("id").replace("card", "");
    $(this).find("h4").text(drinks[i].name);
    $(this).find("p").text(drinks[i].main);
  });
});
