import {Component, signal} from "@angular/core";
import {
    COMPLETED_JOBS_ITEMS,
    type CompletedJobItem
} from "../../../constants/completed-jobs.constants";
import {DISCORD_INVITE_URL} from "../../../constants/site.constants";

const COMPLETED_JOBS_SELECTOR = "app-completed-jobs";
const COMPLETED_JOBS_STYLE_URL = "./completed-jobs.component.css";
const COMPLETED_JOBS_PAGE_HEADING = "Recent completed client services";
const COMPLETED_JOBS_DISCORD_CTA = "See all completed jobs in our Discord server.";
const COMPLETED_JOBS_DISCORD_BUTTON_LABEL = "Join Discord";
const COMPLETED_JOBS_CLOSE_LABEL = "Close";
const COMPLETED_JOBS_EMPTY_MESSAGE = "No completed jobs available yet.";
const COMPLETED_JOBS_PREVIEW_ALT = "Completed job proof screenshot";
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/;
const DISPLAY_DATE_SEPARATOR = ".";

@Component({
    selector: COMPLETED_JOBS_SELECTOR,
    styleUrl: COMPLETED_JOBS_STYLE_URL,
    template: `
        <section class="completed-jobs-page">
            <header class="completed-jobs-header">
                <div class="completed-jobs-header-copy">
                    <h1 class="completed-jobs-title">{{ pageHeading }}</h1>
                    <p class="completed-jobs-subtitle">{{ discordCta }}</p>
                </div>
                <a
                        [href]="discordUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="completed-jobs-discord-btn"
                >
                    {{ discordButtonLabel }}
                </a>
            </header>

            @if (jobs.length === 0) {
                <p class="completed-jobs-empty">
                    {{ emptyMessage }}
                </p>
            } @else {
                <div class="completed-jobs-grid">
                    @for (job of jobs; track job.id) {
                        <article class="completed-jobs-card">
                            <button
                                    type="button"
                                    (click)="openPreview(job)"
                                    class="completed-jobs-thumb-btn"
                            >
                                <img
                                        [src]="job.thumbnailPath"
                                        [alt]="previewAlt"
                                        [width]="job.width"
                                        [height]="job.height"
                                        loading="lazy"
                                        decoding="async"
                                        class="completed-jobs-thumb"
                                />
                            </button>
                            <div class="completed-jobs-meta">
                                <p class="completed-jobs-date">{{ job.completedDate }}</p>
                            </div>
                        </article>
                    }
                </div>
            }

            @if (selectedJob(); as active) {
                <div
                        class="completed-jobs-modal-backdrop"
                        (click)="closePreview()"
                >
                    <div
                            class="completed-jobs-modal-panel"
                            (click)="$event.stopPropagation()"
                    >
                        <img
                                [src]="active.fullImagePath"
                                [alt]="previewAlt"
                                decoding="async"
                                class="completed-jobs-modal-image"
                        />
                        <div class="completed-jobs-modal-footer">
                            <span>{{ active.completedDate }}</span>
                            <button
                                    type="button"
                                    (click)="closePreview()"
                                    class="completed-jobs-close-btn"
                            >
                                {{ closeLabel }}
                            </button>
                        </div>
                    </div>
                </div>
            }
        </section>
    `
})
export class CompletedJobsComponent {
    readonly pageHeading = COMPLETED_JOBS_PAGE_HEADING;
    readonly discordCta = COMPLETED_JOBS_DISCORD_CTA;
    readonly discordUrl = DISCORD_INVITE_URL;
    readonly discordButtonLabel = COMPLETED_JOBS_DISCORD_BUTTON_LABEL;
    readonly closeLabel = COMPLETED_JOBS_CLOSE_LABEL;
    readonly emptyMessage = COMPLETED_JOBS_EMPTY_MESSAGE;
    readonly previewAlt = COMPLETED_JOBS_PREVIEW_ALT;

    readonly jobs: readonly CompletedJobItem[] = [...COMPLETED_JOBS_ITEMS]
        .sort((first, second) =>
            second.completedDate.localeCompare(first.completedDate) || second.id.localeCompare(first.id)
        )
        .map((job) => ({
            ...job,
            completedDate: this.formatDisplayDate(job.completedDate)
        }));

    private readonly activeJob = signal<CompletedJobItem | null>(null);
    readonly selectedJob = this.activeJob.asReadonly();

    openPreview(job: CompletedJobItem): void {
        this.activeJob.set(job);
    }

    closePreview(): void {
        this.activeJob.set(null);
    }

    private formatDisplayDate(isoDate: string): string {
        const match = ISO_DATE_PATTERN.exec(isoDate);
        if (!match) {
            return isoDate;
        }
        return `${match[3]}${DISPLAY_DATE_SEPARATOR}${match[2]}${DISPLAY_DATE_SEPARATOR}${match[1]}`;
    }
}