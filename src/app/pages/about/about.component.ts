import {Component, inject} from "@angular/core";
import {Title} from "@angular/platform-browser";
import {ABOUT_ME_COPY, BRAND_NAME, DISCORD_INVITE_URL, OPERATOR_ORIGIN} from "../../../constants/site.constants";

const ABOUT_PAGE_HEADING = "About Me";
const ABOUT_DISCORD_BUTTON_LABEL = "Join Discord";
const ABOUT_DISCORD_BUTTON_CLASSES = "inline-flex items-center justify-center rounded-lg border border-[#7289da] bg-[#5865f2] px-5 py-3 text-sm font-semibold leading-none text-white no-underline shadow-[0_8px_24px_rgba(88,101,242,0.28)] transition hover:-translate-y-px hover:border-[#8ea1e1] hover:bg-[#4752c4] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white";

@Component({
    selector: "app-about",
    template: `
        <main class="mx-auto max-w-4xl px-6 py-16">
            <section class="rounded-xl border border-hairline border-t-2 border-t-amber/70 bg-charcoal p-8">
                <p class="font-mono text-xs uppercase tracking-widest text-amber-bright">
                    {{ operatorOrigin }}
                </p>
                <h1 class="mt-3 text-3xl font-bold tracking-tight text-ink">{{ heading }}</h1>
                <p class="mt-4 whitespace-pre-line text-base leading-relaxed text-silver">
                    {{ aboutMeCopy }}
                </p>
                <div class="mt-8 border-t border-hairline pt-6">
                    <a
                            [href]="discordUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            [class]="discordButtonClasses"
                    >
                        {{ discordButtonLabel }}
                    </a>
                </div>
            </section>
        </main>
    `
})
export class About {
    private readonly title = inject(Title);

    readonly heading = ABOUT_PAGE_HEADING;
    readonly operatorOrigin = OPERATOR_ORIGIN;
    readonly aboutMeCopy = ABOUT_ME_COPY;
    readonly discordUrl = DISCORD_INVITE_URL;
    readonly discordButtonLabel = ABOUT_DISCORD_BUTTON_LABEL;
    readonly discordButtonClasses = ABOUT_DISCORD_BUTTON_CLASSES;

    constructor() {
        this.title.setTitle(`${BRAND_NAME} - About Me`);
    }
}