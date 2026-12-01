function sayHello() {
    const name = document.getElementById("fname").value;

    document.getElementById("result").textContent =
        "Hello, " + name + "!";
}