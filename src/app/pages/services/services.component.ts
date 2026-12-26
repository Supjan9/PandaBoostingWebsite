import {Component, computed, inject, signal} from "@angular/core";
import {Title} from "@angular/platform-browser";
import {
    BRAND_NAME,
    CUSTOM_TICKET_COPY,
    CUSTOM_TICKET_CTA,
    CUSTOM_TICKET_HEADLINE,
    DISCORD_INVITE_URL,
    PAYMENT_RAILS
} from "../../../constants/site.constants";
import {
    GearScreenshot,
    MISSING_REQUIREMENTS_NOTE,
    PARSEC_HEADLINE,
    PARSEC_SUBCOPY,
    ServiceMode,
    SERVICES_CATALOG,
    ServiceSection
} from "../../data/services.catalog";

@Component({
    selector: "app-services",
    template: `
        <main class="mx-auto max-w-5xl px-6 py-14">
            <section class="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
                <div>
                    <p class="font-mono text-xs uppercase tracking-widest text-amber-bright">
                        {{ parsecHeadline }}
                    </p>
                    <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        {{ activeService().title }}
                    </h1>
                    <p class="mt-2 max-w-2xl text-sm text-muted">
                        {{ parsecSubcopy }}
                    </p>
                </div>
                <a
                        [href]="discordInviteUrl"
                        target="_blank"
                        rel="noreferrer"
                        class="shrink-0 rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-obsidian hover:bg-amber-bright"
                >
                    Open Ticket
                </a>
            </section>

            <div class="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div class="flex flex-wrap gap-2">
                    @for (service of catalog; track service.id) {
                        <button
                                type="button"
                                (click)="selectedServiceId.set(service.id)"
                                class="rounded-md px-3.5 py-2 text-sm transition"
                                [class.bg-amber]="selectedServiceId() === service.id"
                                [class.text-obsidian]="selectedServiceId() === service.id"
                                [class.font-semibold]="selectedServiceId() === service.id"
                                [class.bg-charcoal]="selectedServiceId() !== service.id"
                                [class.text-muted]="selectedServiceId() !== service.id"
                        >
                            {{ service.title }}
                        </button>
                    }
                </div>

                <div class="inline-flex rounded-md bg-charcoal p-1 font-mono text-xs">
                    <button
                            type="button"
                            (click)="mode.set('login')"
                            class="rounded px-3 py-1.5 transition"
                            [class.bg-obsidian]="mode() === 'login'"
                            [class.text-amber-bright]="mode() === 'login'"
                            [class.text-muted]="mode() !== 'login'"
                    >
                        Login
                    </button>
                    <button
                            type="button"
                            (click)="mode.set('remote')"
                            class="rounded px-3 py-1.5 transition"
                            [class.bg-obsidian]="mode() === 'remote'"
                            [class.text-amber-bright]="mode() === 'remote'"
                            [class.text-muted]="mode() !== 'remote'"
                    >
                        Parsec
                    </button>
                </div>
            </div>

            <section class="mt-8 rounded-xl bg-charcoal p-6 sm:p-8">
                <p class="text-sm text-muted">{{ activeService().summary }}</p>
                <p class="mt-2 text-xs text-muted">{{ missingRequirementsNote }}</p>

                <div class="mt-6 divide-y divide-hairline">
                    @for (tier of activeService().tiers; track tier.label) {
                        <div class="flex items-center justify-between gap-4 py-3.5">
                            <div>
                                <p class="text-sm font-medium text-ink">{{ tier.label }}</p>
                                @if (tier.note) {
                                    <p class="text-xs text-muted">{{ tier.note }}</p>
                                }
                            </div>
                            <span class="font-mono text-sm text-amber-bright">
                                @if (mode() === 'login' && tier.loginUsd > 0) {
                                    \${{ tier.loginUsd }}
                                } @else if (mode() === 'remote' && tier.remoteUsd > 0) {
                                    \${{ tier.remoteUsd }}
                                } @else {
                                    Ticket
                                }
                            </span>
                        </div>
                    }
                </div>

                @if (activeService().screenshots.length > 0) {
                    <div class="mt-8">
                        <p class="font-mono text-xs uppercase tracking-widest text-muted">Required Gear</p>
                        <div class="mt-3 grid gap-4 sm:grid-cols-3">
                            @for (shot of activeService().screenshots; track shot.id) {
                                <button
                                        type="button"
                                        (click)="activeShot.set(shot)"
                                        class="group overflow-hidden rounded-lg bg-obsidian text-left"
                                >
                                    <img
                                            [src]="shot.imagePath"
                                            [alt]="activeService().title + ' - ' + shot.label"
                                            loading="lazy"
                                            class="h-44 w-full object-cover transition group-hover:opacity-90"
                                    />
                                    <div class="px-3 py-2.5 font-mono text-xs text-ink">{{ shot.label }}</div>
                                </button>
                            }
                        </div>
                    </div>
                }
            </section>

            <section class="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-hairline bg-charcoal p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                    <h2 class="text-xl font-bold tracking-tight">{{ customTicketHeadline }}</h2>
                    <p class="mt-2 max-w-2xl text-sm text-muted">{{ customTicketCopy }}</p>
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

            <footer class="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
                <div class="flex flex-wrap gap-2">
                    @for (rail of paymentRails; track rail) {
                        <span class="rounded bg-charcoal px-2.5 py-1 font-mono">{{ rail }}</span>
                    }
                </div>
                <span>Tickets only</span>
            </footer>

            @if (activeShot(); as shot) {
                <div
                        class="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-6"
                        (click)="activeShot.set(null)"
                >
                    <div
                            class="max-w-3xl rounded-xl bg-charcoal p-4"
                            (click)="$event.stopPropagation()"
                    >
                        <div class="mb-3 flex items-center justify-between">
                            <span class="font-mono text-sm text-amber-bright">{{ shot.label }}</span>
                            <button
                                    type="button"
                                    (click)="activeShot.set(null)"
                                    class="rounded bg-obsidian px-3 py-1 font-mono text-xs text-ink"
                            >
                                Close
                            </button>
                        </div>
                        <img [src]="shot.imagePath" [alt]="shot.label" class="max-h-[75vh] w-full object-contain"/>
                    </div>
                </div>
            }
        </main>
    `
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
    readonly selectedServiceId = signal<ServiceSection["id"]>("infernal-cape");
    readonly mode = signal<ServiceMode>("login");
    readonly activeShot = signal<GearScreenshot | null>(null);

    readonly activeService = computed(
        () => this.catalog.find((item) => item.id === this.selectedServiceId()) ?? this.catalog[0]
    );

    constructor() {
        this.title.setTitle(`${BRAND_NAME} - Services`);
    }
}