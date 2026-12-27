export interface CompletedJobItem {
    readonly id: string;
    readonly jobName: string;
    readonly description: string;
    readonly completedDate: string;
    readonly thumbnailPath: string;
    readonly fullImagePath: string;
    readonly width: number;
    readonly height: number;
}

export const COMPLETED_JOBS_PAGE_ROUTE = "/completed-jobs";
export const COMPLETED_JOBS_NAV_LABEL = "Completed jobs";
export const COMPLETED_JOBS_PAGE_TITLE = "Completed jobs";
export const COMPLETED_JOBS_PAGE_SUBTITLE = "Recent finished orders with proof screenshots.";

export { COMPLETED_JOBS_ITEMS } from "./completed-jobs.generated";
