import Stats from './Stats'
import UI from './UI'
import CoordinateDisplay from './CoordinateDisplay'

export default class Debug {
    static instance: Debug

    ui!: UI
    stats!: Stats
    coordinateDisplay!: CoordinateDisplay
    active: boolean = false

    static getInstance() {
        return Debug.instance
    }

    constructor() {
        if (Debug.instance) {
            return Debug.instance
        }

        Debug.instance = this

        // Always show coordinate display
        this.coordinateDisplay = new CoordinateDisplay()

        if (location.hash === '#debug') {
            this.activate()
        }
    }

    activate() {
        if (this.active) {
            return
        }

        this.active = true
        this.ui = new UI()
        this.stats = new Stats()
        this.coordinateDisplay = new CoordinateDisplay()
    }

    update() {
        if (this.coordinateDisplay) {
            this.coordinateDisplay.update()
        }
    }
}
