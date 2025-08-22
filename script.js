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
            title: "Historic Downtown Square",
            description: "The heart of our city, featuring beautiful architecture and a vibrant atmosphere."
        },
        marker2: {
            title: "Riverside Park",
            description: "A peaceful green space perfect for picnics and relaxation by the river."
        },
        marker3: {
            title: "Art Museum",
            description: "Contemporary and classical art exhibitions in a stunning modern building."
        },
        marker4: {
            title: "Local Market",
            description: "Fresh produce, artisanal crafts, and local delicacies every weekend."
        },
        marker5: {
            title: "Historic Church",
            description: "A beautiful 19th-century church with stunning stained glass windows."
        },
        marker6: {
            title: "Science Center",
            description: "Interactive exhibits and planetarium shows for all ages."
        },
        marker7: {
            title: "Botanical Gardens",
            description: "Lush gardens with rare plants and peaceful walking paths."
        },
        marker8: {
            title: "Music Hall",
            description: "Historic venue hosting concerts, plays, and cultural events."
        },
        marker9: {
            title: "Local Brewery",
            description: "Craft beer tasting with tours of the brewing process."
        },
        marker10: {
            title: "Hiking Trail",
            description: "Scenic mountain trails with breathtaking city views."
        },
        marker11: {
            title: "Children's Museum",
            description: "Hands-on learning experiences designed for young minds."
        },
        marker12: {
            title: "Sunset Point",
            description: "The perfect spot to watch the sunset over the city skyline."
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
            title: "Historischer Marktplatz",
            description: "Das Herz unserer Stadt mit schöner Architektur und einer lebendigen Atmosphäre."
        },
        marker2: {
            title: "Flusspark",
            description: "Ein friedlicher grüner Raum, perfekt für Picknicks und Entspannung am Fluss."
        },
        marker3: {
            title: "Kunstmuseum",
            description: "Zeitgenössische und klassische Kunstausstellungen in einem beeindruckenden modernen Gebäude."
        },
        marker4: {
            title: "Lokaler Markt",
            description: "Frisches Obst, handgefertigte Waren und lokale Delikatessen jedes Wochenende."
        },
        marker5: {
            title: "Historische Kirche",
            description: "Eine wunderschöne Kirche aus dem 19. Jahrhundert mit beeindruckenden Buntglasfenstern."
        },
        marker6: {
            title: "Wissenschaftszentrum",
            description: "Interaktive Ausstellungen und Planetarium-Shows für alle Altersgruppen."
        },
        marker7: {
            title: "Botanischer Garten",
            description: "Üppige Gärten mit seltenen Pflanzen und friedlichen Wanderwegen."
        },
        marker8: {
            title: "Konzerthaus",
            description: "Historische Veranstaltungsstätte für Konzerte, Theater und kulturelle Veranstaltungen."
        },
        marker9: {
            title: "Lokale Brauerei",
            description: "Craft-Bier-Verkostung mit Führungen durch den Brauprozess."
        },
        marker10: {
            title: "Wanderweg",
            description: "Malerische Bergpfade mit atemberaubendem Blick auf die Stadt."
        },
        marker11: {
            title: "Kindermuseum",
            description: "Hands-on-Lernerfahrungen, die für junge Köpfe konzipiert sind."
        },
        marker12: {
            title: "Sonnenuntergangspunkt",
            description: "Der perfekte Ort, um den Sonnenuntergang über der Stadtsilhouette zu beobachten."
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
            title: "Piazza del Centro Storico",
            description: "Il cuore della nostra città, con una bellissima architettura e un'atmosfera vibrante."
        },
        marker2: {
            title: "Parco Fluviale",
            description: "Uno spazio verde tranquillo perfetto per picnic e relax lungo il fiume."
        },
        marker3: {
            title: "Museo d'Arte",
            description: "Mostre d'arte contemporanea e classica in un edificio moderno mozzafiato."
        },
        marker4: {
            title: "Mercato Locale",
            description: "Prodotti freschi, artigianato e prelibatezze locali ogni fine settimana."
        },
        marker5: {
            title: "Chiesa Storica",
            description: "Una bellissima chiesa del XIX secolo con vetrate colorate mozzafiato."
        },
        marker6: {
            title: "Centro Scientifico",
            description: "Mostre interattive e spettacoli al planetario per tutte le età."
        },
        marker7: {
            title: "Giardini Botanici",
            description: "Giardini lussureggianti con piante rare e sentieri tranquilli."
        },
        marker8: {
            title: "Sala da Concerto",
            description: "Sede storica per concerti, spettacoli teatrali ed eventi culturali."
        },
        marker9: {
            title: "Birreria Locale",
            description: "Degustazione di birra artigianale con tour del processo di produzione."
        },
        marker10: {
            title: "Sentiero Escursionistico",
            description: "Sentieri di montagna panoramici con vista mozzafiato sulla città."
        },
        marker11: {
            title: "Museo dei Bambini",
            description: "Esperienze di apprendimento pratico progettate per le giovani menti."
        },
        marker12: {
            title: "Punto del Tramonto",
            description: "Il posto perfetto per guardare il tramonto sul profilo della città."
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
            title: "Place du Centre Historique",
            description: "Le cœur de notre ville, avec une belle architecture et une atmosphère vibrante."
        },
        marker2: {
            title: "Parc Fluvial",
            description: "Un espace vert paisible parfait pour les pique-niques et la détente au bord de la rivière."
        },
        marker3: {
            title: "Musée d'Art",
            description: "Expositions d'art contemporain et classique dans un bâtiment moderne époustouflant."
        },
        marker4: {
            title: "Marché Local",
            description: "Produits frais, artisanat et délicatesses locales tous les week-ends."
        },
        marker5: {
            title: "Église Historique",
            description: "Une belle église du XIXe siècle avec des vitraux époustouflants."
        },
        marker6: {
            title: "Centre des Sciences",
            description: "Expositions interactives et spectacles de planétarium pour tous âges."
        },
        marker7: {
            title: "Jardins Botaniques",
            description: "Jardins luxuriants avec des plantes rares et des sentiers paisibles."
        },
        marker8: {
            title: "Salle de Concert",
            description: "Lieu historique pour les concerts, pièces de théâtre et événements culturels."
        },
        marker9: {
            title: "Brasserie Locale",
            description: "Dégustation de bière artisanale avec visites du processus de brassage."
        },
        marker10: {
            title: "Sentier de Randonnée",
            description: "Sentiers de montagne panoramiques avec vue imprenable sur la ville."
        },
        marker11: {
            title: "Musée des Enfants",
            description: "Expériences d'apprentissage pratiques conçues pour les jeunes esprits."
        },
        marker12: {
            title: "Point de Coucher de Soleil",
            description: "L'endroit parfait pour regarder le coucher du soleil sur la ligne d'horizon de la ville."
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
            title: "Praça do Centro Histórico",
            description: "O coração da nossa cidade, com bela arquitetura e uma atmosfera vibrante."
        },
        marker2: {
            title: "Parque Fluvial",
            description: "Um espaço verde tranquilo perfeito para piqueniques e relaxamento junto ao rio."
        },
        marker3: {
            title: "Museu de Arte",
            description: "Exposições de arte contemporânea e clássica em um edifício moderno deslumbrante."
        },
        marker4: {
            title: "Mercado Local",
            description: "Produtos frescos, artesanato e iguarias locais todos os fins de semana."
        },
        marker5: {
            title: "Igreja Histórica",
            description: "Uma bela igreja do século XIX com vitrais deslumbrantes."
        },
        marker6: {
            title: "Centro de Ciências",
            description: "Exposições interativas e shows do planetário para todas as idades."
        },
        marker7: {
            title: "Jardins Botânicos",
            description: "Jardins exuberantes com plantas raras e trilhas pacíficas."
        },
        marker8: {
            title: "Sala de Concertos",
            description: "Local histórico para concertos, peças de teatro e eventos culturais."
        },
        marker9: {
            title: "Cervejaria Local",
            description: "Degustação de cerveja artesanal com tours do processo de fabricação."
        },
        marker10: {
            title: "Trilha de Caminhada",
            description: "Trilhas de montanha panorâmicas com vista deslumbrante da cidade."
        },
        marker11: {
            title: "Museu das Crianças",
            description: "Experiências de aprendizado prático projetadas para mentes jovens."
        },
        marker12: {
            title: "Ponto do Pôr do Sol",
            description: "O lugar perfeito para assistir ao pôr do sol sobre o horizonte da cidade."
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
            title: "历史市中心广场",
            description: "我们城市的心脏，拥有美丽的建筑和充满活力的氛围。"
        },
        marker2: {
            title: "河滨公园",
            description: "一个宁静的绿色空间，非常适合野餐和河边放松。"
        },
        marker3: {
            title: "艺术博物馆",
            description: "在令人惊叹的现代建筑中展示当代和古典艺术展览。"
        },
        marker4: {
            title: "当地市场",
            description: "每个周末都有新鲜农产品、手工工艺品和当地美食。"
        },
        marker5: {
            title: "历史教堂",
            description: "一座美丽的19世纪教堂，拥有令人惊叹的彩色玻璃窗。"
        },
        marker6: {
            title: "科学中心",
            description: "适合所有年龄段的互动展览和天文馆表演。"
        },
        marker7: {
            title: "植物园",
            description: "郁郁葱葱的花园，拥有稀有植物和宁静的步行小径。"
        },
        marker8: {
            title: "音乐厅",
            description: "举办音乐会、戏剧和文化活动的历史场所。"
        },
        marker9: {
            title: "当地啤酒厂",
            description: "精酿啤酒品尝，提供酿造过程参观。"
        },
        marker10: {
            title: "徒步小径",
            description: "风景优美的山间小径，可俯瞰城市美景。"
        },
        marker11: {
            title: "儿童博物馆",
            description: "专为年轻思维设计的实践学习体验。"
        },
        marker12: {
            title: "日落观景点",
            description: "观赏城市天际线日落的完美地点。"
        }
    }
};

