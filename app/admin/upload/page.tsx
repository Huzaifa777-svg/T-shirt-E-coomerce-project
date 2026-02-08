"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface Product {
    id: number;
    name: string;
    price: number;
    img: string;
    imageUrl: string;
    category: string;
    sizes: string;
    tag: string;
    featured: boolean;
    createdAt: string;
}

export default function AdminUploadPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        imageUrl: "",
        category: "Unisex",
        sizes: "S,M,L,XL"
    })

    // For now, we will ask for an Image URL or we can implement file upload later.
    // To keep it simple and working: Text Input for URL (can be from web)


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            // Get existing products from localStorage
            const storedProducts = localStorage.getItem("mhs_products")
            const products: Product[] = storedProducts ? JSON.parse(storedProducts) : []

            // Create new product with unique ID
            const newProduct: Product = {
                id: Date.now(), // Simple unique ID
                name: formData.name,
                price: parseFloat(formData.price),
                img: formData.imageUrl,
                imageUrl: formData.imageUrl,
                category: formData.category,
                sizes: formData.sizes,
                tag: "New",
                featured: true, // New products are featured by default
                createdAt: new Date().toISOString()
            }

            // Add to products array
            products.push(newProduct)

            // Save back to localStorage
            localStorage.setItem("mhs_products", JSON.stringify(products))

            alert("Product added successfully!")
            router.push("/") // Go to home to see it
            router.refresh()
        } catch (error) {
            alert("Error adding product")
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="container mx-auto p-4 pt-10 max-w-2xl">
            <h1 className="text-3xl font-bold mb-8 text-primary">Admin: Add New T-Shirt</h1>

            <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-white/10 p-8 rounded-xl">

                <div>
                    <label className="block text-sm font-medium mb-2">Product Name</label>
                    <input
                        required
                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 focus:border-primary outline-none"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Black Oversized Tee"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Price (Rs)</label>
                    <input
                        required
                        type="number"
                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 focus:border-primary outline-none"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="1500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Image URL</label>
                    <input
                        required
                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 focus:border-primary outline-none"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        placeholder="https://..."
                    />
                    <p className="text-xs text-gray-500 mt-1">Right click any image on Google &rarr; Copy Image Address</p>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 focus:border-primary outline-none"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Unisex">Unisex</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Sizes (Comma separated)</label>
                    <input
                        className="w-full bg-black/50 border border-white/10 rounded-md p-3 focus:border-primary outline-none"
                        value={formData.sizes}
                        onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                    />
                </div>

                <Button type="submit" size="lg" className="w-full font-bold" disabled={loading}>
                    {loading ? "Adding..." : "Add Product"}
                </Button>

            </form>
        </div>
    )
}
