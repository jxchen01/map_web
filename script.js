// Multilingual content system
const translations = {
    en: {
        // Header
        title: "Bochum City Map Guide",
        subtitle: "Click on a marker number to explore the attractions",
        footer: "Scan the QR code on your map to return here anytime",
        welcomeTitle: "Welcome to the City Map Guide!",
        welcomeMessage: "Click on any marker number above to discover the attractions at that location.",
        backButton: "← Back to Map",
        learnMore: "Learn More",
        
        // Marker content
        marker1: {
            title: "Theater",
            description: "Entertaining performances and shows"
        },
        marker2: {
            title: "Bermuda Triangle",
            description: "An entertainment center"
        },
        marker3: {
            title: "Music Forum",
            description: "Orchestra performances and music shows"
        },
        marker4: {
            title: "Sausage House",
            description: "The traditional Bochum fried sausage. You must try it!"
        },
        marker5: {
            title: "Music School",
            description: "Want to try a new instrument? Here is the right place!"
        },
        marker6: {
            title: "Art Museum",
            description: "For art lovers"
        },
        marker7: {
            title: "Mining Museum",
            description: "Explore the past of North Rhine Westfalia (NRW)!"
        },
        marker8: {
            title: "Zoo",
            description: "Have fun with animals!"
        },
        marker9: {
            title: "City Park",
            description: "Stretch your legs and have fun"
        },
        marker10: {
            title: "Planetarium",
            description: "Go and watch the stars also during the day"
        },
        marker11: {
            title: "I am Love",
            description: "Delicious homemade ice cream and more!"
        },
        marker12: {
            title: "Town Hall",
            description: "The serious side of Bochum"
        }
    },
    de: {
        title: "Bochum Stadtführer",
        subtitle: "Klicken Sie auf eine Markierungsnummer, um die Sehenswürdigkeiten zu erkunden",
        footer: "Scannen Sie den QR-Code auf Ihrer Karte, um jederzeit hierher zurückzukehren",
        welcomeTitle: "Willkommen beim Stadtführer!",
        welcomeMessage: "Klicken Sie auf eine beliebige Markierungsnummer oben, um die Sehenswürdigkeiten an diesem Ort zu entdecken.",
        backButton: "← Zurück zur Karte",
        learnMore: "Mehr erfahren",
        
        marker1: {
            title: "Schauspielhaus",
            description: "Spannende Darbietung und Show"
        },
        marker2: {
            title: "Bermudadreieck",
            description: "Ein Unterhaltungszentrum."
        },
        marker3: {
            title: "Musikforum",
            description: "Orchesteraufführungen und Musikshows"
        },
        marker4: {
            title: "Bratwursthaus",
            description: "Die traditionelle Bochumer Bratwurst. Die müssen Sie probieren!"
        },
        marker5: {
            title: "Musikschule",
            description: "Möchten Sie ein neues Instrument ausprobieren? Hier sind Sie genau richtig!"
        },
        marker6: {
            title: "Kunstmuseum",
            description: "Für Kunstliebhaber"
        },
        marker7: {
            title: "Bergbaumuseum",
            description: "Entdecken Sie die Vergangenheit von Nordrhein-Westfalen (NRW)!"
        },
        marker8: {
            title: "Tierpark",
            description: "Viel Spaß mit Tieren!"
        },
        marker9: {
            title: "Stadtpark",
            description: "Strecken Sie Ihre Beine und haben Sie Spaß"
        },
        marker10: {
            title: "Planetarium",
            description: "Gehen Sie auch tagsüber die Sterne beobachten."
        },
        marker11: {
            title: "I am Love",
            description: "Leckeres hausgemachtes Eis und vieles mehr!"
        },
        marker12: {
            title: "Rathaus",
            description: "Die ernste Seite von Bochum"
        }
    },
    it: {
        title: "Bochum Guida della Città",
        subtitle: "Clicca su un numero di marcatore per esplorare le attrazioni",
        footer: "Scansiona il codice QR sulla tua mappa per tornare qui in qualsiasi momento",
        welcomeTitle: "Benvenuto nella Guida della Città!",
        welcomeMessage: "Clicca su qualsiasi numero di marcatore sopra per scoprire le attrazioni in quella posizione.",
        backButton: "← Torna alla Mappa",
        learnMore: "Scopri di più",
        
        marker1: {
            title: "Teatro",
            description: "spettacolo emozionante e performance entusiasmante"
        },
        marker2: {
            title: "Triangolo delle Bermuda",
            description: "Un centro di intrattenimento."
        },
        marker3: {
            title: "Forum musicale",
            description: "Concerti orchestrali e spettacoli musicali"
        },
        marker4: {
            title: "Casa delle Bratwurst",
            description: "La tradizionale salsiccia fritta di Bochum. Da provare assolutamente!"
        },
        marker5: {
            title: "Scuola di musica",
            description: "Vuoi provare un nuovo strumento? Questo è il posto giusto!"
        },
        marker6: {
            title: "Museo d'arte",
            description: "Per gli amanti dell'arte"
        },
        marker7: {
            title: "Museo minerario",
            description: "Esplora il passato della Renania Settentrionale-Vestfalia (NRW)!"
        },
        marker8: {
            title: "Zoo",
            description: "Divertiti con gli animali!"
        },
        marker9: {
            title: "Parco cittadino",
            description: "Sgranchitevi le gambe e divertitevi"
        },
        marker10: {
            title: "Planetario",
            description: "Vai a guardare le stelle anche durante il giorno"
        },
        marker11: {
            title: "I am Love",
            description: "Delizioso gelato artigianale e molto altro ancora!"
        },
        marker12: {
            title: "Municipio",
            description: "Il lato serio di Bochum"
        }
    },
    fr: {
        title: "Bochum Guide de la Ville",
        subtitle: "Cliquez sur un numéro de marqueur pour explorer les attractions",
        footer: "Scannez le code QR sur votre carte pour revenir ici à tout moment",
        welcomeTitle: "Bienvenue dans le Guide de la Ville !",
        welcomeMessage: "Cliquez sur n'importe quel numéro de marqueur ci-dessus pour découvrir les attractions à cet endroit.",
        backButton: "← Retour à la Carte",
        learnMore: "En savoir plus",
        
        marker1: {
            title: "théâtre",
            description: "spectacles et performances passionnants"
        },
        marker2: {
            title: "Triangle des Bermudes",
            description: "Un centre de divertissement."
        },
        marker3: {
            title: "Forum de musique",
            description: "Concerts d'orchestre et spectacles musicaux"
        },
        marker4: {
            title: "Maison de saucisses",
            description: "La saucisse frite traditionnelle de Bochum. Vous devez absolument la goûter !"
        },
        marker5: {
            title: "école de musique",
            description: "Vous souhaitez essayer un nouvel instrument ? Vous êtes au bon endroit !"
        },
        marker6: {
            title: "Musée d'art",
            description: "Pour les amateurs d'art"
        },
        marker7: {
            title: "Musée minier",
            description: "Découvrez le passé de la Rhénanie-du-Nord-Westphalie (NRW) !"
        },
        marker8: {
            title: "Zoo",
            description: "Amusez-vous avec les animaux !"
        },
        marker9: {
            title: "Parc de la ville",
            description: "Étirez vos jambes et amusez-vous bien"
        },
        marker10: {
            title: "Planétarium",
            description: "Allez observer les étoiles même pendant la journée."
        },
        marker11: {
            title: "I am Love",
            description: "De délicieuses glaces artisanales et bien plus encore !"
        },
        marker12: {
            title: "La mairie",
            description: "Le côté sérieux de Bochum"
        }
    },
    pt: {
        title: "Bochum Guia da Cidade",
        subtitle: "Clique em um número de marcador para explorar as atrações",
        footer: "Escaneie o código QR no seu mapa para voltar aqui a qualquer momento",
        welcomeTitle: "Bem-vindo ao Guia da Cidade!",
        welcomeMessage: "Clique em qualquer número de marcador acima para descobrir as atrações naquele local.",
        backButton: "← Voltar ao Mapa",
        learnMore: "Saiba mais",
        
        marker1: {
            title: "Teatro",
            description: "espetáculos e apresentações emocionantes"
        },
        marker2: {
            title: "Triângulo das Bermudas",
            description: "Um centro de entretenimento."
        },
        marker3: {
            title: "Fórum de música",
            description: "Apresentações de orquestra e espetáculos musicais"
        },
        marker4: {
            title: "Casa de Bratwurst",
            description: "A tradicional salsicha frita de Bochum. Não deixe de experimentar!"
        },
        marker5: {
            title: "Escola de música",
            description: "Quer experimentar um novo instrumento? Este é o lugar certo!"
        },
        marker6: {
            title: "Museu de arte",
            description: "Para os amantes da arte"
        },
        marker7: {
            title: "Museu mineiro",
            description: "Explore o passado da Renânia do Norte-Vestfália (NRW)!"
        },
        marker8: {
            title: "jardim zoológico",
            description: "Divirta-se com os animais!"
        },
        marker9: {
            title: "parque da cidade",
            description: "Estique as pernas e divirta-se"
        },
        marker10: {
            title: "Planetário",
            description: "Vá observar as estrelas também durante o dia"
        },
        marker11: {
            title: "I am Love",
            description: "Deliciosos gelados caseiros e muito mais!"
        },
        marker12: {
            title: "Prefeitura",
            description: "O lado sério de Bochum"
        }
    },
    zh: {
        title: "Bochum城市地图指南",
        subtitle: "点击标记数字探索景点",
        footer: "扫描地图上的二维码随时返回此处",
        welcomeTitle: "欢迎使用城市地图指南！",
        welcomeMessage: "点击上方的任意标记数字，发现该位置的景点。",
        backButton: "← 返回地图",
        learnMore: "了解更多",
        
        marker1: {
            title: "剧院",
            description: "精彩的表演和演出"
        },
        marker2: {
            title: "百幕大三角",
            description: "娱乐中心。"
        },
        marker3: {
            title: "音乐剧场",
            description: "管弦乐团演出与音乐会"
        },
        marker4: {
            title: "香肠屋",
            description: "传统的波鸿炸香肠。你一定要试试！"
        },
        marker5: {
            title: "音乐学校",
            description: "想尝试一种新的乐器吗？这里就是你的理想之选！"
        },
        marker6: {
            title: "艺术博物馆",
            description: "为艺术爱好者而准备"
        },
        marker7: {
            title: "矿业博物馆",
            description: "探索北莱茵-威斯特法伦州（NRW）的历史！"
        },
        marker8: {
            title: "动物园",
            description: "与动物一起狂欢！"
        },
        marker9: {
            title: "市立公园",
            description: "散步，尽情享受乐趣！"
        },
        marker10: {
            title: "天文馆",
            description: "白天也可以看星星"
        },
        marker11: {
            title: "I am Love",
            description: "美味的自制冰淇淋，还有更多！"
        },
        marker12: {
            title: "市政厅",
            description: "波鸿的严肃一面"
        }
    }
};

