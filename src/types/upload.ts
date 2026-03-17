import type { Cuid } from "./alias.js"

export enum UploadType {
	User = "User"
}

export type Upload = {
	id: Cuid
	uuid: string
	type: UploadType
	mimeType: string
	name: string
	width: number
	height: number
	dpi?: number
}
