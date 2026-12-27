import {Component, computed, inject, signal} from "@angular/core";
import {Title} from "@angular/platform-browser";
import {RouterLink} from "@angular/router";
import {
    ACCEPTED_PAYMENTS_HEADING,
    AVG_COMPLETION_TIME,
    BRAND_NAME,
    COMPLETED_CAPES_COUNT,
    DISCORD_INVITE_URL,
    DISCORD_MEMBER_COUNT,
    HOME_SERVICE_CTA_LABEL,
    HOME_SERVICES_FOOTER_NOTE,
    HOME_SERVICES_SUBCOPY,
    OPERATOR_ORIGIN,
    PAYMENT_RAILS,
    REVIEW_FILTERS,
    ReviewFilter,
    REVIEWS,
    SERVICE_TIERS,
    SYTHE_THREAD_URL,
    TRUST_FOOTER_ESCROW_NOTE,
    TRUST_FOOTER_RETRY_NOTE,
    TRUST_FOOTER_SAFETY_NOTE
} from "../../../constants/site.constants";

const DEFAULT_DELIVERY_SUMMARY = "Login & Parsec";
const TICKET_DELIVERY_SUMMARY = "Ticket-scoped";
const SERVICES_SECTION_ID = "services";
const SERVICES_SECTION_HEADING = "Services";
const SERVICES_MATRIX_LINK_LABEL = "All gear setups & prices";
const SERVICES_CARD_META_LABEL = "Gear & prices";
const TOA_KITS_TIER_ID = "toa-kits";
const INFERNAL_CAPE_TIER_ID = "infernal-cape";
const QUIVER_TIER_ID = "dizanas-quiver";
const BLOOD_TORVA_TIER_ID = "blood-torva";
const COMBAT_ACHIEVEMENTS_TIER_ID = "combat-achievements";
const INFERNAL_CAPE_STARTING_NOTE = "Starts at $29.";
const QUIVER_STARTING_NOTE = "Starts at $27.";
const BLOOD_TORVA_COPY = "Awakened bosses in a bundle or individual kills.";
const COMBAT_ACHIEVEMENTS_COPY = "Combat achievement bundles for a variety of bosses.";
const HERO_STYLE_URL = "./home.component.css";
const HERO_BRAND_IMAGE_PATH = "/images/PandaBoosting_Small.jpg";
const HERO_INFERNAL_STAT_VALUE = "500+";
const HERO_INFERNAL_STAT_LABEL = "Infernal Capes";
const HERO_QUIVER_STAT_VALUE = "650+";
const HERO_QUIVER_STAT_LABEL = "Quivers";
const HERO_MEMBERS_STAT_LABEL = "Discord members";
const HERO_TURNAROUND_STAT_LABEL = "Avg turnaround";
const HERO_PROOF_LINK_LABEL = "Sythe vouches";
const HERO_PROOF_LINK_ARROW = "->";

