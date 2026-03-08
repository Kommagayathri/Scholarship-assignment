

const scholarships = [
    {
        id: 1,
        flag: "images/us.png",
        title: "Global Scholars Program",
        country: "USA",
        stream: "STEM",
        level: "PG",
        fullFunding: false,
        amount: 50000,
        amountText: "$50,000",
        deadline: "July"
    },
    {
        id: 2,
        flag: "images/uk.png",
        title: "UK Excellence Award",
        country: "UK",
        stream: "Business",
        level: "PG",
        fullFunding: true,
        amount: 999999,
        amountText: "Full Funding",
        deadline: "August"
    },
    {
        id: 3,
        flag: "images/canada.png",
        title: "Canadian Merit Scholarship",
        country: "Canada",
        stream: "STEM",
        level: "UG",
        fullFunding: false,
        amount: 30000,
        amountText: "$30,000",
        deadline: "June"
    },
    {
        id: 4,
        flag: "images/germany.png",
        title: "Germany Research Grant",
        country: "Germany",
        stream: "STEM",
        level: "PhD",
        fullFunding: true,
        amount: 999999,
        amountText: "Full Funding",
        deadline: "May"
    },
    {
        id: 5,
        flag: "images/france.png",
        title: "France Academic Award",
        country: "France",
        stream: "Law",
        level: "PG",
        fullFunding: false,
        amount: 20000,
        amountText: "$20,000",
        deadline: "April"
    },
    {
        id: 6,
        flag: "images/globe.jpeg",
        title: "STEM Innovators Grant",
        country: "USA",
        stream: "STEM",
        level: "PG",
        fullFunding: false,
        amount: 40000,
        amountText: "$40,000",
        deadline: "September"
    }
];

const filterConfig = {
    countries: [
        { code: "USA",     flag: "🇺🇸" },
        { code: "UK",      flag: "🇬🇧" },
        { code: "Canada",  flag: "🇨🇦" },
        { code: "Germany", flag: "🇩🇪" },
        { code: "France",  flag: "🇫🇷" }
    ],
    streams: [
        { id: "Business", icon: "💼" },
        { id: "Law",      icon: "⚖️" },
        { id: "IR",       icon: "🌍" },
        { id: "STEM",     icon: "🔬" }
    ],
    levels: [
        { id: "UG",  icon: "📖" },
        { id: "PG",  icon: "📘" },
        { id: "PhD", icon: "🔬" }
    ]
};