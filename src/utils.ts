export function seededRandom(a: number) {
    return function () {
        let t = (a += 0x6d2b79f5)
        t = Math.imul(t ^ (t >>> 15), t | 1)
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

export function randomElement<T>(arr: T[]) {
    return arr[Math.floor(Math.random() * arr.length)]!
}

export function remove<T>(array: T[], element: T) {
    return array.splice(array.indexOf(element), 1)
}

export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

export function clamp(min: number, value: number, max: number): number {
    return Math.min(max, Math.max(value, min))
}

export function progress(min: number, value: number, max: number, isCapped: boolean = true) {
    return isCapped ? clamp(0, (value - min) / (max - min), 1) : (value - min) / (max - min)
}

export function incrementTowards(currentValue: number, targetValue: number, step: number): number {
    if (targetValue < currentValue) return Math.max(currentValue - step, targetValue)
    return Math.min(currentValue + step, targetValue)
}
