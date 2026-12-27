export interface ServiceTier {
    readonly id: string;
    readonly name: string;
    readonly loginFromUsd: number;
    readonly remoteFromUsd: number;
    readonly note: string;
}

export interface ReviewEntry {
    readonly source: "Sythe" | "Discord";
    readonly service: string;
    readonly quote: string;
    readonly proofLabel: string;
}

export const BRAND_NAME = "Panda Boosting";
export const OPERATOR_ORIGIN = "Austria (CET/CEST)";
export const DISCORD_INVITE_URL = "https://discord.gg/pandaboost";
export const SYTHE_THREAD_URL = "https://www.sythe.org/members/pandaboosting.1736842/";
export const EPVP_THREAD_URL = "https://www.elitepvpers.com/forum/members/4113028-uganda-panda-boosting.html";
export const DISCORD_MEMBER_COUNT = "700+";
export const COMPLETED_CAPES_COUNT = "500+";
export const AVG_COMPLETION_TIME = "~1–2h";
export const LOGO_IMAGE_PATH = "images/PandaBoosting_Small.jpg";
export const HOME_SERVICES_SUBCOPY =
    "For custom services or different gear setups than shown here, open a ticket on discord. I don't upcharge for minor gear downgrades :)";
export const HOME_SERVICES_FOOTER_NOTE =
    "Select a card to open its gear requirements and tier breakdown.";
export const HOME_SERVICE_CTA_LABEL = "Gear & tiers";
export const ABOUT_ME_COPY = `I'm an OSRS player from Austria and have been playing RuneScape since 2008, mostly on iron accounts. Over the years, I've done plenty of Infernos and Quivers, and after helping out friends, I figured I'd start offering my services to others too.

I work full-time as a software engineer and run everything here on the side. There's no team behind the scenes, it's just me handling bookings, tickets, runs, and everything else.

I try to get back to everyone as soon as I can, but since I do this alongside a full-time job, replies might take a little longer when I'm working, offline, or asleep. Thanks for being patient!

If you're not looking to book anything and just want tips for doing the bosses on your own, Inferno, combat achievements, or anything else, I'm happy to coach and share advice for free whenever I have spare time. Just shoot me a message on Discord.`;
export const CUSTOM_TICKET_HEADLINE = "Didn't find the service you are looking for?";
export const CUSTOM_TICKET_COPY =
    "Create a ticket for custom inquiries, discounted bulk kills, or if you just have a question.";
export const CUSTOM_TICKET_CTA = "Open Ticket on Discord";
export type ReviewFilter = "All" | "Sythe" | "Discord";
export const REVIEW_FILTERS: readonly ReviewFilter[] = ["All", "Sythe", "Discord"];

export const PAYMENT_RAILS = [
    "RSGP",
    "BTC",
    "LTC",
    "USDT",
    "Cashapp-BTC",
] as const;

export const ACCEPTED_PAYMENTS_HEADING = "Accepted Payments";
export const TRUST_FOOTER_ESCROW_NOTE =
    "Work starts after payment is received, and bulk orders can be split into batches.";
export const TRUST_FOOTER_RETRY_NOTE =
    "If a remote session fails due to your internet, I offer a free login retry or a partial refund.";
export const TRUST_FOOTER_SAFETY_NOTE =
    "I handle all services myself, and if anyone else is ever involved, I will tell you before in the ticket.";

export const SERVICE_TIERS: readonly ServiceTier[] = [
    {
        id: "infernal",
        name: "Infernal Cape",
        loginFromUsd: 27,
        remoteFromUsd: 37,
        note: "Assumes Rigour except Zerk/Pure. Gear and stat tiers vary."
    },
    {
        id: "quiver",
        name: "Dizanas Quiver",
        loginFromUsd: 0,
        remoteFromUsd: 0,
        note: "Custom quote via Discord ticket based on stats and gear."
    },
    {
        id: "toa-kits",
        name: "TOA Kits",
        loginFromUsd: 0,
        remoteFromUsd: 0,
        note: "Custom quote via Discord ticket."
    },
    {
        id: "blood-torva",
        name: "Blood Torva Bundle",
        loginFromUsd: 65,
        remoteFromUsd: 0,
        note: "Leviathan $22, Vardorvis $18, Duke $16, Whisperer $16 login."
    },
    {
        id: "combat-achievements",
        name: "Combat Achievements",
        loginFromUsd: 20,
        remoteFromUsd: 0,
        note: "Single-trip KC tasks included; non-trip KC excluded."
    }
];

