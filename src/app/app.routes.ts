import {Routes} from "@angular/router";
import {Home} from "./pages/home/home.component";
import {FaqPageComponent} from "./pages/faq/faq-page.component";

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
    {path: "faq", component: FaqPageComponent},
    
    {path: "**", redirectTo: ""}
];