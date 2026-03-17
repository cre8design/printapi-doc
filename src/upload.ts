import { BASE_URL, TOKEN } from "./config.js"
import type { Upload } from "./types/upload.js"

export async function createUpload(file: Blob | File): Promise<Upload> {
	const ACTION = "upload"

	const formdata = new FormData()
	formdata.append("file", file)

	const response = await fetch(`${BASE_URL}/${ACTION}`, {
		method: "post",
		headers: {
			Authorization: `Bearer ${TOKEN}`,
			"Content-Type": "multipart/form-data"
		},
		body: formdata
	})

	if (!response.ok) {
		const error = await response.text()
		throw new Error(`Failed to create upload: ${error}`)
	}

	const upload: Upload = await response.json()
	return upload
}

export async function createXhrUpload(
	file: Blob | File,
	callbacks: {
		onProgress: (progress: number) => void
		onComplete: (upload: Upload) => void
		onError: (error: Error) => void
	}
) {
	const { onProgress, onComplete, onError } = callbacks

	const ACTION = "upload"

	const formData = new FormData()
	formData.append("file", file)

	// Perform Upload
	const xhr = new XMLHttpRequest()
	xhr.setRequestHeader("Authorization", `Bearer ${TOKEN}`)
	xhr.open("POST", `${BASE_URL}/${ACTION}`, true)

	xhr.upload.onprogress = event => {
		if (event.lengthComputable) {
			const progress = (event.loaded / event.total) * 100
			onProgress(progress)
		}
	}

	xhr.onload = () => {
		if (xhr.status >= 200 && xhr.status < 300) {
			onComplete(JSON.parse(xhr.response))
		} else {
			onError(new Error("Upload failed"))
		}
	}

	xhr.onerror = () => {
		onError(new Error("Upload failed"))
	}

	xhr.send(formData)

	return xhr
}
