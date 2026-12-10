const nameInput = document.querySelector('#name-input');
const greeting = document.querySelector('#greeting');

nameInput.addEventListener('input', () => {
  const name = nameInput.value.trim();
  greeting.textContent = name ? `Nice to meet you, ${name}!` : 'Type your name to get a greeting!';
});