export const REVIEWS: readonly ReviewEntry[] = [
    {
        source: "Sythe",
        service: "Blood Torva",
        quote: "Fast, communicative, zero drama.",
        proofLabel: "Thread Vouch"
    },
    {
        source: "Discord",
        service: "Infernal Cape",
        quote: "Clean execution and straightforward ticket updates.",
        proofLabel: "Ticket Log"
    }
];

export const SYTHE_VOUCHES_URL =
    "https://www.sythe.org/threads/300-donor-uganda-panda-boosting-vouches/";

export type ReviewSource = "Discord" | "Sythe";

export interface ReviewItem {
    readonly id: string;
    readonly source: ReviewSource;
    readonly service: string;
    readonly quote: string;
    readonly author: string;
}

export const REVIEW_ITEMS: readonly ReviewItem[] = [
    {
        id: "rev-1",
        source: "Sythe",
        service: "Quiver",
        quote: "got me quiver. for only 70m.. trusted with 1b bank. took him less than 30 mins. fast and easy. 100% legit.. cheapest prices for infernal and quiver out there dont waste ur time with anyone else. i was afraid cuz new account and not many feedback but can vouch hes legit will come back for more",
        author: "blkhebrew"
    },
    {
        id: "rev-2",
        source: "Discord",
        service: "Infernal Cape",
        quote: "Excellent service from start to finish! They logged into my account and cleared some of the hardest content quickly and efficiently. Communication was top tier, with regular updates every step of the way, so I always knew what was going on. Professional, reliable, and clearly skilled at what they do. Everything was handled smoothly, and I couldn\u2019t be happier with the results. Highly recommend to anyone looking for fast, quality service. Will definitely use them again!",
        author: "The Animal"
    },
    {
        id: "rev-3",
        source: "Sythe",
        service: "Blood Torva",
        quote: "Handled all four bosses solo without any handoffs.",
        author: "Verified Member"
    },
    {
        id: "rev-4",
        source: "Discord",
        service: "Inferno + Quiver",
        quote: "guys the goat got me quiver and infernal on a 60att med easily",
        author: "comehelpJim"
    },
    {
        id: "rev-5",
        source: "Discord",
        service: "Inferno",
        quote: "Legend @Panda, did my infernal in record speed. Gonna try to get my own quiver, but if I can\u2019t then you know who I\u2019m gonna call \ud83d\ude09",
        author: "22xd"
    },
    {
        id: "rev-6",
        source: "Discord",
        service: "Inferno",
        quote: "amazing service from start to finish! the team went above and boyend to help and a cracking job was done thank you \u2764\ufe0f  higly recommended!!!!!",
        author: "xj 4"
    },
    {
        id: "rev-7",
        source: "Discord",
        service: "Inferno",
        quote: "Awesome service and quick infernal. Definitely recommended!",
        author: "seductivemankey"
    },
    {
        id: "rev-8",
        source: "Discord",
        service: "Quiver & Inferno",
        quote: "Panda knocked out a quiver straight into an inferno in a couple hours. What a gamer. 10/10",
        author: "Broc Rob"
    },
    {
        id: "rev-9",
        source: "Discord",
        service: "Colosseum",
        quote: "Requested a couple of colosseum KC, Panda finished it with ease! 10/10 would recommend! much appreciated!",
        author: "Nazvera"
    },
    {
        id: "rev-10",
        source: "Discord",
        service: "Quests, Quiver & Inferno",
        quote: "great quest service, & quiver/cape! trusted with large bank",
        author: "G"
    },
    {
        id: "rev-11",
        source: "Discord",
        service: "Inferno & Quiver",
        quote: "I just wanted to leave a huge vouch for this legend. He completed my Infernal Cape and Quiver insanely fast and for a very fair price. To be completely honest, I was extremely nervous going into this because I\u2019ve been scammed before, and Infernal services are known to be a very risky topic in the community. But he proved me 100% wrong. He streamed the entire process live, kept full transparency the whole time, and didn\u2019t touch a single item in my bank. Everything was smooth, professional, and exactly as promised. If you\u2019re hesitant like I was, don\u2019t be \u2014 this guy is legit. Highly recommended and big respect",
        author: "GhostBoyDior"
    },
    {
        id: "rev-12",
        source: "Discord",
        service: "Quiver",
        quote: "got me a quiver , very quick . very easy process.",
        author: "Kieran [IF]"
    },
    {
        id: "rev-13",
        source: "Discord",
        service: "Quiver",
        quote: "Huge vouch, got me quiver on my 60 attk zerk",
        author: "Mohammad"
    },
    {
        id: "rev-14",
        source: "Discord",
        service: "General",
        quote: "Amazing guy quick responses best rates looking to get more",
        author: "k [VOOL]"
    },
    {
        id: "rev-15",
        source: "Discord",
        service: "Inferno",
        quote: "got my cape in an hour and 15 minutes. fast and affordable! 100% recommend! Cheapest price i've ever seen on the market.",
        author: "joos806 [OSRS]"
    },
    {
        id: "rev-16",
        source: "Discord",
        service: "Inferno",
        quote: "Panda is a beast, taking care of me once again and smashing out an infernal cape on my iron with no rigour or blowpipe!",
        author: "Z Muniiiiii"
    },
    {
        id: "rev-17",
        source: "Discord",
        service: "General",
        quote: "Thanks a lot Panda. Such a pleasure watching you do your magic. Huge respect!",
        author: "mister"
    },
    {
        id: "rev-18",
        source: "Discord",
        service: "Inferno",
        quote: "Another order complete, this time at inferno! Was extremely smooth and took hardly no time at all. Thanks again!",
        author: "mister"
    },
    {
        id: "rev-19",
        source: "Discord",
        service: "Quiver",
        quote: "Panda did quiver fast services thanks man!",
        author: "Luftballon"
    },
    {
        id: "rev-20",
        source: "Discord",
        service: "Inferno",
        quote: "finished an infernal for me yesterday . nice and easy process",
        author: "Kieran [IF]"
    },
    {
        id: "rev-21",
        source: "Discord",
        service: "Prayer",
        quote: "Amazing services as always, I wouldn\u2019t go with anyone but these guys. Smooth 200m gp transaction time go get 99 prayer!!!!!",
        author: "Fred;)"
    },
    {
        id: "rev-22",
        source: "Discord",
        service: "Inferno & Quiver",
        quote: "Great service, highly trusted with billions in gear. Did inferno and quiver super quick. 10/10 would recommend",
        author: "cris9817"
    },
    {
        id: "rev-23",
        source: "Discord",
        service: "General",
        quote: "10/10 service",
        author: "Bowhunter"
    },
    {
        id: "rev-24",
        source: "Discord",
        service: "General",
        quote: "I Love panda",
        author: "perico"
    },
    {
        id: "rev-25",
        source: "Sythe",
        service: "Inferno",
        quote: "Bought inferno cape for a great price!!! Couldn't be happier!",
        author: "OGDeadHacker"
    },
    {
        id: "rev-26",
        source: "Sythe",
        service: "Combat Achievements",
        quote: "Vouch did some CA points on my iron (75 pts)",
        author: "memelordo"
    },
    {
        id: "rev-27",
        source: "Sythe",
        service: "Inferno",
        quote: "Got me an infernal cape through parsec. Easy to work with, professional, and quick service. Would highly recommend!",
        author: "Gibbro"
    },
    {
        id: "rev-28",
        source: "Sythe",
        service: "TOA Fang Kit & CAs",
        quote: "Got me TOA fang kit + combat achievements. Went very smooth and really fast thanks again!",
        author: "Legendpkz"
    },
    {
        id: "rev-29",
        source: "Sythe",
        service: "Colosseum & Quiver",
        quote: "Did the colosseum for me for the quiver, one and done. Did it with a tent whip, 25 minute completion time and half the CA's done. Very easy to do business with.",
        author: "Cobine"
    }
];