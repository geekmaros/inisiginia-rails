import {Controller} from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["sidebar_wrapper", "logo", "label", "section_header", "section_header_icon", "link_tooltip"]
    static values = {expanded: Boolean}

    connect() {
      this.update()
    }

    toggle(e){
        e.preventDefault()
        this.expandedValue = !this.expandedValue
        this.update()

    }

    update(){
        if(this.expandedValue){
            this.sidebar_wrapperTarget.classList.replace('w-[75px]', 'w-[260px]')

            setTimeout(() => {
                this.logoTarget.classList.remove("opacity-0", "scale-90", "hidden")
                this.logoTarget.classList.add("opacity-100", "scale-100")

                this.labelTargets.forEach(label => {
                    label.classList.remove("opacity-0", "hidden")
                    label.classList.add("opacity-100")
                })

                this.link_tooltipTargets.forEach(link_tooltip => {
                    link_tooltip.classList.remove("tooltip")
                })

                this.section_headerTargets.forEach(section_header => {
                    section_header.classList.remove("hidden")
                })
                this.section_header_iconTargets.forEach(section_header => {
                    section_header.classList.add("hidden")
                })

            }, 300)
        }else{
            // COLLAPSE
            this.logoTarget.classList.remove("opacity-100", "scale-100")
            this.logoTarget.classList.add("opacity-0", "scale-90")

            this.labelTargets.forEach(label => {
                label.classList.remove("opacity-100")
                label.classList.add("opacity-0")
            })

            this.link_tooltipTargets.forEach(link_tooltip => {
                link_tooltip.classList.add("tooltip")
            })

            this.section_headerTargets.forEach(section_header => {
                section_header.classList.add("hidden")
            })

            this.section_header_iconTargets.forEach(section_header => {
                section_header.classList.remove("hidden")
            })

            // Wait for fade-out before shrinking width
            setTimeout(() => {
                this.sidebar_wrapperTarget.classList.replace("w-[260px]", "w-[75px]")
                this.logoTarget.classList.add("hidden")
                this.labelTargets.forEach(label => label.classList.add("hidden"))
            }, 200)
        }
    }
}