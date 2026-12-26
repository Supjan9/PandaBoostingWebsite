import { Component, computed, inject, signal } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { RouterLink } from "@angular/router";
import {
  BRAND_NAME,
  DISCORD_INVITE_URL,
  DISCORD_MEMBER_COUNT,
  OPERATOR_ORIGIN,
  PAYMENT_RAILS,
  REVIEW_FILTERS,
  ReviewFilter,
  REVIEWS,
  SERVICE_TIERS,
  SYTHE_THREAD_URL
} from "../../../constants/site.constants";

@Component({
  selector: "app-home",
  imports: [RouterLink],
  template: `
    <main class="mx-auto max-w-6xl px-6">
      <section class="border-b border-hairline py-20">
        <p class="font-mono text-xs uppercase tracking-widest text-amber-bright">
          {{ operatorOrigin }} · {{ discordMemberCount }} Discord Members
        </p>
        <h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Endgame OSRS Services. Done Solo From Austria.
        </h1>
        <p class="mt-5 max-w-2xl text-base text-muted">
          No ticket mills, no outsourced queues, and no filler. Orders run through Discord tickets with
          verified Sythe reputation.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
              [href]="discordInviteUrl"
              target="_blank"
              rel="noreferrer"
              aria-label="Join our Discord to order OSRS services"
              class="rounded-md bg-amber px-5 py-3 text-sm font-semibold text-obsidian hover:bg-amber-bright"
          >
            Order via Discord Ticket
          </a>
          <a
              [href]="sytheThreadUrl"
              target="_blank"
              rel="noreferrer"
              aria-label="Verify our reputation on Sythe.org"
              class="rounded-md border border-hairline bg-charcoal px-5 py-3 text-sm font-semibold text-ink hover:border-amber"
          >
            Verify on Sythe
          </a>
        </div>
      </section>

      <section id="services" class="border-b border-hairline py-16">
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-2xl font-bold tracking-tight">Services</h2>
          <a routerLink="/services" class="font-mono text-xs text-amber-bright hover:underline">
            View gear setups &amp; pricing
          </a>
        </div>
        <div class="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          @for (tier of serviceTiers; track tier.id) {
            <a
                routerLink="/services"
                [fragment]="tier.id"
                class="flex flex-col justify-between rounded-xl border border-hairline bg-charcoal p-5 hover:border-amber"
            >
              <div>
                <h3 class="text-lg font-semibold">{{ tier.name }}</h3>
                <p class="mt-2 text-sm text-muted">{{ tier.note }}</p>
              </div>
              <div class="mt-6 flex items-center justify-between border-t border-hairline pt-4 font-mono text-xs">
                <span>
                  @if (tier.loginFromUsd > 0) {
                    Login from \${{ tier.loginFromUsd }}
                  } @else {
                    Custom Quote
                  }
                </span>
                <span class="text-amber-bright">
                  @if (tier.remoteFromUsd > 0) {
                    Remote from \${{ tier.remoteFromUsd }}
                  } @else {
                    Ticket
                  }
                </span>
              </div>
            </a>
          }
        </div>
      </section>

      <section id="operator" class="border-b border-hairline py-16">
        <div class="rounded-xl border border-hairline bg-charcoal p-8">
          <h2 class="text-2xl font-bold tracking-tight">One Operator. Direct Accountability.</h2>
          <p class="mt-3 max-w-3xl text-muted">
            Based in {{ operatorOrigin }}, every ticket is handled directly without rotating workers or
            handoffs. Gear assumptions, remote pricing, and schedules are confirmed upfront before anything
            starts.
          </p>
        </div>
      </section>

      <section id="reviews" class="border-b border-hairline py-16">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <h2 class="text-2xl font-bold tracking-tight">Reviews</h2>
          <div class="flex gap-2">
            @for (filter of reviewFilters; track filter) {
              <button
                  type="button"
                  (click)="selectedFilter.set(filter)"
                  class="rounded-md border px-3 py-1.5 font-mono text-xs transition"
                  [class.border-amber]="selectedFilter() === filter"
                  [class.bg-amber]="selectedFilter() === filter"
                  [class.text-obsidian]="selectedFilter() === filter"
                  [class.border-hairline]="selectedFilter() !== filter"
                  [class.bg-charcoal]="selectedFilter() !== filter"
                  [class.text-ink]="selectedFilter() !== filter"
              >
                {{ filter }}
              </button>
            }
          </div>
        </div>
        <div class="mt-8 grid gap-4 md:grid-cols-2">
          @for (review of filteredReviews(); track review.quote) {
            <article class="rounded-xl border border-hairline bg-charcoal p-5">
              <div class="flex items-center justify-between font-mono text-xs text-amber-bright">
                <span>{{ review.source }}</span>
                <span>{{ review.service }}</span>
              </div>
              <p class="mt-3 text-sm text-ink">"{{ review.quote }}"</p>
              <p class="mt-4 text-xs text-muted">{{ review.proofLabel }}</p>
            </article>
          }
        </div>
      </section>

      <section id="payments" class="py-16">
        <h2 class="text-2xl font-bold tracking-tight">Payment Methods</h2>
        <div class="mt-6 flex flex-wrap gap-2">
          @for (rail of paymentRails; track rail) {
            <span class="rounded-md border border-hairline bg-charcoal px-3 py-1.5 font-mono text-xs text-ink">
              {{ rail }}
            </span>
          }
        </div>
      </section>
    </main>
  `
})
export class Home {
  private readonly title = inject(Title);

  readonly brandName = BRAND_NAME;
  readonly operatorOrigin = OPERATOR_ORIGIN;
  readonly discordInviteUrl = DISCORD_INVITE_URL;
  readonly sytheThreadUrl = SYTHE_THREAD_URL;
  readonly discordMemberCount = DISCORD_MEMBER_COUNT;
  readonly paymentRails = PAYMENT_RAILS;
  readonly serviceTiers = SERVICE_TIERS;
  readonly reviewFilters = REVIEW_FILTERS;
  readonly selectedFilter = signal<ReviewFilter>("All");

  constructor() {
    this.title.setTitle(`${this.brandName} - Endgame OSRS Services`);
  }

  readonly filteredReviews = computed(() => {
    const active = this.selectedFilter();
    if (active === "All") {
      return REVIEWS;
    }
    return REVIEWS.filter((entry) => entry.source === active);
  });
}