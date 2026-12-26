const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const savedEmail = localStorage.getItem('savedEmail');
const savedPassword = localStorage.getItem('savedPassword');

if (savedEmail && savedPassword) {
    emailInput.value = savedEmail;
    passwordInput.value = savedPassword;
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    localStorage.setItem('savedEmail', emailInput.value);
    localStorage.setItem('savedPassword', passwordInput.value);

    alert('ログイン情報を保存しました!');
});
