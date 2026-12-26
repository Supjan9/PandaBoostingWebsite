import { Component, inject } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ABOUT_ME_COPY, BRAND_NAME, OPERATOR_ORIGIN } from "../../../constants/site.constants";

@Component({
    selector: "app-about",
    template: `
        <main class="mx-auto max-w-4xl px-6 py-16">
            <section class="rounded-xl border border-hairline border-t-2 border-t-amber/70 bg-charcoal p-8">
                <p class="font-mono text-xs uppercase tracking-widest text-amber-bright">
                    {{ operatorOrigin }}
                </p>
                <h1 class="mt-3 text-3xl font-bold tracking-tight text-ink">About Me</h1>
                <p class="mt-4 whitespace-pre-line text-base leading-relaxed text-silver">
                    {{ aboutMeCopy }}
                </p>
            </section>
        </main>
    `
})
export class About {
    private readonly title = inject(Title);

    readonly operatorOrigin = OPERATOR_ORIGIN;
    readonly aboutMeCopy = ABOUT_ME_COPY;

    constructor() {
        this.title.setTitle(`${BRAND_NAME} - About Me`);
    }
}