// Content data for each marker (media files remain the same)
const markerContent = {
    1: {
        title: "Theater",
        description: "Entertaining performances and shows",
        images: ["images/marker1.jpg"],
        audio: null,
        video: null,
        textFile: null,
        externalLink: "https://www.schauspielhausbochum.de/en/"
    },
    2: {
        title: "Bermuda triangle",
        description: "An entertainment center",
        images: ["images/marker2.jpg"],
        audio: null,
        video: null,
        textFile: null,
        externalLink: "https://www.bermuda3eck.de/"
    },
    3: {
        title: "Music Forum",
        description: "Orchestra performances and music shows",
        images: null,
        audio: "audios/marker3.mp3",
        video: null,
        externalLink: "https://www.bochumer-symphoniker.de/"
    },
    4: {
        title: "Sausage house",
        description: "The traditional Bochum fried sausage. You must try it!",
        images: ["images/marker4_1.jpg", "images/marker4_2.jpg"],
        audio: null,
        video: null,
        externalLink: "https://www.bratwursthaus.com/"
    },
    5: {
        title: "Music School",
        description: "Want to try a new instrument? Here is the right place!",
        images: ["images/marker5.jpg"],
        audio: null,
        video: null,
        externalLink: "https://musikschule-bochum.de/"
    },
    6: {
        title: "Art Museum",
        description: "For art lovers",
        images: ["images/marker6.jpg"],
        audio: null,
        video: null,
        externalLink: "https://www.kunstmuseumbochum.de/"
    },
    7: {
        title: "Mining Museum",
        description: "Explore the past of North Rhine Westfalia (NRW)!",
        images: ["images/marker7.jpg"],
        audio: null,
        video: null,
        externalLink: "https://www.bergbaumuseum.de/"
    },
    8: {
        title: "Zoo",
        description: "Have fun with animals!",
        images: ["images/marker8.jpg"],
        audio: null,
        video: null,
        externalLink: "https://www.tierpark-bochum.de/"
    },
    9: {
        title: "City Park",
        description: "Stretch your legs and have fun",
        images: ["images/marker9_1.jpg", "images/marker9_2.jpg"],
        audio: null,
        video: null,
        externalLink: "https://www.bochum-tourismus.de/bochum-entdecken/parks-und-gaerten/stadtpark-mit-bismarckturm.html#c38678"
    },
    10: {
        title: "Planetarium",
        description: "Go and watch the stars also during the day",
        images: ["images/marker10.jpg"],
        audio: null,
        video: null,
        externalLink: "https://planetarium-bochum.de/de_DE/home"
    },
    11: {
        title: "I am Love",
        description: "Delicious homemade ice cream and more!",
        images: ["images/marker11.jpg"],
        audio: null,
        video: null,
        externalLink: null
    },
    12: {
        title: "Town Hall",
        description: "The serious side of Bochum",
        images: null,
        audio: null,
        video: null,
        externalLink: "https://www.bochum.de/"
    }
};

