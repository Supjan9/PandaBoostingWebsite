import {Component} from "@angular/core";
import {RouterLink} from "@angular/router";
import {BRAND_NAME, DISCORD_INVITE_URL, LOGO_IMAGE_PATH} from "../../../constants/site.constants";
import {FAQ_NAV_LABEL, FAQ_PAGE_ROUTE} from "../../../constants/faq.constants";
import {COMPLETED_JOBS_NAV_LABEL, COMPLETED_JOBS_PAGE_ROUTE} from "../../../constants/completed-jobs.constants";

const NAVBAR_SELECTOR = "app-navbar";
const NAVBAR_TICKET_LABEL = "Order Now";
const NAVBAR_TICKET_ARIA_LABEL = "Open a Discord ticket to start your order";

@Component({
    selector: NAVBAR_SELECTOR,
    imports: [RouterLink],
    template: `
        <header class="sticky top-0 z-20 border-b border-hairline bg-charcoal/90 backdrop-blur">
            <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <a routerLink="/" class="flex items-center gap-3 font-semibold tracking-tight text-ink">
                    <img
                            [src]="logoImagePath"
                            [alt]="brandName"
                            class="h-9 w-9 rounded-md border border-amber/50 object-cover"
                    />
                    <span>{{ brandName }}</span>
                </a>
                <nav class="hidden items-center gap-6 text-sm text-silver md:flex">
                    <a routerLink="/services" class="transition hover:text-amber-bright">Services</a>
                    <a routerLink="/about" class="transition hover:text-amber-bright">About me</a>
                    <a routerLink="/reviews" class="transition hover:text-amber-bright">Reviews</a>
                    <a [routerLink]="completedJobsRoute" class="transition hover:text-amber-bright">{{ completedJobsNavLabel }}</a>
                    <a [routerLink]="faqPageRoute" class="transition hover:text-amber-bright">{{ faqNavLabel }}</a>
                </nav>
                <a
                        [href]="discordInviteUrl"
                        target="_blank"
                        rel="noreferrer"
                        [attr.aria-label]="ticketAriaLabel"
                        class="rounded-md border border-amber/60 bg-surface-elevated px-4 py-2 text-sm font-medium text-amber-bright transition hover:border-amber-bright hover:bg-amber hover:text-obsidian"
                >
                    {{ ticketLabel }}
                </a>
            </div>
        </header>
    `
})
export class NavbarComponent {
    readonly brandName = BRAND_NAME;
    readonly logoImagePath = LOGO_IMAGE_PATH;
    readonly discordInviteUrl = DISCORD_INVITE_URL;
    readonly faqNavLabel = FAQ_NAV_LABEL;
    readonly faqPageRoute = FAQ_PAGE_ROUTE;
    readonly completedJobsNavLabel = COMPLETED_JOBS_NAV_LABEL;
    readonly completedJobsRoute = COMPLETED_JOBS_PAGE_ROUTE;
    readonly ticketLabel = NAVBAR_TICKET_LABEL;
    readonly ticketAriaLabel = NAVBAR_TICKET_ARIA_LABEL;
}