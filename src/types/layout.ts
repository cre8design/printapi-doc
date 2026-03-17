import type { Cuid, HexColor } from "./alias.js"

export const ImageFilter = {
	None: "None"
} as const

export const ItemShape = {
	Rectangle: "Rectangle"
} as const

export const ItemFrame = {
	None: "None"
} as const

export type Layout = {
	background: HexColor // The background color of the layout
	pages: Array<{
		// The pages of the layout (currently limited to 1)
		items: Array<{
			// The items of the layout (currently limited to up to 64)
			// Each layout item is a Rectangle with coordinates. The assigned
			// upload will be rendered to cover that rectangle.
			sx: number // X start position in %
			sy: number // Y start position in %
			ex: number // X end position in %
			ey: number // Y end position in %
			scale: number // The scale of the item from 1-5 (1 means no scaling)
			imgX: number // X positon of the image between -100 and 100 in % (0 means centered)
			imgY: number // Y positon of the image between -100 and 100 in % (0 means centered)
			filter: typeof ImageFilter.None // Filter that shoult be applied
			shape: typeof ItemShape.Rectangle // The shape of the item
			frame: typeof ItemFrame.None // The frame of the item
			flip: boolean // Whether the item should be flipped horizontally
			rotation: number // The rotation of the item in degrees in steps of 90 (0-360)
			uploadId: Cuid
		}>
	}>
}
