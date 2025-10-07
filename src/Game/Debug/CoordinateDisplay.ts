import State from '../State/State'
import type { HexCoordinates } from '../Utils/HexGrid'

export default class CoordinateDisplay {
    state: State
    container: HTMLDivElement
    hexDisplay: HTMLDivElement
    positionDisplay: HTMLDivElement
    currentHex: HexCoordinates | null

    constructor() {
        this.state = State.getInstance()
        this.currentHex = null

        // Create container
        this.container = document.createElement('div')
        this.container.className = 'coordinate-display'
        this.container.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.7);
            color: #00ff00;
            padding: 15px;
            border-radius: 8px;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            line-height: 1.6;
            z-index: 1000;
            pointer-events: none;
            user-select: none;
            min-width: 250px;
        `

        // Create hex coordinate display
        this.hexDisplay = document.createElement('div')
        this.hexDisplay.style.cssText = `
            margin-bottom: 8px;
            font-weight: bold;
            color: #00ffff;
        `

        // Create position display
        this.positionDisplay = document.createElement('div')
        this.positionDisplay.style.cssText = `
            color: #00ff00;
        `

        this.container.appendChild(this.hexDisplay)
        this.container.appendChild(this.positionDisplay)
        document.body.appendChild(this.container)
    }

    update() {
        const player = this.state.player
        const x = player.position.current[0]
        const y = player.position.current[1]
        const z = player.position.current[2]

        // Get hex coordinates
        const hex = this.state.hexGrid.worldToHex({ x, z })

        // Update hex display
        this.hexDisplay.innerHTML = `
            <strong>HEX:</strong> (q: ${hex.q}, r: ${hex.r})
        `

        // Update position display
        this.positionDisplay.innerHTML = `
            <strong>POS:</strong><br>
            X: ${x.toFixed(2)}<br>
            Y: ${y.toFixed(2)}<br>
            Z: ${z.toFixed(2)}
        `

        this.currentHex = hex
    }

    destroy() {
        this.container.remove()
    }
}
