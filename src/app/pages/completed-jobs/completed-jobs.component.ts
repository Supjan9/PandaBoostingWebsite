import {Component, computed, signal} from "@angular/core";
import {
    COMPLETED_JOBS_ITEMS,
    COMPLETED_JOBS_MODE_LABELS,
    COMPLETED_JOBS_PAGE_SUBTITLE,
    COMPLETED_JOBS_PAGE_TITLE,
    type CompletedJobItem,
    type JobExecutionMode
} from "../../../constants/completed-jobs.constants";

type ModeFilter = "all" | JobExecutionMode;

@Component({
    selector: "app-completed-jobs",
    template: `
        <section class="mx-auto max-w-6xl px-6 py-12">
            <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 class="text-3xl font-semibold text-ink">{{ pageTitle }}</h1>
                    <p class="mt-2 text-sm text-silver">{{ pageSubtitle }}</p>
                </div>
                <div class="flex gap-2">
                    <button
                            type="button"
                            (click)="setFilter('all')"
                            class="rounded-md border border-hairline px-3 py-1.5 text-sm text-ink"
                    >
                        All
                    </button>
                    <button
                            type="button"
                            (click)="setFilter('login')"
                            class="rounded-md border border-hairline px-3 py-1.5 text-sm text-ink"
                    >
                        {{ modeLabels.login }}
                    </button>
                    <button
                            type="button"
                            (click)="setFilter('remote')"
                            class="rounded-md border border-hairline px-3 py-1.5 text-sm text-ink"
                    >
                        {{ modeLabels.remote }}
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                @for (job of filteredJobs(); track job.id) {
                    <article class="overflow-hidden rounded-lg border border-hairline bg-surface-elevated">
                        <button
                                type="button"
                                (click)="openPreview(job)"
                                class="block w-full text-left"
                        >
                            <img
                                    [src]="job.thumbnailPath"
                                    [alt]="job.jobName"
                                    [width]="job.width"
                                    [height]="job.height"
                                    loading="lazy"
                                    decoding="async"
                                    class="aspect-video w-full object-cover"
                            />
                        </button>
                        <div class="p-4">
                            <div class="flex items-center justify-between gap-2">
                                <h2 class="font-medium text-ink">{{ job.jobName }}</h2>
                                <span class="text-xs uppercase text-amber-bright">
                                    {{ modeLabels[job.executionMode] }}
                                </span>
                            </div>
                            <p class="mt-2 text-sm text-silver">{{ job.description }}</p>
                            <p class="mt-3 text-xs text-silver">{{ job.completedDate }}</p>
                        </div>
                    </article>
                }
            </div>

            @if (selectedJob(); as active) {
                <div
                        class="fixed inset-0 z-30 flex items-center justify-center bg-obsidian/80 p-6"
                        (click)="closePreview()"
                >
                    <div
                            class="max-w-4xl rounded-lg border border-hairline bg-charcoal p-4"
                            (click)="$event.stopPropagation()"
                    >
                        <img
                                [src]="active.fullImagePath"
                                [alt]="active.jobName"
                                decoding="async"
                                class="max-h-[75vh] w-full object-contain"
                        />
                        <div class="mt-3 flex items-center justify-between gap-4 text-sm text-silver">
                            <span>{{ active.jobName }} · {{ modeLabels[active.executionMode] }} · {{ active.completedDate }}</span>
                            <button
                                    type="button"
                                    (click)="closePreview()"
                                    class="rounded-md border border-hairline px-3 py-1 text-ink"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            }
        </section>
    `
})
export class CompletedJobsComponent {
    readonly pageTitle = COMPLETED_JOBS_PAGE_TITLE;
    readonly pageSubtitle = COMPLETED_JOBS_PAGE_SUBTITLE;
    readonly modeLabels = COMPLETED_JOBS_MODE_LABELS;

    private readonly filterMode = signal<ModeFilter>("all");
    private readonly activeJob = signal<CompletedJobItem | null>(null);

    readonly filteredJobs = computed(() => {
        const mode = this.filterMode();
        if (mode === "all") {
            return COMPLETED_JOBS_ITEMS;
        }
        return COMPLETED_JOBS_ITEMS.filter((item) => item.executionMode === mode);
    });

    readonly selectedJob = this.activeJob.asReadonly();

    setFilter(mode: ModeFilter): void {
        this.filterMode.set(mode);
    }

    openPreview(job: CompletedJobItem): void {
        this.activeJob.set(job);
    }

    closePreview(): void {
        this.activeJob.set(null);
    }
}