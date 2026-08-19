"use strict";
const input = document.querySelector("#email");
const button = document.querySelector("#send");
if (button && input) {
    button.addEventListener("click", () => {
        console.log(`Subscription complete for ${input.value}`);
    });
}
