import type { Cuid, Url } from "./alias.js"
import type { Layout } from "./layout.js"

export const FILE_DESCRIPTOR_TYPE = {
	UPLOAD: "UPLOAD",
	LAYOUT: "LAYOUT",
	NONE: "NONE",
	URL: "URL"
} as const

export type FileDescriptorUpload = {
	type: typeof FILE_DESCRIPTOR_TYPE.UPLOAD
	uploadId: Cuid
}

export type FileDescriptorLayout = {
	type: typeof FILE_DESCRIPTOR_TYPE.LAYOUT
	layout: Layout
}

export type FileDescriptorUrl = {
	type: typeof FILE_DESCRIPTOR_TYPE.URL
	url: Url
}

export type FileDescriptorNone = {
	type: typeof FILE_DESCRIPTOR_TYPE.NONE
}

export type FileDescriptor =
	| FileDescriptorUpload
	| FileDescriptorLayout
	| FileDescriptorUrl
	| FileDescriptorNone
