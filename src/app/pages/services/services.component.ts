import {Component, computed, inject, signal} from "@angular/core";
import {Title} from "@angular/platform-browser";
import {
    ACCEPTED_PAYMENTS_HEADING,
    BRAND_NAME,
    CUSTOM_TICKET_COPY,
    CUSTOM_TICKET_CTA,
    CUSTOM_TICKET_HEADLINE,
    DISCORD_INVITE_URL,
    PAYMENT_RAILS,
    TRUST_FOOTER_ESCROW_NOTE,
    TRUST_FOOTER_RETRY_NOTE,
    TRUST_FOOTER_SAFETY_NOTE
} from "../../../constants/site.constants";
import {
    GearScreenshot,
    MISSING_REQUIREMENTS_NOTE,
    PARSEC_HEADLINE,
    PARSEC_SUBCOPY,
    ServiceMode,
    SERVICES_CATALOG,
    ServiceSection,
    ServiceTierPrice
} from "../../data/services.catalog";

const SERVICES_SELECTOR = "app-services";
const SERVICES_STYLE_URL = "./services.component.css";
const SERVICES_PAGE_TITLE_SUFFIX = " - Services";
const DEFAULT_SERVICE_ID: ServiceSection["id"] = "infernal-cape";
const DEFAULT_MODE: ServiceMode = "login";
const DEFAULT_TIER_ID = "inf-max";
const COMBAT_ACHIEVEMENTS_ID: ServiceSection["id"] = "combat-achievements";
const DIZANAS_QUIVER_ID: ServiceSection["id"] = "dizanas-quiver";
const BLOOD_TORVA_ID: ServiceSection["id"] = "blood-torva";
const INFERNAL_BG_IMAGE_PATH = "/images/bg_inferno.webp";
const QUIVER_BG_IMAGE_PATH = "/images/bg_colosseum.webp";
const COMBAT_ACHIEVEMENTS_BG_IMAGE_PATH = "/images/bg_combats.webp";
const BLOOD_TORVA_BG_IMAGE_PATH = "/images/bg_vardorvis.webp";
const SERVICE_BG_IMAGES: Record<ServiceSection["id"], string> = {
    [DEFAULT_SERVICE_ID]: INFERNAL_BG_IMAGE_PATH,
    [DIZANAS_QUIVER_ID]: QUIVER_BG_IMAGE_PATH,
    [COMBAT_ACHIEVEMENTS_ID]: COMBAT_ACHIEVEMENTS_BG_IMAGE_PATH,
    [BLOOD_TORVA_ID]: BLOOD_TORVA_BG_IMAGE_PATH
};
const REMOTE_TICKET_LABEL = "Ticket for remote";
const LOGIN_MODE_LABEL = "Login";
const REMOTE_MODE_LABEL = "Parsec";
const MANDATORY_REQUIREMENTS_TEXT =
    "Mandatory: Rigour (except Zerk/Pure), stamina/prayer supplies, and matching weapon/gear setup.";
const LAST_UPDATED_TEXT = "Setups verified for current OSRS balance (2026)";
const RIGOUR_ASSUMPTION_TEXT = "All prices assume rigour is available except for zerk/pure.";
const CA_MANDATORY_REQUIREMENTS_TEXT =
    "Mandatory: Task prerequisites (Slayer task / Bowfa / Tbow / Shadow where noted); remote incurs upcharge.";
const CA_LAST_UPDATED_TEXT = "Task list verified for current OSRS balance (2026)";
const QUIVER_MANDATORY_REQUIREMENTS_TEXT =
    "Mandatory: Rigour (except Zerk/Pure), Colosseum access, and matching ranged/melee switch.";
const QUIVER_SUMMARY_TEXT =
    "All prices assume rigour is available except for zerk/pure. Discount for bulk orders.";
