$(document).ready(function(){
    $('.hero-carousel').slick({
        dots: false,          // Sem bolinhas de navegação
        arrows: false,        // Sem setas de navegação
        infinite: true,       // Roda em loop infinito
        speed: 1500,          // Velocidade da transição em milissegundos
        fade: true,           // Efeito de fade em vez de deslizar
        cssEase: 'linear',    // Tipo de animação do fade
        autoplay: true,       // Começa a rodar sozinho
        autoplaySpeed: 4000,  // Tempo que cada slide fica na tela (4 segundos)
        pauseOnHover: false   // Não para ao passar o mouse
    });
});

// Bônus: Esconder o menu ao rolar para baixo e mostrar ao rolar para cima
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop) {
        // Rolando para baixo
        navbar.style.top = '-80px';
    } else {
        // Rolando para cima
        navbar.style.top = '0';
    }
    lastScrollTop = scrollTop;
});
// --- LÓGICA DO FORMULÁRIO DE RESERVA ---

// Verificamos se estamos na página de reserva para o código não dar erro nas outras páginas
if (document.getElementById('booking-form')) {
    
    const bookingTypeSelect = document.getElementById('booking_type');
    const hospedagemFields = document.getElementById('hospedagem-fields');
    const dayuseFields = document.getElementById('dayuse-fields');
    const form = document.getElementById('booking-form');

    // Função que mostra/esconde os campos corretos
    bookingTypeSelect.addEventListener('change', function() {
        if (this.value === 'hospedagem') {
            hospedagemFields.style.display = 'block';
            dayuseFields.style.display = 'none';
        } else {
            hospedagemFields.style.display = 'none';
            dayuseFields.style.display = 'block';
        }
    });

    // Função que é chamada quando o formulário é enviado
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        const name = document.getElementById('name').value;
        const bookingType = bookingTypeSelect.value;
        const phoneNumber = '557781440736'; // Número do WhatsApp do resort

        let message = `Olá! Gostaria de fazer uma solicitação de reserva.\n\n`;
        message += `*Nome:* ${name}\n`;
        message += `*Tipo de Reserva:* ${bookingType === 'hospedagem' ? 'Hospedagem' : 'Day Use'}\n\n`;

        if (bookingType === 'hospedagem') {
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            const roomType = document.getElementById('room_type').value;
            
            message += `*Check-in:* ${checkin}\n`;
            message += `*Check-out:* ${checkout}\n`;
            message += `*Acomodação:* ${roomType}\n`;
        } else {
            const dayuseDate = document.getElementById('dayuse_date').value;
            const adults = document.getElementById('adults').value;
            const children = document.getElementById('children').value;

            message += `*Data da Visita:* ${dayuseDate}\n`;
            message += `*Adultos:* ${adults}\n`;
            message += `*Crianças (6-12 anos):* ${children}\n`;
        }

        message += `\nAguardo confirmação. Obrigado!`;

        // Codifica a mensagem para ser usada em uma URL
        const encodedMessage = encodeURIComponent(message);
        
        // Cria o link do WhatsApp e abre em uma nova aba
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(whatsappURL, '_blank');
    });
}
