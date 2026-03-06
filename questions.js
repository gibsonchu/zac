// =====================================================
//  STAR WARS HARDCORE TRIVIA — QUESTION BANK
//  Categories: canon, legends, lore, behind
//  Difficulty: padawan (hard), jedi (harder), master (brutal)
// =====================================================

const QUESTIONS = [

  // ─── CANON ────────────────────────────────────────────
  {
    id: 1,
    category: "canon",
    difficulty: "padawan",
    question: "What is the name of the Mandalorian covert that Din Djarin belongs to in Season 1?",
    answers: ["The Children of the Watch", "Tribe of the Mythosaur", "Death Watch Remnant", "The Armorer's Covert"],
    correct: 0,
    lore: "Din's covert is simply referred to as 'The Tribe' on-screen, but members follow the ancient creed of the Children of the Watch — a sect that broke from mainstream Mandalorian society and follows the Way with strict orthodoxy."
  },
  {
    id: 2,
    category: "canon",
    difficulty: "padawan",
    question: "In 'Andor', what planet does Cassian Andor grow up on after being taken by Maarva?",
    answers: ["Ferrix", "Kenari", "Morlana One", "Aldhani"],
    correct: 0,
    lore: "Cassian was born on Kenari but was discovered by Maarva Andor during a Republic salvage mission following a crash. She smuggled him off-world to Ferrix, an industrial planet in the Morlani system, where he grew up."
  },
  {
    id: 3,
    category: "canon",
    difficulty: "jedi",
    question: "What is the name of the Clone trooper who disobeys Order 66 and helps Caleb Dume (Kanan Jarrus) escape on Kaller?",
    answers: ["Commander Grey", "Captain Styles", "Commander Cody", "ARC trooper Fives"],
    correct: 0,
    lore: "Commander Grey and Captain Styles initially execute Order 66 on Jedi Master Depa Billaba. Years later, Grey regains clarity about his actions and sacrifices himself. The event is depicted in the comic 'Kanan: The Last Padawan'."
  },
  {
    id: 4,
    category: "canon",
    difficulty: "jedi",
    question: "What dual-bladed weapon form does Inquisitor Ninth Sister prefer, and what is her real name?",
    answers: ["Masana Tide", "Trilla Suduri", "Barriss Offee", "Iskat Akaris"],
    correct: 0,
    lore: "Masana Tide is a former Jedi who became the Ninth Sister. She uses a double-bladed spinning lightsaber and has enhanced empathic Force abilities. She loses a hand during a fight with Cal Kestis on Kashyyyk."
  },
  {
    id: 5,
    category: "canon",
    difficulty: "master",
    question: "In 'The Clone Wars', what is the specific designation of the Zillo Beast's weakness that Palpatine exploits to control it?",
    answers: ["Its underbelly scales respond to Malastare fuel electrodes", "Its skin reacts to cortosis oxide", "Ultrasonic frequencies above 40 kHz", "Targeted neurotoxin derived from Malastare dioxis"],
    correct: 3,
    lore: "The Zillo Beast was immune to almost all conventional weaponry but was stunned using Malastare electro-proton bomb dioxis, a toxic gas. Palpatine had it transported to Coruscant for study, secretly intending to replicate its invincible hide for clone trooper armor."
  },
  {
    id: 6,
    category: "canon",
    difficulty: "master",
    question: "What is the exact Force technique that Palpatine used to survive the events of Return of the Jedi, as confirmed in 'The Rise of Skywalker' novelization?",
    answers: ["Essence Transfer into a cloned body", "Midi-chlorian manipulation to sustain his spirit", "Sith eternal spirit preservation via Holocron", "Morichro to suspend his bodily functions"],
    correct: 0,
    lore: "Per the novelization and surrounding canon materials, Palpatine transferred his essence into a clone body — a secret Sith technique. His original body was destroyed but his dark side spirit persisted through the Sith Eternal cult's machinations on Exegol."
  },
  {
    id: 7,
    category: "canon",
    difficulty: "padawan",
    question: "What is the name of Grand Admiral Thrawn's personal Star Destroyer in 'Rebels'?",
    answers: ["Chimaera", "Executor", "Finalizer", "Ravager"],
    correct: 0,
    lore: "The Chimaera was Thrawn's flagship, an Imperial-class Star Destroyer. It later became famous as the ship he was piloting when the Purrgil carried him and Ezra Bridger into the Unknown Regions at the end of Rebels Season 4."
  },
  {
    id: 8,
    category: "canon",
    difficulty: "jedi",
    question: "Which Clone Wars arc featured the debut of Maul forming the 'Shadow Collective', and what three criminal organizations did he unite?",
    answers: [
      "Death Watch, Pyke Syndicate, and Black Sun",
      "Death Watch, Crimson Dawn, and Hutt Clans",
      "Night Owls, Black Sun, and Hutt Clans",
      "Death Watch, Pyke Syndicate, and Crimson Dawn"
    ],
    correct: 0,
    lore: "In the Mandalore arc (Season 5), Maul united Death Watch under Pre Vizsla, the Pyke Syndicate, and Black Sun to form the Shadow Collective. He then betrayed Vizsla, defeated him in combat, and claimed the Darksaber and leadership of Mandalore."
  },
  {
    id: 9,
    category: "canon",
    difficulty: "master",
    question: "In 'Andor', what is the name of the ISB analyst who first identifies the pattern suggesting a coordinated Rebel cell rather than isolated incidents?",
    answers: ["Dedra Meero", "Blevin", "Lonni Jung", "Partagaz"],
    correct: 0,
    lore: "ISB Supervisor Dedra Meero identifies the suspicious theft pattern across multiple sectors suggesting a coordinated network. She fights bureaucratic resistance from Blevin whose sector she is encroaching on, eventually gaining special authority to pursue the investigation."
  },
  {
    id: 10,
    category: "canon",
    difficulty: "jedi",
    question: "What is Ahsoka Tano's lightsaber style designation, and which master's technique most influenced her later shoto grip?",
    answers: [
      "Jar'Kai with influence from Anakin's Form V (Djem So / Shien)",
      "Ataru (Form IV) with influence from Obi-Wan's Soresu",
      "Niman (Form VI) with influence from Mace Windu's Vaapad",
      "Shii-Cho (Form I) exclusively"
    ],
    correct: 0,
    lore: "Ahsoka uses Jar'Kai (dual-wield) with a primary lightsaber in a reverse/backhand grip — a style directly influenced by Anakin's aggressive Form V philosophy. By her adult years she dual-wields white sabers in the same distinctive reverse grip."
  },

  // ─── LEGENDS / EU ─────────────────────────────────────
  {
    id: 11,
    category: "legends",
    difficulty: "padawan",
    question: "In the Legends continuity, who is the Emperor's Hand that Palpatine tasks with hunting Luke Skywalker, and what is her real surname?",
    answers: ["Mara Jade", "Lumiya", "Roganda Ismaren", "Ysanne Isard"],
    correct: 0,
    lore: "Mara Jade served as an Emperor's Hand — a secret agent with Force abilities who reported directly to Palpatine. She later became Mara Jade Skywalker after marrying Luke. She was created by Timothy Zahn in 'Heir to the Empire' (1991)."
  },
  {
    id: 12,
    category: "legends",
    difficulty: "jedi",
    question: "In Timothy Zahn's 'Thrawn Trilogy', what is the name of Joruus C'baoth, and what makes him distinct from a normal Jedi Master?",
    answers: [
      "He is a deranged clone of the real Jorus C'baoth",
      "He is a Dark Jedi who survived Order 66",
      "He is an ancient Sith spirit inhabiting a new body",
      "He is a Dark Side adept trained by Palpatine"
    ],
    correct: 0,
    lore: "Joruus C'baoth (with double-u) is a clone of Jedi Master Jorus C'baoth (with single u), created by Palpatine on Wayland. The cloning process left him deranged and megalomaniacal. The real Jorus C'baoth died on the Outbound Flight mission."
  },
  {
    id: 13,
    category: "legends",
    difficulty: "jedi",
    question: "What was the name of the Yuuzhan Vong warrior caste's supreme commander during the invasion, and what unique characteristic set the Vong apart from all other life in the galaxy?",
    answers: [
      "Supreme Overlord Shimrra Jamaane; they were invisible to the Force",
      "Warmaster Tsavong Lah; they had no midi-chlorians",
      "Nas Choka; they were immune to lightsabers due to cortosis-based armor",
      "Quoreal; they came from outside the galaxy"
    ],
    correct: 0,
    lore: "The Yuuzhan Vong were extragalactic invaders who existed outside the Force — they could not be sensed and could not use it. Their supreme ruler was Shimrra Jamaane, though he was secretly controlled by the 'Prophet' Onimi. Warmaster Tsavong Lah commanded their military."
  },
  {
    id: 14,
    category: "legends",
    difficulty: "master",
    question: "In the Old Republic era Legends material, what is the exact Sith Rule of Two's founding text, and who authored it?",
    answers: [
      "The Darth Bane Holocron; authored by Darth Bane himself",
      "The Book of Sith; compiled by Darth Sidious",
      "The Epistle of Darth Zannah; written by Bane's apprentice",
      "Bane's Rule codified in the Telos Holocron; witnessed by Darth Zannah"
    ],
    correct: 0,
    lore: "Darth Bane recorded his thoughts and the Rule of Two in a Sith Holocron — his personal repository. In the novels by Drew Karpyshyn, the full philosophy is: 'Two there should be; no more, no less. One to embody the power, the other to crave it.'"
  },
  {
    id: 15,
    category: "legends",
    difficulty: "master",
    question: "In Legends, what is the term for the rare Jedi ability to absorb Force lightning, and which character is most famous for its mastery?",
    answers: [
      "Tutaminis; Yoda demonstrated it in the Prequel era",
      "Force Absorption; used by Mace Windu",
      "Sever Force; Cilghal pioneered it",
      "Malacia; practiced by Obi-Wan"
    ],
    correct: 0,
    lore: "Tutaminis (Latin: 'protection') is the Force technique for dissipating energy — including blaster bolts and Force lightning. Yoda famously uses it in the Battle of the Senate chamber (Episode III) and it's depicted extensively in Legends. In TCW, Plo Koon also demonstrates a version."
  },
  {
    id: 16,
    category: "legends",
    difficulty: "jedi",
    question: "In the 'Knights of the Old Republic' game, who is the true identity of the amnesiac protagonist known as 'The Exile's' counterpart — the player character Revan?",
    answers: [
      "A former Jedi Knight who led Mandalorian Wars forces; betrayed by Palpatine's ancestor",
      "A Jedi turned Sith Lord who attacked the Republic, then had memories wiped by the Council",
      "A Sith Emperor's sleeper agent placed in the Republic",
      "An ancient Jedi whose connection to the Living Force was severed on Malachor"
    ],
    correct: 1,
    lore: "Revan was a Jedi Knight who defied the Council to fight in the Mandalorian Wars, then fell to the Dark Side after discovering the true Sith Empire. After being defeated and captured by Bastila Shan, the Council erased his memories and placed him back in Republic society as a soldier."
  },
  {
    id: 17,
    category: "legends",
    difficulty: "master",
    question: "In 'Star Wars: The Old Republic' MMO lore, what is the name of the ancient Sith Emperor who possessed multiple bodies and sought to consume all life in the galaxy?",
    answers: ["Vitiate / Tenebrae / Valkorion", "Marka Ragnos", "Naga Sadow", "Exar Kun"],
    correct: 0,
    lore: "The Sith Emperor went by many names: born Tenebrae, he became Vitiate as Sith Emperor, then later Valkorion as ruler of Zakuul. He conducted a ritual that devoured all life on Nathema and was effectively immortal through essence transfer — one of the most powerful dark side entities in all of Legends."
  },

  // ─── LORE & TECHNOLOGY ────────────────────────────────
  {
    id: 18,
    category: "lore",
    difficulty: "padawan",
    question: "What is the hyperdrive class rating of the Millennium Falcon before Han Solo's modifications — and what does the number mean?",
    answers: [
      "Class 0.5; lower is faster — it's the fastest in the galaxy",
      "Class 2.0; a standard commercial freighter rating",
      "Class 1.0; baseline Imperial Star Destroyer speed",
      "Class 4.0; designated for cargo haulers"
    ],
    correct: 0,
    lore: "Hyperdrive class indicates multipliers relative to a base speed. Class 1.0 is the benchmark — a Class 0.5 drive like the Falcon's is twice as fast. The Falcon's exceptional speed was the result of illegal modifications Han made over the years, starting from its Corellian YT-1300 freighter base."
  },
  {
    id: 19,
    category: "lore",
    difficulty: "jedi",
    question: "What is the name of the ancient Force-sensitive order that predates the Jedi and was connected to both the light and dark side — featured in 'The Acolyte'?",
    answers: ["The Force Witches of Brendok / The Coven", "The Disciples of the Whills", "The Nightsisters of Dathomir", "The Guardians of the Whills"],
    correct: 0,
    lore: "In 'The Acolyte', the coven on Brendok are a group of Force witches who practice the 'Thread' — a different understanding of the Force than the Jedi Order's. Mother Aniseya can manipulate the Thread to create life, which she used to birth Osha and Mae from the Force itself."
  },
  {
    id: 20,
    category: "lore",
    difficulty: "jedi",
    question: "Kyber crystals are found naturally attuned to the light side and are 'colorless' until claimed by a Jedi. How does a Sith create a red crystal?",
    answers: [
      "Bleeding — forcing a kyber crystal to bend to the dark side through pain and hatred",
      "Synthetic crystal growth in volcanic heat chambers",
      "Siphoning the Force energy from a living Jedi's saber",
      "Exposure to the dark side nexus beneath Malachor"
    ],
    correct: 0,
    lore: "The process called 'bleeding' involves a dark side user pouring their pain, rage, and will into a kyber crystal until it 'bleeds' red. Ahsoka reverses the process on crystals she takes from the Sixth Brother — purifying them to white by healing rather than bleeding them."
  },
  {
    id: 21,
    category: "lore",
    difficulty: "master",
    question: "What is the name of the ancient Sith language artifact that can be used to translate Sith wayfinders, and in what in-canon source is its grammar structure described?",
    answers: [
      "The Sith Wayfinder coordinates use a dialect of Old Sith; detailed in the Visual Dictionary for TROS",
      "The Holocron of Darth Bane; transcribed in the Journal of the Whills",
      "The Telos Holocron grammar; described in 'Darth Plagueis' novel",
      "The Rakatan language codex; referenced in the Jedi Temple archives"
    ],
    correct: 0,
    lore: "Old Sith (sometimes called Sith-ese) is the ancient language of the Sith species and later Sith Order. The Rise of Skywalker Visual Dictionary and related materials describe elements of Sith wayfinder construction and navigation language used on Exegol."
  },
  {
    id: 22,
    category: "lore",
    difficulty: "padawan",
    question: "What is the name of the technique Obi-Wan Kenobi specializes in — the defensive lightsaber form considered nearly impenetrable?",
    answers: ["Form III — Soresu", "Form II — Makashi", "Form V — Djem So", "Form IV — Ataru"],
    correct: 0,
    lore: "Soresu (Form III) is a purely defensive style that focuses on tight circular motions to deflect blaster bolts and minimize openings. Obi-Wan refined it to a near-perfect level after Qui-Gon's death, making him one of the most difficult Jedi to defeat in direct combat."
  },
  {
    id: 23,
    category: "lore",
    difficulty: "jedi",
    question: "What is the precise name for the Mandalorian beskar smelting technique that creates the distinctive 'mudhorn' helmet pattern, and what is beskar's canonical resistance property?",
    answers: [
      "There is no special technique name; beskar is simply forged and is lightsaber-resistant",
      "Crushgaunts forging; it is blaster-resistant only",
      "The Keldabe Method; it absorbs Force lightning",
      "Mandalorian Iron casting; resistant to ion weapons only"
    ],
    correct: 0,
    lore: "Beskar (Mandalorian iron) is canonically resistant to lightsaber strikes — it can withstand a direct hit rather than being cut. This is why Din Djarin's armor is so valuable. No specific named smelting technique is canonical in current Disney canon; the Armorer simply 'forges' it."
  },
  {
    id: 24,
    category: "lore",
    difficulty: "master",
    question: "In Canon, what is the Force phenomenon demonstrated by Chirrut Îmwe, and what is the organization he belongs to on Jedha?",
    answers: [
      "The Guardian of the Whills; he channels the Force through faith without being Force-sensitive in the traditional sense",
      "A Jedi Sentinel; he is secretly Force-sensitive but untrained",
      "A Forceback user; connected to the Living Force through meditation",
      "A Force Adept; trained by surviving Jedi after Order 66"
    ],
    correct: 0,
    lore: "Chirrut and Baze are Guardians of the Whills — a non-Jedi religious order that protects the kyber crystal temple on Jedha. Chirrut demonstrates a strong connection to the Force through deep faith, achieving feats (like walking through blaster fire) that suggest Force sensitivity even if he isn't a trained Force user."
  },
  {
    id: 25,
    category: "lore",
    difficulty: "master",
    question: "What is the name of the rare Force power that allows a user to switch consciousness with another being, and which Sith Lord in the High Republic era used it as their primary survival mechanism?",
    answers: [
      "Essence Transfer / Dathomiri body-switching; used by Marchion Ro's ancestor",
      "Force Meld / Body Jump; used by Darth Plagueis",
      "Qabbrat / Soul Transference; used by Darth Momin to inhabit a mask",
      "Shatterpoint; used by Mace Windu's Sith counterpart"
    ],
    correct: 2,
    lore: "Darth Momin had his essence preserved in his own mask after his body was destroyed. The mask could then inhabit a new host by taking over their consciousness. This is depicted in the 'Darth Vader' Marvel comic run (2017) by Charles Soule, when Vader uses Momin to construct his castle on Mustafar."
  },

  // ─── BEHIND THE SCENES ────────────────────────────────
  {
    id: 26,
    category: "behind",
    difficulty: "padawan",
    question: "George Lucas originally intended Darth Vader's TIE Fighter to be what type of craft — and which real-world aircraft inspired its final twin-wing design?",
    answers: [
      "A standard TIE Fighter; inspired by a World War II Spitfire/Zero hybrid silhouette",
      "An X-Wing variant; inspired by the F-86 Sabre",
      "A Star Destroyer bow profile; inspired by the SR-71 Blackbird",
      "A landspeeder design; inspired by a Sopwith Camel"
    ],
    correct: 0,
    lore: "Ralph McQuarrie's TIE Fighter designs drew inspiration from WWII fighter silhouettes — the hexagonal panels were meant to evoke the Japanese Zero's wing shape when seen face-on. Vader's TIE Advanced x1 has bent wings to distinguish him as a unique unit from standard TIE pilots."
  },
  {
    id: 27,
    category: "behind",
    difficulty: "jedi",
    question: "What was the original name George Lucas used for the Force in early drafts of Star Wars before settling on 'the Force'?",
    answers: [
      "The Kaiburr Crystal / the Force of Others",
      "The Whills / The Great Cosmic Force",
      "Midi-chlorians / The Living Energy",
      "The Ashla / The Bogan"
    ],
    correct: 0,
    lore: "In the 'Journal of the Whills' concept — Lucas's earliest treatments — the energy field was called 'The Force of Others.' The Kaiburr Crystal (a Force-amplifying relic) appeared in the very first sequel novel 'Splinter of the Mind's Eye' (1978). The Ashla/Bogan (light/dark sides) terminology appears in early drafts."
  },
  {
    id: 28,
    category: "behind",
    difficulty: "jedi",
    question: "Who played the body of Darth Vader in the Original Trilogy, and separately, who provided the voice — and what surprising casting fact connects them?",
    answers: [
      "David Prowse (body) and James Earl Jones (voice); Jones was not credited in ANH at his own request",
      "Bob Anderson (body) and James Earl Jones (voice); Anderson was a fencing champion",
      "David Prowse (body) and Orson Welles (voice); Welles was the original choice but died",
      "Peter Mayhew (body) and James Earl Jones (voice); they shared the same agent"
    ],
    correct: 0,
    lore: "David Prowse played Vader's body throughout the OT. James Earl Jones voiced him — and asked not to be credited in A New Hope, feeling his contribution was minor. Prowse was not told the real lines on set for the 'I am your father' scene; he was given fake dialogue to prevent leaks."
  },
  {
    id: 29,
    category: "behind",
    difficulty: "master",
    question: "The name 'Darth' as a Sith title was a retcon. In the original 1977 film, what was the in-universe interpretation of 'Darth Vader' before Lucas decided it meant 'Dark Father' in Dutch?",
    answers: [
      "'Darth' was simply a given name; 'Vader' meant nothing specific — Lucas retroactively connected it to the Dutch word for father",
      "'Darth' meant 'servant of evil' in Old High Coruscanti",
      "It was an acronym: Dark Armored Robotic Threat Helmet",
      "'Darth' was derived from 'Dark' and 'Arthur' — inspired by Arthurian villain archetypes"
    ],
    correct: 0,
    lore: "'Darth Vader' was originally just a cool-sounding villain name. Lucas has said the 'dark father' connection to Dutch 'vader' was noticed but not the original intent. The name predates the 'I am your father' twist — which itself came surprisingly late in the writing process for ESB. 'Darth' becoming a Sith title happened with the prequels."
  },
  {
    id: 30,
    category: "behind",
    difficulty: "master",
    question: "Which Oscar-nominated film editor, known for work on Francis Ford Coppola's films, is credited with essentially 'saving' A New Hope in post-production — and what specific technique did she use?",
    answers: [
      "Marcia Lucas (née Griffin); she reordered the Death Star trench run using intercutting techniques from American Graffiti",
      "Verna Fields; she applied Jaws-style tension cutting to the Cantina sequence",
      "Anne V. Coates; she pioneered the jump-cut structure for lightsaber duels",
      "Dede Allen; she restructured the entire third act from dailies"
    ],
    correct: 0,
    lore: "Marcia Lucas (then married to George Lucas) won the Academy Award for Film Editing for 'Star Wars' (1977). She is credited by numerous crew members with making the Death Star battle sequence exciting and emotionally coherent. Richard Chew and Paul Hirsch co-edited, but Marcia's work on the climax is considered pivotal."
  },
  {
    id: 31,
    category: "behind",
    difficulty: "jedi",
    question: "What classic Akira Kurosawa film most directly inspired the structure and characters of 'A New Hope', and which specific character archetype did Lucas directly transpose?",
    answers: [
      "'The Hidden Fortress' (1958); the story perspective of two lowly peasants maps to R2-D2 and C-3PO",
      "'Seven Samurai' (1954); Obi-Wan is modeled on Kambei Shimada",
      "'Yojimbo' (1961); Han Solo is modeled on Sanjuro",
      "'Rashomon' (1950); the Force philosophy mirrors Kurosawa's relativism"
    ],
    correct: 0,
    lore: "Lucas explicitly cited 'The Hidden Fortress' as the primary Kurosawa influence — the device of following two bumbling, low-status characters through an epic conflict directly inspired R2-D2 and C-3PO. The general's daughter fleeing enemies maps to Princess Leia. Lucas sent Kurosawa a print of Star Wars as tribute."
  },
  {
    id: 32,
    category: "behind",
    difficulty: "padawan",
    question: "What was the working title used on-set for 'The Empire Strikes Back' to maintain secrecy during production?",
    answers: ["Blue Harvest", "Tea Rose", "Star Beast", "Revenge of the Jedi"],
    correct: 1,
    lore: "The Empire Strikes Back used 'Blue Harvest' as its working title on set — the same fake production name later famously used for Return of the Jedi. TESB had 'Tea Rose' as its cover. Blue Harvest was reused for ROTJ: the full fake title was 'Blue Harvest: Horror Beyond Imagination.'"
  },

  // ─── MORE CANON (ADVANCED) ────────────────────────────
  {
    id: 33,
    category: "canon",
    difficulty: "master",
    question: "In 'The High Republic' Phase 1, what is the name of the Nihil's secret weapon that creates random, catastrophic hyperspace disasters — and who created it?",
    answers: [
      "The Nihil Path engine / No-Ship drives; engineered by Mari San Tekka's stolen hyperspace knowledge",
      "The Leveler; constructed by the Nameless",
      "Path drives using stolen routes from Path navigators; developed by Asgar Ro then Marchion Ro",
      "The Great Leveling Engine; built by Drengir dark-side plant creatures"
    ],
    correct: 2,
    lore: "The Nihil used 'Path engines' — drives that used unique hyperspace routes charted by Mari San Tekka and her family (Path navigators). This gave the Nihil the ability to emerge from hyperspace at precise locations and seemingly 'teleport' in battle. Marchion Ro weaponized this advantage for the Great Disaster."
  },
  {
    id: 34,
    category: "canon",
    difficulty: "master",
    question: "What is the name of the Force entity that drains Jedi of their connection to the Force, featured in 'The High Republic'?",
    answers: ["The Nameless (Shrii Ka Rai / Path-eaters)", "The Drengir", "The Leveler", "The Vergence Scatter"],
    correct: 0,
    lore: "The Nameless (also called Shrii Ka Rai — 'eater of the Force') are ancient predators of Force-sensitives. They cause Jedi to experience terrifying visions and physically petrify them, consuming their Force connection. Marchion Ro weaponizes them as the Nihil's ultimate anti-Jedi weapon."
  },
  {
    id: 35,
    category: "canon",
    difficulty: "jedi",
    question: "In 'Bad Batch' Season 2, what is the name of the Empire's top-secret cloning program that ultimately makes Jango Fett's genome obsolete?",
    answers: ["Project Necromancer", "Project Stardust", "Program Zeta", "Operation Cinder"],
    correct: 0,
    lore: "Project Necromancer is the Imperial program to clone Force-sensitives — directly connected to Palpatine's ultimate plan to create a new body and eventually the Strand-Cast program that produced Snoke and Rey's father. This is the bridge between the Bad Batch era and the events of the Sequel Trilogy."
  },
  {
    id: 36,
    category: "canon",
    difficulty: "padawan",
    question: "What color is Mace Windu's lightsaber, and what is the canonical in-universe explanation for why it is unique among Jedi?",
    answers: [
      "Purple; reflects his mastery of Vaapad — a form that borders on the dark side, making his blade reflect his connection to both sides",
      "Purple; a rare kyber crystal found only on Hurikane",
      "Purple; a gift from the Jedi Archives as recognition of his rank",
      "Purple; the result of bleeding then re-purifying a crystal"
    ],
    correct: 1,
    lore: "The in-universe canon explanation is a kyber crystal from Hurikane — a planet Windu visited as a Padawan, where crystalline beings inhabited the surface. In reality, Samuel L. Jackson requested a purple lightsaber so he could spot himself in crowd battle scenes. Both explanations coexist in canon and Legends respectively."
  },
  {
    id: 37,
    category: "canon",
    difficulty: "master",
    question: "In 'Obi-Wan Kenobi' (Disney+), what is the Third Sister (Reva Sevander)'s personal motivation for infiltrating the Inquisitorius — and what critical event ties her to the Order 66 massacre?",
    answers: [
      "She was a Jedi youngling who survived the Temple massacre by playing dead; she joined to get close enough to kill Vader",
      "She was a Padawan whose master was killed by Vader during Order 66; she wanted revenge",
      "She was recruited by Bail Organa as a spy; her youngling identity was a cover story",
      "She was a Temple Guard who escaped and faked defection to the Empire"
    ],
    correct: 0,
    lore: "Reva survived the Order 66 purge at the Jedi Temple as a youngling by hiding under other bodies. She spent years rising through the Inquisitorius with the sole intention of getting close enough to Darth Vader to kill him in revenge for what he did. Vader ultimately reveals he knew this all along."
  },
  {
    id: 38,
    category: "lore",
    difficulty: "master",
    question: "What is the canon name for the ancient Force-neutral beings who created the Mortis monolith gateway — and what are they called in Star Wars mythology?",
    answers: [
      "The Ones (Father, Daughter, Son) are Force Wielders — beings of pure Force energy who maintained cosmic balance",
      "The Celestials; precursor species who built the hyperspace lanes",
      "The Whills; observers who record all events in the Journal of the Whills",
      "The Mortis Gods; ancient Sith who transcended physical form"
    ],
    correct: 0,
    lore: "In 'The Clone Wars' Mortis arc, the Father, Son, and Daughter are called Force Wielders — embodiments of the Force itself (balance, dark side, light side respectively). The Father maintained equilibrium between his children. After the arc, Anakin is tested as the Chosen One against this cosmic backdrop."
  },
  {
    id: 39,
    category: "legends",
    difficulty: "master",
    question: "In the Legends 'Old Republic' era, what event is known as the 'Sith'ari' prophecy, and who was the Sith'ari according to the Sith cult's interpretation?",
    answers: [
      "The Sith'ari would be free of all limits and destroy the Sith only to make them stronger — Darth Bane fulfilled it by destroying the Brotherhood of Darkness",
      "The Sith'ari was a perfect Sith who would end all wars — fulfilled by Darth Revan",
      "The perfect dark-side being who would rule the galaxy — interpreted as Palpatine/Sidious",
      "The destroyer of the Jedi Order — applied to Anakin Skywalker"
    ],
    correct: 0,
    lore: "The Sith'ari (meaning 'lord' or 'overlord' in Sith) was prophesied to be free of all restrictions, destroy the Sith, and make them stronger through that destruction. Darth Bane believed he fulfilled this by annihilating the Brotherhood of Darkness at the Thought Bomb on Ruusan, then rebuilding the Sith from scratch with the Rule of Two."
  },
  {
    id: 40,
    category: "behind",
    difficulty: "master",
    question: "John Williams' 'Imperial March' (Darth Vader's Theme) was not in the original 'A New Hope'. It debuted in 'The Empire Strikes Back' in 1980. Which earlier classical piece most directly inspired its main motif?",
    answers: [
      "Gustav Holst's 'Mars, the Bringer of War' from The Planets suite",
      "Igor Stravinsky's 'Rite of Spring' — the Sacrificial Dance",
      "Richard Wagner's 'Ride of the Valkyries' from Die Walküre",
      "Dmitri Shostakovich's Symphony No. 7 'Leningrad' — first movement"
    ],
    correct: 0,
    lore: "John Williams has cited Gustav Holst's 'Mars, the Bringer of War' (1914–16) as a key influence — the driving 5/4 time signature, brass-heavy orchestration, and march-like menace are directly analogous. Williams also draws from Holst's 'Jupiter' for moments of heroism in the Star Wars universe."
  }
];

