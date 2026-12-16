function toggleAction(answerId) {
    const answer = document.getElementById(answerId);
    if (answer.style.display === 'none') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}

function sharePage() {
    navigator.share({
        title: document.title,
        url: window.location.href
    }).catch((error) => console.error('Помилка при спробі поділитися:', error));
}