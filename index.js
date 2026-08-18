const btn = document.getElementById("generate");
const quote = document.getElementById("show_quote");

//let ask_name = window.prompt("Name...");
document.getElementById("greet_user").textContent = "Hey there Dev!"


function quotes_creator() {
    //fxn to show quotes
    const quote_arr = [
        "The best way to predict the future is to build it.",
        "Great software starts with a problem worth solving.",
        "Every bug is a lesson disguised as an error.",
        "Don't wait for the perfect idea. Build, test, learn, repeat.",
        "The first version doesn't have to be great; it just has to exist.",
        "Innovation begins where curiosity refuses to stop.",
        "A thousand lines of code mean nothing if they solve no real problem.",
        "Build something people need, not something people merely notice.",
        "The greatest advantage in tech is the willingness to keep learning.",
        "Failure is just debugging at the level of ideas.",
        "Every successful startup once looked like a crazy idea.",
        "You don't need to know everything. You need to know how to figure things out.",
        "The engineer who keeps experimenting eventually beats the one who waits for certainty.",
        "Small commits become massive products.",
        "Technology rewards those who turn curiosity into execution.",
        "Your competition is improving while you're waiting for motivation.",
        "Code is powerful, but the ability to think is the real superpower.",
        "Don't chase the next big thing. Learn how to build it.",
        "The gap between an idea and a product is called execution.",
        "Keep building. One day, someone will call your side project a company."
    ];


    const quote_arr2 = [

        "Build in silence. Let the product make the noise.",

        "Every great product began as someone's unfinished prototype.",

        "Your IDE doesn't care about your excuses. It only cares about what you build.",

        "The fastest way to learn technology is to break something and fix it.",

        "Ideas are cheap. Execution is the real moat.",

        "One developer with relentless curiosity can change an entire industry.",

        "Don't fear complicated systems. Understand them one layer at a time.",

        "The code you struggle with today becomes the knowledge you rely on tomorrow.",

        "Ship something imperfect before someone else ships something better.",

        "Technology changes every year. The ability to learn never goes out of date.",

        "A failed startup can teach you more than a successful tutorial.",

        "Don't just consume technology. Create with it.",

        "The hardest part of building is starting before you feel ready.",

        "Every abstraction was once a problem someone decided to solve.",

        "The best engineers aren't those who know everything; they're the ones who never stop asking why.",

        "If the problem is worth solving, the bugs are worth fighting.",

        "Your first product teaches you how to build. Your second teaches you how to think.",

        "Dream in systems. Think in algorithms. Build in reality.",

        "The world doesn't need another person waiting for permission to innovate.",

        "Keep coding until your impossible idea becomes someone's everyday tool."

    ];
    let select_array = Math.floor(Math.random() * 5) + 1;

    if (select_array >= 2) {
        let randomiser = Math.floor(Math.random() * 19) + 1;
        quote.textContent = quote_arr[randomiser];
        console.log("From quote_arr");
    }
    else {
        let randomiser = Math.floor(Math.random() * 19) + 1;
        quote.textContent = quote_arr2[randomiser];
        console.log("From quote_arr2");
    }
}

function image_display() {
    let random_img = Math.floor(Math.random() * 5) + 1;
    const image = document.createElement("img");
    image.src = `img` + (random_img) + '.jpeg';
    image.height = 300;
    image.width = 350;
    console.log(image.src);
    document.getElementById("show_img").appendChild(image);

}


btn.onclick = function () {
    document.getElementById("show_img").innerHTML = " ";//clearing any previews of previous images.
    quotes_creator();
    image_display();
}
