// Disparar evento ao clicar no botão
document.querySelector('.botao').addEventListener('click', () => {
  console.log("Botão clicado!");

  // Facebook Pixel
  if (typeof fbq !== "undefined") {
    fbq('track', 'Lead');
  }

  // Google Tag Manager
  if (typeof gtag !== "undefined") {
    gtag('event', 'click_botao', {
      'event_category': 'engajamento',
      'event_label': 'ebook_vendas'
    });
  }
});
