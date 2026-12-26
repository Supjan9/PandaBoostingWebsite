import { Component, signal } from "@angular/core";
import { FAQ_ITEMS, FAQ_SECTION_TITLE } from "../../../constants/faq.constants";

@Component({
    selector: "app-faq-section",
    template: `
    <section id="faq" class="mx-auto max-w-4xl px-6 py-16">
      <h2 class="text-2xl font-semibold tracking-tight text-ink">{{ sectionTitle }}</h2>
      <div class="mt-8 space-y-3">
        @for (item of items; track item.question; let i = $index) {
          <div class="rounded-lg border border-hairline bg-surface-elevated">
            <button
                type="button"
                (click)="toggle(i)"
                [attr.aria-expanded]="openIndex() === i"
                class="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-ink transition hover:text-amber-bright"
            >
              <span>{{ item.question }}</span>
              <span class="ml-4 text-amber-bright">{{ openIndex() === i ? "−" : "+" }}</span>
            </button>
            @if (openIndex() === i) {
              <div class="border-t border-hairline px-5 py-4 text-sm leading-relaxed text-silver">
                <p>{{ item.answer }}</p>
                @if (item.links?.length) {
                  <div class="mt-3 flex flex-wrap gap-4 text-amber-bright">
                    @for (link of item.links; track link.label) {
                      <a [href]="link.href" class="underline-offset-4 hover:underline">{{ link.label }}</a>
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
    readonly openIndex = signal<number | null>(0);

    toggle(index: number): void {
        this.openIndex.update((current) => (current === index ? null : index));
    }
}