// Rank definitions
const RANKS = [
  {
    min: 0, max: 39,
    icon: "🪨",
    title: "Moisture Farmer",
    desc: "You stare at twin suns dreaming of something more. The galaxy's secrets remain far beyond your grasp. Uncle Owen is disappointed."
  },
  {
    min: 40, max: 59,
    icon: "🔫",
    title: "Smuggler's Apprentice",
    desc: "You know your way around a cantina and can identify most ships, but the deep lore eludes you. Never tell you the odds."
  },
  {
    min: 60, max: 74,
    icon: "⚔️",
    title: "Rebel Operator",
    desc: "Respectable knowledge. You've done your reading, survived Order 66 trivia, and know your EU from your canon. The Alliance could use you."
  },
  {
    min: 75, max: 89,
    icon: "🟣",
    title: "Jedi Knight",
    desc: "Strong command of the Force — and the lore. You can hold your own at any con panel and have opinions about the EU that others only pretend to have."
  },
  {
    min: 90, max: 99,
    icon: "🌟",
    title: "Jedi Master",
    desc: "The Council acknowledges your mastery. You have read the Darth Bane trilogy, you know about Darth Momin, and you wept when they cancelled 1313."
  },
  {
    min: 100, max: Infinity,
    icon: "💛",
    title: "One With The Force",
    desc: "Perfect score. Either you are George Lucas, Timothy Zahn, Dave Filoni — or you have a truly unhealthy relationship with Wookieepedia. We respect it."
  }
];
