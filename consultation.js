document.getElementById('consultationForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const getVal = id => document.getElementById(id).value.trim();
  const skinPhotoFiles = document.getElementById('skinPhoto').files;

  const fields = [
    { id: 'fullName', message: 'Full Name is required' },
    { id: 'age', message: 'Please enter a valid Age', validate: val => val && !isNaN(val) && val > 0 },
    { id: 'gender', message: 'Gender is required' },
    { id: 'phone', message: 'Phone or WhatsApp Number is required' },
    { id: 'email', optional: true, validate: val => !val || validateEmail(val), message: 'Please enter a valid Email' },
    { id: 'skinProblem', message: 'Skin Problem is required' },
    { id: 'howLong', message: 'Please specify how long the problem has been' },
    { id: 'previousTreatment', message: 'Please specify Previous Treatment' },
    { id: 'severity', message: 'Please select Severity' },
    { id: 'itchingPain', message: 'Please specify Itching or Pain' },
    { id: 'medicalConditions', message: 'Please specify Medical Conditions' },
    { id: 'sleepStressWater', message: 'Please fill Sleep, Stress & Water details' },
    { id: 'junkFood', message: 'Please specify if you eat junk/oily food' }
  ];

  for (let field of fields) {
    const val = getVal(field.id);
    if (!field.optional && !val) {
      showMessage(field.message, 'error');
      return;
    }
    if (field.validate && !field.validate(val)) {
      showMessage(field.message, 'error');
      return;
    }
  }

  if (skinPhotoFiles.length === 0) {
    showMessage('Please upload a Skin Photo', 'error');
    return;
  }

  // ✅ If all is valid:
  showMessage('“Thank you for filling out the form. Our homeopathic expert will review your case and contact you soon via WhatsApp.”', 'success');
  // this.submit(); // if you want real form submission
});

function showMessage(text, type) {
  const box = document.getElementById('formMessage');
  box.textContent = text;
  box.className = ''; // reset previous classes
  box.classList.add(type === 'success' ? 'success' : 'error');
  box.style.display = 'block';
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}
