import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [ "toggle", "organizationField" ]

  connect() {
    this.update()
  }

  toggle() {
    this.update()
  }

  update() {
    if (!this.hasOrganizationFieldTarget) return

    if (this.toggleTarget.checked) {
      this.organizationFieldTarget.classList.remove("hidden")
    } else {
      this.organizationFieldTarget.classList.add("hidden")
    }
  }
}
