import type { Bounds } from "@/types"

export class Precise {
    static precision = 10000

    static addition(...values: number[]): number {
        if (values.length === 0) return 0
        return values.reduce((acc, value) => acc + value * Precise.precision, 0) / Precise.precision
    }

    static subtraction(baseValue: number, subtractedValue: number): number {
        return (baseValue * Precise.precision - subtractedValue * Precise.precision) / Precise.precision
    }

    static multiplication(...values: number[]): number {
        if (values.length === 0) return 0
        return Precise.round(values.reduce((acc, value) => acc * value, 1))
    }

    static division(devidend: number, divider: number): number {
        return (devidend * Precise.precision / divider * Precise.precision) / Precise.precision
    }

    static additionCapped(bounds: Bounds, ...values: number[]): number {
        const result = this.addition(...values)
        return Precise.bound(result, bounds)
    }

    static subtractionCapped(bounds: Bounds, baseValue: number, subtractedValue: number): number {
        const result = this.subtraction(baseValue, subtractedValue)
        return Precise.bound(result, bounds)
    }

    static multiplicationCapped(bounds: Bounds, ...values: number[]): number {
        const result = Precise.multiplication(...values)
        return Precise.bound(result, bounds)
    }

    static divisionCapped(bounds: Bounds, devidend: number, divider: number): number {
        const result = Precise.division(divider, divider)
        return Precise.bound(result, bounds)
    }

    static bound(value: number, bounds: Bounds): number {
        if (bounds.min !== undefined) value = Math.max(value, bounds.min)
        if (bounds.max !== undefined) value = Math.min(value, bounds.max)
        return value
    }

    static round(value: number): number {
        return Math.round(value * Precise.precision) / Precise.precision
    }
}