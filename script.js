// Script de Interatividade e Integração - Conforto da Lulu

document.addEventListener("DOMContentLoaded", function() {
    
    const formReserva = document.getElementById("form-reserva");
    
    if (formReserva) {
        formReserva.addEventListener("submit", function(event) {
            // Evita o comportamento padrão de recarregar a página
            event.preventDefault();
            
            // Coleta e limpa os dados preenchidos pelo tutor
            const nomeTutor = document.getElementById("nome-tutor").value.trim();
            const nomePet = document.getElementById("nome-pet").value.trim();
            const tipoPet = document.getElementById("tipo-pet").options[document.getElementById("tipo-pet").selectedIndex].text;
            const servico = document.getElementById("servico").options[document.getElementById("servico").selectedIndex].text;
            const mensagem = document.getElementById("mensagem").value.trim();
            
            // Defina o número do seu WhatsApp de atendimento (padrão internacional: DDI + DDD + Número)
            // Insira aqui o seu telefone real para produção
            const numeroWhatsApp = "5592999999999"; 
            
            // Montagem do texto estruturado para envio profissional
            let textoMensagem = `Olá, Conforto da Lulu! Gostaria de solicitar uma reserva.\\n\\n`;
            textoMensagem += `👤 *Tutor:* ${nomeTutor}\\n`;
            textoMensagem += `🐾 *Pet:* ${nomePet} (${tipoPet})\\n`;
            textoMensagem += `🏨 *Serviço:* ${servico}\\n`;
            
            if (mensagem !== "") {
                textoMensagem += `📝 *Observações:* ${mensagem}`;
            }
            
            // Converte o texto para codificação de URL segura
            const textoCodificado = encodeURIComponent(textoMensagem);
            
            // Gera o link final para a API do WhatsApp
            const urlWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${textoCodificado}`;
            
            // Abre o atendimento em uma nova aba do navegador de forma transparente
            window.open(urlWhatsApp, '_blank');
        });
    }

    // Monitoramento suave para cliques internos de navegação do menu
    const linksMenu = document.querySelectorAll('nav a');
    linksMenu.forEach(link => {
        link.addEventListener('click', function() {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                console.log(`Navegando com precisão até a seção: ${targetId}`);
            }
        });
    });
});