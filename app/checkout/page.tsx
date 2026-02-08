"use client"

import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Trash2 } from "lucide-react"

export default function CheckoutPage() {
    const { items, cartTotal, clearCart, removeItem } = useCart()
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
    })

    // EasyPaisa Details
    const EASYPAISA_NUMBER = "03152931751"
    const ACCOUNT_TITLE = "Huzaifa"

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            // Create Order via API
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerName: formData.name,
                    customerPhone: formData.phone,
                    address: formData.address,
                    items: items,
                    totalAmount: cartTotal
                })
            })

            if (!res.ok) throw new Error("Failed to place order")

            const data = await res.json()

            // Success
            clearCart()
            router.push(`/order-success?id=${data.orderId}`)

        } catch (error) {
            alert("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
                <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
                <Button onClick={() => router.push("/")}>Continue Shopping</Button>
            </div>
        )
    }

    return (
        <div className="container mx-auto p-4 max-w-4xl pt-10">
            <h1 className="text-3xl font-bold mb-8 text-primary">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="space-y-6">
                    <div className="bg-card border border-white/10 rounded-xl p-6">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="space-y-4">
                            {items.map((item) => (
                                <div key={`${item.id}-${item.size}`} className="flex justify-between items-center border-b border-white/5 pb-4">
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-gray-400">Size: {item.size} | Qty: {item.quantity}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <p className="font-bold">Rs. {item.price * item.quantity}</p>
                                        <button onClick={() => removeItem(item.id, item.size)} className="text-red-500 hover:text-red-400">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 flex justify-between items-center text-xl font-bold text-primary border-t border-white/10">
                            <span>Total</span>
                            <span>Rs. {cartTotal}</span>
                        </div>
                    </div>

                    {/* Payment Instructions */}
                    <div className="bg-primary/10 border border-primary/50 rounded-xl p-6">
                        <h2 className="text-xl font-bold text-primary mb-2">Payment Method: EasyPaisa</h2>
                        <p className="text-sm text-gray-300 mb-4">Please send the total amount to the following EasyPaisa account:</p>
                        <div className="bg-black/50 p-4 rounded-lg font-mono text-lg mb-4">
                            <p>Number: <span className="text-primary font-bold">{EASYPAISA_NUMBER}</span></p>
                            <p>Title: <span className="text-primary font-bold">{ACCOUNT_TITLE}</span></p>
                        </div>
                        <p className="text-xs text-yellow-500">
                            * Make sure to keep the transaction screenshot. Verify your payment with Admin after placing the order.
                        </p>
                    </div>
                </div>

                {/* Customer Details Form */}
                <div className="bg-card border border-white/10 rounded-xl p-6 h-fit">
                    <h2 className="text-xl font-bold mb-6">Delivery Details</h2>
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input
                                required
                                className="w-full bg-black/50 border border-white/10 rounded-md p-2 focus:border-primary outline-none transition-colors"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Enter your name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Phone Number</label>
                            <input
                                required
                                className="w-full bg-black/50 border border-white/10 rounded-md p-2 focus:border-primary outline-none transition-colors"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="0300..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Shipping Address</label>
                            <textarea
                                required
                                className="w-full bg-black/50 border border-white/10 rounded-md p-2 focus:border-primary outline-none transition-colors min-h-[100px]"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="Full House Address..."
                            />
                        </div>

                        <Button type="submit" className="w-full text-lg font-bold py-6 mt-4" disabled={loading}>
                            {loading ? "Placing Order..." : "Place Order Now"}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}
