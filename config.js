/**
 * config.js
 * ---------------------------------------------------------------------------
 * Único ponto de configuração do convite.
 * Para personalizar a festa, altere APENAS as informações abaixo.
 * Todo o conteúdo da página é montado dinamicamente a partir deste objeto.
 * ---------------------------------------------------------------------------
 */
const CONFIG = {

    // Dados da aniversariante
    nome: "Alice",
    idade: 7,
    tema: "Mundo Mágico das Princesas",

    // Data e hora do evento
    // OBS: a data também é usada no contador regressivo.
    // Formato legível para exibição:
    data: "15 de Agosto de 2026",
    hora: "17:00",
    // Data/hora em formato ISO para cálculos (contador regressivo):
    dataISO: "2026-08-15T17:00:00",

    // Local do evento
    local: "Salão de Festas",
    endereco: "Rua Exemplo, 100 - Natal/RN",

    // Confirmação de presença (WhatsApp)
    whatsapp: "5584999999999",
    mensagemWhatsapp:
        "Olá! Confirmo minha presença no aniversário da Alice. 👑✨",

    // Localização (Google Maps)
    googleMaps:
        "https://maps.google.com/?q=Buffet+Encantado",

    // Mídias
    video: "assets/alice.mp4",
    foto: "assets/alice.png",

    // Textos do convite (Hero e Mensagem)
    heroFrase1: "Você foi escolhido para viver um dia de magia.",
    heroFrase2: "A princesa Alice vai completar 7 anos.",
    mensagem:
        "Em um reino encantado, uma princesa muito especial está prestes a " +
        "celebrar mais um ano de aventuras. Sua presença tornará esse dia " +
        "ainda mais mágico."

};
