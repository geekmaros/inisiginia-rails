import { Controller } from "@hotwired/stimulus"

/*
 * SidebarController manages both desktop and mobile sidebar interactions:
 * - Expands/collapses sidebar on desktop
 * - Slides sidebar in/out on mobile
 * - Handles label visibility, tooltips, icons, and backdrop behavior
 */

export default class extends Controller {
    // Targets are specific elements in the HTML linked to this controller
    static targets = [
        "sidebar_wrapper",        // Main sidebar container
        "logo",                   // Sidebar logo element
        "label",                  // Text labels beside icons
        "section_header",         // Sidebar section header (e.g., "Settings")
        "section_header_icon",    // Small section header icon (when collapsed)
        "link_tooltip",           // Tooltip for collapsed sidebar links
        "backdrop",               // Mobile backdrop overlay (click to close)
        "mobile_sidebar_button"   // Mobile menu button (hamburger icon)
    ]

    // Reactive values for sidebar states
    static values = {
        expanded: Boolean, // Desktop expanded/collapsed state
        mobile: Boolean    // Mobile open/closed state
    }

    connect() {
        // Called automatically when the controller connects to the DOM
        this.update()
    }

    /*
     * -------------------------------
     *  MOBILE SIDEBAR FUNCTIONS
     * -------------------------------
     */

    // Opens mobile sidebar (slide-in from left)
    openMobileSidebar() {
        this.mobileValue = true
        document.body.classList.add("overflow-hidden") // Prevent background scroll

        this.sidebar_wrapperTarget.classList.remove("translate-x-[-100%]")
        this.sidebar_wrapperTarget.classList.add("translate-x-0")

        this.backdropTarget.classList.remove("hidden") // Show backdrop
        this.mobile_sidebar_buttonTarget.classList.add("hidden") // Hide toggler
    }

    // Closes mobile sidebar (slide-out)
    closeMobileSidebar() {
        this.mobileValue = false
        document.body.classList.remove("overflow-hidden")

        this.sidebar_wrapperTarget.classList.remove("translate-x-0")
        this.sidebar_wrapperTarget.classList.add("translate-x-[-100%]")

        this.backdropTarget.classList.add("hidden") // Hide backdrop
        this.mobile_sidebar_buttonTarget.classList.remove("hidden") // Show toggler
    }

    /*
     * -------------------------------
     * DESKTOP SIDEBAR TOGGLE
     * -------------------------------
     */

    // Toggles sidebar expansion/collapse
    toggle(e) {
        e.preventDefault()
        this.expandedValue = !this.expandedValue
        this.update()
    }

    /*
     * -------------------------------
     * ♻️ UPDATE SIDEBAR STATE
     * -------------------------------
     */

    update() {
        const isMobile = window.innerWidth < 768 // Tailwind md breakpoint

        // Handle mobile separately
        if (isMobile) {
            if (this.expandedValue) {
                this.openMobileSidebar()
            } else {
                this.closeMobileSidebar()
            }
            return
        }

        /*
         * -------------------------------
         * DESKTOP EXPANDED STATE
         * -------------------------------
         */
        if (this.expandedValue) {
            // Expand width
            this.sidebar_wrapperTarget.classList.replace('w-[75px]', 'w-[260px]')

            // Delay showing elements for smoother transition
            setTimeout(() => {
                this.logoTarget.classList.remove("opacity-0", "scale-90", "hidden")
                this.logoTarget.classList.add("opacity-100", "scale-100")

                // Show text labels
                this.labelTargets.forEach(label => {
                    label.classList.remove("opacity-0", "hidden")
                    label.classList.add("opacity-100")
                })

                // Remove tooltip effect when expanded
                this.link_tooltipTargets.forEach(link_tooltip => {
                    link_tooltip.classList.remove("tooltip")
                })

                // Show section headers
                this.section_headerTargets.forEach(section_header => {
                    section_header.classList.remove("hidden")
                })

                // Hide small header icons
                this.section_header_iconTargets.forEach(section_header => {
                    section_header.classList.add("hidden")
                })
            }, 300)
        }

        /*
         * -------------------------------
         * DESKTOP COLLAPSED STATE
         * -------------------------------
         */
        else {
            // Hide logo and labels first (fade out)
            this.logoTarget.classList.remove("opacity-100", "scale-100")
            this.logoTarget.classList.add("opacity-0", "scale-90")

            this.labelTargets.forEach(label => {
                label.classList.remove("opacity-100")
                label.classList.add("opacity-0")
            })

            // Add tooltip for collapsed icons
            this.link_tooltipTargets.forEach(link_tooltip => {
                link_tooltip.classList.add("tooltip")
            })

            // Hide section headers and show icons instead
            this.section_headerTargets.forEach(section_header => {
                section_header.classList.add("hidden")
            })
            this.section_header_iconTargets.forEach(section_header => {
                section_header.classList.remove("hidden")
            })

            // After fade-out, shrink the sidebar width
            setTimeout(() => {
                this.sidebar_wrapperTarget.classList.replace("w-[260px]", "w-[75px]")
                this.logoTarget.classList.add("hidden")
                this.labelTargets.forEach(label => label.classList.add("hidden"))
            }, 200)
        }
    }
}