// "use client"

// import { useEffect, useState } from "react"
// import { FiMoreVertical, FiSearch } from "react-icons/fi"
// import { createProduct, deleteProduct, getProducts, updateProduct, getProductById } from "@/services/product.service"
// import { createOption, createOptionValues } from "@/services/productOptionApi"
// import { exportProducts } from "@/services/export.service"
// import { generateVariants, updateVariant } from "@/services/productVariantApi"
// import ProductModal from "@/components/admin/products/ProductModal"
// import { importProducts } from "@/services/import.service"
// import Link from "next/link"

// export default function ProductsPage() {
//   const [products, setProducts] = useState([])
//   const [search, setSearch] = useState("")
//   const [status, setStatus] = useState("")
//   const [pagination, setPagination] = useState(null)
//   const [page, setPage] = useState(1)
//   const [loading, setLoading] = useState(true)
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [isImportOpen, setIsImportOpen] = useState(false)
//   const [csvFile, setCsvFile] = useState(null)
//   const [importLoading, setImportLoading] = useState(false)
//   const [selectedProduct, setSelectedProduct] = useState(null)
//   const [openMenuId, setOpenMenuId] = useState(null)
//   const [dragOver, setDragOver] = useState(false)

//   const fetchProducts = async () => {
//     try {
//       const response = await getProducts(search, status, page)
//       setProducts(response.products)
//       setPagination(response.pagination)
//     } catch (error) {
//       console.log(error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => { fetchProducts() }, [search, status, page])
//   useEffect(() => { setPage(1) }, [search, status])

//   const handleCreateProduct = async (data) => {
//     console.log("FRONTEND DATA:", data)
//     try {
//       const formData = new FormData()
//       formData.append("title", data.title)
//       formData.append("slug", data.slug)
//       formData.append("description", data.description)
//       formData.append("shortDescription", data.shortDescription)
//       formData.append("sku", data.sku)
//       formData.append("price", data.price)
//       formData.append("comparePrice", data.comparePrice)
//       formData.append("stock", data.stock)
//       formData.append("status", data.status)
//       formData.append("isFeatured", data.isFeatured)
//       formData.append("weight", data.weight || "")
//       formData.append("length", data.length || "")
//       formData.append("width", data.width || "")
//       formData.append("height", data.height || "")
//       formData.append("metaTitle", data.metaTitle || "")
//       formData.append("metaDescription", data.metaDescription || "")
//       if (data.images?.length > 0) data.images.forEach(f => formData.append("images", f))
//       formData.append("imageUrls", JSON.stringify(data.imageUrls || []))