const BLOOD_TORVA_MANDATORY_REQUIREMENTS_TEXT =
    "Mandatory: DT2 awakened orbs/access, melee/ranged/mage switches per boss, and stamina/brew stock.";
const BLOOD_TORVA_LAST_UPDATED_TEXT = "Rates verified for current OSRS balance (2026)";
const SERVICES_TEMPLATE = `
        <main class="services-page mx-auto max-w-5xl px-6 py-14" [attr.data-theme]="selectedServiceId()">
            @if (activeBackgroundImage(); as bgImage) {
                <div class="services-bg-media" aria-hidden="true">
                    <img
                            [src]="bgImage"
                            alt=""
                            decoding="async"
                            class="services-bg-image"
                    />
                </div>
            }

            <section class="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
                <div>
                    <p class="font-mono text-xs uppercase tracking-widest text-amber-bright">
                        {{ parsecHeadline }}
                    </p>
                    <h1 class="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                        {{ activeService().title }}
                    </h1>
                    <p class="mt-2 max-w-2xl text-sm text-silver">
                        {{ parsecSubcopy }}
                    </p>
                </div>
                <a
                        [href]="discordInviteUrl"
                        target="_blank"
                        rel="noreferrer"
                        class="shrink-0 rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-amber-bright"
                >
                    Open Ticket
                </a>
            </section>

            <div class="mt-8 space-y-4">
                <div class="flex flex-wrap gap-2" role="tablist" aria-label="Services">
                    @for (service of catalog; track service.id) {
                        <button
                                type="button"
                                role="tab"
                                [attr.aria-selected]="selectedServiceId() === service.id"
                                (click)="selectService(service.id)"
                                class="rounded-md border px-3.5 py-2 text-sm transition"
                                [class.border-amber]="selectedServiceId() === service.id"
                                [class.bg-amber]="selectedServiceId() === service.id"
                                [class.text-obsidian]="selectedServiceId() === service.id"
                                [class.font-semibold]="selectedServiceId() === service.id"
                                [class.border-hairline]="selectedServiceId() !== service.id"
                                [class.bg-charcoal]="selectedServiceId() !== service.id"
                                [class.text-silver]="selectedServiceId() !== service.id"
                        >
                            {{ service.title }}
                        </button>
                    }
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-hairline bg-charcoal px-4 py-3">
                    <span class="font-mono text-xs uppercase tracking-wider text-silver">
                        Delivery Mode Filter
                    </span>
                    <div class="inline-flex rounded-md border border-hairline bg-obsidian p-1 font-mono text-xs">
                        <button
                                type="button"
                                (click)="mode.set('login')"
                                class="rounded px-3.5 py-1.5 transition"
                                [class.bg-amber]="mode() === 'login'"
                                [class.text-obsidian]="mode() === 'login'"
                                [class.font-semibold]="mode() === 'login'"
                                [class.text-silver]="mode() !== 'login'"
                        >
                            Login
                        </button>
                        <button
                                type="button"
                                (click)="mode.set('remote')"
                                class="rounded px-3.5 py-1.5 transition"
                                [class.bg-amber]="mode() === 'remote'"
                                [class.text-obsidian]="mode() === 'remote'"
                                [class.font-semibold]="mode() === 'remote'"
                                [class.text-silver]="mode() !== 'remote'"
                        >
                            Parsec
                        </button>
                    </div>
                </div>
            </div>

            <section class="mt-8 rounded-xl border border-hairline bg-charcoal p-6 sm:p-8">
                @if (visibleMandatorySummary(); as mandatorySummary) {
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <p class="text-sm font-medium text-ink">{{ mandatorySummary }}</p>
                        @if (visibleLastUpdatedLabel(); as lastUpdatedLabel) {
                            <span class="font-mono text-xs text-amber-bright">{{ lastUpdatedLabel }}</span>
                        }
                    </div>
                } @else if (visibleLastUpdatedLabel(); as lastUpdatedLabel) {
                    <div class="flex justify-end">
                        <span class="font-mono text-xs text-amber-bright">{{ lastUpdatedLabel }}</span>
                    </div>
                }
                @if (visibleSummary(); as summary) {
                    <p class="mt-2 text-sm text-silver">{{ summary }}</p>
                }
                <p class="mt-1.5 text-xs text-muted">{{ missingRequirementsNote }}</p>

                <div class="mt-6 space-y-2.5">
                    @for (tier of activeService().tiers; track tier.id) {
                        <button
                                type="button"
                                (click)="selectTier(tier)"
                                class="flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3.5 text-left transition tabular-nums-ui"
                                [class.border-amber]="selectedTierId() === tier.id"
                                [class.border-t-2]="selectedTierId() === tier.id"
                                [class.bg-surface-elevated]="selectedTierId() === tier.id"
                                [class.border-hairline]="selectedTierId() !== tier.id"
                                [class.bg-obsidian/60]="selectedTierId() !== tier.id"
                                [class.hover:border-amber/60]="selectedTierId() !== tier.id"
                                >
                        <div class="space-y-1">
                            <p class="text-sm font-semibold text-ink">{{ tier.label }}</p>
                            <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] text-silver">
                                <span class="rounded bg-charcoal px-2 py-0.5 text-amber-bright">
                                        {{ mode() === 'login' ? 'Login' : 'Parsec' }}
                                    </span>
                            </div>
                            @if (tier.note) {
                                <p class="text-xs text-muted">{{ tier.note }}</p>
                            }
                            @if (mode() === 'remote' && tier.remoteTicketReason) {
                                <p class="text-xs text-amber-bright">{{ tier.remoteTicketReason }}</p>
                            }
                        </div>
                        <span class="shrink-0 font-mono text-lg font-bold text-amber-bright">
                                @if (mode() === 'login' && tier.loginUsd > 0) {
                                    \${{ tier.loginUsd }}
                                } @else if (mode() === 'remote' && tier.remoteUsd > 0) {
                                    \${{ tier.remoteUsd }}
                                } @else {
                                    Ticket for remote
                                }
                            </span>
                        </button>
                    }
                </div>

                <div class="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-amber/40 bg-obsidian px-4 py-3 text-xs">
                    <div class="text-silver">
                        Selected booking state:
                        <strong class="text-ink">{{ activeService().title }}</strong>
                        ·
                        <strong class="text-ink">{{ activeTier().label }}</strong>
                        ·
                        <span class="font-mono text-amber-bright">
                            {{ mode() === 'login' ? 'Login' : 'Parsec' }} — {{ activeTierPriceLabel() }}
                        </span>
                    </div>
                    <a
                            [href]="discordInviteUrl"
                            target="_blank"
                            rel="noreferrer"
                            class="rounded bg-amber px-3.5 py-1.5 font-semibold text-obsidian hover:bg-amber-bright"
                    >
                        Order now
                    </a>
                </div>

                @if (activeService().screenshots.length > 0) {
                    <div class="mt-8">
                        <p class="font-mono text-xs uppercase tracking-widest text-silver">
                            Required Gear (Click to Expand)
                        </p>
                        <div class="mt-3 grid gap-4 sm:grid-cols-3">
                            @for (shot of activeService().screenshots; track shot.id) {
                                <button
                                        type="button"
                                        (click)="activeShot.set(shot)"
                                        class="group overflow-hidden rounded-lg border text-left transition"
                                        [class.border-amber]="highlightedShotId() === shot.id"
                                        [class.bg-surface-elevated]="highlightedShotId() === shot.id"
                                        [class.border-hairline]="highlightedShotId() !== shot.id"
                                        [class.bg-obsidian]="highlightedShotId() !== shot.id"
                                >
                                    <img
                                            [src]="shot.imagePath"
                                            [alt]="activeService().title + ' - ' + shot.label"
                                            loading="lazy"
                                            class="h-44 w-full object-cover transition group-hover:opacity-95"
                                    />
                                    <div class="flex items-center justify-between px-3 py-2.5 font-mono text-xs text-ink">
                                        <span>{{ shot.label }}</span>
                                        <span class="text-amber-bright">Expand</span>
                                    </div>
                                </button>
                            }
                        </div>
                    </div>
                }
            </section>

            <section class="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-hairline bg-charcoal p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                    <h2 class="text-xl font-bold tracking-tight text-ink">{{ customTicketHeadline }}</h2>
                    <p class="mt-2 max-w-2xl text-sm text-silver">{{ customTicketCopy }}</p>
                </div>
                <a
                        [href]="discordInviteUrl"
                        target="_blank"
                        rel="noreferrer"
                        class="w-full shrink-0 rounded-md bg-amber px-6 py-3.5 text-center text-sm font-semibold text-obsidian transition hover:bg-amber-bright sm:w-auto"
                >
                    {{ customTicketCta }}
                </a>
            </section>

            <footer class="mt-10 rounded-xl border border-hairline bg-charcoal p-6 text-xs text-silver">
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="mr-2 font-mono font-semibold text-ink">{{ acceptedPaymentsHeading }}:</span>
                        @for (rail of paymentRails; track rail) {
                            <span class="rounded border border-hairline bg-surface-elevated px-2.5 py-1 font-mono text-amber-bright">
                                {{ rail }}
                            </span>
                        }
                    </div>
                    <span class="font-mono text-muted">Tickets only</span>
                </div>
                <div class="mt-4 grid gap-3 border-t border-hairline pt-4 md:grid-cols-3">
                    <p>{{ escrowNote }}</p>
                    <p>{{ retryNote }}</p>
                    <p>{{ safetyNote }}</p>
                </div>
            </footer>

            @if (activeShot(); as shot) {
                <div
                        class="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-6"
                        (click)="activeShot.set(null)"
                >
                    <div
                            class="max-w-3xl rounded-xl border border-hairline bg-charcoal p-4"
                            (click)="$event.stopPropagation()"
                    >
                        <div class="mb-3 flex items-center justify-between gap-4">
                            <div>
                                <span class="font-mono text-sm text-amber-bright">{{ shot.label }}</span>
                                @if (shot.requirementsNote) {
                                    <p class="mt-1 text-xs text-silver">{{ shot.requirementsNote }}</p>
                                }
                            </div>
                            <button
                                    type="button"
                                    (click)="activeShot.set(null)"
                                    class="rounded border border-hairline bg-obsidian px-3 py-1 font-mono text-xs text-ink"
                            >
                                Close
                            </button>
                        </div>
                        <img [src]="shot.imagePath" [alt]="shot.label" class="max-h-[75vh] w-full object-contain"/>
                    </div>
                </div>
            }
        </main>
    `;

