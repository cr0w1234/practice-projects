// Variables:
const name = "Andrew"; // const when value does not change
let age = 20; // let when value may change
age = age + 1;



// Data types
const username = "Andrew";
const age = 20; // int
const price = 19.99;
const isStudent = true;
const hobbies = ["basketball", "music"] // array
const user = {name: "Andrew", school:"UCLA"} // object, a collection of named properties, key-value pairs
const nothing = null;
let unknown; // undefined



// Conditionals
const score = 85;
if (score >= 90) {
    console.log("You got an A!");
} else if (score >= 80) {
    console.log("B");
} else {
    console.log("Keep studying");
}
// use === for equality
if (score === 85) {
    console.log("Hi");
}



// Functions
function greetUser(name) {
    console.log("Hello, " + name);
}

greetUser("Andrew");

function add(a, b) {
    return a + b;
}

const result = add(2, 3);
console.log(result);



// Loops
const skills = ["HTML", "CSS", "JavaScript"];
for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
}
skills.forEach(function(skill) {
    console.log(skill);
});



// Arrays
const skills = ["HTML", "CSS", "JavaScript"];
console.log(skills[0]); // access by index
skills.push("React"); // add to end
skills.pop(); // remove from end
console.log(skills.length);
skills.shift(); // remove from start
skills.unshift("Python"); // add to start
skills.splice(1, 2); // remove 2 items starting from index 1
skills.slice(1, 3); // return a new array with items from index 1 to 3
skills.indexOf("JavaScript"); // return the index of the item
skills.includes("JavaScript"); // return true if the item is in the array
skills.sort(); // sort the array
skills.reverse(); // reverse the array

// Transform an array with map (creates a new array from old array)
const upperSkills = skills.map(function(skill) {
    return skill.toUpperCase();
});



// Objects
// Store related data using key/value pairs
const user = {
    name: "Andrew",
    age: 20,
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
}

console.log(user.name);
console.log(user.school);
console.log(user["name"]); // bracket, python notation

const key = "age";
console.log(user[key]);

// Objects are useful especially in API data
const userData = [
    {
        name: "Andrew",
        age: 20,
        city: "Los Angeles",
    },
    {
        name: "John",
        age: 21,
        city: "New York",
    },
];



// SELECTING DOM ELEMENTS
// DOM = Document Object Model, the browser's JS representation of your HTML page
/* 
If your HTMNL has:
<h1 id="title">Hello</h1>
<button class="btn">Click me</button>
JavaScript can select those elements:
*/
const title = document.querySelector("#title");
const button = document.querySelector(".btn");
const button2 = document.querySelector("button");
const cards = document.querySelectorAll(".card"); // to select multiple elements

// doucmemnt means the webpage, querySelector means find the first element that matches this CSS selector




// Changing DOM content
// once you select an element, you can change its content
/*
HTML
<h1 id="title">Hello</h1>
*/
const title = document.querySelector("#title");
title.textContent = "Hello Andrew";

// change input values
const nameInput = document.querySelector("#name");
console.log(nameInput.value);



// EVENT LISTENERS
// an event is somethign that happens in the browser (e.g. a click, submit, input, focus, blur, keydown)
// an event lister says: when this event happens, run this function
/*
<button id="my-button">Click Me</button>
<p id="message">Waiting...</p>
*/

const button = document.querySelector("#my-button");
const message = document.querySelector("#message");

button.addEventListener("click", function() {
  message.textContent = "Button clicked!";
});



// FORMS
// forms have a special "submit" event
/*
<form id="contact-form">
  <input id="name" type="text">
  <button type="submit">Send</button>
</form>

<p id="output"></p>
*/
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const output = document.querySelector("#output");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // prevents page refresh (normally submitting a form refreshes the page. this line preventst that, so JS can handle the form instead)

  output.textContent = "Hello, " + nameInput.value;
});



// ADDING DOM ELEMENTS
// you can create new HTML elements with JS
const list = document.querySelector("#todo-list");

const newItem = document.createElement("li");
newItem.textContent = "Learn JavaScript";

list.appendChild(newItem);

/* 
Mental model:
1. Select the parent.
2.Create the new element.
3.Put content inside it.
4.Append it to the parent.

HTML before:
<ul id="todo-list"></ul>

JS adds: <li>Learn JavaScript</li>

*/




