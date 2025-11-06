enum LayoutPartName {
    NavBar,
    Body,
    Footer,
    Sidebar
}

class Layout {
    parts: LayoutPartName[] = [];

    canDisplayPart(partName: LayoutPartName) {
        return this.parts.includes(partName);
    }
}

const FULL_LAYOUT = new Layout();
FULL_LAYOUT.parts = [LayoutPartName.NavBar, LayoutPartName.Body, LayoutPartName.Footer, LayoutPartName.Sidebar];

const HEADLESS_LAYOUT = new Layout();
HEADLESS_LAYOUT.parts = [LayoutPartName.Body, LayoutPartName.Footer];

const BODY_ONLY_LAYOUT = new Layout();
BODY_ONLY_LAYOUT.parts = [LayoutPartName.Body];

const DEFAULT_LAYOUT = FULL_LAYOUT;

const LAYOUTS = {
    DEFAULT_LAYOUT,
    FULL_LAYOUT,
    HEADLESS_LAYOUT,
    BODY_ONLY_LAYOUT,
}

export {
    BODY_ONLY_LAYOUT, DEFAULT_LAYOUT,
    FULL_LAYOUT,
    HEADLESS_LAYOUT, Layout,
    LayoutPartName,
    LAYOUTS
};

