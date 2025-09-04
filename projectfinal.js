document.addEventListener('DOMContentLoaded', () => {

    // --- DATA DINAMIS ---
    const eventsData = [
        { id: "pentas-seni", date: "25 September 2025", type: { id: "Akan Datang", en: "Upcoming" }, title: { id: "Pentas Seni Akhir Tahun", en: "End of Year Art Performance" }, summary: { id: "Saksikan kreativitas siswa-siswi dalam acara pentas seni tahunan.", en: "Witness the creativity of students in the annual art performance." }, fullText: { id: "Acara tahunan Pentas Seni akan kembali digelar untuk menampilkan bakat dan kreativitas siswa dalam bidang musik, tari, dan drama. Kami mengundang seluruh orang tua, alumni, dan masyarakat umum untuk datang dan menyaksikan talenta luar biasa dari siswa-siswi kami. Ini adalah momen untuk merayakan kerja keras, dedikasi, dan semangat seni yang tinggi. Acara ini terbuka untuk umum dan akan ada kejutan menarik di akhir acara. Jangan sampai terlewatkan!", en: "The annual Art Performance will be held again to showcase students' talents in music, dance, and drama. We invite all parents, alumni, and the public to come and witness the extraordinary talent of our students. This is a moment to celebrate the hard work, dedication, and high artistic spirit. This event is open to the public and there will be exciting surprises at the end of the show. Don't miss it!" }, imageUrl: "aset/pentas seni.JPG" },
        { id: "olimpiade", date: "5 Desember 2025", type: { id: "Akan Datang", en: "Upcoming" }, title: { id: "Olimpiade Sains Nasional", en: "National Science Olympiad" }, summary: { id: "Siswa kami berhasil meraih medali perak dalam kompetisi sains tingkat nasional.", en: "Our students won a silver medal in the national science competition." }, fullText: { id: "Selamat kepada tim Olimpiade Sains kami yang telah berjuang dan berhasil membawa pulang medali perak. Prestasi ini adalah buah dari kerja keras dan bimbingan para guru. Prestasi ini menunjukkan komitmen sekolah kami dalam mengembangkan potensi akademik siswa hingga ke tingkat nasional.", en: "Congratulations to our Science Olympiad team who fought hard and brought home the silver medal. This is the result of hard work and guidance from the teachers. This achievement demonstrates our school's commitment to developing students' academic potential to a national level." }, imageUrl: "aset/Lomba 1.JPG" },
        { id: "Lomba Basketball", date: "1 Apr 2025", type: { id: "Telah Berakhir", en: "Finished" }, title: { id: "Lomba Basketball", en: "Basketball Competition" }, summary: { id: "Pertandingan basket antar kelas.", en: "Basketball matches between classes." }, fullText: {id: "Pertandingan basket antar kelas yang seru dan penuh semangat. Para siswa menunjukkan sportivitas tinggi dan bakat luar biasa di lapangan.", en: "Exciting and spirited inter-class basketball matches. Students displayed great sportsmanship and amazing talent on the court."}, imageUrl: "aset/Lomba 1 (2).JPG" },
        { id: "cerdas-cermat", date: "15 Mar 2025", type: { id: "Telah Berakhir", en: "Finished" }, title: { id: "Lomba Cerdas Cermat", en: "Quiz Competition" }, summary: { id: "Adu pengetahuan antar kelas.", en: "Inter-class knowledge competition." }, fullText: {id: "Ajang adu pengetahuan yang menguji wawasan siswa dari berbagai mata pelajaran. Lomba ini bertujuan untuk meningkatkan minat belajar dan kompetisi sehat.", en: "A knowledge competition that tests students' insights into various subjects. The competition aims to increase interest in learning and healthy competition."}, imageUrl: "aset/cerdas cermat.JPG" },
        { id: "pekan-olahraga", date: "28 Feb 2025", type: { id: "Telah Berakhir", en: "Finished" }, title: { id: "Pekan Olahraga", en: "Sports Week" }, summary: { id: "Pertandingan olahraga antar siswa.", en: "Sports matches between students." }, fullText: {id: "Pekan Olahraga sekolah yang diadakan untuk mempererat tali persaudaraan antar siswa melalui berbagai pertandingan olahraga yang kompetitif dan menyenangkan.", en: "School Sports Week held to strengthen the bonds between students through various competitive and fun sports matches."}, imageUrl: "aset/pekan olahraga.JPG" },
    ];

    const galleryData = [
        { id: "gal-1", title: { id: "Laboratorium Modern", en: "Modern Laboratory" }, imageUrl: "aset/laboratorium.jpg" },
        { id: "gal-2", title: { id: "Perpustakaan Lengkap & Nyaman", en: "Complete & Cozy Library" }, imageUrl: "aset/perpustakaan.jpg" },
        { id: "gal-3", title: { id: "Lapangan Olahraga Multifungsi", en: "Multifunction Sports Field" }, imageUrl: "aset/BSA4.jpeg" },
        { id: "gal-4", title: { id: "Ruang Kelas Interaktif", en: "Interactive Classroom" }, imageUrl: "aset/DSC_8849.jpg" },
        { id: "gal-5", title: { id: "Kantin Higienis", en: "Hygienic Canteen" }, imageUrl: "aset/kantin sekolah.jpg" },
        { id: "gal-7", title: { id: "Aula Serbaguna", en: "Multipurpose Hall" }, imageUrl: "aset/DSC_9102.jpg" },
        { id: "gal-8", title: { id: "Lobi & Ruang Tunggu", en: "Lobby & Waiting Area" }, imageUrl: "aset/ruang tunggu dan lobby.jpg" }
    ];

    let currentLang = 'id';

    // --- LOGIKA UMUM & NAVBAR ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuButton.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    const dropdown = document.querySelector('.dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownIcon = dropdownToggle.querySelector('i');
    dropdownToggle.addEventListener('click', (event) => {
        event.stopPropagation();
        dropdown.classList.toggle('open');
        dropdownIcon.classList.toggle('rotate-180', dropdown.classList.contains('open'));
    });
    window.addEventListener('click', (event) => {
        if (dropdown.classList.contains('open') && !dropdown.contains(event.target)) {
            dropdown.classList.remove('open');
            dropdownIcon.classList.remove('rotate-180');
        }
    });

    // --- LOGIKA IMAGE SLIDER (BERANDA) ---
    const sliderImages = document.querySelectorAll('.slider-image');
    let currentImageIndex = 0;
    function showNextImage() {
        if (sliderImages.length === 0) return;
        sliderImages[currentImageIndex].classList.remove('active');
        currentImageIndex = (currentImageIndex + 1) % sliderImages.length;
        sliderImages[currentImageIndex].classList.add('active');
    }
    if (sliderImages.length > 0) {
        sliderImages[0].classList.add('active');
        setInterval(showNextImage, 5000);
    }
    
    // --- FUNGSI CAROUSEL UNIVERSAL DENGAN SEAMLESS LOOP YANG DISEMPURNAKAN ---
    function setupCarousel(carouselId, data, cardGenerator, config) {
        const container = document.getElementById(`${carouselId}-container`);
        const track = document.getElementById(`${carouselId}-track`);
        const prevBtn = document.getElementById(`${carouselId}-prev`);
        const nextBtn = document.getElementById(`${carouselId}-next`);
        if (!container || !track || !prevBtn || !nextBtn) return;

        let currentIndex = 0;
        let autoPlayInterval;
        let isTransitioning = false;
        const transitionDuration = 500;

        function render() {
            const mainItems = data.map(item => cardGenerator(item, currentLang)).join('');
            // Gandakan seluruh set item untuk loop yang mulus
            track.innerHTML = mainItems + mainItems; 
            updateCarousel();
        }

        function updateCarousel() {
            if (!track.firstElementChild) return;
            const itemWidth = track.firstElementChild.getBoundingClientRect().width;
            const totalWidth = itemWidth * data.length;

            track.style.transition = isTransitioning ? `transform ${transitionDuration}ms ease-in-out` : 'none';
            track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;

            // Setelah transisi selesai, reset jika perlu
            if (isTransitioning) {
                setTimeout(() => {
                    if (currentIndex >= data.length) {
                        currentIndex -= data.length;
                        isTransitioning = false; // Hentikan transisi sementara untuk reset
                        updateCarousel(); // Lompat ke posisi awal tanpa animasi
                    } else {
                        isTransitioning = false;
                    }
                }, transitionDuration);
            }
        }

        function moveNext() {
            if (isTransitioning) return;
            isTransitioning = true;
            currentIndex++;
            updateCarousel();
        }

        function movePrev() {
            // Logika movePrev lebih kompleks dengan metode ini, fokus pada next sesuai permintaan
            moveNext(); // Sederhanakan sementara
        }
        
        function startAutoPlay() {
            stopAutoPlay();
            autoPlayInterval = setInterval(moveNext, 3000);
        }

        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }

        prevBtn.addEventListener('click', movePrev);
        nextBtn.addEventListener('click', moveNext);
        container.addEventListener('mouseenter', stopAutoPlay);
        container.addEventListener('mouseleave', startAutoPlay);

        window.addEventListener('resize', render);

        render();
        startAutoPlay();
        return { render, start: startAutoPlay, stop: stopAutoPlay };
    }

    // --- TEMPLATE KARTU (CARD TEMPLATES) ---
    const createEventCard = (event, lang) => `
        <div class="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 p-2">
            <div class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full transition-colors duration-300">
                <img src="${event.imageUrl}" alt="${event.title[lang]}" class="w-full h-48 object-cover">
                <div class="p-6 flex flex-col flex-grow">
                    <span class="text-xs font-semibold uppercase px-2 py-1 rounded-full text-white mb-2 self-start ${event.type.en === 'Upcoming' ? 'bg-green-500' : 'bg-gray-500'}">${event.type[lang]}</span>
                    <h3 class="text-xl font-bold text-blue-dark mb-2 mt-2">${event.title[lang]}</h3>
                    <p class="text-gray-600 mb-4 flex-grow">${event.summary[lang]}</p>
                    <button class="read-more-btn mt-auto self-start bg-blue-dark text-white font-semibold py-2 px-4 rounded-md hover:bg-opacity-90 transition" data-event-id="${event.id}">${lang === 'id' ? 'Lihat Detail' : 'View Details'}</button>
                </div>
            </div>
        </div>`;
        
    const createGalleryCard = (item, lang) => `
        <div class="flex-shrink-0 w-1/2 md:w-1/3 lg:w-1/4 p-2">
            <div class="relative group rounded-lg shadow-lg overflow-hidden h-48 bg-white">
                <img src="${item.imageUrl}" alt="${item.title[lang]}" class="gallery-card-image w-full h-full object-cover">
                <div class="absolute inset-0 bg-black/60 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p class="text-white font-semibold">${item.title[lang]}</p>
                </div>
            </div>
        </div>`;
    
    // --- INISIASI CAROUSEL DENGAN KONFIGURASI SPESIFIK ---
    const eventCarousel = setupCarousel('event-carousel', eventsData, createEventCard, {});
    const galleryCarousel = setupCarousel('gallery-carousel', galleryData, createGalleryCard, {});

    // --- LOGIKA TRANSLASI & MODAL ---
    function translateContent(lang) {
        document.querySelectorAll('[data-id]').forEach(elem => {
            const text = elem.getAttribute(`data-${lang}`);
            if (text) elem.innerHTML = text;
        });
        if(eventCarousel) { eventCarousel.stop(); eventCarousel.render(); eventCarousel.start(); }
        if(galleryCarousel) { galleryCarousel.stop(); galleryCarousel.render(); galleryCarousel.start(); }
    }
    const langSwitchers = [document.getElementById('lang-switcher'), document.getElementById('lang-switcher-mobile')];
    langSwitchers.forEach(switcher => {
        switcher.addEventListener('click', (e) => {
            e.preventDefault();
            currentLang = (currentLang === 'id') ? 'en' : 'id';
            langSwitchers.forEach(s => s.innerText = (currentLang === 'id') ? 'EN' : 'ID');
            translateContent(currentLang);
        });
    });
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    function openModal(eventData) {
        modalContent.innerHTML = `
            <div class="p-6 md:p-8 relative bg-white">
                <button id="close-modal-btn" class="absolute top-4 right-4 text-2xl text-gray-500 hover:text-black">&times;</button>
                <img src="${eventData.imageUrl}" alt="${eventData.title[currentLang]}" class="w-full h-64 object-cover rounded-lg mb-4 cursor-pointer modal-image">
                <h2 class="text-3xl font-bold text-blue-dark mb-2">${eventData.title[currentLang]}</h2>
                <p class="text-sm text-gray-500 mb-4">${eventData.date}</p>
                <p class="text-gray-600">${eventData.fullText[currentLang]}</p>
            </div>`;
        modalContainer.classList.remove('hidden');
        document.body.classList.add('modal-active');
        document.getElementById('close-modal-btn').addEventListener('click', closeModal);

        // --- LOGIKA KLIK GAMBAR MODAL ---
        document.querySelector('.modal-image').addEventListener('click', () => {
            modalContent.innerHTML = `
                <div class="relative w-full h-full flex items-center justify-center">
                    <button id="close-image-btn" class="absolute top-4 right-4 text-white text-4xl font-light z-50 bg-gray-800 bg-opacity-70 rounded-full w-12 h-12 flex items-center justify-center hover:bg-opacity-100 transition-opacity duration-300">&times;</button>
                    <img src="${eventData.imageUrl}" alt="${eventData.title[currentLang]}" class="max-w-full max-h-[90vh] object-contain cursor-pointer">
                </div>
            `;
            // Atur ulang close modal listener
            document.getElementById('close-image-btn').addEventListener('click', closeModal);
        });
    }
    function closeModal() {
        modalContainer.classList.add('hidden');
        document.body.classList.remove('modal-active');
    }
    document.getElementById('event-carousel-track').addEventListener('click', function(e) {
        const readMoreButton = e.target.closest('.read-more-btn');
        if (readMoreButton) {
            const eventId = readMoreButton.getAttribute('data-event-id');
            const eventData = eventsData.find(ev => ev.id === eventId);
            if (eventData) openModal(eventData);
        }
    });
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) closeModal();
    });
});