@Component({
    selector: "app-home",
    imports: [RouterLink],
    styleUrl: HERO_STYLE_URL,
    template: `
        <main class="mx-auto max-w-6xl px-6">
            <section class="home-hero border-b border-hairline py-16 sm:py-24">
                <div class="home-hero-backdrop" aria-hidden="true">
                    <img
                            [src]="brandImagePath"
                            alt=""
                            width="512"
                            height="512"
                            decoding="async"
                            class="home-hero-backdrop-img"
                    />
                </div>

                <div class="relative z-10 max-w-4xl">
                    <p class="font-mono text-xs uppercase tracking-widest text-amber-bright">
                        {{ operatorOrigin }}
                    </p>
                    <h1 class="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                        Infernal Capes, Quivers and more based in Europe.
                    </h1>
                    <p class="mt-5 max-w-2xl text-base leading-relaxed text-silver">
                        Infernal Capes from <strong class="font-semibold text-amber-bright">$29</strong> and Quivers
                        from
                        <strong class="font-semibold text-amber-bright">$27</strong>.
                        All done by myself in Discord tickets
                        with
                        no
                        workers, no middleman, and Parsec remote options available.
                    </p>
                    <div class="mt-8 flex flex-wrap items-center gap-3">
                        <a
                                [href]="discordInviteUrl"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Join our Discord to order OSRS services"
                                class="rounded-md bg-amber px-5 py-3 text-sm font-semibold text-obsidian transition hover:bg-amber-bright"
                        >
                            Order via Discord Ticket
                        </a>
                        <a
                                routerLink="/services"
                                aria-label="Preview gear setups and live pricing"
                                class="rounded-md border border-hairline bg-surface-elevated/90 px-5 py-3 text-sm font-semibold text-ink transition hover:border-amber"
                        >
                            Check Gear &amp; Pricing
                        </a>
                    </div>
                </div>

                <div class="home-hero-metrics">
                    <div class="home-hero-metric">
                        <span class="home-hero-metric-value">{{ infernalStatValue }}</span>
                        <span class="home-hero-metric-label">{{ infernalStatLabel }}</span>
                    </div>
                    <div class="home-hero-metric">
                        <span class="home-hero-metric-value">{{ quiverStatValue }}</span>
                        <span class="home-hero-metric-label">{{ quiverStatLabel }}</span>
                    </div>
                    <div class="home-hero-metric">
                        <span class="home-hero-metric-value text-ink">{{ discordMemberCount }}</span>
                        <span class="home-hero-metric-label">{{ membersStatLabel }}</span>
                    </div>
                    <div class="home-hero-metric">
                        <span class="home-hero-metric-value text-ink">{{ avgCompletionTime }}</span>
                        <span class="home-hero-metric-label">{{ turnaroundStatLabel }}</span>
                    </div>
                    <a
                            [href]="sytheThreadUrl"
                            target="_blank"
                            rel="noreferrer"
                            class="home-hero-proof-link"
                    >
                        <span>{{ proofLinkLabel }}</span>
                        <span>{{ proofLinkArrow }}</span>
                    </a>
                </div>
            </section>

            <section id="${SERVICES_SECTION_ID}" class="border-b border-hairline py-16">
                <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <h2 class="text-2xl font-bold tracking-tight text-ink">${SERVICES_SECTION_HEADING}</h2>
                        <p class="mt-1.5 max-w-2xl text-sm text-silver">
                            {{ homeServicesSubcopy }}
                        </p>
                    </div>
                    <a routerLink="/services" class="shrink-0 font-mono text-xs text-amber-bright hover:underline">
                        ${SERVICES_MATRIX_LINK_LABEL}
                    </a>
                </div>
                <div class="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    @for (tier of visibleServiceTiers(); track tier.id) {
                        <a
                                routerLink="/services"
                                [fragment]="tier.id"
                                class="group flex flex-col justify-between rounded-xl border border-hairline bg-charcoal p-5 transition hover:border-amber/80"
                        >
                            <div>
                                <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-bright">
                                    <span>{{ getDeliverySummary(tier) }}</span>
                                </div>
                                <h3 class="mt-3 text-lg font-semibold text-ink">{{ tier.name }}</h3>
                                <p class="mt-2 text-sm text-muted">{{ getServiceCardNote(tier) }}</p>
                            </div>
                            <div class="mt-6 flex items-center justify-between border-t border-hairline pt-4 font-mono text-xs text-silver">
                                <span>${SERVICES_CARD_META_LABEL}</span>
                                <span class="text-amber-bright transition group-hover:translate-x-0.5">
                  {{ homeServiceCtaLabel }} -&gt;
                </span>
                            </div>
                        </a>
                    }
                </div>
                <p class="mt-5 font-mono text-xs text-muted">
                    {{ homeServicesFooterNote }}
                </p>
            </section>
            <section id="reviews" class="border-b border-hairline py-16">
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <h2 class="text-2xl font-bold tracking-tight text-ink">Reviews</h2>
                    <a routerLink="/reviews" class="font-mono text-xs text-amber-bright hover:underline">
                        All reviews -&gt;
                    </a>
                </div>
                <div class="mt-8 grid gap-4 md:grid-cols-2">
                    <article class="rounded-xl border border-hairline bg-charcoal p-5">
                        <div class="flex items-center justify-between font-mono text-xs text-amber-bright">
                            <span>Sythe</span>
                            <span>Quiver</span>
                        </div>
                        <p class="mt-3 text-sm text-ink">"got me quiver. for only 70m.. trusted with 1b bank. took him
                            less than 30 mins. fast and easy. 100% legit.. cheapest prices for infernal and quiver out
                            there dont waste ur time with anyone else. i was afraid cuz new account and not many
                            feedback but can vouch hes legit will come back for more"</p>
                        <p class="mt-4 text-xs text-muted">blkhebrew</p>
                    </article>
                    <article class="rounded-xl border border-hairline bg-charcoal p-5">
                        <div class="flex items-center justify-between font-mono text-xs text-amber-bright">
                            <span>Discord</span>
                            <span>Infernal Cape</span>
                        </div>
                        <p class="mt-3 text-sm text-ink">"Excellent service from start to finish! They logged into my
                            account and cleared some of the hardest content quickly and efficiently. Communication was
                            top tier, with regular updates every step of the way, so I always knew what was going on.
                            Professional, reliable, and clearly skilled at what they do. Everything was handled
                            smoothly, and I couldn’t be happier with the results. Highly recommend to anyone looking for
                            fast, quality service. Will definitely use them again!"</p>
                        <p class="mt-4 text-xs text-muted">The Animal</p>
                    </article>
                </div>
            </section>

            <section id="payments" class="py-16">
                <div class="rounded-xl border border-hairline bg-charcoal p-6 sm:p-8">
                    <h2 class="text-xl font-bold tracking-tight text-ink">{{ acceptedPaymentsHeading }}</h2>
                    <div class="mt-4 flex flex-wrap gap-2">
                        @for (rail of paymentRails; track rail) {
                            <span class="rounded-md border border-hairline bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-amber-bright">
                {{ rail }}
              </span>
                        }
                    </div>
                    <div class="mt-6 grid gap-3 border-t border-hairline pt-5 text-xs text-silver md:grid-cols-3">
                        <p>{{ escrowNote }}</p>
                        <p>{{ retryNote }}</p>
                        <p>{{ safetyNote }}</p>
                    </div>
                </div>
            </section>
        </main>
    `
})
export class Home {
    private readonly title = inject(Title);

