import { BASE_URL, TOKEN } from "./config.js"
import type { Next, State } from "./types/stepper.js"

export async function nextStep<T extends State>(state: T): Promise<Next<T>> {
	const ACTION = "stepper"

	const respones = await fetch(`${BASE_URL}/${ACTION}`, {
		method: "post",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${TOKEN}`
		},
		body: JSON.stringify({
			state
		})
	})

	if (!respones.ok) {
		const error = await respones.text()
		throw new Error(`Failed to fetch next step: ${error}`)
	}

	const data: Next<T> = await respones.json()
	return data
}
