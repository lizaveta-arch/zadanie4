document.addEventListener('DOMContentLoaded', function() {
    const flipButtons = document.querySelectorAll('.flip-btn');
    const continueBtn = document.getElementById('continue-btn');
    
    const interactedCards = new Set();
    const totalCards = 3;
    
    flipButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); 
            
            const card = this.closest('.card');
            const cardId = card.dataset.card;
            
            interactedCards.add(cardId);
            
            const isFlipped = card.classList.contains('flipped');
            if (!isFlipped) {
                card.classList.add('flipped');
            } else {
                card.classList.remove('flipped');
            }
            
            checkAllCardsInteracted();
        });
    });
    
    function checkAllCardsInteracted() {
        if (interactedCards.size === totalCards) {
            continueBtn.disabled = false;
            continueBtn.classList.add('active');
        } else {
            continueBtn.disabled = true;
            continueBtn.classList.remove('active');
        }
    }
});