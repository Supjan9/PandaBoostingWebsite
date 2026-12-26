export type ServiceMode = 'login' | 'remote';

export interface GearScreenshot {
    readonly id: string;
    readonly label: string;
    readonly imagePath: string;
    readonly requirementsNote?: string;
}

export interface ServiceTierPrice {
    readonly id: string;
    readonly label: string;
    readonly loginUsd: number;
    readonly remoteUsd: number;
    readonly durationLabel: string;
    readonly eligibilityLabel: string;
    readonly linkedShotId?: string;
    readonly note?: string;
    readonly remoteTicketReason?: string;
}

export interface ServiceSection {
    readonly id: 'infernal-cape' | 'dizanas-quiver' | 'blood-torva' | 'combat-achievements';
    readonly title: string;
    readonly summary: string;
    readonly mandatorySummary: string;
    readonly lastUpdatedLabel: string;
    readonly tiers: readonly ServiceTierPrice[];
    readonly screenshots: readonly GearScreenshot[];
}

export const PARSEC_HEADLINE = 'No Login Details Required — Remote Services via Parsec';
export const PARSEC_SUBCOPY =
    'Book via login or remote through Parsec without ever sharing your login details.';
export const MISSING_REQUIREMENTS_NOTE =
    'Missing required gear, stats, or prayers? You can still open a ticket and ask for a quote.';

