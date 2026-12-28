import {Component, DestroyRef, DOCUMENT, effect, inject, signal} from "@angular/core";
import {RouterLink} from "@angular/router";
import {BRAND_NAME, DISCORD_INVITE_URL, LOGO_IMAGE_PATH} from "../../../constants/site.constants";
import {FAQ_NAV_LABEL, FAQ_PAGE_ROUTE} from "../../../constants/faq.constants";
import {COMPLETED_JOBS_NAV_LABEL, COMPLETED_JOBS_PAGE_ROUTE} from "../../../constants/completed-jobs.constants";

const NAVBAR_SELECTOR = "app-navbar";
const NAVBAR_STYLE_URL = "./navbar.component.css";
const NAVBAR_TICKET_LABEL = "Order Now";
const NAVBAR_TICKET_ARIA_LABEL = "Open a Discord ticket to start your order";
const NAVBAR_MOBILE_CTA_LABEL = "Join Discord";
const NAVBAR_TOGGLE_ARIA_LABEL = "Toggle navigation menu";
const NAVBAR_CLOSE_ARIA_LABEL = "Close menu";
const NAVBAR_SERVICES_LABEL = "Services";
const NAVBAR_ABOUT_LABEL = "About me";
const NAVBAR_REVIEWS_LABEL = "Reviews";
const NAVBAR_SERVICES_ROUTE = "/services";
const NAVBAR_ABOUT_ROUTE = "/about";
const NAVBAR_REVIEWS_ROUTE = "/reviews";
const NAVBAR_ROOT_ROUTE = "/";
const NAVBAR_OPEN_BODY_CLASS = "mobile-nav-open";
const NAVBAR_ESCAPE_KEY = "Escape";
const NAVBAR_KEYDOWN_EVENT = "keydown";

@Component({
    selector: NAVBAR_SELECTOR,
    imports: [RouterLink],
    styleUrl: NAVBAR_STYLE_URL,
    host: {
        class: "navbar-host"
    },
    template: `
        <header class="navbar-header sticky top-0 z-40 border-b border-hairline bg-charcoal/95 backdrop-blur">
            <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <a [routerLink]="rootRoute" class="flex items-center gap-3 font-semibold tracking-tight text-ink">
                    <img
                            [src]="logoImagePath"
                            [alt]="brandName"
                            class="h-9 w-9 rounded-md border border-amber/50 object-cover"
                    />
                    <span>{{ brandName }}</span>
                </a>

                <nav class="hidden items-center gap-6 text-sm text-silver md:flex">
                    <a [routerLink]="servicesRoute" class="transition hover:text-amber-bright">{{ servicesLabel }}</a>
                    <a [routerLink]="aboutRoute" class="transition hover:text-amber-bright">{{ aboutLabel }}</a>
                    <a [routerLink]="reviewsRoute" class="transition hover:text-amber-bright">{{ reviewsLabel }}</a>
                    <a [routerLink]="completedJobsRoute" class="transition hover:text-amber-bright">{{ completedJobsNavLabel }}</a>
                    <a [routerLink]="faqPageRoute" class="transition hover:text-amber-bright">{{ faqNavLabel }}</a>
                </nav>

                <div class="flex items-center gap-4">
                    <a
                            [href]="discordInviteUrl"
                            target="_blank"
                            rel="noreferrer"
                            [attr.aria-label]="ticketAriaLabel"
                            class="rounded-md border border-amber/60 bg-surface-elevated px-4 py-2 text-sm font-medium text-amber-bright transition hover:border-amber-bright hover:bg-amber hover:text-obsidian"
                    >
                        {{ ticketLabel }}
                    </a>

                    <button
                            type="button"
                            (click)="toggleMenu()"
                            class="flex h-9 w-9 items-center justify-center rounded-md border border-hairline text-silver transition hover:border-amber/60 hover:text-amber-bright md:hidden"
                            [attr.aria-expanded]="isMenuOpen()"
                            [attr.aria-label]="toggleAriaLabel"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>

        @if (isMenuOpen()) {
            <div
                    class="mobile-nav-overlay fixed inset-0 z-50 flex flex-col overflow-y-auto bg-obsidian p-6 md:hidden"
                    role="dialog"
                    aria-modal="true"
            >
                <div class="flex items-center justify-between border-b border-hairline pb-4">
                    <a [routerLink]="rootRoute" (click)="closeMenu()" class="flex items-center gap-3 font-semibold tracking-tight text-ink">
                        <img
                                [src]="logoImagePath"
                                [alt]="brandName"
                                class="h-9 w-9 rounded-md border border-amber/50 object-cover"
                        />
                        <span>{{ brandName }}</span>
                    </a>
                    <button
                            type="button"
                            (click)="closeMenu()"
                            class="flex h-9 w-9 items-center justify-center rounded-md border border-hairline text-silver transition hover:border-amber/60 hover:text-amber-bright"
                            [attr.aria-label]="closeAriaLabel"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-6 w-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav class="mt-10 flex flex-col gap-6 text-center text-xl font-medium text-silver">
                    <a [routerLink]="servicesRoute" (click)="closeMenu()" class="py-1 transition hover:text-amber-bright">{{ servicesLabel }}</a>
                    <a [routerLink]="aboutRoute" (click)="closeMenu()" class="py-1 transition hover:text-amber-bright">{{ aboutLabel }}</a>
                    <a [routerLink]="reviewsRoute" (click)="closeMenu()" class="py-1 transition hover:text-amber-bright">{{ reviewsLabel }}</a>
                    <a [routerLink]="completedJobsRoute" (click)="closeMenu()" class="py-1 transition hover:text-amber-bright">{{ completedJobsNavLabel }}</a>
                    <a [routerLink]="faqPageRoute" (click)="closeMenu()" class="py-1 transition hover:text-amber-bright">{{ faqNavLabel }}</a>
                </nav>

                <div class="mt-auto pt-8 pb-6 text-center">
                    <a
                            [href]="discordInviteUrl"
                            target="_blank"
                            rel="noreferrer"
                            (click)="closeMenu()"
                            class="inline-block w-full rounded-md border border-amber/60 bg-surface-elevated py-4 text-lg font-semibold text-amber-bright transition hover:border-amber-bright hover:bg-amber hover:text-obsidian"
                    >
                        {{ mobileCtaLabel }}
                    </a>
                </div>
            </div>
        }
    `
})
export class NavbarComponent {
    private readonly document = inject(DOCUMENT);
    private readonly destroyRef = inject(DestroyRef);

