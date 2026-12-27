import {Component, signal} from "@angular/core";
import {FAQ_ITEMS, FAQ_SECTION_TITLE} from "../../../constants/faq.constants";

const FAQ_SECTION_SELECTOR = "app-faq-section";
const FAQ_ANSWER_LABEL = "Answer";
const FAQ_CLOSE_ICON = "−";
const FAQ_OPEN_ICON = "+";
const FAQ_CONTAINER_CLOSED_CLASSES =
    "rounded-lg border border-hairline bg-charcoal/80 transition duration-150";
const FAQ_CONTAINER_OPEN_CLASSES =
    "rounded-lg border border-amber/70 border-l-4 border-l-amber bg-surface-elevated shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition duration-150";
const FAQ_BUTTON_CLOSED_CLASSES =
    "flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-silver transition hover:bg-surface-elevated/70 hover:text-ink";
const FAQ_BUTTON_OPEN_CLASSES =
    "flex w-full items-center justify-between gap-4 bg-amber/10 px-5 py-4 text-left text-sm font-semibold text-ink transition";
const FAQ_BADGE_CLOSED_CLASSES =
    "flex h-6 w-6 shrink-0 items-center justify-center rounded border border-hairline bg-obsidian/70 font-mono text-sm text-amber-bright";
const FAQ_BADGE_OPEN_CLASSES =
    "flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber font-mono text-sm font-bold text-obsidian";
const FAQ_ANSWER_PANEL_CLASSES =
    "border-t border-amber/30 bg-obsidian/85 px-5 py-4 text-sm leading-relaxed text-ink/90";

@Component({
    selector: FAQ_SECTION_SELECTOR,
    template: `
        <section id="faq" class="mx-auto max-w-4xl px-6 py-16">
            <h2 class="text-2xl font-semibold tracking-tight text-ink">{{ sectionTitle }}</h2>
            <div class="mt-8 space-y-3">
                @for (item of items; track item.question; let i = $index) {
                    <div [class]="openIndex() === i ? openContainerClasses : closedContainerClasses">
                        <button
                                type="button"
                                (click)="toggle(i)"
                                [attr.aria-expanded]="openIndex() === i"
                                [class]="openIndex() === i ? openButtonClasses : closedButtonClasses"
                        >
              <span class="flex items-center gap-3">
                  <span>{{ item.question }}</span>
              </span>
                            <span [class]="openIndex() === i ? openBadgeClasses : closedBadgeClasses">
                {{ openIndex() === i ? closeIcon : openIcon }}
              </span>
                        </button>
                        @if (openIndex() === i) {
                            <div [class]="answerPanelClasses">
                                <p class="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-bright">
                                    {{ answerLabel }}
                                </p>
                                <p class="text-silver">{{ item.answer }}</p>
                                @if (item.links?.length) {
                                    <div class="mt-3 flex flex-wrap gap-4 text-amber-bright">
                                        @for (link of item.links; track link.label) {
                                            <a [href]="link.href"
                                               class="underline-offset-4 hover:underline">{{ link.label }}</a>
                                        }
                                    </div>
                                }
                            </div>
                        }
                    </div>
                }
            </div>
        </section>
    `
})
export class FaqSectionComponent {
    readonly sectionTitle = FAQ_SECTION_TITLE;
    readonly items = FAQ_ITEMS;
    readonly openIndex = signal<number | null>(null);
    readonly answerLabel = FAQ_ANSWER_LABEL;
    readonly closeIcon = FAQ_CLOSE_ICON;
    readonly openIcon = FAQ_OPEN_ICON;
    readonly closedContainerClasses = FAQ_CONTAINER_CLOSED_CLASSES;
    readonly openContainerClasses = FAQ_CONTAINER_OPEN_CLASSES;
    readonly closedButtonClasses = FAQ_BUTTON_CLOSED_CLASSES;
    readonly openButtonClasses = FAQ_BUTTON_OPEN_CLASSES;
    readonly closedBadgeClasses = FAQ_BADGE_CLOSED_CLASSES;
    readonly openBadgeClasses = FAQ_BADGE_OPEN_CLASSES;
    readonly answerPanelClasses = FAQ_ANSWER_PANEL_CLASSES;

    toggle(index: number): void {
        this.openIndex.update((current) => (current === index ? null : index));
    }
}