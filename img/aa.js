
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        harvard: '#A51C30', // Harvard Crimson
                        facebook: '#1877F2', // Facebook Blue
                        dark: '#1e1e1e',
                        light: '#f9f9f9'
                    },
                    fontFamily: {
                        sans: ['"Kantumruy Pro"', 'sans-serif'],
                        serif: ['"Merriweather"', '"Kantumruy Pro"', 'serif'],
                    }
                }
            }
        }
     
        // --- DATA SECTION ---
        // UPDATED: Added 'location' field to all universities. (បានបន្ថែមទីតាំងទៅគ្រប់សាកលវិទ្យាល័យ)
        const universities = [
            // --- NEW UNIVERSITY ADDED --- (បានបន្ថែមសាកលវិទ្យាល័យថ្មី)
            { id: 11, nameKH: "សាកលវិទ្យាល័យជាតិ ជា ស៊ីម កំចាយមារ", nameEN: "National University of CheaSim KamChaymear (NUCiK)", link: "https://web.facebook.com/NationalUniversityofCheasimkamchaymear", website: "https://nuck.edu.kh", skillsEN: "Agriculture, Management, Education, Rural Development", skillsKH: "កសិកម្ម, គ្រប់គ្រង, អប់រំ, អភិវឌ្ឍន៍ជនបទ", category: "Agriculture", img: "nuck.png", limit: "100 Students", scholarship: "Regional Government Stipends Available", location: "Prey Veng" },
            { id: 1, nameKH: "សាកលវិទ្យាល័យវិទ្យាសាស្ត្រសុខាភិបាល", nameEN: "University of Health Sciences", link: "https://www.facebook.com/uhs.edu.kh", website: "https://www.uhs.edu.kh", skillsEN: "Health, Medicine, Pharmacy, Dentistry", skillsKH: "សុខាភិបាល, វេជ្ជសាស្ត្រ, ឱសថសាស្ត្រ, ទន្តសាស្ត្រ", category: "Health", img: "hus.jpg", limit: "50 Students", scholarship: "100% for Grade A, 50% for Grade B", location: "Phnom Penh" },
            { id: 2, nameKH: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ", nameEN: "Royal University of Phnom Penh (RUPP)", link: "https://web.facebook.com/rupp.edu.kh", website: "http://www.rupp.edu.kh", skillsEN: "Science, Social Science, Languages, IT", skillsKH: "វិទ្យាសាស្ត្រ, សង្គមសាស្ត្រ, ភាសា, ព័ត៌មានវិទ្យា", category: "Engineering", img: "rupp.png", limit: "150 Students", scholarship: "Priority for Poor Students (100%)", location: "Phnom Penh" },
            { id: 3, nameKH: "វិទ្យាស្ថានបច្ចេកវិទ្យាកម្ពុជា", nameEN: "Institute of Technology of Cambodia (ITC)", link: "https://web.facebook.com/itckh", website: "https://itc.edu.kh", skillsEN: "Engineering, Technology, Civil, Electrical", skillsKH: "វិស្វកម្ម, បច្ចេកវិទ្យា, សំណង់ស៊ីវិល, អគ្គិសនី", category: "Engineering", img: "itc.png", limit: "100 Students", scholarship: "Exam based: Top 50 get 100%", location: "Phnom Penh" },
            { id: 4, nameKH: "សាកលវិទ្យាល័យភូមិន្ទកសិកម្ម", nameEN: "Royal University of Agriculture (RUA)", link: "https://web.facebook.com/RUAOffial", website: "http://www.rua.edu.kh", skillsEN: "Agriculture, Rural Development, Food Science", skillsKH: "កសិកម្ម, អភិវឌ្ឍន៍ជនបទ, វិទ្យាសាស្ត្រចំណីអាហារ", category: "Agriculture", img: "rua.jpg", limit: "80 Students", scholarship: "Ministry Scholarship Available", location: "Phnom Penh" },
            { id: 5, nameKH: "សាកលវិទ្យាល័យពុទ្ធិសាស្ត្រ", nameEN: "University of Puthisastra", link: "https://web.facebook.com/UniversityofPuthisastra", website: "https://www.puthisastra.edu.kh", skillsEN: "Health, Dentistry, Business, IT", skillsKH: "សុខាភិបាល, ទន្តសាស្ត្រ, ធុរកិច្ច, ព័ត៌មានវិទ្យា", category: "Health", img: "up.png", limit: "30 Students", scholarship: "Talent Scholarship up to 75%", location: "Phnom Penh" },
            { id: 6, nameKH: "សាកលវិទ្យាល័យអន្តរជាតិ", nameEN: "International University (IU)", link: "https://web.facebook.com/iuinternationaluniversity", website: "https://www.iu.edu.kh", skillsEN: "Health, Medicine, Nursing", skillsKH: "សុខាភិបាល, វេជ្ជសាស្ត្រ, ថែទាំវេជ្ជសាស្ត្រ", category: "Health", img: "ui.png", limit: "40 Students", scholarship: "Internal Exam Required", location: "Phnom Penh" },
            { id: 7, nameKH: "សាកលវិទ្យាល័យជាតិគ្រប់គ្រង", nameEN: "National University of Management (NUM)", link: "https://www.facebook.com/num.edu.kh", website: "https://num.edu.kh", skillsEN: "Management, Business, Economics, Tourism", skillsKH: "គ្រប់គ្រង, ធុរកិច្ច, សេដ្ឋកិច្ច, ទេសចរណ៍", category: "Business", img: "num.png", limit: "200 Students", scholarship: "Academic Excellence Awards", location: "Phnom Penh" },
            { id: 8, nameKH: "វិទ្យាស្ថានពហុបច្ចេកទេសកម្ពុជា", nameEN: "National Polytechnic Institute of Cambodia (NPIC)", link: "https://www.facebook.com/npic.edu.kh", website: "https://npic.edu.kh", skillsEN: "Technical, Engineering, Electronics, Mechanics", skillsKH: "បច្ចេកទេស, វិស្វកម្ម, អេឡិចត្រូនិក, មេកានិច", category: "Engineering", img: "npic.png", limit: "100 Students", scholarship: "TVET Government Support", location: "Phnom Penh" },
            { id: 9, nameKH: "សាកលវិទ្យាល័យភូមិន្ទនីតិសាស្ត្រ...", nameEN: "Royal University of Law and Economics (RULE)", link: "https://www.facebook.com/rule.edu.kh", website: "https://rule.edu.kh", skillsEN: "Law, Economics, Public Admin", skillsKH: "នីតិសាស្ត្រ, សេដ្ឋកិច្ច, រដ្ឋបាលសាធារណៈ", category: "Law", img: "rule.png", limit: "120 Students", scholarship: "French Cooperation Scholarship", location: "Phnom Penh" },
            { id: 10, nameKH: "សាកលវិទ្យាល័យ ន័រតុន", nameEN: "Norton University", link: "https://www.facebook.com/nortonuniversitycambodia", website: "https://norton-u.com", skillsEN: "Architecture, Engineering, IT, English", skillsKH: "ស្ថាបត្យកម្ម, វិស្វកម្ម, ព័ត៌មានវិទ្យា, អង់គ្លេស", category: "Engineering", img: "nt.png", limit: "60 Students", scholarship: "Early Bird Registration 30%", location: "Phnom Penh" },
            
        ];

        const translations = {
            en: {
                brandName: "UniFinder KH",
                heroTitle: "Find Your Dream University",
                heroSubtitle: "Discover the best academic institutions in Cambodia based on your skills and passion.",
                searchBtn: "Search",
                takeQuiz: "Take the Personality Quiz",
                filterTitle: "Filter By",
                locationLabel: "Location",
                allLocations: "All Locations",
                phnomPenh: "Phnom Penh",
                preyVeng: "Prey Veng", // NEW (ថ្មី)
                nearMe: "📍 Near Me (Simulated)",
                majorLabel: "Major/Field",
                allMajors: "All Majors",
                noResults: "No universities found matching your criteria.",
                about: "About",
                skills: "Core Skills",
                location: "Location",
                viewMap: "View on Map",
                scholarships: "Scholarships",
                visitWebsite: "Visit Website",
                fbPage: "Facebook Page",
                quizTitle: "Personality & Major Assessment",
                close: "Close",
                progress: "Progress",
                yes: "Yes / Like",
                no: "No / Dislike",
                back: "Back",
                resultTitle: "Quiz Result",
                resultDesc: "Based on your answers, here are the top universities for you:",
                restart: "Restart Quiz"
            },
            kh: {
                brandName: "យូនីហ្វាញដឺ កម្ពុជា",
                heroTitle: "ស្វែងរកសាកលវិទ្យាល័យក្នុងក្តីស្រមៃ",
                heroSubtitle: "ស្វែងរកគ្រឹះស្ថានសិក្សាល្អបំផុតនៅកម្ពុជាដោយផ្អែកលើជំនាញ និងចំណង់ចំណូលចិត្តរបស់អ្នក។",
                searchBtn: "ស្វែងរក",
                takeQuiz: "ធ្វើតេស្តបុគ្គលិកលក្ខណៈ",
                filterTitle: "ជម្រើសស្វែងរក",
                locationLabel: "ទីតាំង",
                allLocations: "គ្រប់ទីតាំង",
                phnomPenh: "ភ្នំពេញ",
                preyVeng: "ព្រៃវែង", // NEW (ថ្មី)
                nearMe: "📍 នៅជិតខ្ញុំ (សាកល្បង)",
                majorLabel: "ជំនាញ/ផ្នែក",
                allMajors: "គ្រប់ជំនាញ",
                noResults: "មិនមានសាកលវិទ្យាល័យដែលត្រូវនឹងការស្វែងរកទេ។",
                about: "អំពីសាលា",
                skills: "ជំនាញស្នូល",
                location: "ទីតាំង",
                viewMap: "មើលផែនទី",
                scholarships: "អាហារូបករណ៍",
                visitWebsite: "ចូលទៅកាន់គេហទំព័រ",
                fbPage: "ផេកហ្វេសប៊ុក",
                quizTitle: "តេស្តវាយតម្លៃបុគ្គលិកលក្ខណៈ និងជំនាញ",
                close: "បិទ",
                progress: "ដំណើរការ",
                yes: "បាទ/ចាស ឬ ចូលចិត្ត",
                no: "ទេ ឬ មិនចូលចិត្ត",
                back: "ថយក្រោយ",
                resultTitle: "លទ្ធផលតេស្ត",
                resultDesc: "ផ្អែកលើចម្លើយរបស់អ្នក នេះគឺជាសាកលវិទ្យាល័យដែលសាកសមបំផុត៖",
                restart: "ធ្វើតេស្តម្តងទៀត"
            }
        };

        const quizQuestions = [
            { qEn: "Do you enjoy helping sick people?", qKh: "តើអ្នកចូលចិត្តជួយមើលថែអ្នកជំងឺដែរឬទេ?", cat: "Health" },
            { qEn: "Are you interested in how machines work?", qKh: "តើអ្នកចាប់អារម្មណ៍ពីរបៀបដែលម៉ាស៊ីនដំណើរការដែរឬទេ?", cat: "Engineering" },
            { qEn: "Do you like growing plants or animals?", qKh: "តើអ្នកចូលចិត្តដាំដំណាំ ឬចិញ្ចឹមសត្វដែរឬទេ?", cat: "Agriculture" },
            { qEn: "Do you enjoy leading a team?", qKh: "តើអ្នកចូលចិត្តដឹកនាំក្រុមដែរឬទេ?", cat: "Business" },
            { qEn: "Do you like debating and defending arguments?", qKh: "តើអ្នកចូលចិត្តការជជែកដេញដោល និងការពារមតិដែរឬទេ?", cat: "Law" },
            { qEn: "Are you good at biology and chemistry?", qKh: "តើអ្នកពូកែមុខវិជ្ជាជីវវិទ្យា និងគីមីវិទ្យាដែរឬទេ?", cat: "Health" },
            { qEn: "Do you like coding or computers?", qKh: "តើអ្នកចូលចិត្តសរសេរកូដ ឬប្រើកុំព្យូទ័រដែរឬទេ?", cat: "Engineering" },
            { qEn: "Do you care about the environment and rural life?", qKh: "តើអ្នកខ្វល់ខ្វាយពីបរិស្ថាន និងជីវភាពជនបទដែរឬទេ?", cat: "Agriculture" },
            { qEn: "Do you want to start your own company?", qKh: "តើអ្នកចង់បង្កើតក្រុមហ៊ុនផ្ទាល់ខ្លួនដែរឬទេ?", cat: "Business" },
            { qEn: "Do you care about justice and rules?", qKh: "តើអ្នកឱ្យតម្លៃលើភាពយុត្តិធម៌ និងច្បាប់ទម្លាប់ដែរឬទេ?", cat: "Law" },
            { qEn: "Are you not afraid of blood?", qKh: "តើអ្នកមិនខ្លាចឈាមទេមែនទេ?", cat: "Health" },
            { qEn: "Do you like solving math problems?", qKh: "តើអ្នកចូលចិត្តដោះស្រាយលំហាត់គណិតវិទ្យាដែរឬទេ?", cat: "Engineering" },
            { qEn: "Do you like working outdoors?", qKh: "តើអ្នកចូលចិត្តធ្វើការនៅទីវាលដែរឬទេ?", cat: "Agriculture" },
            { qEn: "Are you good at managing money?", qKh: "តើអ្នកពូកែគ្រប់គ្រងលុយកាក់ដែរឬទេ?", cat: "Business" },
            { qEn: "Do you read a lot of books about history/politics?", qKh: "តើអ្នកអានសៀវភៅច្រើនអំពីប្រវត្តិសាស្ត្រ/នយោបាយមែនទេ?", cat: "Law" },
            { qEn: "Do you want to work in a hospital?", qKh: "តើអ្នកចង់ធ្វើការនៅក្នុងមន្ទីរពេទ្យដែរឬទេ?", cat: "Health" },
            { qEn: "Do you like building things?", qKh: "តើអ្នកចូលចិត្តសាងសង់របស់ផ្សេងៗដែរឬទេ?", cat: "Engineering" },
            { qEn: "Are you interested in food production?", qKh: "តើអ្នកចាប់អារម្មណ៍លើផលិតកម្មចំណីអាហារដែរឬទេ?", cat: "Agriculture" },
            { qEn: "Do you like marketing and selling things?", qKh: "តើអ្នកចូលចិត្តទីផ្សារ និងការលក់ដូរដែរឬទេ?", cat: "Business" },
            { qEn: "Do you want to be a judge or lawyer?", qKh: "តើអ្នកចង់ក្លាយជាចៅក្រម ឬមេធាវីដែរឬទេ?", cat: "Law" }
        ];

        // --- STATE VARIABLES ---
        let currentLang = 'en';
        let currentQuizIndex = 0;
        let quizScores = { Health: 0, Engineering: 0, Agriculture: 0, Business: 0, Law: 0 };
        let quizHistory = [];

        // --- DOM ELEMENTS ---
        const grid = document.getElementById('universityGrid');
        const modal = document.getElementById('detailModal');
        const quizModal = document.getElementById('quizModal');

        // --- INITIALIZATION ---
        window.onload = () => {
            renderUniversities(universities);
        };

        // --- CORE FUNCTIONS ---

        function toggleLanguage() {
            currentLang = currentLang === 'en' ? 'kh' : 'en';
            document.getElementById('lang-btn').textContent = currentLang === 'en' ? 'KH' : 'EN';
            
            document.querySelectorAll('[data-translate]').forEach(el => {
                const key = el.getAttribute('data-translate');
                if(translations[currentLang][key]) {
                    el.textContent = translations[currentLang][key];
                }
            });

            filterUniversities(); 
            if(!quizModal.classList.contains('hidden')) {
                if (currentQuizIndex < 20) {
                     if(document.getElementById('questionText')) {
                        renderQuestion();
                     }
                } else {
                     showQuizResult();
                }
            }
            
            // Update Scholarship Button Text
            const btnText = document.getElementById('btnScholarshipText');
            if(btnText) {
                 const isHidden = document.getElementById('scholarshipContainer').classList.contains('hidden');
                 if(isHidden) {
                     btnText.textContent = currentLang === 'kh' ? '▼ បង្ហាញអាហារូបករណ៍' : '▼ Show Scholarships';
                 } else {
                     btnText.textContent = currentLang === 'kh' ? '▲ បិទអាហារូបករណ៍' : '▲ Hide Scholarships';
                 }
            }
        }

        function renderUniversities(list) {
            grid.innerHTML = '';
            const noRes = document.getElementById('noResults');
            
            if (list.length === 0) {
                noRes.classList.remove('hidden');
                return;
            } else {
                noRes.classList.add('hidden');
            }

            list.forEach(uni => {
                const name = currentLang === 'kh' ? uni.nameKH : uni.nameEN;
                const skills = currentLang === 'kh' ? uni.skillsKH : uni.skillsEN;

                const card = document.createElement('div');
                card.className = "bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100 flex flex-col";
                card.innerHTML = `
                    <div class="h-40 bg-gray-200 overflow-hidden relative group">
                        <img src="${uni.img}" alt="${uni.nameEN}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                        <div class="absolute bottom-0 left-0 bg-harvard text-white text-xs px-2 py-1 font-bold">${uni.category}</div>
                    </div>
                    <div class="p-5 flex-grow flex flex-col justify-between">
                        <div>
                            <h3 class="text-lg font-bold mb-2 h-14 overflow-hidden text-harvard harvard-serif">${name}</h3>
                            <p class="text-sm text-gray-500 mb-1 font-bold">📍 ${uni.location}</p>
                            <p class="text-sm text-gray-600 truncate">🎓 ${skills}</p>
                        </div>
                        <button onclick="openModal(${uni.id})" class="mt-4 w-full border border-black text-black py-2 rounded hover:bg-black hover:text-white transition uppercase text-sm font-bold tracking-wider">
                            ${currentLang === 'kh' ? 'មើលលម្អិត' : 'View Details'}
                        </button>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        function filterUniversities() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const location = document.getElementById('locationFilter').value;
            const major = document.getElementById('majorFilter').value;

            let list = [...universities];
            if(location === "Near Me") {
                alert(currentLang === 'en' ? "Simulating GPS: Sorting by closest to your IP..." : "កំពុងដំណើរការ GPS: រៀបចំតាមទីតាំងដែលជិតអ្នកបំផុត...");
                list.sort(() => Math.random() - 0.5); 
            }

            const filtered = list.filter(uni => {
                const matchText = uni.nameEN.toLowerCase().includes(query) || 
                                  uni.nameKH.includes(query) || 
                                  uni.skillsEN.toLowerCase().includes(query) ||
                                  uni.skillsKH.includes(query);
                
                // UPDATED: Filter by the new uni.location property (ត្រងតាមទីតាំងថ្មី)
                const matchLocation = location === 'all' || uni.location === location;

                const matchMajor = major === 'all' || uni.category === major || uni.skillsEN.includes(major);

                return matchText && matchMajor && matchLocation;
            });

            renderUniversities(filtered);
        }

        // --- MODAL LOGIC ---

        function openModal(id) {
            const uni = universities.find(u => u.id === id);
            if(!uni) return;

            const skills = currentLang === 'kh' ? uni.skillsKH : uni.skillsEN;

            document.getElementById('modalTitle').textContent = currentLang === 'kh' ? uni.nameKH : uni.nameEN;
            document.getElementById('modalImg').src = uni.img;
            document.getElementById('modalDesc').textContent = currentLang === 'kh' 
                ? `នេះគឺជាគ្រឹះស្ថានឧត្តមសិក្សាកំពូលមួយដែលមានឯកទេសខាង ${skills}។` 
                : `This is a premier higher education institution specializing in ${skills}.`;
            
            const skillsContainer = document.getElementById('modalSkills');
            skillsContainer.innerHTML = skills.split(',').map(s => 
                `<span class="bg-gray-100 text-gray-800 text-xs font-bold mr-2 px-2.5 py-0.5 rounded border border-gray-300">${s.trim()}</span>`
            ).join('');

            // DYNAMIC LOCATION RENDERED HERE (បង្ហាញទីតាំង)
            document.getElementById('modalLocation').textContent = uni.location;

            document.getElementById('modalWebLink').href = uni.website;
            document.getElementById('modalFbLink').href = uni.link;
            document.getElementById('modalMapLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(uni.nameEN + " " + uni.location + " Cambodia")}`;

            document.getElementById('scholarshipContainer').classList.add('hidden');
            document.getElementById('btnScholarshipText').textContent = currentLang === 'kh' ? '▼ បង្ហាញអាហារូបករណ៍' : '▼ Show Scholarships';

            document.getElementById('scholarshipList').innerHTML = `<li>${uni.scholarship}</li>`;
            document.getElementById('scholarshipLimit').textContent = (currentLang === 'kh' ? "ចំនួនកំណត់: " : "Limit: ") + uni.limit;

            modal.classList.remove('hidden-modal', 'opacity-0', 'pointer-events-none');
        }

        function closeModal() {
            modal.classList.add('hidden-modal', 'opacity-0', 'pointer-events-none');
        }
        
        function toggleScholarships() {
            const container = document.getElementById('scholarshipContainer');
            const btnText = document.getElementById('btnScholarshipText');
            const isHidden = container.classList.contains('hidden');

            if (isHidden) {
                container.classList.remove('hidden');
                btnText.textContent = currentLang === 'kh' ? '▲ បិទអាហារូបករណ៍' : '▲ Hide Scholarships';
            } else {
                container.classList.add('hidden');
                btnText.textContent = currentLang === 'kh' ? '▼ បិទអាហារូបករណ៍' : '▼ Show Scholarships';
            }
        }

        // --- QUIZ LOGIC ---

        function openQuiz() {
            currentQuizIndex = 0;
            quizScores = { Health: 0, Engineering: 0, Agriculture: 0, Business: 0, Law: 0 };
            quizHistory = [];
            
            // 1. SHOW THE HIDDEN UI ELEMENTS (Progress Bar & Footer)
            document.getElementById('quizProgressBarContainer').style.display = 'block';
            document.getElementById('quizFooter').style.display = 'flex';
            
            // 2. RESTORE THE HTML STRUCTURE
            const container = document.getElementById('quizContent');
            container.innerHTML = `
                <h2 id="questionText" class="text-2xl font-bold mb-8 text-gray-800 harvard-serif min-h-[80px] leading-relaxed"></h2>
                <div class="space-y-3">
                    <button onclick="handleAnswer('yes')" class="w-full p-4 text-left border rounded hover:bg-harvard hover:text-white transition group">
                        <span class="font-bold mr-2 text-harvard group-hover:text-white">A.</span> <span class="font-bold" id="btnYesText"></span>
                    </button>
                    <button onclick="handleAnswer('no')" class="w-full p-4 text-left border rounded hover:bg-gray-800 hover:text-white transition">
                        <span class="font-bold mr-2">B.</span> <span class="font-bold" id="btnNoText"></span>
                    </button>
                </div>
            `;

            quizModal.classList.remove('hidden');
            renderQuestion();
        }

        function closeQuiz() {
            quizModal.classList.add('hidden');
        }

        function renderQuestion() {
            const q = quizQuestions[currentQuizIndex];
            const text = currentLang === 'kh' ? q.qKh : q.qEn;
            
            const qEl = document.getElementById('questionText');
            if(qEl) qEl.textContent = `${currentQuizIndex + 1}. ${text}`;

            const btnYes = document.getElementById('btnYesText');
            const btnNo = document.getElementById('btnNoText');
            
            if(btnYes) btnYes.textContent = currentLang === 'kh' ? 'បាទ/ចាស ឬ ចូលចិត្ត' : 'Yes / Like';
            if(btnNo) btnNo.textContent = currentLang === 'kh' ? 'ទេ ឬ មិនចូលចិត្ត' : 'No / Dislike';
            
            const percent = ((currentQuizIndex + 1) / 20) * 100;
            document.getElementById('progressBar').style.width = `${percent}%`;
            document.getElementById('quizProgressText').textContent = `${currentQuizIndex + 1} / 20`;

            document.getElementById('prevBtn').disabled = currentQuizIndex === 0;
        }

        function handleAnswer(type) {
            const cat = quizQuestions[currentQuizIndex].cat;
            quizHistory.push({ index: currentQuizIndex, type: type, cat: cat });

            if(type === 'yes') {
                quizScores[cat]++;
            }

            currentQuizIndex++;

            if(currentQuizIndex < 20) {
                renderQuestion();
            } else {
                showQuizResult();
            }
        }

        function prevQuestion() {
            if(currentQuizIndex > 0) {
                const lastAction = quizHistory.pop();
                currentQuizIndex--;
                if(lastAction.type === 'yes') {
                    quizScores[lastAction.cat]--;
                }
                renderQuestion();
            }
        }

        function showQuizResult() {
            let maxScore = -1;
            let bestCat = '';
            for (const [key, value] of Object.entries(quizScores)) {
                if (value > maxScore) {
                    maxScore = value;
                    bestCat = key;
                }
            }

            const recommended = universities.filter(u => u.category === bestCat || u.skillsEN.includes(bestCat));
            const container = document.getElementById('quizContent');
            const resultTitle = currentLang === 'kh' ? "លទ្ធផលតេស្តរបស់អ្នក" : "Your Quiz Result";
            const resultMsg = currentLang === 'kh' 
                ? `ជំនាញដែលសាកសមនឹងអ្នកគឺ៖ <strong>${bestCat}</strong>` 
                : `The field most suitable for you is: <strong>${bestCat}</strong>`;

            let recHtml = `<div class="grid grid-cols-1 gap-4 mt-4">`;
            recommended.forEach(u => {
                 recHtml += `
                    <div class="flex items-center border p-3 rounded bg-white hover:bg-gray-50 transition">
                        <img src="${u.img}" class="w-16 h-16 object-cover rounded mr-4 bg-gray-200">
                        <div>
                            <h4 class="font-bold text-harvard font-serif">${currentLang === 'kh' ? u.nameKH : u.nameEN}</h4>
                            <a href="#" onclick="closeQuiz(); openModal(${u.id})" class="text-sm underline text-blue-600 font-bold">View Details</a>
                        </div>
                    </div>
                 `;
            });
            recHtml += `</div>`;

            // Overwrite content
            container.innerHTML = `
                <div class="text-center">
                    <h2 class="text-3xl font-bold harvard-serif mb-4 text-harvard">${resultTitle}</h2>
                    <p class="text-xl mb-6 font-light">${resultMsg}</p>
                    <div class="text-left bg-white p-4 rounded shadow-inner mb-6 max-h-60 overflow-y-auto border border-gray-200">
                        <p class="font-bold mb-2 text-gray-500 uppercase text-xs">Recommended Universities:</p>
                        ${recHtml}
                    </div>
                    <button onclick="openQuiz()" class="bg-black text-white px-6 py-3 rounded font-bold hover:bg-gray-800 transition shadow-lg">
                        ${currentLang === 'kh' ? "ធ្វើតេស្តម្តងទៀត" : "Restart Quiz"}
                    </button>
                </div>
            `;
            
            // Hide progress bar & footer in result view
            document.getElementById('quizProgressBarContainer').style.display = 'none';
            document.getElementById('quizFooter').style.display = 'none';
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                closeModal();
            }
        }
    