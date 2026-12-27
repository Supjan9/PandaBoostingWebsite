import fs from "node:fs";
import path from "node:path";

const GENERATED_OUTPUT_PATH = path.resolve("src/constants/completed-jobs.generated.ts");
const THUMBS_DIR_PATH = path.resolve("public/images/completed-jobs/thumbs");
const FULL_BASE_WEB_PATH = "images/completed-jobs/full";
const THUMBS_BASE_WEB_PATH = "images/completed-jobs/thumbs";
const DEFAULT_THUMB_WIDTH = 480;
const DEFAULT_THUMB_HEIGHT = 270;
const DEFAULT_JOB_DESCRIPTION = "Completed order proof screenshot.";
const DATE_PREFIX_PATTERN = /^(\d{4}-\d{2}-\d{2})/;

function formatDateUtc(date) {
    return date.toISOString().slice(0, 10);
}

function resolveJobDate(fileName, stats) {
    const match = DATE_PREFIX_PATTERN.exec(fileName);
    if (match) {
        return match[1];
    }
    return formatDateUtc(stats.mtime);
}

function main() {
    const files = fs.existsSync(THUMBS_DIR_PATH)
        ? fs.readdirSync(THUMBS_DIR_PATH).filter((f) => f.endsWith(".webp")).sort()
        : [];

    const items = files.map((fileName, idx) => {
        const fullStats = fs.statSync(path.join(THUMBS_DIR_PATH, fileName));
        const stem = fileName.replace(/\.webp$/i, "");
        const id = `job-${String(idx + 1).padStart(4, "0")}`;

        return {
            id,
            jobName: `Completed Job ${stem}`,
            description: DEFAULT_JOB_DESCRIPTION,
            completedDate: resolveJobDate(fileName, fullStats),
            thumbnailPath: `${THUMBS_BASE_WEB_PATH}/${fileName}`,
            fullImagePath: `${FULL_BASE_WEB_PATH}/${fileName}`,
            width: DEFAULT_THUMB_WIDTH,
            height: DEFAULT_THUMB_HEIGHT
        };
    });

    const content =
        'import type { CompletedJobItem } from "./completed-jobs.constants";\n\n' +
        `export const COMPLETED_JOBS_ITEMS: readonly CompletedJobItem[] = ${JSON.stringify(items, null, 4)};\n`;

    fs.writeFileSync(GENERATED_OUTPUT_PATH, content, "utf8");
}

main();