const input = document.querySelector<HTMLInputElement>("#email")
const button = document.querySelector<HTMLButtonElement>("#send")

if (button && input) {
    button.addEventListener("click", () => {
        console.log(`Subscription complete for ${input.value}`)
    });
}