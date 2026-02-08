"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"
import { Loader2 } from "lucide-react"

type Product = {
    id: string
    name: string
    description: string
    price: number
    imageUrl: string
    sizes: string
}

export default function ProductPage() {
    const { id } = useParams()
    const { addItem } = useCart()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [selectedSize, setSelectedSize] = useState("")

    useEffect(() => {
        if (!id) return;
        fetch("/api/products") // In real app, we should have a single product endpoint
            .then(res => res.json())
            .then(data => {
                const found = data.find((p: Product) => String(p.id) === id)
                setProduct(found)
                setLoading(false)
            })
    }, [id])

    if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>
    if (!product) return <div className="text-center pt-20">Product not found</div>

    const sizeList = product.sizes.split(",").map(s => s.trim())

    return (
        <div className="container mx-auto px-4 pt-10 pb-20">
            <div className="grid md:grid-cols-2 gap-12">
                {/* Image */}
                <div className="bg-zinc-900 rounded-xl overflow-hidden h-[500px] border border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Details */}
                <div className="space-y-6">
                    <h1 className="text-4xl font-bold text-white">{product.name}</h1>
                    <p className="text-2xl font-bold text-primary">Rs. {product.price}</p>

                    <div>
                        <h3 className="text-sm font-medium text-gray-400 mb-3">Select Size</h3>
                        <div className="flex gap-3">
                            {sizeList.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 rounded-md border flex items-center justify-center font-bold transition-all
                                        ${selectedSize === size
                                            ? "border-primary bg-primary text-black"
                                            : "border-white/20 hover:border-white/50"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <p className="text-gray-400 leading-relaxed">
                        {product.description || "Premium quality fabric provided by MHS E-com. Perfect for all seasons."}
                    </p>

                    <Button
                        size="lg"
                        className="w-full text-lg py-6"
                        disabled={!selectedSize}
                        onClick={() => {
                            addItem({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                imageUrl: product.imageUrl,
                                size: selectedSize
                            })
                            alert("Added to cart!")
                        }}
                    >
                        {selectedSize ? "Add to Cart" : "Select a Size"}
                    </Button>
                </div>
            </div>
        </div>
    )
}
