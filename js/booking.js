document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('clinicBookingForm');
  const successModal = document.getElementById('bookingSuccessModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // Disable past dates on the date picker
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Form Elements
      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const email = document.getElementById('bookingEmail').value.trim();
      const age = document.getElementById('bookingAge').value.trim();
      const gender = document.getElementById('bookingGender').value;
      const treatment = document.getElementById('bookingTreatment').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      const msg = document.getElementById('bookingMessage').value.trim();

      // Simple Validation
      if (!name || !phone || !treatment || !date || !time) {
        alert('Please fill in all required fields (Name, Phone, Treatment, Date, and Time).');
        return;
      }

      if (phone.length < 10) {
        alert('Please enter a valid 10-digit phone number.');
        return;
      }

      // WhatsApp Message Formatting
      const clinicPhone = '919028990705'; // Dr. Jamodkar Clinic WhatsApp
      const borderLine = '=============================';
      
      const whatsappText = `Hello Dr. Jamodkar's Clinic, I would like to book an appointment.

${borderLine}
👨‍⚕️ PATIENT DETAILS:
• Name: ${name}
• Age/Gender: ${age ? age : 'N/A'} yrs / ${gender ? gender : 'Not Specified'}
• Contact: ${phone}
• Email: ${email ? email : 'Not Provided'}

🦷 CLINICAL DETAILS:
• Treatment: ${treatment}
• Date: ${date}
• Time Slot: ${time}

📝 NOTE: ${msg ? msg : 'No additional notes.'}
${borderLine}

Please confirm my slot. Thank you!`;

      const encodedText = encodeURIComponent(whatsappText);
      const whatsappURL = `https://api.whatsapp.com/send?phone=${clinicPhone}&text=${encodedText}`;

      // Open WhatsApp in a new tab
      window.open(whatsappURL, '_blank');

      // Display Success Modal
      if (successModal) {
        successModal.classList.add('active');
        // Clear Form
        bookingForm.reset();
      }
    });
  }

  // Close Success Modal
  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });

    // Close on overlay click
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
      }
    });
  }
});
