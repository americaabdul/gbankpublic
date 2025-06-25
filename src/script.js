function selectAccount(accountType, event) {
  // Remove selected class from all cards
  document.querySelectorAll('.account-card').forEach(card => {
    card.classList.remove('selected');
  });

  // Add selected class to clicked card
  event.currentTarget.classList.add('selected');

  // Check the radio button
  document.getElementById(accountType).checked = true;

  return accountType;
}

// Generate random 6-digit customer ID
function generateCustomerId() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Handle form submission
function handleSignup(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const password = formData.get('password');
  const confirmPassword = formData.get('confirmPassword');
  
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }
  
  // Generate customer ID
  const customerId = generateCustomerId();
  
  // Store user data (in a real app, this would be sent to a server)
  const userData = {
    customerId: customerId,
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    dateOfBirth: formData.get('dateOfBirth'),
    accountType: formData.get('accountType'),
    password: password
  };
  
  // Store in localStorage (for demo purposes)
  localStorage.setItem('userAuth', JSON.stringify(userData));
  
  // Redirect to account confirmation page
  window.location.href = './myaccount.html';
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const customerId = formData.get('customerId');
  const password = formData.get('password');
  
  // Get stored user data
  const storedUser = localStorage.getItem('userAuth');
  
  if (storedUser) {
    const userData = JSON.parse(storedUser);
    
    if (userData.customerId === customerId && userData.password === password) {
      // Login successful
      sessionStorage.setItem('loggedIn', 'true');
      window.location.href = './myaccount.html';
    } else {
      alert('Invalid Customer ID or Password');
    }
  } else {
    alert('No account found. Please sign up first.');
  }
}