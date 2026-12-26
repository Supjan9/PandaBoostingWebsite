import { Component, computed, inject, signal } from "@angular/core";
import { Title } from "@angular/platform-browser";
import {
    BRAND_NAME,
    REVIEW_ITEMS,
    ReviewSource,
    SYTHE_VOUCHES_URL
} from "../../../constants/site.constants";

type FilterOption = "All" | ReviewSource;

@Component({
    selector: "app-reviews",
    template: `
        <main class="mx-auto max-w-5xl px-6 py-14">
            <section class="flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
                <div>
                    <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Reviews</h1>
                    <p class="mt-2 text-sm text-silver">
                        Feedback from Discord tickets and verified Sythe vouches.
                    </p>
                </div>
                <a
                        [href]="sytheVouchesUrl"
                        target="_blank"
                        rel="noreferrer"
                        class="shrink-0 rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-amber-bright"
                >
                    View Sythe Vouches
                </a>
            </section>

            <div class="mt-8 flex flex-wrap gap-2">
                @for (option of filters; track option) {
                    <button
                            type="button"
                            (click)="activeFilter.set(option)"
                            class="rounded-md border px-3.5 py-2 font-mono text-xs transition"
                            [class.border-amber]="activeFilter() === option"
                            [class.bg-amber]="activeFilter() === option"
                            [class.text-obsidian]="activeFilter() === option"
                            [class.font-semibold]="activeFilter() === option"
                            [class.border-hairline]="activeFilter() !== option"
                            [class.bg-charcoal]="activeFilter() !== option"
                            [class.text-silver]="activeFilter() !== option"
                    >
                        {{ option }}
                    </button>
                }
            </div>

            <section class="mt-8 grid gap-4 md:grid-cols-2">
                @for (review of filteredReviews(); track review.id) {
                    <article class="flex flex-col justify-between rounded-xl border border-hairline bg-charcoal p-6">
                        <div>
                            <div class="flex items-center justify-between font-mono text-xs text-amber-bright">
                                <span>{{ review.source }}</span>
                                <span>{{ review.service }}</span>
                            </div>
                            <p class="mt-4 text-sm text-ink">"{{ review.quote }}"</p>
                        </div>
                        <p class="mt-5 font-mono text-xs text-muted">{{ review.author }}</p>
                    </article>
                }
            </section>
        </main>
    `
})
export class Reviews {
    private readonly title = inject(Title);

    readonly sytheVouchesUrl = SYTHE_VOUCHES_URL;
    readonly filters: readonly FilterOption[] = ["All", "Discord", "Sythe"];
    readonly activeFilter = signal<FilterOption>("All");

    readonly filteredReviews = computed(() => {
        const current = this.activeFilter();
        if (current === "All") {
            return REVIEW_ITEMS;
        }
        return REVIEW_ITEMS.filter((item) => item.source === current);
    });

    constructor() {
        this.title.setTitle(`${BRAND_NAME} - Reviews`);
    }
}