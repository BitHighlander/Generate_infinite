import State from '../State/State'
import type { HexCoordinates } from '../Utils/HexGrid'

export default class CoordinateDisplay {
    container: HTMLDivElement
    hexDisplay: HTMLDivElement
    positionDisplay: HTMLDivElement
    currentHex: HexCoordinates | null

    constructor() {
        this.currentHex = null

        // Create container
        this.container = document.createElement('div')
        this.container.className = 'coordinate-display'
        this.container.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.8);
            color: #00ff00;
            padding: 12px 20px;
            border-radius: 8px;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            line-height: 1.5;
            z-index: 1000;
            pointer-events: none;
            user-select: none;
            text-align: center;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        `

        // Create hex coordinate display
        this.hexDisplay = document.createElement('div')
        this.hexDisplay.style.cssText = `
            display: inline-block;
            margin-right: 20px;
            font-weight: bold;
            color: #00ffff;
        `

        // Create position display
        this.positionDisplay = document.createElement('div')
        this.positionDisplay.style.cssText = `
            display: inline-block;
            color: #00ff00;
        `

        this.container.appendChild(this.hexDisplay)
        this.container.appendChild(this.positionDisplay)
        document.body.appendChild(this.container)

        // Set initial text
        this.hexDisplay.innerHTML = '<strong>HEX:</strong> Loading...'
        this.positionDisplay.innerHTML = '<strong>POS:</strong> Loading...'
    }

    update() {
        // Get fresh state instance each time
        const state = State.getInstance()

        // Check if state and player exist (may not be initialized yet)
        if (!state || !state.player || !state.player.position) {
            return
        }

        const player = state.player
        const x = player.position.current[0]
        const y = player.position.current[1]
        const z = player.position.current[2]

        // Get hex coordinates
        const hex = state.hexGrid.worldToHex({ x, z })

        // Update hex display
        this.hexDisplay.innerHTML = `
            <strong>HEX:</strong> q:${hex.q} r:${hex.r}
        `

        // Update position display
        this.positionDisplay.innerHTML = `
            <strong>POS:</strong> X:${x.toFixed(1)} Y:${y.toFixed(1)} Z:${z.toFixed(1)}
        `

        this.currentHex = hex
    }

    destroy() {
        this.container.remove()
    }
}
