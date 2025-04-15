import emailjs from 'emailjs-com';
const handleSubmit = (e) => {
    e.preventDefault();
  
    // Send the email using Email.js
    emailjs
      .sendForm(
        'service_id', // Your service ID from Email.js dashboard
        'template_id', // Your template ID from Email.js dashboard
        e.target, // The form data
        'user_id' // Your user ID from Email.js dashboard
      )
      .then(
        (result) => {
          alert('Message sent! We will get back to you soon.');
        },
        (error) => {
          alert('Oops! Something went wrong, please try again.');
        }
      );
  };
  