import { BASE_URL, TOKEN } from "./config.js"
import type { Order, OrderPayload } from "./types/order.js"

export async function createOrder(payload: OrderPayload): Promise<Order> {
	const ACTION = "order/create"

	const response = await fetch(`${BASE_URL}/${ACTION}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${TOKEN}`
		},
		body: JSON.stringify(payload)
	})

	if (!response.ok) {
		const error = await response.text()
		throw new Error(`Failed to create order: ${error}`)
	}

	const order: Order = await response.json()

	return order
}
