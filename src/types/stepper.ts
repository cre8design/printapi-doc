import type { Alias, Mm } from "./alias.js"
import type { Upload } from "./upload.js"
import type { FileDescriptor } from "./file-descriptor.js"

type OmitAsNullable<T, K extends keyof T> = Omit<T, K> & {
	[key in K]: null | T[K]
}

export const STEP = {
	INIT: "INIT",
	MATERIAL: "MATERIAL",
	FINISH: "FINISH",
	FORMAT: "FORMAT",
	SHAPE: "SHAPE",
	FRAME: "FRAME",
	MOUNTING: "MOUNTING",
	FILE: "FILE",
	PREFLIGHT: "PREFLIGHT",
	COMMIT: "COMMIT",
	DONE: "DONE"
} as const

export type InitState = {
	step: typeof STEP.INIT
}

export type MaterialState = Omit<InitState, "step"> & {
	step: typeof STEP.MATERIAL
	material: Alias
}

export type FinishState = Omit<MaterialState, "step"> & {
	step: typeof STEP.FINISH
	finish: Alias
}

export type FormatState = Omit<FinishState, "step"> & {
	step: typeof STEP.FORMAT
	format: {
		width: Mm
		height: Mm
	}
}

export type ShapeState = Omit<FormatState, "step"> & {
	step: typeof STEP.SHAPE
	shape: Alias
}

export type FrameState = Omit<ShapeState, "step"> & {
	step: typeof STEP.FRAME
	frame: Alias
}

export type MountingState = Omit<FrameState, "step"> & {
	step: typeof STEP.MOUNTING
	mounting: Alias
}

export type FileState = Omit<MountingState, "step"> & {
	step: typeof STEP.FILE
	file: FileDescriptor
}

export type PreflightState = Omit<FileState, "step"> & {
	step: typeof STEP.PREFLIGHT
	accepted: boolean
}

export type CommitState = Omit<PreflightState, "step"> & {
	step: typeof STEP.COMMIT
}

export type State =
	| InitState
	| MaterialState
	| FormatState
	| FinishState
	| FrameState
	| MountingState
	| ShapeState
	| FileState
	| PreflightState
	| CommitState

export type MaterialData = {
	step: typeof STEP.MATERIAL
	state: InitState
	next: OmitAsNullable<MaterialState, "material">
	choices: Array<{
		alias: string
		title: string
		thumbnail: Upload | null
	}>
}

export type FinishData = {
	step: typeof STEP.FINISH
	state: MaterialState
	next: OmitAsNullable<FinishState, "finish">
	choices: Array<{
		alias: string
		title: string
		thumbnail: Upload | null
	}>
}

export type FormatData = {
	step: typeof STEP.FORMAT
	state: FinishState
	next: OmitAsNullable<FormatState, "format">
	resizable: boolean
	minWidth: number
	minHeight: number
	maxWidth: number
	maxHeight: number
	choices: Array<{
		title: string
		width: number
		height: number
	}>
}

export type ShapeData = {
	step: typeof STEP.SHAPE
	state: FormatState
	next: OmitAsNullable<ShapeState, "shape">
	choices: Array<{
		alias: string
		title: string
		thumbnail: Upload | null
	}>
}

export type FrameData = {
	step: typeof STEP.FRAME
	state: ShapeState
	next: OmitAsNullable<FrameState, "frame">
	choices: Array<{
		alias: string
		title: string
		thumbnail: Upload | null
	}>
}

export type MountingData = {
	step: typeof STEP.MOUNTING
	state: FrameState
	next: OmitAsNullable<MountingState, "mounting">
	choices: Array<{
		alias: string
		title: string
		thumbnail: Upload | null
	}>
}

export type FileData = {
	step: typeof STEP.FILE
	state: MountingState
	next: OmitAsNullable<FileState, "file">
	mimeTypes: readonly string[]
	nonUsableMimeTypes: readonly string[]
	maxSize: number
	bleed: number
	extend: number
	reduce: number
	width: number
	height: number
	flip: boolean
	mimeType: string
	iccProfile: string
}

export type PreflightData = {
	step: typeof STEP.PREFLIGHT
	state: FileState
	next: OmitAsNullable<PreflightState, "accepted">
	issues: never[]
}

export type CommitData = {
	step: typeof STEP.COMMIT
	state: PreflightState
	next: CommitState
	title: string
	sku: string
	price: {
		final: number
	}
}

export type ResultData = {
	step: typeof STEP.DONE
	next: null
	sku: string
	printfile: string
	thumbnail: string | null
	productId: string
	variantId: string
	layoutId: string
}

export type Data =
	| MaterialData
	| FormatData
	| FinishData
	| FrameData
	| MountingData
	| ShapeData
	| FileData
	| PreflightData
	| CommitData
	| ResultData

type NextMap = {
	[STEP.INIT]: MaterialData
	[STEP.MATERIAL]: FinishData
	[STEP.FINISH]: FormatData
	[STEP.FORMAT]: ShapeData
	[STEP.SHAPE]: FrameData
	[STEP.FRAME]: MountingData
	[STEP.MOUNTING]: FileData
	[STEP.FILE]: PreflightData
	[STEP.PREFLIGHT]: CommitData
	[STEP.COMMIT]: ResultData
}

export type Next<S extends State> = NextMap[S["step"]]