@Component({
    selector: SERVICES_SELECTOR,
    styleUrl: SERVICES_STYLE_URL,
    template: SERVICES_TEMPLATE
})
export class Services {
    private readonly title = inject(Title);

    readonly catalog = SERVICES_CATALOG;
    readonly parsecHeadline = PARSEC_HEADLINE;
    readonly parsecSubcopy = PARSEC_SUBCOPY;
    readonly missingRequirementsNote = MISSING_REQUIREMENTS_NOTE;
    readonly customTicketHeadline = CUSTOM_TICKET_HEADLINE;
    readonly customTicketCopy = CUSTOM_TICKET_COPY;
    readonly customTicketCta = CUSTOM_TICKET_CTA;
    readonly discordInviteUrl = DISCORD_INVITE_URL;
    readonly paymentRails = PAYMENT_RAILS;
    readonly acceptedPaymentsHeading = ACCEPTED_PAYMENTS_HEADING;
    readonly escrowNote = TRUST_FOOTER_ESCROW_NOTE;
    readonly retryNote = TRUST_FOOTER_RETRY_NOTE;
    readonly safetyNote = TRUST_FOOTER_SAFETY_NOTE;

    readonly selectedServiceId = signal<ServiceSection["id"]>(DEFAULT_SERVICE_ID);
    readonly mode = signal<ServiceMode>(DEFAULT_MODE);
    readonly activeShot = signal<GearScreenshot | null>(null);
    readonly selectedTierId = signal<string>(DEFAULT_TIER_ID);

