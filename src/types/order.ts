import type { Alias, Mm } from "./alias.js"
import type { FileDescriptor } from "./file-descriptor.js"

export type OrderPayloadAddress = {
	address1: string
	address2?: string
	city: string
	countryCode: string // Uppercase Alpha2: DE | NL | BE etc.
	company?: string
	firstName: string
	lastName: string
	phone: string
	zip: string
}

export type OrderPayloadItem = {
	qty: number
	material: Alias
	format: {
		width: Mm
		height: Mm
	}
	finish: Alias
	shape: Alias
	frame: Alias
	mounting: Alias
	file: FileDescriptor
	instructions?: string
}

export type OrderPayload = {
	reference?: string
	instructions?: string
	shareTrackingEmail?: string
	address: OrderPayloadAddress
	items: Array<OrderPayloadItem>
}

export type Order = {
	id: string
}
