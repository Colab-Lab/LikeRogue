export function display_message(message) {
    const message_display = document.getElementById("message-display");
    const message_element = document.createElement("div");
    message_element.textContent = message;
    message_display.appendChild(message_element);
    message_display.scrollTop = message_display.scrollHeight;
}