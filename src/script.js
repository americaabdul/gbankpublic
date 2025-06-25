function selectAccount(accountType) {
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