    readonly activeService = computed(
        () => this.catalog.find((item) => item.id === this.selectedServiceId()) ?? this.catalog[0]
    );

    readonly activeBackgroundImage = computed(() => {
        const bgImage = SERVICE_BG_IMAGES[this.selectedServiceId()];
        return bgImage && bgImage.trim().length > 0 ? bgImage : null;
    });

    readonly visibleMandatorySummary = computed(() => {
        const service = this.activeService();
        if (service.mandatorySummary === MANDATORY_REQUIREMENTS_TEXT) {
            return "";
        }
        if (service.id === COMBAT_ACHIEVEMENTS_ID && service.mandatorySummary === CA_MANDATORY_REQUIREMENTS_TEXT) {
            return "";
        }
        if (service.id === DIZANAS_QUIVER_ID && service.mandatorySummary === QUIVER_MANDATORY_REQUIREMENTS_TEXT) {
            return "";
        }
        if (service.id === BLOOD_TORVA_ID && service.mandatorySummary === BLOOD_TORVA_MANDATORY_REQUIREMENTS_TEXT) {
            return "";
        }
        return service.mandatorySummary;
    });

    readonly visibleLastUpdatedLabel = computed(() => {
        const service = this.activeService();
        if (service.lastUpdatedLabel === LAST_UPDATED_TEXT) {
            return "";
        }
        if (service.id === COMBAT_ACHIEVEMENTS_ID && service.lastUpdatedLabel === CA_LAST_UPDATED_TEXT) {
            return "";
        }
        if (service.id === BLOOD_TORVA_ID && service.lastUpdatedLabel === BLOOD_TORVA_LAST_UPDATED_TEXT) {
            return "";
        }
        return service.lastUpdatedLabel;
    });

