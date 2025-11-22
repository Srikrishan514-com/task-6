document.getElementById('contactForm')
        .addEventListener('submit', function(event) {
            event.preventDefault();

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const messageError = document.getElementById('messageError');
            const successMsg = document.getElementById('successMsg');

            nameError.textContent = '';
            emailError.textContent = '';
            messageError.textContent = '';
            successMsg.textContent = '';

            let isValid = true;

            if (nameInput.value.trim() === '') {
                nameError.textContent = 'Name cannot be empty.';
                isValid = false;
            }

            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            const emailVal = emailInput.value.trim();
            if (emailVal === '') {
                emailError.textContent = 'Email cannot be empty.';
                isValid = false;
            } else if (!emailPattern.test(emailVal)) {
                emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            if (messageInput.value.trim() === '') {
                messageError.textContent = 'Message cannot be empty.';
                isValid = false;
            }

            if (isValid) {
                successMsg.textContent = 'Form submitted successfully!';
                this.reset();
            }
        });