// REMOVING DOM ELEMENTS
// If you have selected an element, you can remove it:
const item = document.querySelector(".todo-item");
item.remove();

// or inside an event:
button.addEventListener("click", function() {
    item.remove();
  }); // physically removes the element from the page





// Classes
// A class is a label you put on an HTML element so CSS and JavaScript can target it.
// e.g. <p class="highlight">Hello</p>     Here, class="highlight". Then css can style that label:
/*
any element with class="highlight" gets a yellow backgorund
.highlight {
  background-color: yellow;
}
*/




// ADDING AND REMOVING CLASSES
// use case: commonly 1. CSS defines a visual statew 2. JS adds/removes taht state when something happens
/*
Example:
HTML:
<p id="message">Hello</p>
<button id="toggle-button">Toggle Highlight</button>

CSS:
.highlight {
  background-color: yellow;
  font-weight: bold;
}

JS:
const message = document.querySelector("#message");
const button = document.querySelector("#toggle-button");

button.addEventListener("click", function() {
  message.classList.toggle("highlight");
});


What happens:
Page starts with: <p id="message">Hello</p>
when user clicks the button, JS adds the class: <p id="message" class="highlight">Hello</p>
// CSS sees .highlight and applies yellow background.
// User clicks again. JS removers the class: <p id="message">Hello</p>
// So instead of JS direclty changing the color to yellow each time, we let CSS handle the stryling, and we just turn CSS-defined states on/off.
e.g. instead of message.style.backgroundColor = "yellow";, we do message.classList.toggle("highlight");


What classList is:
Every DOM element has a classList - list of CSS classes currently on that element
e.g. HTML
<div class="card active featured"></div>

The element has three classes: card, active, featured

const card = document.querySelector(".card");

console.log(card.classList);

would return: DOMTokenList ["card", "active", "featured"]
*/

// Adding a class
card.classList.add("selected"); // now the css for .selected will apply

// Removing a class
card.classList.remove("selected");

// Toggling a class
card.classList.toggle("selected"); // means, If it has the class, remove it. If it does not have the class, add it.

// Checking if an element has a class
if (card.classList.contains("selected")) {
    console.log("This card is selected");
}

/*
Example: Show/Hide Box
HTML:
<button id="toggle-box">Show/Hide Box</button>

<div id="box" class="box"></div>

CSS:
.box {
  width: 100px;
  height: 100px;
  background-color: blue;
}

.hidden {
  display: none; /// temporary state that we toggle, rather than toggling the box itself. rule of thumb: Keep the base class. Toggle state classes.


}

JS:
const button = document.querySelector("#toggle-box");
const box = document.querySelector("#box");
button.addEventListener("click", function() {
    box.classList.toggle("hidden");
});

Same idea with todos:
.todo-item {
  normal todo styling 
}

.completed {
  completed state
}

*/






// FETCH: HTTP REQUESTS
// fetch lets JS request data from an API.
// An API is a url that gives you data instead of a webpage
fetch("https://api.example.com/users")
// But fetch is asynchrnous, meaning it takes time. So you usually use async and await.
async function getUsers() {
    // The function is marked async because JavaScript only lets you use await inside an async function.

    
    // send a request and wait for the response
    // await means start the request, then pause this function until the server responds
    // Without await, response would not be the actual response yet. It would be a Promise, which is JavaScript’s way of saying “a value I’ll have later.”
    const response = await fetch("https://api.example.com/users");

    // convert the response body into JS data
    // await because converting the response body into usable JavaScript data also takes time. The body may still be streaming/loading, so .json() also returns a Promise.
    const data = await response.json();
    console.log(data);
}
getUsers();






// LOCAL STORAGE
// Lets you save small pieces of data in the browser
// it stays even after refreshing the page

// Save data:
localStorage.setItem("username", "Andrew");

// Read data
const username = localStorage.getItem("username");

// Remove data
localStorage.removeItem("username");

// IMPORTANT: localStorage stores strings
// If you want to save an array or object, convert it to JSON

const todos = ["Learn JS", "Build app"]
localStorage.setItem("todos", JSON.stringify(todos)); // stringify turns JS data into a string
// read it back
const savedTodos = JSON.parse(localStorage.getItem("todos")); // prase turns the string back into JS data