    readonly visibleSummary = computed(() => {
        const service = this.activeService();
        if (service.summary === RIGOUR_ASSUMPTION_TEXT) {
            return "";
        }
        if (service.id === DIZANAS_QUIVER_ID && service.summary === QUIVER_SUMMARY_TEXT) {
            return "";
        }
        return service.summary;
    });

    readonly activeTier = computed(
        () =>
            this.activeService().tiers.find((tier) => tier.id === this.selectedTierId()) ??
            this.activeService().tiers[0]
    );

    readonly highlightedShotId = computed(() => this.activeTier().linkedShotId ?? null);

    readonly activeTierPriceLabel = computed(() => {
        const tier = this.activeTier();
        if (this.mode() === "login" && tier.loginUsd > 0) {
            return `$${tier.loginUsd}`;
        }
        if (this.mode() === "remote" && tier.remoteUsd > 0) {
            return `$${tier.remoteUsd}`;
        }
        return REMOTE_TICKET_LABEL;
    });

    constructor() {
        this.title.setTitle(`${BRAND_NAME}${SERVICES_PAGE_TITLE_SUFFIX}`);
    }

    selectService(serviceId: ServiceSection["id"]): void {
        this.selectedServiceId.set(serviceId);
        const firstTier = this.catalog.find((item) => item.id === serviceId)?.tiers[0];
        if (firstTier) {
            this.selectedTierId.set(firstTier.id);
        }
    }

    selectTier(tier: ServiceTierPrice): void {
        this.selectedTierId.set(tier.id);
    }

    getModeLabel(): string {
        return this.mode() === "login" ? LOGIN_MODE_LABEL : REMOTE_MODE_LABEL;
    }
}