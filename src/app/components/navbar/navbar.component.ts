import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { BRAND_NAME, DISCORD_INVITE_URL, LOGO_IMAGE_PATH } from "../../../constants/site.constants";

@Component({
  selector: "app-navbar",
  imports: [RouterLink],
  template: `
    <header class="sticky top-0 z-20 border-b border-hairline bg-charcoal/85 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a routerLink="/" class="flex items-center gap-3 font-semibold tracking-tight">
          <img
              [src]="logoImagePath"
              [alt]="brandName"
              class="h-9 w-9 rounded-md border border-hairline object-cover"
          />
          <span>{{ brandName }}</span>
        </a>
        <nav class="hidden items-center gap-6 text-sm text-muted md:flex">
          <a routerLink="/services" class="hover:text-ink">Services</a>
          <a routerLink="/about" class="hover:text-ink">About me</a>
          <a routerLink="/reviews" class="hover:text-ink">Reviews</a>
          <a routerLink="/" fragment="payments" class="hover:text-ink">Payments</a>
        </nav>
        <a
            [href]="discordInviteUrl"
            target="_blank"
            rel="noreferrer"
            aria-label="Open a Discord ticket to start your order"
            class="rounded-md bg-amber px-4 py-2 text-sm font-semibold text-obsidian hover:bg-amber-bright"
        >
          Open Ticket
        </a>
      </div>
    </header>
  `
})
export class NavbarComponent {
  readonly brandName = BRAND_NAME;
  readonly logoImagePath = LOGO_IMAGE_PATH;
  readonly discordInviteUrl = DISCORD_INVITE_URL;
}