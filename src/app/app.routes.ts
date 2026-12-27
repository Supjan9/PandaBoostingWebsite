import {Routes} from "@angular/router";
import {Home} from "./pages/home/home.component";
import {FaqPageComponent} from "./pages/faq/faq-page.component";
import {COMPLETED_JOBS_PAGE_ROUTE} from "../constants/completed-jobs.constants";

const COMPLETED_JOBS_ROUTE_PATH = COMPLETED_JOBS_PAGE_ROUTE.slice(1);

export const routes: Routes = [
    {path: "", component: Home},
    {
        path: "services",
        loadComponent: () =>
            import("./pages/services/services.component").then((m) => m.Services)
    },
    {
        path: "about",
        loadComponent: () =>
            import("./pages/about/about.component").then((m) => m.About)
    },
    {
        path: "reviews",
        loadComponent: () =>
            import("./pages/reviews/reviews.component").then((m) => m.Reviews)
    },
    {
        path: COMPLETED_JOBS_ROUTE_PATH,
        loadComponent: () =>
            import("./pages/completed-jobs/completed-jobs.component").then((m) => m.CompletedJobsComponent)
    },
    {path: "faq", component: FaqPageComponent},

    {path: "**", redirectTo: ""}
];