//       if (selectedProduct) {
//         await updateProduct(selectedProduct.id, data)
//         if (data.variantCombinations) {
//           for (const variant of data.variantCombinations) {
//             if (variant.id) await updateVariant(variant.id, { sku: variant.sku, price: variant.price, stock: variant.stock })
//           }
//         }
//       } else {
//         for (const pair of formData.entries()) console.log(pair[0], pair[1])
//         const productResponse = await createProduct(formData)
//         const createdProduct = productResponse.product
//         if (data.variantOptions?.length > 0) {
//           for (const option of data.variantOptions) {
//             const optionResponse = await createOption(createdProduct.id, { name: option.name })
//             await createOptionValues(optionResponse.option.id, { values: option.values })
//           }
//         }
//         if (data.variantOptions?.length > 0) {
//           const generatedResponse = await generateVariants(createdProduct.id)
//           const generatedVariants = generatedResponse.variants
//           for (let i = 0; i < generatedVariants.length; i++) {
//             const frontendVariant = data.variantCombinations?.[i]
//             if (!frontendVariant) continue
//             await updateVariant(generatedVariants[i].id, { sku: frontendVariant.sku, price: frontendVariant.price, stock: frontendVariant.stock })
//           }
//         }
//       }
//       setIsModalOpen(false)
//       setSelectedProduct(null)
//       fetchProducts()
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   const handleExport = async () => {
//     try {
//       const blob = await exportProducts()
//       const url = window.URL.createObjectURL(blob)
//       const link = document.createElement("a")
//       link.href = url
//       link.download = "products.csv"
//       document.body.appendChild(link)
//       link.click()
//       link.remove()
//       window.URL.revokeObjectURL(url)
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   const handleImport = async () => {
//     if (!csvFile) { alert("Please select CSV file"); return }
//     try {
//       setImportLoading(true)
//       console.log("CSV FILE:", csvFile)
//       const response = await importProducts(csvFile)
//       alert(`Created: ${response.created}\nUpdated: ${response.updated}`)
//       await fetchProducts()
//       setIsImportOpen(false)
//       setCsvFile(null)
//     } catch (error) {
//       console.log(error)
//       alert("Import failed")
//     } finally {
//       setImportLoading(false)
//     }
//   }

//   const handleDelete = async (id) => {
//     const confirmDelete = confirm("Are you sure you want to delete this product?")
//     if (!confirmDelete) return
//     try {
//       await deleteProduct(id)
//       fetchProducts()
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   const handleDrop = (e) => {
//     e.preventDefault()
//     setDragOver(false)
//     const file = e.dataTransfer.files?.[0]
//     if (file && file.name.endsWith(".csv")) setCsvFile(file)
//   }

//   const statusBadge = (s) => {
//     if (s === "ACTIVE")    return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
//     if (s === "DRAFT")     return "bg-amber-500/15 text-amber-400 border border-amber-500/20"
//     if (s === "ARCHIVED")  return "bg-red-500/15 text-red-400 border border-red-500/20"
//     return "bg-gray-800 text-gray-400"
//   }

//   return (
//     <div className="text-white">

//       {/* Header */}
//       <div className="flex items-center justify-between mb-8">
//         <div>
//           <p className="text-xs text-gray-500 uppercase tracking-[3px] font-medium mb-1">Admin</p>
//           <h1 className="text-2xl font-bold text-white">Products</h1>
//         </div>
//         <div className="flex items-center gap-2">
//           <button onClick={handleExport}
//             className="flex items-center gap-2 text-sm text-gray-300 hover:text-white bg-[#111] hover:bg-white/5 border border-gray-800 hover:border-gray-600 px-4 py-2.5 rounded-xl transition-all">
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//               <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
//             </svg>
//             Export
//           </button>
//           <button onClick={() => setIsImportOpen(true)}
//             className="flex items-center gap-2 text-sm text-gray-300 hover:text-white bg-[#111] hover:bg-white/5 border border-gray-800 hover:border-gray-600 px-4 py-2.5 rounded-xl transition-all">
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//               <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
//             </svg>
//             Import
//           </button>
//           <button onClick={() => { setSelectedProduct(null); setIsModalOpen(true) }}
//             className="flex items-center gap-2 text-sm font-semibold bg-white text-black hover:bg-gray-100 px-4 py-2.5 rounded-xl transition-all hover:-translate-y-0.5">
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//               <path d="M12 5v14M5 12h14"/>
//             </svg>
//             New Product
//           </button>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="flex items-center gap-3 mb-6">
//         <select value={status} onChange={e => setStatus(e.target.value)}
//           className="bg-[#111] border border-gray-800 focus:border-gray-600 text-sm text-gray-300 px-4 py-2.5 rounded-xl outline-none cursor-pointer transition-colors appearance-none">
//           <option value="">All Status</option>
//           <option value="ACTIVE">Active</option>
//           <option value="DRAFT">Draft</option>
//           <option value="ARCHIVED">Archived</option>
//         </select>

//         <div className="flex items-center gap-2 bg-[#111] border border-gray-800 focus-within:border-gray-600 rounded-xl px-4 py-2.5 flex-1 max-w-xs transition-colors">
//           <FiSearch className="text-gray-600 shrink-0" size={14} />
//           <input type="text" placeholder="Search products..." value={search}
//             onChange={e => setSearch(e.target.value)}
//             className="bg-transparent text-sm text-white placeholder:text-gray-600 outline-none w-full" />
//         </div>

//         {pagination && (
//           <p className="text-xs text-gray-500 ml-auto">{pagination.totalItems || products.length} products</p>
//         )}
//       </div>

//       {/* Table */}
//       <div className="bg-[#111] border border-gray-800/60 rounded-2xl overflow-hidden">

//         <div className="grid grid-cols-[2.5fr_0.8fr_0.6fr_0.8fr_0.4fr] gap-4 px-5 py-3 border-b border-gray-800/60">
//           {["Product","Price","Stock","Status",""].map((h, i) => (
//             <p key={i} className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">{h}</p>
//           ))}
//         </div>

//         {loading ? (
//           <div className="divide-y divide-gray-800/40 animate-pulse">
//             {[1,2,3,4,5].map(i => (
//               <div key={i} className="grid grid-cols-[2.5fr_0.8fr_0.6fr_0.8fr_0.4fr] gap-4 px-5 py-4 items-center">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 bg-gray-800 rounded-xl shrink-0" />
//                   <div className="space-y-1.5 flex-1">
//                     <div className="h-3 bg-gray-800 rounded-full w-3/4" />
//                     <div className="h-2.5 bg-gray-800/60 rounded-full w-1/2" />
//                   </div>
//                 </div>
//                 <div className="h-3 bg-gray-800 rounded-full" />
//                 <div className="h-3 bg-gray-800 rounded-full" />
//                 <div className="h-5 bg-gray-800 rounded-full w-16" />
//                 <div className="h-5 bg-gray-800 rounded-full w-6" />
//               </div>
//             ))}
//           </div>
//         ) : products.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-20 text-center">
//             <div className="w-12 h-12 bg-[#0d0d0d] border border-gray-800 rounded-2xl flex items-center justify-center mb-4">
//               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
//                 <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
//               </svg>
//             </div>
//             <p className="text-sm text-gray-500 font-medium">No products found</p>
//           </div>
//         ) : (
//           <div className="divide-y divide-gray-800/40">
//             {products.map(product => (
//               <div key={product.id} className="group grid grid-cols-[2.5fr_0.8fr_0.6fr_0.8fr_0.4fr] gap-4 px-5 py-3.5 hover:bg-white/5 transition-colors items-center">

//                 {/* Product */}
//                 <Link href={`/admin/products/${product.id}`} className="flex items-center gap-3 min-w-0">
//                   <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#0d0d0d] border border-gray-800 shrink-0">
//                     <img src={product.thumbnail || "https://placehold.co/100x100/111/222?text=?"} alt={product.title}
//                       className="w-full h-full object-cover"
//                       onError={e => e.target.src = "https://placehold.co/100x100/111/222?text=?"} />
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-sm font-medium text-white truncate group-hover:text-indigo-300 transition-colors">{product.title}</p>
//                     <p className="text-xs text-gray-600 truncate">{product.slug}</p>
//                   </div>
//                 </Link>

//                 {/* Price */}
//                 <p className="text-sm font-semibold text-white">₹{product.displayPrice}</p>

//                 {/* Stock */}
//                 <p className={`text-sm font-medium ${product.displayStock === 0 ? "text-red-400" : "text-gray-300"}`}>
//                   {product.displayStock}
//                 </p>

//                 {/* Status */}
//                 <div>
//                   <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusBadge(product.status)}`}>
//                     {product.status}
//                   </span>
//                 </div>

//                 {/* Actions */}
//                 <div className="relative flex justify-end">
//                   <button onClick={() => setOpenMenuId(openMenuId === product.id ? null : product.id)}
//                     className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-white">
//                     <FiMoreVertical size={15} />
//                   </button>
//                   {openMenuId === product.id && (
//                     <div className="absolute right-0 top-8 bg-[#1a1a1a] border border-gray-700/60 rounded-xl overflow-hidden z-20 w-36 shadow-2xl shadow-black/50">
//                       <button onClick={async () => {
//                         const response = await getProductById(product.id)
//                         setSelectedProduct(response.product)
//                         setIsModalOpen(true)
//                         setOpenMenuId(null)
//                       }} className="flex items-center gap-2.5 w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors">
//                         <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                           <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
//                           <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
//                         </svg>
//                         Edit
//                       </button>
//                       <div className="h-px bg-gray-800 mx-3" />
//                       <button onClick={() => { handleDelete(product.id); setOpenMenuId(null) }}
//                         className="flex items-center gap-2.5 w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
//                         <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                           <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
//                           <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
//                         </svg>
//                         Delete
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Pagination */}
//       {pagination && pagination.totalPages > 1 && (
//         <div className="flex items-center justify-center gap-3 mt-6">
//           <button disabled={page === 1} onClick={() => setPage(page - 1)}
//             className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-gray-800 hover:border-gray-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl text-sm text-gray-300 transition-all">
//             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
//             Prev
//           </button>
//           <span className="text-xs text-gray-500">Page {pagination.page} of {pagination.totalPages}</span>
//           <button disabled={page === pagination.totalPages} onClick={() => setPage(page + 1)}
//             className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-gray-800 hover:border-gray-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl text-sm text-gray-300 transition-all">
//             Next
//             <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
//           </button>
//         </div>
//       )}

//       <ProductModal
//         isOpen={isModalOpen}
//         onClose={() => { setIsModalOpen(false); setSelectedProduct(null) }}
//         onSubmit={handleCreateProduct}
//         initialData={selectedProduct}
//       />

//       {/* ── Import Side Panel ──────────────────────────────────────── */}
//       {isImportOpen && (
//         <div className="fixed inset-0 z-50">
//           {/* Backdrop */}
//           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsImportOpen(false)} />

//           {/* Slide-in panel */}
//           <div className="absolute right-0 top-0 h-full w-[480px] bg-[#0d0d0d] border-l border-gray-800 flex flex-col">

//             {/* Panel header */}
//             <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
//               <div>
//                 <h2 className="text-base font-bold text-white">Import Products</h2>
//                 <p className="text-xs text-gray-500 mt-0.5">Upload a CSV file to add or update products</p>
//               </div>
//               <button onClick={() => setIsImportOpen(false)}
//                 className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-white">
//                 <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12"/>
//                 </svg>
//               </button>
//             </div>

//             {/* Panel body */}
//             <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

//               {/* Info box */}
//               <div className="flex items-start gap-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4">
//                 <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-400 mt-0.5 shrink-0">
//                   <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
//                 </svg>
//                 <p className="text-xs text-indigo-300 leading-relaxed">
//                   Through imports you can add or update products. To update existing products you must use the existing handle and ID. To update existing variants you must use the existing variant ID.
//                 </p>
//               </div>

//               {/* Upload zone */}
//               <div>
//                 <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Upload CSV File</label>
//                 <label
//                   className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-10 cursor-pointer transition-all text-center ${
//                     dragOver
//                       ? "border-indigo-500 bg-indigo-500/10"
//                       : csvFile
//                       ? "border-emerald-500/40 bg-emerald-500/5"
//                       : "border-gray-700 hover:border-gray-600 bg-[#111]"
//                   }`}
//                   onDragOver={e => { e.preventDefault(); setDragOver(true) }}
//                   onDragLeave={() => setDragOver(false)}
//                   onDrop={handleDrop}
//                 >
//                   {csvFile ? (
//                     <>
//                       <div className="w-12 h-12 bg-emerald-500/15 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-3">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-emerald-400">
//                           <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
//                           <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
//                         </svg>
//                       </div>
//                       <p className="text-sm font-semibold text-white mb-1">{csvFile.name}</p>
//                       <p className="text-xs text-emerald-400">File ready to import</p>
//                       <button type="button" onClick={e => { e.preventDefault(); setCsvFile(null) }}
//                         className="mt-3 text-xs text-gray-500 hover:text-red-400 transition-colors">Remove file</button>
//                     </>
//                   ) : (
//                     <>
//                       <div className="w-12 h-12 bg-[#0a0a0a] border border-gray-800 rounded-xl flex items-center justify-center mb-4">
//                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500">
//                           <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
//                         </svg>
//                       </div>
//                       <p className="text-sm font-semibold text-white mb-1">Drag & drop your CSV</p>
//                       <p className="text-xs text-gray-500 mb-4">or click to browse files</p>
//                       <span className="text-xs font-medium bg-white/5 border border-gray-700 hover:border-gray-600 text-gray-300 px-4 py-2 rounded-lg transition-colors">
//                         Choose File
//                       </span>
//                     </>
//                   )}
//                   <input type="file" accept=".csv" className="sr-only" onChange={e => setCsvFile(e.target.files[0])} />
//                 </label>
//               </div>

//               {/* CSV format guide */}
//               <div className="bg-[#111] border border-gray-800/60 rounded-xl p-4">
//                 <p className="text-xs font-semibold text-gray-400 mb-3 flex items-center gap-2">
//                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600">
//                     <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
//                   </svg>
//                   Expected CSV columns
//                 </p>
//                 <div className="flex flex-wrap gap-1.5">
//                   {["title","slug","price","stock","status","description","sku"].map(col => (
//                     <span key={col} className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/15 px-2 py-0.5 rounded-full">{col}</span>
//                   ))}
//                 </div>
//               </div>

//             </div>

//             {/* Panel footer */}
//             <div className="flex items-center gap-3 px-6 py-5 border-t border-gray-800">
//               <button onClick={() => setIsImportOpen(false)}
//                 className="flex-1 border border-gray-700 hover:border-gray-600 text-gray-400 hover:text-white py-3 rounded-xl text-sm font-medium transition-all">
//                 Cancel
//               </button>
//               <button onClick={handleImport} disabled={importLoading || !csvFile}
//                 className="flex-1 flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0">
//                 {importLoading ? (
//                   <>
//                     <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                       <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
//                     </svg>
//                     Importing...
//                   </>
//                 ) : (
//                   <>
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                       <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
//                     </svg>
//                     Import Products
//                   </>
//                 )}
//               </button>
//             </div>

//           </div>
//         </div>
//       )}
//     </div>
//   )
// }








"use client"

import {
  useEffect,
  useState
} from "react"

import {
  FiMoreVertical,
  FiSearch
} from "react-icons/fi"

import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
  getProductById
} from "@/services/product.service"
import {

  createOption,

  createOptionValues

} from "@/services/productOptionApi"
import {
  exportProducts
} from "@/services/export.service"
import {

  generateVariants,
  updateVariant

} from "@/services/productVariantApi"
import ProductModal from "@/components/admin/products/ProductModal"
import {
  importProducts
} from "@/services/import.service"
import Link from "next/link"

export default function ProductsPage() {
  const [products, setProducts] =
    useState([])
    const [search, setSearch] =
  useState("")
  const [status, setStatus] =
  useState("")

const [pagination, setPagination] =
  useState(null)
  const [page, setPage] = useState(1)

  const [loading, setLoading] =
    useState(true)

  const [isModalOpen, setIsModalOpen] =
    useState(false)
  const [isImportOpen, setIsImportOpen] =
  useState(false)

const [csvFile, setCsvFile] =
  useState(null)

const [importLoading, setImportLoading] =
  useState(false)  

  const [selectedProduct,
    setSelectedProduct] = useState(null)
  const [openMenuId, setOpenMenuId] =
    useState(null)

const fetchProducts = async () => {
  try {

    const response =
      await getProducts(search,status,page)

    setProducts(
      response.products
    )
    setPagination(
      response.pagination
    )

  } catch (error) {

    console.log(error)

  } finally {

    setLoading(false)
  }
}

  useEffect(() => {
    fetchProducts()
  }, [search,status,page])
  useEffect(() => {

  setPage(1)

}, [search, status])

  const handleCreateProduct =
    async (data) => {

      console.log(
  "FRONTEND DATA:",
  data
)

      try {

        const formData =
          new FormData()

        /*
          TEXT FIELDS
        */

        formData.append(
          "title",
          data.title
        )

        formData.append(
          "slug",
          data.slug
        )

        formData.append(
          "description",
          data.description
        )

        formData.append(
          "shortDescription",
          data.shortDescription
        )

        formData.append(
          "sku",
          data.sku
        )

        formData.append(
          "price",
          data.price
        )

        formData.append(
          "comparePrice",
          data.comparePrice
        )

        formData.append(
          "stock",
          data.stock
        )

        formData.append(
          "status",
          data.status
        )

        formData.append(
          "isFeatured",
          data.isFeatured
        )
        formData.append(
  "weight",
  data.weight || ""
)

formData.append(
  "length",
  data.length || ""
)

formData.append(
  "width",
  data.width || ""
)

formData.append(
  "height",
  data.height || ""
)

formData.append(
  "metaTitle",
  data.metaTitle || ""
)

formData.append(
  "metaDescription",
  data.metaDescription || ""
)

        /*
          LOCAL IMAGE FILES
        */

        if (data.images?.length > 0) {

          data.images.forEach(
            (file) => {

              formData.append(
                "images",
                file
              )
            }
          )
        }

        /*
          IMAGE URLS
        */

        formData.append(

          "imageUrls",

          JSON.stringify(
            data.imageUrls || []
          )
        )

        /*
          CREATE OR UPDATE
        */

        if (selectedProduct) {

          /*
            UPDATE PRODUCT
          */
         console.log(
  "UPDATE DATA FRONTENDddd:",
  data
)

          await updateProduct(

            selectedProduct.id,

            data
          )

          /*
            UPDATE VARIANTS
          */

      /*
  UPDATE VARIANTS
*/

if (
  data.variantCombinations
) {

  for (
    const variant of
    data.variantCombinations
  ) {

    /*
      ONLY EXISTING VARIANTS
    */

    if (variant.id) {

      await updateVariant(

        variant.id,

        {

          sku:
            variant.sku,

          price:
            variant.price,

          stock:
            variant.stock
        }
      )
    }
  }
}

        } else {
          /*
            CREATE PRODUCT
          */
for (const pair of formData.entries()) {
  console.log(pair[0], pair[1])
}
          const productResponse =
            await createProduct(
              formData
            )

          const createdProduct =
            productResponse.product

          /*
            CREATE OPTIONS
          */

          /*
  CREATE OPTIONS
*/

if (
  data.variantOptions?.length > 0
) {

  for (
    const option of
    data.variantOptions
  ) {

    const optionResponse =
      await createOption(
        createdProduct.id,
        {
          name: option.name
        }
      )

    await createOptionValues(
      optionResponse.option.id,
      {
        values: option.values
      }
    )
  }
}

          /*
            GENERATE VARIANTS
          */

          if (
            data.variantOptions
              ?.length > 0
          ) {

            /*
          GENERATE VARIANTS
        */

            if (
              data.variantOptions
                ?.length > 0
            ) {

              const generatedResponse =

                await generateVariants(
                  createdProduct.id
                )

              const generatedVariants =
                generatedResponse.variants

              /*
                UPDATE GENERATED VARIANTS
              */

              for (
                let i = 0;
                i < generatedVariants.length;
                i++
              ) {

                const backendVariant =
                  generatedVariants[i]

                const frontendVariant =
  data.variantCombinations?.[i]
  if (!frontendVariant)
  continue

                await updateVariant(

                  backendVariant.id,

                  {

                    sku:
                      frontendVariant.sku,

                    price:
                      frontendVariant.price,

                    stock:
                      frontendVariant.stock
                  }
                )
              }
            }
          }
        }

        setIsModalOpen(false)

        setSelectedProduct(null)

        fetchProducts()

      } catch (error) {

        console.log(error)
      }
    }
const handleExport = async () => {

  try {

    const blob =
      await exportProducts()

    const url =
      window.URL.createObjectURL(
        blob
      )

    const link =
      document.createElement("a")

    link.href = url

    link.download =
      "products.csv"

    document.body.appendChild(
      link
    )

    link.click()

    link.remove()

    window.URL.revokeObjectURL(
      url
    )

  } catch (error) {

    console.log(error)
  }
}
const handleImport =
  async () => {

    if (!csvFile) {

      alert(
        "Please select CSV file"
      )

      return
    }

    try {

      setImportLoading(
        true
      )
console.log("CSV FILE:", csvFile)
console.log("CSV NAME:", csvFile?.name)
console.log("CSV TYPE:", csvFile?.type)
      const response =
        await importProducts(
          csvFile
        )

      alert(
        `Created: ${response.created}
Updated: ${response.updated}`
      )

      await fetchProducts()

      setIsImportOpen(
        false
      )

      setCsvFile(null)

    } catch (error) {

      console.log(error)

      alert(
        "Import failed"
      )

    } finally {

      setImportLoading(
        false
      )
    }
}


  const handleDelete = async (
    id
  ) => {
    const confirmDelete =
      confirm(
        "Are you sure you want to delete this product?"
      )

    if (!confirmDelete) return

    try {
      await deleteProduct(id)

      fetchProducts()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="bg-[#111111] min-h-screen text-white p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <div className="flex items-center gap-3">
          <button className="border px-4 py-2 rounded-lg cursor-pointer"
            onClick={handleExport}
          >
            Export
          </button>

          <button className="border px-4 py-2 rounded-lg cursor-pointer"
           onClick={() =>
            setIsImportOpen(true)
          }
          
          >
            Import
          </button>

          <button
            onClick={() => {
              setSelectedProduct(null)

              setIsModalOpen(true)
            }}
            className="bg-white text-black px-4 py-2 rounded-lg cursor-pointer"
          >
            Create
          </button>
        </div>
      </div>

     <div className="flex items-center justify-between mb-6">

  <div className="flex items-center gap-3 cursor-pointer">

    <select
      value={status}
      onChange={(e) =>
        setStatus(
          e.target.value
        )
      }
      className="border px-4 py-2 rounded-lg bg-[#111111] cursor-pointer"
    >

      <option value="">
        All Status
      </option>

      <option value="ACTIVE">
        Active
      </option>

      <option value="DRAFT">
        Draft
      </option>

      <option value="ARCHIVED">
        Archived
      </option>

    </select>

  </div>

  <div className="flex items-center gap-2 border px-4 py-2 rounded-lg w-80">

    <FiSearch />

    <input
      type="text"
      placeholder="Search"
      value={search}
      onChange={(e) =>
        setSearch(
          e.target.value
        )
      }
      className="bg-transparent outline-none w-full"
    />

  </div>

</div>

      <div className="border border-gray-800 rounded-xl overflow-visible">
        <table className="w-full table-fixed">
          <thead className="bg-[#1a1a1a] text-left">
            <tr>
              <th className="p-4">
                Product
              </th>

              <th className="p-4">
                Price
              </th>

              <th className="p-4">
                Stock
              </th>

              <th className="p-4">
                Status
              </th>

              <th className="p-4">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-t border-gray-800 hover:bg-[#1a1a1a]"
              >
                <td className="p-4">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="flex items-center gap-3"
                  >
                    <img
                      src={
                        product.thumbnail ||
                        "https://placehold.co/100x100"
                      }
                      alt={product.title}
                      className="w-12 h-12 object-cover rounded"
                      onError={(e) => {
                        e.target.src =
                          "https://placehold.co/100x100"
                      }}
                    />

                    <div>
                      <h3 className="font-semibold">
                        {product.title}
                      </h3>

                      <p className="text-sm text-gray-400">
                        {product.slug}
                      </p>
                    </div>
                  </Link>
                </td>

                <td className="p-4">
                  ₹{product.displayPrice}
                </td>

                <td className="p-4">
                  {product.displayStock}
                </td>

               <td className="p-4">

  <span
    className={`px-3 py-1 rounded-full text-sm font-medium

      ${
        product.status === "ACTIVE"
          ? "bg-green-500/20 text-green-400"

        : product.status === "DRAFT"
          ? "bg-yellow-500/20 text-yellow-400"

        : "bg-red-500/20 text-red-400"
      }
    `}
  >

    {product.status}

  </span>

</td>

                <td className="p-4">

                  <div className="relative">

                    {/* THREE DOT BUTTON */}

                    <button
                      onClick={() => {

                        setOpenMenuId(

                          openMenuId === product.id
                            ? null
                            : product.id
                        )
                      }}

                      className="p-2 rounded-lg hover:bg-gray-800 cursor-pointer"
                    >
                      <FiMoreVertical />
                    </button>

                    {/* DROPDOWN */}

                    {
                      openMenuId === product.id && (

                        <div className="absolute right-0 mt-2 bg-[#1a1a1a] border border-gray-700 rounded-lg overflow-hidden z-20 w-32 shadow-xl">

                          {/* EDIT */}

                          <button
                            onClick={async () => {

                              /*
                                FETCH FULL PRODUCT
                              */

                              const response =
                                await getProductById(
                                  product.id
                                )

                              setSelectedProduct(
                                response.product
                              )

                              /*
                                OPEN MODAL
                              */

                              setIsModalOpen(true)

                              /*
                                CLOSE MENU
                              */

                              setOpenMenuId(null)
                            }}

                            className="block w-full text-left px-4 py-3 hover:bg-gray-800 cursor-pointer"
                          >
                            Edit
                          </button>

                          {/* DELETE */}

                          <button
                            onClick={() => {

                              handleDelete(
                                product.id
                              )

                              setOpenMenuId(null)
                            }}

                            className="block w-full text-left px-4 py-3 hover:bg-gray-800 text-red-400 cursor-pointer" 
                          >
                            Delete
                          </button>

                        </div>
                      )
                    }

                  </div>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
{pagination && (

  <div className="flex items-center justify-center gap-4 mt-6">

    <button
      disabled={page === 1}
      onClick={() =>
        setPage(
          page - 1
        )
      }
      className="border px-4 py-2 rounded disabled:opacity-50"
    >
      Previous
    </button>

    <span>
      Page {pagination.page}
      {" "}of{" "}
      {pagination.totalPages}
    </span>

    <button
      disabled={
        page ===
        pagination.totalPages
      }
      onClick={() =>
        setPage(
          page + 1
        )
      }
      className="border px-4 py-2 rounded disabled:opacity-50"
    >
      Next
    </button>

  </div>

)}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)

          setSelectedProduct(null)
        }}
        onSubmit={handleCreateProduct}
        initialData={selectedProduct}
      />


      {
  isImportOpen && (

    <div className="fixed inset-0 z-50">

      <div
        className="absolute inset-0 bg-black/60"
        onClick={() =>
          setIsImportOpen(
            false
          )
        }
      />

      <div className="absolute right-0 top-0 h-full w-[500px] bg-[#111111] border-l border-gray-800 p-6">

        <div className="flex items-center justify-between mb-8">

          <h2 className="text-2xl font-semibold">
            Import Products
          </h2>

          <button
            onClick={() =>
              setIsImportOpen(
                false
              )
            }
          >
            ✕
          </button>

        </div>

        <div className="border-2 border-dashed border-gray-700 rounded-xl p-10 text-center">

          <input
            type="file"
            accept=".csv"
            onChange={(e) =>
              setCsvFile(
                e.target.files[0]
              )
            }
          />

          {csvFile && (

            <p className="mt-4 text-sm text-gray-400">

              {csvFile.name}

            </p>

          )}

        </div>

        <div className="absolute bottom-6 right-6 flex gap-4">

          <button
            onClick={() =>
              setIsImportOpen(
                false
              )
            }
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={
              handleImport
            }
            disabled={
              importLoading
            }
            className="bg-white text-black px-4 py-2 rounded"
          >
            {
              importLoading
                ? "Importing..."
                : "Import"
            }
          </button>

        </div>

      </div>

    </div>

  )
}
    </div>
  )
}
