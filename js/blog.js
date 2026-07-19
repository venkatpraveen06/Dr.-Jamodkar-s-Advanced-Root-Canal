document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // FAQ ACCORDION EXPANSION
  // ==========================================================================
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  if (accordionHeaders.length > 0) {
    accordionHeaders.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const content = header.nextElementSibling;
        const isActive = item.classList.contains('active');

        // Close other accordion items
        document.querySelectorAll('.accordion-item').forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.accordion-content');
          if (otherContent) {
            otherContent.style.maxHeight = null;
          }
        });

        // Toggle selected item
        if (!isActive) {
          item.classList.add('active');
          // Smooth slide down animation using scrollHeight
          content.style.maxHeight = content.scrollHeight + 'px';
        } else {
          item.classList.remove('active');
          content.style.maxHeight = null;
        }
      });
    });
  }

  // ==========================================================================
  // MYTH BUSTERS CARD TOGGLE
  // ==========================================================================
  const mythCards = document.querySelectorAll('.myth-card');
  
  if (mythCards.length > 0) {
    mythCards.forEach(card => {
      const toggleBtn = card.querySelector('.myth-toggle-btn');
      const realityText = card.querySelector('.myth-reality');
      
      if (toggleBtn && realityText) {
        toggleBtn.addEventListener('click', () => {
          card.classList.toggle('revealed');
          
          if (card.classList.contains('revealed')) {
            toggleBtn.innerHTML = '<span>Show Myth</span> <i class="fas fa-eye-slash"></i>';
            realityText.style.maxHeight = realityText.scrollHeight + 'px';
          } else {
            toggleBtn.innerHTML = '<span>Reveal Reality</span> <i class="fas fa-eye"></i>';
            realityText.style.maxHeight = null;
          }
        });
      }
    });
  }

  // ==========================================================================
  // DENTAL HEALTH SCORE CALCULATOR
  // ==========================================================================
  const calculateBtn = document.getElementById('calculateScoreBtn');
  const scoreResult = document.getElementById('healthScoreResult');
  const scoreMsg = document.getElementById('healthScoreMsg');

  if (calculateBtn) {
    calculateBtn.addEventListener('click', () => {
      let score = 0;
      const checkedAnswers = document.querySelectorAll('.quiz-option:checked');
      
      checkedAnswers.forEach(option => {
        score += parseInt(option.value, 10);
      });

      if (scoreResult && scoreMsg) {
        scoreResult.textContent = `${score}/100`;
        
        let feedback = '';
        let colorClass = '';
        
        if (score >= 80) {
          feedback = 'Excellent! You maintain a great oral hygiene routine. Keep visiting your dentist twice a year.';
          colorClass = 'text-success';
        } else if (score >= 50) {
          feedback = 'Good start, but your oral hygiene has room for improvement. Brush twice daily and floss regularly.';
          colorClass = 'text-warning';
        } else {
          feedback = 'Alert! You need to improve your dental hygiene routine. Contact Dr. Jamodkar for a general checkup.';
          colorClass = 'text-danger';
        }
        
        scoreMsg.textContent = feedback;
        scoreMsg.className = `quiz-feedback ${colorClass}`;
        
        // Show result box
        const resultWrapper = document.querySelector('.quiz-result-wrapper');
        if (resultWrapper) resultWrapper.style.display = 'block';
      }
    });
  }
});
