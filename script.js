document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // keep dark for glassmorphism
            if(window.scrollY === 0) navbar.classList.remove('scrolled')
        }
    });

    // Mock Anime Data
    const animeData = [
        {
            title: "Demon Slayer: Kimetsu",
            genre: "Action • Fantasy",
            episodes: "26 Eps",
            rating: "4.9",
            gradientClass: "grad-1",
            desc: "A young man searches for a cure for his sister who has been turned into a demon after his family is slaughtered by demons."
        },
        {
            title: "Jujutsu Kaisen",
            genre: "Action • Supernatural",
            episodes: "24 Eps",
            rating: "4.8",
            gradientClass: "grad-2",
            desc: "A boy swallows a cursed talisman - the finger of a demon - and becomes cursed himself. He enters a shaman's school to be able to locate the demon's other body parts and thus exorcise himself."
        },
        {
            title: "Spy x Family",
            genre: "Comedy • Action",
            episodes: "25 Eps",
            rating: "4.9",
            gradientClass: "grad-3",
            desc: "A spy on an undercover mission gets married and adopts a child as part of his cover. His wife and daughter have secrets of their own, and all three must strive to keep together."
        },
        {
            title: "Chainsaw Man",
            genre: "Action • Horror",
            episodes: "12 Eps",
            rating: "4.7",
            gradientClass: "grad-4",
            desc: "Following a betrayal, a young man left for the dead is reborn as a powerful devil-human hybrid after merging with his pet devil and is soon enlisted into an organization dedicated to hunting devils."
        },
        {
            title: "Attack on Titan",
            genre: "Action • Drama",
            episodes: "87 Eps",
            rating: "4.9",
            gradientClass: "grad-5",
            desc: "After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction."
        },
        {
            title: "My Hero Academia",
            genre: "Action • Superhero",
            episodes: "138 Eps",
            rating: "4.6",
            gradientClass: "grad-1",
            desc: "A superhero-loving boy without any powers is determined to enroll in a prestigious hero academy and learn what it really means to be a hero."
        }
    ];

    const trendingGrid = document.getElementById('trending-grid');

    // Populate Trending Grid
    animeData.forEach(anime => {
        const cardCard = document.createElement('div');
        cardCard.className = 'anime-card';
        
        cardCard.innerHTML = `
            <div class="card-image ${anime.gradientClass}">
                <div class="card-rating">
                    <i class="fa-solid fa-star"></i> ${anime.rating}
                </div>
            </div>
            <div class="card-content">
                <h3 class="card-title">${anime.title}</h3>
                <div class="card-meta">
                    <span>${anime.genre}</span>
                    <span>${anime.episodes}</span>
                </div>
            </div>
            <div class="card-details">
                <h3 class="card-title" style="margin-bottom: 0.5rem; font-size: 1.25rem;">${anime.title}</h3>
                <div class="card-meta" style="margin-bottom: 1rem;">
                    <span><i class="fa-solid fa-star" style="color: #fbbf24;"></i> ${anime.rating}</span>
                </div>
                <p class="details-desc">${anime.desc}</p>
                <button class="details-btn"><i class="fa-solid fa-play"></i> Watch Episode 1</button>
            </div>
        `;
        
        trendingGrid.appendChild(cardCard);
    });

    // Horizontal Scroll Buttons
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');
    const container = document.querySelector('.grid-container');

    scrollLeftBtn.addEventListener('click', () => {
        container.scrollBy({ left: -300, behavior: 'smooth' });
    });

    scrollRightBtn.addEventListener('click', () => {
        container.scrollBy({ left: 300, behavior: 'smooth' });
    });

    // Add mouse wheel scrolling to grid
    container.addEventListener('wheel', (e) => {
        if(e.deltaY !== 0) {
            e.preventDefault();
            container.scrollLeft += e.deltaY;
        }
    });

    // Initialize initial state
    if (window.scrollY > 0) {
        navbar.classList.add('scrolled');
    }
});
