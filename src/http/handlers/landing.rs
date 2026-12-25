use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    inertia::render("Home", props! { laravelVersion => laravel::VERSION })
}

pub async fn v1() -> Page {
    inertia::render("HomeV1", props! { laravelVersion => laravel::VERSION })
}