    readonly brandName = BRAND_NAME;
    readonly brandImagePath = HERO_BRAND_IMAGE_PATH;
    readonly infernalStatValue = HERO_INFERNAL_STAT_VALUE;
    readonly infernalStatLabel = HERO_INFERNAL_STAT_LABEL;
    readonly quiverStatValue = HERO_QUIVER_STAT_VALUE;
    readonly quiverStatLabel = HERO_QUIVER_STAT_LABEL;
    readonly membersStatLabel = HERO_MEMBERS_STAT_LABEL;
    readonly turnaroundStatLabel = HERO_TURNAROUND_STAT_LABEL;
    readonly proofLinkLabel = HERO_PROOF_LINK_LABEL;
    readonly proofLinkArrow = HERO_PROOF_LINK_ARROW;
    readonly operatorOrigin = OPERATOR_ORIGIN;
    readonly discordInviteUrl = DISCORD_INVITE_URL;
    readonly sytheThreadUrl = SYTHE_THREAD_URL;
    readonly discordMemberCount = DISCORD_MEMBER_COUNT;
    readonly completedCapesCount = COMPLETED_CAPES_COUNT;
    readonly avgCompletionTime = AVG_COMPLETION_TIME;
    readonly paymentRails = PAYMENT_RAILS;
    readonly acceptedPaymentsHeading = ACCEPTED_PAYMENTS_HEADING;
    readonly escrowNote = TRUST_FOOTER_ESCROW_NOTE;
    readonly retryNote = TRUST_FOOTER_RETRY_NOTE;
    readonly safetyNote = TRUST_FOOTER_SAFETY_NOTE;
    readonly serviceTiers = SERVICE_TIERS;
    readonly reviewFilters = REVIEW_FILTERS;
    readonly homeServicesSubcopy = HOME_SERVICES_SUBCOPY;
    readonly homeServicesFooterNote = HOME_SERVICES_FOOTER_NOTE;
    readonly homeServiceCtaLabel = HOME_SERVICE_CTA_LABEL;
    readonly selectedFilter = signal<ReviewFilter>("All");

    constructor() {
        this.title.setTitle(`${this.brandName} - Endgame OSRS Services`);
    }

    readonly visibleServiceTiers = computed(() =>
        this.serviceTiers.filter((tier) => tier.id !== TOA_KITS_TIER_ID)
    );

    readonly filteredReviews = computed(() => {
        const active = this.selectedFilter();
        if (active === "All") {
            return REVIEWS;
        }
        return REVIEWS.filter((entry) => entry.source === active);
    });

    getDeliverySummary(tier: (typeof SERVICE_TIERS)[number]): string {
        return tier.loginFromUsd > 0 || tier.remoteFromUsd > 0
            ? DEFAULT_DELIVERY_SUMMARY
            : TICKET_DELIVERY_SUMMARY;
    }

    getServiceCardNote(tier: (typeof SERVICE_TIERS)[number]): string {
        switch (tier.id) {
            case INFERNAL_CAPE_TIER_ID:
                return INFERNAL_CAPE_STARTING_NOTE;
            case QUIVER_TIER_ID:
                return QUIVER_STARTING_NOTE;
            case BLOOD_TORVA_TIER_ID:
                return BLOOD_TORVA_COPY;
            case COMBAT_ACHIEVEMENTS_TIER_ID:
                return COMBAT_ACHIEVEMENTS_COPY;
            default:
                return tier.note;
        }
    }
}