export const SERVICES_CATALOG: readonly ServiceSection[] = [
    {
        id: 'infernal-cape',
        title: 'Infernal Cape',
        summary: 'All prices assume rigour is available except for zerk/pure.',
        mandatorySummary: 'Mandatory: Rigour (except Zerk/Pure), stamina/prayer supplies, and matching weapon/gear setup.',
        lastUpdatedLabel: 'Setups verified for current OSRS balance (2026)',
        tiers: [
            {
                id: 'inf-max',
                label: 'Max Stats + Max setup',
                loginUsd: 29,
                remoteUsd: 39,
                durationLabel: '~60–90m',
                eligibilityLabel: 'Main / Rigour',
                linkedShotId: 'inf-1'
            },
            {
                id: 'inf-bowfa',
                label: 'Max Stats/Gear + Bowfa',
                loginUsd: 35,
                remoteUsd: 45,
                durationLabel: '~75–105m',
                eligibilityLabel: 'Main / Rigour',
                linkedShotId: 'inf-2'
            },
            {
                id: 'inf-acb',
                label: 'Max Stats/Gear + ACB',
                loginUsd: 40,
                remoteUsd: 50,
                durationLabel: '~90–120m',
                eligibilityLabel: 'Main / Rigour',
                linkedShotId: 'inf-3'
            },
            {
                id: 'inf-zerk-tbow',
                label: 'Zerk Max Stats/Gear + Tbow',
                loginUsd: 49,
                remoteUsd: 0,
                durationLabel: '~75–110m',
                eligibilityLabel: 'Zerk / No Rigour req',
                linkedShotId: 'inf-1',
                note: 'Ticket for remote',
                remoteTicketReason:
                    'Parsec remote on Zerk + Tbow requires a ticket to confirm input latency, spec/tick routing, and schedule.'
            }
        ],
        screenshots: [
            {
                id: 'inf-1',
                label: 'Tbow Setup',
                imagePath: '/images/Inferno_Tbow.png',
                requirementsNote: 'Assumes Rigour (except Zerk/Pure), Twisted bow, blowpipe/backup, and prayer/restore loadouts.'
            },
            {
                id: 'inf-2',
                label: 'Bowfa Setup',
                imagePath: '/images/Bowfa_Inferno.jpg',
                requirementsNote: 'Assumes Rigour, full Crystal armor + Bowfa, and high-defence/prayer inventory.'
            },
            {
                id: 'inf-3',
                label: 'Crossbow Setup',
                imagePath: '/images/Inferno_Crossbow.png',
                requirementsNote: 'Assumes Rigour, Armadyl crossbow setup, and conservative wave-solver supplies.'
            }
        ]
    },
    {
        id: 'dizanas-quiver',
        title: 'Dizanas Quiver',
        summary: 'All prices assume rigour is available except for zerk/pure. Discount for bulk orders.',
        mandatorySummary: 'Mandatory: Rigour (except Zerk/Pure), Colosseum access, and matching ranged/melee switch.',
        lastUpdatedLabel: 'Setups verified for current OSRS balance (2026)',
        tiers: [
            {
                id: 'dq-max',
                label: 'Max Stats/Gear + Max gear',
                loginUsd: 27,
                remoteUsd: 37,
                durationLabel: '~30–45m',
                eligibilityLabel: 'Main / Rigour',
                linkedShotId: 'dq-2'
            },
            {
                id: 'dq-tbow-whip',
                label: 'Max Stats/Gear + Tbow/Whip',
                loginUsd: 30,
                remoteUsd: 40,
                durationLabel: '~35–50m',
                eligibilityLabel: 'Main / Rigour',
                linkedShotId: 'dq-2'
            },
            {
                id: 'dq-bowfa-whip',
                label: 'Max Stats/Gear + Bowfa/Whip',
                loginUsd: 33,
                remoteUsd: 43,
                durationLabel: '~40–60m',
                eligibilityLabel: 'Main / Rigour',
                linkedShotId: 'dq-1'
            },
            {
                id: 'dq-zerk-tbow',
                label: 'Zerk + Tbow',
                loginUsd: 36,
                remoteUsd: 46,
                durationLabel: '~40–60m',
                eligibilityLabel: 'Zerk',
                linkedShotId: 'dq-2'
            },
            {
                id: 'dq-pure-tbow',
                label: 'Def 1 Pure + Tbow',
                loginUsd: 39,
                remoteUsd: 49,
                durationLabel: '~45–65m',
                eligibilityLabel: '1 Def Pure',
                linkedShotId: 'dq-2'
            }
        ],
        screenshots: [
            {
                id: 'dq-1',
                label: 'Bowfa Setup',
                imagePath: '/images/Bowfa_Quiver.jpg',
                requirementsNote: 'Bowfa + Crystal setup with melee finisher and wave-stacking supplies.'
            },
            {
                id: 'dq-2',
                label: 'Max Colosseum Setup',
                imagePath: '/images/Max_Colosseum.png',
                requirementsNote: 'High-DPS Colosseum setup assuming Rigour on main accounts.'
            }
        ]
    },
    {
        id: 'blood-torva',
        title: 'Blood Torva',
        summary: 'Leviathan, Vardorvis, Duke, and Whisperer bundles with login and remote pricing.',
        mandatorySummary: 'Mandatory: DT2 awakened orbs/access, melee/ranged/mage switches per boss, and stamina/brew stock.',
        lastUpdatedLabel: 'Rates verified for current OSRS balance (2026)',
        tiers: [
            {
                id: 'bt-max',
                label: 'Max Stats/Gear + Max gear',
                loginUsd: 65,
                remoteUsd: 75,
                durationLabel: 'Varies',
                eligibilityLabel: 'Main / 4 Bosses'
            }
        ],
        screenshots: []
    },
    {
        id: 'combat-achievements',
        title: 'Combat Achievements',
        summary:
            'Combat achievement bundles for the bosses do not include kc tasks but all kc in a single trip tasks are included. E.g. 50 Zilyana kc in one trip will be included. Prices assume login and max gear. Remote will be upcharged.',
        mandatorySummary: 'Mandatory: Task prerequisites (Slayer task / Bowfa / Tbow / Shadow where noted); remote incurs upcharge.',
        lastUpdatedLabel: 'Task list verified for current OSRS balance (2026)',
        tiers: [
            {label: 'All Regular Gauntlet tasks', loginUsd: 20, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'All Corrupted Gauntlet tasks', loginUsd: 30, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'All Bandos tasks (bowfa req)', loginUsd: 25, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Bowfa req', note: 'Remote upcharge'},
            {label: 'All Kril tasks (slay task)', loginUsd: 25, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Slayer task', note: 'Remote upcharge'},
            {label: 'All Zilyana tasks (tbow or shadow)', loginUsd: 40, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Tbow/Shadow', note: 'Remote upcharge'},
            {label: 'All Kree tasks (slay task)', loginUsd: 29, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Slayer task', note: 'Remote upcharge'},
            {label: 'All Nex tasks', loginUsd: 20, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'All Tzhaar-Challenge tasks', loginUsd: 24, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Nibblers, Begone!', loginUsd: 5, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Playing with Jads', loginUsd: 5, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Nibbler Chaser', loginUsd: 10, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Jad? What Are You Doing Here?', loginUsd: 8, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Inferno Speed-Runner', loginUsd: 8, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'The Floor Is Lava', loginUsd: 10, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Facing Jad Head-on II', loginUsd: 15, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: "Wasn't Even Close", loginUsd: 10, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {
                label: 'Inferno Bundle all tasks (including 5kc task)',
                loginUsd: 230,
                remoteUsd: 0,
                durationLabel: 'Multi-run',
                eligibilityLabel: 'Bundle',
                note: 'Remote upcharge'
            },
            {label: 'Showboating', loginUsd: 26, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'I brought Mine Too', loginUsd: 26, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Colosseum Speed-Runner', loginUsd: 22, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Slow Dancing in the Sand', loginUsd: 30, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Reinforcements', loginUsd: 39, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Perfect Footwork', loginUsd: 34, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {
                label: 'Colosseum Bundle all tasks (including 10kc task)',
                loginUsd: 170,
                remoteUsd: 0,
                durationLabel: 'Multi-run',
                eligibilityLabel: 'Bundle',
                note: 'Remote upcharge'
            },
            {label: 'All Phosani tasks', loginUsd: 28, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'All Muspah tasks', loginUsd: 27, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Regular Nightmare Bundle', loginUsd: 30, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Undying Raider (Solo)', loginUsd: 5, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Solo', note: 'Remote upcharge'},
            {label: 'Putting it Olm the Line (Solo)', loginUsd: 8, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Solo', note: 'Remote upcharge'},
            {label: 'A Not so Special Lizard (Solo)', loginUsd: 12, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Solo', note: 'Remote upcharge'},
            {label: 'Perfect Olm (Solo)', loginUsd: 30, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Solo', note: 'Remote upcharge'},
            {label: 'Olm Speedrunner', loginUsd: 16, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'CM Olm Speedrunner', loginUsd: 22, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Facing Jad Head-on', loginUsd: 13, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Denying the Healers', loginUsd: 11, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: "You didn'Say anything About a Bat", loginUsd: 11, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Denying the Healers II', loginUsd: 13, remoteUsd: 0, durationLabel: 'Quick', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'No Time for a Drink', loginUsd: 28, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Fight Caves Speed-Runner', loginUsd: 22, remoteUsd: 0, durationLabel: 'Run', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'Jad Bundle (with Slayer Task)', loginUsd: 75, remoteUsd: 0, durationLabel: 'Bundle', eligibilityLabel: 'Slayer task', note: 'Remote upcharge'},
            {label: 'All Delve tasks', loginUsd: 100, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'},
            {label: 'All Yama tasks', loginUsd: 85, remoteUsd: 0, durationLabel: 'Session', eligibilityLabel: 'Login base', note: 'Remote upcharge'}
        ].map((tier, index) => ({
            ...tier,
            id: `ca-${index + 1}`
        })),
        screenshots: []
    }
];