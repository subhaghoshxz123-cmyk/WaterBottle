// Dark Mode Toggle
document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const icon = document.querySelector('#darkModeToggle i');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Image Slider
let slideIndex = 0;
const slides = document.querySelector('.slides');
const totalSlides = slides.children.length;

function showSlide(index) {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

document.querySelector('.next').addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % totalSlides;
    showSlide(slideIndex);
});

document.querySelector('.prev').addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    showSlide(slideIndex);
});

// Quiz Functionality
let currentQuestion = 1;
let score = 0;
const totalQuestions = 2;

document.querySelectorAll('.answer').forEach(button => {
    button.addEventListener('click', (e) => {
        const isCorrect = e.target.getAttribute('data-correct') === 'true';
        if (isCorrect) score++;
        const nextQuestion = document.querySelector(`[data-question="${currentQuestion + 1}"]`);
        if (nextQuestion) {
            document.querySelector(`[data-question="${currentQuestion}"]`).style.display = 'none';
            nextQuestion.style.display = 'block';
            currentQuestion++;
        } else {
            document.querySelector(`[data-question="${currentQuestion}"]`).style.display = 'none';
            const result = document.getElementById('quizResult');
            result.innerHTML = `You scored ${score}/${totalQuestions}! ${score === totalQuestions ? 'Perfect!' : 'Keep learning!'}`;
            result.style.display = 'block';
            // Confetti effect (simple simulation)
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.background = ['#00bcd4', '#0097a7', '#004d40'][Math.floor(Math.random() * 3)];
                confetti.style.animation = 'fall 3s linear';
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 3000);
            }
        }
    });
});

// Virtual Tour
let currentScene = 1;
document.getElementById('nextScene').addEventListener('click', () => {
    document.getElementById(`scene${currentScene}`).style.display = 'none';
    currentScene = currentScene === 1 ? 2 : 1;
    document.getElementById(`scene${currentScene}`).style.display = 'block';
});

// Shop (Simple Alert for Demo)
document.querySelectorAll('.product button').forEach(button => {
    button.addEventListener('click', () => {
        alert('Added to cart! (Demo only)');
    });
});

// Contact Form
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    if (name && email && message) {
        alert(`Thanks, ${name}! Your message has been recycled into a response.`);
        this.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// Chatbot (Simple Simulation)
document.getElementById('chatToggle').addEventListener('click', () => {
    const window = document.getElementById('chatWindow');
    window.style.display = window.style.display === 'block' ? 'none' : 'block';
});

document.getElementById('sendChat').addEventListener('click', () => {
    const input = document.getElementById('chatInput');
    const messages = document.getElementById('chatMessages');
    if (input.value) {
        messages.innerHTML += `<p>You: ${input.value}</p>`;
        messages.innerHTML += `<p>Bot: Recycling is key to saving the planet!</p>`;
        input.value = '';
        messages.scrollTop = messages.scrollHeight;
    }
});

// Local Storage for Quiz Score
if (localStorage.getItem('quizScore')) {
    document.getElementById('quizResult').innerHTML = `Last score: ${localStorage.getItem('quizScore')}/${totalQuestions}`;
    document.getElementById('quizResult').style.display = 'block';
}
document.addEventListener('DOMContentLoaded', () => {
    // Any additional init code
});