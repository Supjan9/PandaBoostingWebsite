import {Component, inject} from "@angular/core";
import {Title} from "@angular/platform-browser";
import {
    BRAND_NAME,
    REVIEW_ITEMS,
    SYTHE_VOUCHES_URL
} from "../../../constants/site.constants";

const REVIEWS_PAGE_HEADING = "Reviews";
const REVIEWS_PAGE_SUBTITLE = "Feedback from Discord tickets and verified Sythe vouches.";
const REVIEWS_SYTHE_CTA_LABEL = "View Sythe Vouches";

@Component({
    selector: "app-reviews",
    template: `
        <main class="mx-auto max-w-5xl px-6 py-14">
            <section class="flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
                <div>
                    <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{{ heading }}</h1>
                    <p class="mt-2 text-sm text-silver">{{ subtitle }}</p>
                </div>
                <a
                        [href]="sytheVouchesUrl"
                        target="_blank"
                        rel="noreferrer"
                        class="shrink-0 rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-amber-bright"
                >
                    {{ sytheCtaLabel }}
                </a>
            </section>

            <section class="mt-8 grid gap-4 md:grid-cols-2">
                @for (review of reviews; track review.id) {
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

    readonly heading = REVIEWS_PAGE_HEADING;
    readonly subtitle = REVIEWS_PAGE_SUBTITLE;
    readonly sytheCtaLabel = REVIEWS_SYTHE_CTA_LABEL;
    readonly sytheVouchesUrl = SYTHE_VOUCHES_URL;
    readonly reviews = REVIEW_ITEMS;

    constructor() {
        this.title.setTitle(`${BRAND_NAME} - Reviews`);
    }
}