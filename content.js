// THIS IS THE ONLY FILE YOU NEED TO EDIT. Save it, then refresh index.html.
// Keep the quotes and commas. Leave a field as "" or [] to hide it.
const SITE = {
    name: "Ivo Henriques",
    role: "Unity C# programmer and game developer",
    intro: "Portfolio website to showcase career path and projects worked on",
    about: "Hello everyone! My name is Ivo, I am a portuguese based Unity developer with a Bachelor's in Digital Game Development who, since 2021, have worked on a multitude of games and experiences which I want to showcase and display on this website. Hope you enjoy :)",
    skills: ["Unity", "C#", ".NET Framework", "VR Development", "Location-based VR", "Game porting"],   // keep only what you have really used
    links: [
        { label: "Email", url: "mailto:ijsh2000@outlook.com" },
        { label: "GitHub", url: "https://github.com/IvoHenriques28" },
        { label: "LinkedIn", url: "https://linkedin.com/in/ivojosehenriques" },
        { label: "CV", url: "" }                        // e.g. "media/cv.pdf"
    ]
};

// To add a project: copy one block from { to }, and paste it below (with a comma between).
// Projects appear in this order.
const PROJECTS = [
    {
        title: "Dino Experience",
        type: "LBVR",                  // used for the filter buttons
        year: "December 11th 2025 - September 2026",
        summary: "Immersive experience using location based virtual reality, aimed to show the world of dinossaurs and engage people on an adventure",
        myRole: "As one of the two lead programmers, having to develop the whole experience from the path people would take, environment spawning, to the interactions that require hand tracking using a 3rd party package and my own Unity knowledge, as well as setup all PICO headset devices to role the experience",
        tech: ["Unity", "C#", "Location Based Virtual Reality", "PICO OpenXR"],
        image: "media/DinoExperience.jpg",                     // e.g. "media/project1.jpg"
        video: "",                     // short clip file, e.g. "media/project1.mp4"
        vimeo: "https://vimeo.com/1136195484/b9e0774f6b?fl=pl&fe=ti",
        links: [                       // pages, articles, videos, store pages, code
            { label: "Watch the trailer", url: "https://vimeo.com/1136195484/b9e0774f6b?fl=pl&fe=ti" },
            { label: "Read the article", url: "https://dinoexperience.portugalagenda.com" }
        ]
    },
    {
        title: "Porto Legends",
        type: "LBVR",
        year: "August 11th 2026 - January 10th 2027",
        summary: "Location based virtual reality adaptation of the story displayed in the pre-existing experience titled the same name, which makes the players walk around and discover the legends of the city of Porto in Portugal, with interactive puzzles and immersive scenarios",
        myRole: "Programming of the environment spawning, transitions and puzzle interactions with hand tracking and multiplayer server based rig deployment",
        tech: ["Unity", "C#", "Location Based Virtual Reality", "PICO OpenXR"],
        image: "",
        video: "",
        vimeo: "https://vimeo.com/1217382086/7f7e608503?fl=pl&fe=vl",
        links: [
            { label: "Watch the trailer", url: "https://vimeo.com/1217382086/7f7e608503?fl=pl&fe=vl" },
            { label: "Read the article", url: "https://portugalagenda.com/en/shows/porto-legends/" }
        ]
    },
    {
        title: "A Christmas Dream",
        type: "LBVR",
        year: "December 16th 2026 - January 10th 2027",
        summary: "Christmas themed location based virtual reality experience where the users are sent out on a journey to help Santa Claus and save Christmas",
        myRole: "Programming of the environment spawning, transitions and puzzle interactions with hand tracking and multiplayer server based rig deployment",
        tech: ["Unity", "C#", "Location Based Virtual Reality", "PICO OpenXR"],
        image: "",
        video: "",
        vimeo: "https://vimeo.com/1248317436/f1cc9817c8?fl=pl&fe=vl",
        links: [
            { label: "Watch the trailer", url: "https://vimeo.com/1248317436/f1cc9817c8?fl=pl&fe=vl" },
            { label: "Read the article", url: "https://portugalagenda.com/en/shows/a-christmas-dream-an-immersive-virtual-experience/" }
        ]
    },
    {
        title: "SGC - Short Games Collection #1",
        type: "Game",
        year: "Released on October 1st 2021",
        summary: "Collection of short indie games ported from their PC version to the Nintendo Switch",
        myRole: "Helped develop the main game hub where you get to choose your game, implementing the UI animations and button functions",
        tech: ["Unity", "C#", "Nintendo Switch"],
        image: "",
        video: "",
        vimeo: "",
        youtube: "https://www.youtube.com/watch?v=qfJY5a9Vzz8",
        links: [
            { label: "Watch the trailer", url: "https://www.youtube.com/watch?v=qfJY5a9Vzz8" },
            { label: "Read the store page", url: "https://www.nintendo.com/us/store/products/sgc-short-games-collection-1-switch/" }
        ]
    },
    {
        title: "Traffix",
        type: "Game",
        year: "Released on December 21st 2020",
        summary: "Nintendo Switch port of a PC puzzle game where you control the colors of stoplights in order to let every car drive safely and without stopping for too long",
        myRole: "Helped implement quality of life changes like colorblind mode, Switch controls input and a reset feature, as well as bug fixing some errors from the initial port attempt",
        tech: ["Unity", "C#", "Nintendo Switch"],
        image: "",
        video: "",
        vimeo: "",
        youtube: "https://www.youtube.com/watch?v=ieuXsWh4pYA",
        links: [
            { label: "Watch the trailer", url: "https://www.youtube.com/watch?v=ieuXsWh4pYA" },
            { label: "Read the store page", url: "https://www.nintendo.com/us/store/products/traffix-switch/" }
        ]
    },
    {
        title: "Timepunk",
        type: "Game",
        year: "Release date TBD",
        summary: "PC action roguelike game similar to Vampire Survirors about enemies and powers from different time periods of history ",
        myRole: "Programmed and implemented local co-op up to 4 players",
        tech: ["Unity", "C#", "PC"],
        image: "",
        video: "",
        vimeo: "",
        youtube: "https://www.youtube.com/watch?v=p9Kon4wQWU0",
        links: [
            { label: "Watch the trailer", url: "https://www.youtube.com/watch?v=p9Kon4wQWU0" },
            { label: "Read the store page", url: "https://store.steampowered.com/app/2091030/Timepunk/" }
        ]
    }
];
