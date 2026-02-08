"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle, Loader2 } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function OrderSuccessContent() {
    const searchParams = useSearchParams()
    const orderId = searchParams.get("id")

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
            <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
            <h1 className="text-4xl font-bold text-white mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
                Thank you for your purchase. Your Order ID is <span className="text-primary font-mono">{orderId}</span>.
            </p>

            <div className="bg-card border border-white/10 p-6 rounded-xl max-w-md w-full mb-8">
                <h3 className="text-xl font-bold mb-4">Next Steps</h3>
                <ol className="text-left space-y-3 list-decimal list-inside text-gray-300">
                    <li>Verify you have sent payment to <strong>03152931751</strong> (EasyPaisa).</li>
                    <li>Wait for confirmation call from our team.</li>
                    <li>Your order will be shipped within 24-48 hours.</li>
                </ol>
            </div>

            <Link href="/">
                <Button size="lg" variant="outline">Back to Home</Button>
            </Link>
        </div>
    )
}

export default function OrderSuccessPage() {
    return (
        <Suspense fallback={<div className="min-h-[80vh] flex items-center justify-center"><Loader2 className="animate-spin text-primary w-12 h-12" /></div>}>
            <OrderSuccessContent />
        </Suspense>
    )
}
