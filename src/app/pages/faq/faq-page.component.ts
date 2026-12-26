import {Component} from "@angular/core";
import {FaqSectionComponent} from "../../components/faq-section/faq-section.component";

const FAQ_PAGE_SELECTOR = "app-faq-page";
const FAQ_PAGE_TEMPLATE = `
    <main class="min-h-screen bg-charcoal">
      <app-faq-section />
    </main>
  `;

@Component({
    selector: FAQ_PAGE_SELECTOR,
    imports: [FaqSectionComponent],
    template: FAQ_PAGE_TEMPLATE
})
export class FaqPageComponent {
}