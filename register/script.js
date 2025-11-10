document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registerForm');
    const username = document.getElementById('Name');
    const email = document.getElementById('Email');
    const phoneNumber = document.getElementById('number');
    const date = document.getElementById('Birth');
    const male = document.getElementById('male');
    const female = document.getElementById('female');
    const address = document.getElementById('address');
    const message = document.querySelector('.form-error');
    const submit = document.querySelector('.submit');

    form.addEventListener('submit', e => {
        e.preventDefault();
        let errors = [];

        message.style.display = 'none';
        message.innerHTML = '';

        if (
            username.value.trim() === '' ||
            email.value.trim() === '' ||
            phoneNumber.value.trim() === '' ||
            date.value.trim() === '' ||
            (!male.checked && !female.checked) ||
            address.value.trim() === ''
        ) {
            errors.push('Please fill in all fields.');
        } else{

        if (email.value.trim() !== '' && !email.value.includes('@')) errors.push('Invalid email.');
        if (phoneNumber.value.trim() !== '' && phoneNumber.value.length < 10) errors.push('Invalid phone number.');
        if (username.value.trim() !== '' && username.value.length < 5) errors.push('Name must be at least 5 characters.');

        }

        if (errors.length > 0) {
            message.style.display = 'block';
            message.innerHTML = errors.join('<br>');
        } else {
            message.style.display = 'none';
            alert('Form submitted successfully!');
        }
    });
});