    readonly brandName = BRAND_NAME;
    readonly logoImagePath = LOGO_IMAGE_PATH;
    readonly discordInviteUrl = DISCORD_INVITE_URL;
    readonly faqNavLabel = FAQ_NAV_LABEL;
    readonly faqPageRoute = FAQ_PAGE_ROUTE;
    readonly completedJobsNavLabel = COMPLETED_JOBS_NAV_LABEL;
    readonly completedJobsRoute = COMPLETED_JOBS_PAGE_ROUTE;
    readonly ticketLabel = NAVBAR_TICKET_LABEL;
    readonly ticketAriaLabel = NAVBAR_TICKET_ARIA_LABEL;
    readonly mobileCtaLabel = NAVBAR_MOBILE_CTA_LABEL;
    readonly toggleAriaLabel = NAVBAR_TOGGLE_ARIA_LABEL;
    readonly closeAriaLabel = NAVBAR_CLOSE_ARIA_LABEL;
    readonly servicesLabel = NAVBAR_SERVICES_LABEL;
    readonly aboutLabel = NAVBAR_ABOUT_LABEL;
    readonly reviewsLabel = NAVBAR_REVIEWS_LABEL;
    readonly servicesRoute = NAVBAR_SERVICES_ROUTE;
    readonly aboutRoute = NAVBAR_ABOUT_ROUTE;
    readonly reviewsRoute = NAVBAR_REVIEWS_ROUTE;
    readonly rootRoute = NAVBAR_ROOT_ROUTE;

    readonly isMenuOpen = signal(false);

    constructor() {
        effect(() => {
            const open = this.isMenuOpen();
            this.document.body.classList.toggle(NAVBAR_OPEN_BODY_CLASS, open);
        });

        const handleKeydown = (event: KeyboardEvent) => {
            if (event.key === NAVBAR_ESCAPE_KEY && this.isMenuOpen()) {
                this.closeMenu();
            }
        };

        this.document.addEventListener(NAVBAR_KEYDOWN_EVENT, handleKeydown);
        this.destroyRef.onDestroy(() => {
            this.document.removeEventListener(NAVBAR_KEYDOWN_EVENT, handleKeydown);
            this.document.body.classList.remove(NAVBAR_OPEN_BODY_CLASS);
        });
    }

    toggleMenu() {
        this.isMenuOpen.update(value => !value);
    }

    closeMenu() {
        this.isMenuOpen.set(false);
    }
}