// Content data for each marker (media files remain the same)
const markerContent = {
    1: {
        title: "Historic Downtown Square",
        description: "The heart of our city, featuring beautiful architecture and a vibrant atmosphere.",
        images: ["images/marker1-1.png", "images/marker1-2.png"],
        audio: null,
        video: null,
        textFile: "texts/marker1-history.txt",
        externalLink: "https://www.bochum.de/Startseite"
    },
    2: {
        title: "Riverside Park",
        description: "A peaceful green space perfect for picnics and relaxation by the river.",
        images: null,
        audio: "audios/marker2.mp3",
        video: null,
        textFile: "texts/marker2-park-info.txt",
        externalLink: null
    },
    3: {
        title: "Art Museum",
        description: "Contemporary and classical art exhibitions in a stunning modern building.",
        images: null,
        audio: null,
        video: "videos/marker3.mp4",
        externalLink: "https://example.com/art-museum"
    },
    4: {
        title: "Local Market",
        description: "Fresh produce, artisanal crafts, and local delicacies every weekend.",
        images: null,
        audio: null,
        video: null,
        externalLink: "https://www.bochum.de/Ordnungs--und-Veterinaeramt/Dienstleistungen-und-Infos/Wochenmaerkte"
    },
    5: {
        title: "Historic Church",
        description: "A beautiful 19th-century church with stunning stained glass windows.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    6: {
        title: "Science Center",
        description: "Interactive exhibits and planetarium shows for all ages.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    7: {
        title: "Botanical Gardens",
        description: "Lush gardens with rare plants and peaceful walking paths.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    8: {
        title: "Music Hall",
        description: "Historic venue hosting concerts, plays, and cultural events.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    9: {
        title: "Local Brewery",
        description: "Craft beer tasting with tours of the brewing process.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    10: {
        title: "Hiking Trail",
        description: "Scenic mountain trails with breathtaking city views.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    11: {
        title: "Children's Museum",
        description: "Hands-on learning experiences designed for young minds.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
    },
    12: {
        title: "Sunset Point",
        description: "The perfect spot to watch the sunset over the city skyline.",
        images: null,
        audio: null,
        video: null,
        externalLink: null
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
