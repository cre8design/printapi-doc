import { createOrder } from "./order.js"
import { nextStep } from "./stepper.js"
import type { OrderPayloadItem } from "./types/order.js"
import { createUpload } from "./upload.js"

/**
 * Upload a file
 */
async function createSampleUpload() {
	// Jpeg, Png, Tiff, Pdf up to 2GB for printready files
	// Jpeg, Png up to 50mb and 9999x9999px for layouts
	const sampleFile = new File([], "image.jpg")

	const upload = await createUpload(sampleFile)
	console.log(upload)
}

/**
 * Create an order
 */
async function createSampleOrder() {
	// This is a set of sample items. Items are a combination of quantity,
	// product configuration and a file descriptor.
	//
	// Regarding the product configuration we can either determine which combination
	// of attributes you use beforehand or you can make use of our stepper to receive
	// interoperable product configurations yourself
	//
	// Regarding the printfile we have different file descriptors:
	// - UPLOAD: provide a printready file through an upload
	// - URL:    provide a url to a printready file
	// - NONE:   dont provide a file, send us the file manually. Orders will be
	//           on hold until we receive those files
	// - LAYOUT: provide a layout describing your printfile. Printready files
	//           will be generated from that layout
	const sampleItemWithUpload = {
		qty: 1,
		material: "dbw",
		format: {
			width: 400,
			height: 600
		},
		finish: "default",
		shape: "default",
		frame: "default",
		mounting: "map",
		file: {
			type: "UPLOAD",
			uploadId: "some-upload-id"
		}
	} satisfies OrderPayloadItem

	const sampleItemWithDownload = {
		qty: 3,
		material: "frx",
		format: {
			width: 800,
			height: 800
		},
		finish: "frx5",
		shape: "default",
		frame: "frzw",
		mounting: "default",
		file: {
			type: "URL",
			url: "https://some-file/123456"
		}
	} satisfies OrderPayloadItem

	const sampleItemWithoutFile = {
		qty: 1,
		material: "cvs",
		finish: "cvs2",
		format: {
			width: 1500,
			height: 1000
		},
		shape: "default",
		frame: "default",
		mounting: "mfotw",
		file: {
			type: "NONE"
		}
	} satisfies OrderPayloadItem

	const sampleItemWithLayout = {
		qty: 1,
		material: "poster",
		format: {
			width: 900,
			height: 600
		},
		finish: "default",
		shape: "default",
		frame: "default",
		mounting: "default",
		file: {
			type: "LAYOUT",
			layout: {
				background: "#FFFFFF",
				pages: [
					{
						items: [
							{
								sx: 0,
								sy: 0,
								ex: 100,
								ey: 100,
								imgX: 0,
								imgY: 0,
								scale: 1,
								uploadId: "some-upload-id",
								filter: "None",
								shape: "Rectangle",
								frame: "None",
								flip: false,
								rotation: 0
							}
						]
					}
				]
			}
		}
	} satisfies OrderPayloadItem

	const order = await createOrder({
		reference: "#1234",
		instructions: "Lorem Ipsum dolor",
		shareTrackingEmail: "john.doe@sample.com",
		address: {
			address1: "Sample Street 5",
			address2: "Apartment 123",
			city: "Sample City",
			countryCode: "NL",
			company: "Sample Company Inc.",
			firstName: "John",
			lastName: "Doe",
			zip: "1234AB",
			phone: "+123456789"
		},
		items: [
			sampleItemWithUpload,
			sampleItemWithDownload,
			sampleItemWithoutFile,
			sampleItemWithLayout
		]
	})

	console.log(order)
}

/**
 * Example usage of the stepper.
 * Each step provides all compatible options for the next step
 */
async function useSampleStepper() {
	// Step 1: Init to fetch materials
	const materialData = await nextStep({
		step: "INIT"
	})

	// Step 2: Provide material and receive finishes
	const finishData = await nextStep({
		...materialData.next,
		material: materialData.choices[0]!.alias
	})

	// Step 3: Provide finish and receive formats
	const formatData = await nextStep({
		...finishData.next,
		finish: finishData.choices[0]!.alias
	})

	// Step 4: Provide format and receive shapes
	const shapeData = await nextStep({
		...formatData.next,
		format: {
			width: formatData.minWidth,
			height: formatData.minHeight
		}
	})

	// Step 5: Provide shape and receive frames
	const frameData = await nextStep({
		...shapeData.next,
		shape: shapeData.choices[0]!.alias
	})

	// Step 6: Provide frame and receive mountings
	const mountingData = await nextStep({
		...frameData.next,
		frame: frameData.choices[0]!.alias
	})

	// Step 7: Provide mounting and receive file data
	const fileData = await nextStep({
		...mountingData.next,
		mounting: mountingData.choices[0]!.alias
	})

	// Note: their are more steps but this is sufficient for receiving the
	// product configuration. The FileData also includes print specifications.

	const state = fileData.next

	console.log(
		state.material,
		state.finish,
		state.format,
		state.shape,
		state.frame,
		state.mounting
	)

	console.log(
		fileData.width,
		fileData.height,
		fileData.bleed,
		fileData.extend,
		fileData.reduce,
		fileData.iccProfile,
		fileData.mimeTypes,
		fileData.maxSize
	)
}
