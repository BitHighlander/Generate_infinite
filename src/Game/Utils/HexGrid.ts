/**
 * Hexagonal Grid Utility
 *
 * Uses axial coordinates (q, r) for hex grid math
 * Flat-top hexagons with pointy-top option
 *
 * Coordinate system:
 *     r
 *    ↗
 *   → q
 */

export interface HexCoordinates {
    q: number  // column
    r: number  // row
}

export interface CubeCoordinates {
    x: number
    y: number
    z: number
}

export interface WorldPosition {
    x: number
    z: number
}

export class HexGrid {
    size: number
    orientation: 'flat' | 'pointy'

    constructor(size: number = 64, orientation: 'flat' | 'pointy' = 'flat') {
        this.size = size
        this.orientation = orientation
    }

    /**
     * Convert axial coordinates to world position
     */
    hexToWorld(hex: HexCoordinates): WorldPosition {
        if (this.orientation === 'flat') {
            const x = this.size * (3/2 * hex.q)
            const z = this.size * (Math.sqrt(3)/2 * hex.q + Math.sqrt(3) * hex.r)
            return { x, z }
        } else {
            // Pointy-top orientation
            const x = this.size * (Math.sqrt(3) * hex.q + Math.sqrt(3)/2 * hex.r)
            const z = this.size * (3/2 * hex.r)
            return { x, z }
        }
    }

    /**
     * Convert world position to axial coordinates
     */
    worldToHex(world: WorldPosition): HexCoordinates {
        if (this.orientation === 'flat') {
            const q = (2/3 * world.x) / this.size
            const r = (-1/3 * world.x + Math.sqrt(3)/3 * world.z) / this.size
            return this.roundHex({ q, r })
        } else {
            // Pointy-top orientation
            const q = (Math.sqrt(3)/3 * world.x - 1/3 * world.z) / this.size
            const r = (2/3 * world.z) / this.size
            return this.roundHex({ q, r })
        }
    }

    /**
     * Round fractional hex coordinates to nearest hex
     */
    roundHex(hex: HexCoordinates): HexCoordinates {
        return this.cubeToAxial(this.cubeRound(this.axialToCube(hex)))
    }

    /**
     * Convert axial to cube coordinates
     */
    axialToCube(hex: HexCoordinates): CubeCoordinates {
        const x = hex.q
        const z = hex.r
        const y = -x - z
        return { x, y, z }
    }

    /**
     * Convert cube to axial coordinates
     */
    cubeToAxial(cube: CubeCoordinates): HexCoordinates {
        const q = cube.x
        const r = cube.z
        return { q, r }
    }

    /**
     * Round cube coordinates to nearest integer cube
     */
    cubeRound(cube: CubeCoordinates): CubeCoordinates {
        let rx = Math.round(cube.x)
        let ry = Math.round(cube.y)
        let rz = Math.round(cube.z)

        const xDiff = Math.abs(rx - cube.x)
        const yDiff = Math.abs(ry - cube.y)
        const zDiff = Math.abs(rz - cube.z)

        if (xDiff > yDiff && xDiff > zDiff) {
            rx = -ry - rz
        } else if (yDiff > zDiff) {
            ry = -rx - rz
        } else {
            rz = -rx - ry
        }

        return { x: rx, y: ry, z: rz }
    }

    /**
     * Get hex distance between two hex coordinates
     */
    hexDistance(a: HexCoordinates, b: HexCoordinates): number {
        const ac = this.axialToCube(a)
        const bc = this.axialToCube(b)
        return (Math.abs(ac.x - bc.x) + Math.abs(ac.y - bc.y) + Math.abs(ac.z - bc.z)) / 2
    }

    /**
     * Get all hex neighbors for a given hex
     */
    hexNeighbors(hex: HexCoordinates): HexCoordinates[] {
        const directions = [
            { q: 1, r: 0 },   // E
            { q: 1, r: -1 },  // NE
            { q: 0, r: -1 },  // NW
            { q: -1, r: 0 },  // W
            { q: -1, r: 1 },  // SW
            { q: 0, r: 1 }    // SE
        ]

        return directions.map(dir => ({
            q: hex.q + dir.q,
            r: hex.r + dir.r
        }))
    }

    /**
     * Get all hexes within a certain radius
     */
    hexesInRadius(center: HexCoordinates, radius: number): HexCoordinates[] {
        const results: HexCoordinates[] = []

        for (let q = -radius; q <= radius; q++) {
            const r1 = Math.max(-radius, -q - radius)
            const r2 = Math.min(radius, -q + radius)
            for (let r = r1; r <= r2; r++) {
                results.push({ q: center.q + q, r: center.r + r })
            }
        }

        return results
    }

    /**
     * Get hex corners in world space (for rendering)
     */
    hexCorners(hex: HexCoordinates): WorldPosition[] {
        const center = this.hexToWorld(hex)
        const corners: WorldPosition[] = []

        for (let i = 0; i < 6; i++) {
            const angleDeg = 60 * i + (this.orientation === 'flat' ? 0 : 30)
            const angleRad = Math.PI / 180 * angleDeg
            corners.push({
                x: center.x + this.size * Math.cos(angleRad),
                z: center.z + this.size * Math.sin(angleRad)
            })
        }

        return corners
    }

    /**
     * Get hex key for Map storage
     */
    hexKey(hex: HexCoordinates): string {
        return `${hex.q},${hex.r}`
    }

    /**
     * Parse hex key back to coordinates
     */
    parseHexKey(key: string): HexCoordinates {
        const [q, r] = key.split(',').map(Number)
        return { q, r }
    }
}
