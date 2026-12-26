import {DISCORD_INVITE_URL, EPVP_THREAD_URL, SYTHE_THREAD_URL} from "./site.constants";

export const FAQ_NAV_LABEL = "FAQ";
export const FAQ_SECTION_TITLE = "FAQ";
export const FAQ_PAGE_ROUTE = "/faq";
export const FAQ_FRAGMENT = "faq";

export interface FaqItem {
    readonly question: string;
    readonly answer: string;
    readonly links?: readonly { readonly label: string; readonly href: string }[];
}

export const FAQ_ITEMS: readonly FaqItem[] = [
    {
        question: "How can you offer Infernal Capes cheaper than other servers?",
        answer:
            "I don’t use workers or ticket managers. I do all services myself. That saves cost, but you may have to wait for a reply if I’m asleep."
    },
    {
        question: "What does the process look like if I want to buy an Infernal Cape?",
        answer:
            "You create a ticket and I'll quote a price depending on your gear and stats. Once payment is received, the service begins."
    },
    {
        question: "How does remote service work?",
        answer:
            "You don’t need to share login details. I use Parsec to connect to your PC and complete the service remotely."
    },
    {
        question: "How long does it take from placing the order to getting my service?",
        answer:
            "Usually same-day service. Just ask in the ticket. Infernal Cape takes 70–90 minutes on average."
    },
    {
        question: "Why should I trust you?",
        answer:
            "I’ve been active in the OSRS black market since 2011 (provable). I'm a $300 donor on Sythe with vouches there and in our feedback channel.",
        links: [
            {label: "Elitepvpers", href: EPVP_THREAD_URL},
            {label: "Sythe", href: SYTHE_THREAD_URL},
            {label: "⭐feedback", href: DISCORD_INVITE_URL}
        ]
    },
    {
        question: "What happens if you die during Inferno or Colosseum?",
        answer:
            "If it’s my mistake, I redo the service or refund you. If it's a remote service and I die due to your connection, I redo via login at no extra cost."
    },
    {
        question: "I thought doing Inferno via login gets your cape removed?",
        answer:
            "Both login and remote services are technically bannable, but Jagex hasn't enforced this for years. I’ve had zero issues with login or remote services."
    },
    {
        question: "I don't have all the requirements for a service, can I still order it?",
        answer:
            "Yes. Missing items/stats? You’ll be upcharged accordingly. Just open a ticket for a quote."
    },
    {
        question: "I don't have any of the payment methods you accept, what now?",
        answer:
            "You can buy OSRS GP and pay using that. I’ll point you to trusted GP sellers that accept your preferred method."
    }
];