// DOM elements
const contentDisplay = document.getElementById('contentDisplay');
const markerButtons = document.querySelectorAll('.marker-btn');
const languageSelect = document.getElementById('languageSelect');

// Current language (default to English)
let currentLanguage = 'en';

// Event listeners for marker buttons
markerButtons.forEach(button => {
    button.addEventListener('click', () => {
        const markerNumber = button.dataset.marker;
        displayContent(markerNumber);
        
        // Update active state
        markerButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});

// Language switcher event listener
languageSelect.addEventListener('change', (e) => {
    currentLanguage = e.target.value;
    updatePageLanguage();
    
    // If content is currently displayed, refresh it
    const activeButton = document.querySelector('.marker-btn.active');
    if (activeButton) {
        const markerNumber = activeButton.dataset.marker;
        displayContent(markerNumber);
    } else {
        showWelcome();
    }
});

// Function to update page language
function updatePageLanguage() {
    const t = translations[currentLanguage];
    
    // Update header
    document.querySelector('h1').textContent = t.title;
    document.querySelector('header p').textContent = t.subtitle;
    
    // Update footer
    document.querySelector('#footerText').textContent = t.footer;
}

// Function to display content for a specific marker
function displayContent(markerNumber) {
    const content = markerContent[markerNumber];
    const t = translations[currentLanguage];
    if (!content) return;
    
    // Get translated content for this marker
    const markerKey = `marker${markerNumber}`;
    const translatedContent = t[markerKey];
    
    let html = `
        <div class="content-item fade-in">
            <h3>${translatedContent.title}</h3>
            <p>${translatedContent.description}</p>
    `;
    
    // Add images if they exist
    if (content.images && content.images.length > 0) {
        content.images.forEach(image => {
            html += `<img src="${image}" alt="${translatedContent.title}" onerror="this.style.display='none'">`;
        });
    }
    
    // Add audio if it exists
    if (content.audio) {
        html += `<audio controls><source src="${content.audio}" type="audio/mpeg">Your browser does not support the audio element.</audio>`;
    }
    
    // Add video if it exists
    if (content.video) {
        html += `<video controls><source src="${content.video}" type="video/mp4">Your browser does not support the video element.</video>`;
    }
    
    // Add text file if it exists
    if (content.textFile) {
        html += `<div class="text-content">
            <h4>📄 Additional Information</h4>
            <div class="text-file-content" data-text-file="${content.textFile}">
                <div class="loading">Loading text content...</div>
            </div>
        </div>`;
    }
    
    // Add external link if it exists
    if (content.externalLink) {
        html += `<a href="${content.externalLink}" target="_blank" class="external-link">${t.learnMore}</a>`;
    }
    
    // Add back button
    html += `<button class="back-btn" onclick="showWelcome()">${t.backButton}</button>`;
    
    html += '</div>';
    
    contentDisplay.innerHTML = html;
    
    // Load text files if they exist
    if (content.textFile) {
        const textContainer = contentDisplay.querySelector('.text-file-content');
        if (textContainer) {
            loadTextFile(content.textFile, textContainer);
        }
    }
}

// Function to load and display text file content
function loadTextFile(textFilePath, containerElement) {
    fetch(textFilePath)
        .then(response => {
            if (!response.ok) {
                throw new Error('Text file not found');
            }
            return response.text();
        })
        .then(textContent => {
            // Format the text content (preserve line breaks)
            const formattedText = textContent
                .split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0)
                .map(line => `<p>${line}</p>`)
                .join('');
            
            containerElement.innerHTML = formattedText;
        })
        .catch(error => {
            console.error('Error loading text file:', error);
            containerElement.innerHTML = '<p class="text-error">Text content could not be loaded.</p>';
        });
}

// Function to show welcome message
function showWelcome() {
    const t = translations[currentLanguage];
    contentDisplay.innerHTML = `
        <div class="welcome-message fade-in">
            <h2>${t.welcomeTitle}</h2>
            <p>${t.welcomeMessage}</p>
        </div>
    `;
    
    // Remove active state from all buttons
    markerButtons.forEach(btn => btn.classList.remove('active'));
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Set initial language
    updatePageLanguage();
    
    // Add click animation to marker buttons
    markerButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
});
