const RequiredInputs = document.querySelectorAll('.required');
const FirstNameInput = document.getElementById('first-name');
const LastNameInput = document.getElementById('last-name');
const EmailInput = document.getElementById('email');
const SubmitBtn = document.querySelector('.sub-btn');
const Form = document.querySelector('form');
const Radios = document.querySelectorAll('input[type="radio"]');
const RadioBoxes = document.querySelectorAll('.radio-box');
const InputCheckbox = document.querySelector('input[type="checkbox"]');
const SuccessMessage = document.querySelector('.success-message');

const namePattern = /^[A-Za-z]+$/
const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/

Form.addEventListener('submit', (e) => {
    e.preventDefault();

    // FirstName Validation
    if (FirstNameInput.value.trim() === '') {
        FirstNameInput.classList.add('error-input');
        FirstNameInput.closest('div').querySelector('.error-message-empty').classList.add('active');
        FirstNameInput.closest('div').querySelector('.error-message-wrong').classList.remove('active');
    } else if (!namePattern.test(FirstNameInput.value)) {
        FirstNameInput.classList.add('error-input');
        FirstNameInput.closest('div').querySelector('.error-message-wrong').classList.add('active');
        FirstNameInput.closest('div').querySelector('.error-message-empty').classList.remove('active');
    } else {
        FirstNameInput.classList.remove('error-input');
        FirstNameInput.closest('div').querySelector('.error-message-wrong').classList.remove('active');
        FirstNameInput.closest('div').querySelector('.error-message-empty').classList.remove('active');
    }

    // LastName Validation
    if (LastNameInput.value.trim() === '') {
        LastNameInput.classList.add('error-input');
        LastNameInput.closest('div').querySelector('.error-message-empty').classList.add('active');
        LastNameInput.closest('div').querySelector('.error-message-wrong').classList.remove('active');
    } else if (!namePattern.test(LastNameInput.value)) {
        LastNameInput.classList.add('error-input');
        LastNameInput.closest('div').querySelector('.error-message-wrong').classList.add('active');
        LastNameInput.closest('div').querySelector('.error-message-empty').classList.remove('active');
    } else {
        LastNameInput.classList.remove('error-input');
        LastNameInput.closest('div').querySelector('.error-message-wrong').classList.remove('active');
        LastNameInput.closest('div').querySelector('.error-message-empty').classList.remove('active');
    }

    // Email Validation
    if (EmailInput.value.trim() === '') {
        EmailInput.classList.add('error-input');
        EmailInput.closest('div').querySelector('.error-message-empty').classList.add('active');
        EmailInput.closest('div').querySelector('.error-message-wrong').classList.remove('active');
    } else if (!emailPattern.test(EmailInput.value)) {
        EmailInput.classList.add('error-input');
        EmailInput.closest('div').querySelector('.error-message-wrong').classList.add('active');
        EmailInput.closest('div').querySelector('.error-message-empty').classList.remove('active');
    } else {
        EmailInput.classList.remove('error-input');
        EmailInput.closest('div').querySelector('.error-message-wrong').classList.remove('active');
        EmailInput.closest('div').querySelector('.error-message-empty').classList.remove('active');
    }

    RequiredInputs.forEach(input => {
        if (input.value.trim() === '') {
            input.classList.add('error-input');
            input.closest('div').querySelector('.error-message-empty').classList.add('active');
        } else {
            input.classList.remove('error-input');
            input.closest('div').querySelector('.error-message-empty').classList.remove('active');
        }
    });


    let isAnyChecked = Array.from(Radios).some(radio => radio.checked);
    Radios.forEach(radio => {
        if (!isAnyChecked) {
            radio.closest('.radio-container').querySelector('.error-message-empty').classList.add('active');
        } else {
            radio.closest('.radio-container').querySelector('.error-message-empty').classList.remove('active');
        }
    })

    if (!InputCheckbox.checked) {
        InputCheckbox.closest('div').querySelector('.error-message-empty').classList.add('active');
    } else {
        InputCheckbox.closest('div').querySelector('.error-message-empty').classList.remove('active');
    }

    if (FirstNameInput.classList.contains('error-input') ||
        LastNameInput.classList.contains('error-input') ||
        EmailInput.classList.contains('error-input') ||
        !isAnyChecked ||
        !InputCheckbox.checked
    ) {
        SuccessMessage.classList.remove('active');
    } else {
        SuccessMessage.classList.add('active');
    }
})

Radios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (radio.checked) {
            RadioBoxes.forEach(box => {
                box.classList.remove('selected');
            });
            radio.closest('.radio-box').classList.add('selected');
        }
    })
})