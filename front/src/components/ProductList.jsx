import { useEffect, useState } from 'react'
import { Container } from './Container'
import { toast } from 'react-toastify'
import { useStore } from '../store/useStore'
import { Link } from 'react-router-dom'
import { HistoryPanel } from './iu/HistoryPanel'
import { LoadingSpinner } from './iu/LoadingSpinner'
import { EmptyProductsMessage } from './iu/EmptyProductsMessage'
import { ProductsList } from './iu/ProductsList'


export const ProductList = () => {
    const { user } = useStore()
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true) 
    
    useEffect(() => {
        const getProduct = async () => {
            setLoading(true)
            const url = `${import.meta.env.VITE_API_URL}/products`

            const headers = {
                'content-type': 'application/json',
                accept: 'application/json'
            }
            if (user && user.token) {
                headers.Authorization = user.token
            }

            try {
                const req = await fetch(url, { headers })
                const res = await req.json() 

                if (!req.ok || res.error) {
                    const errorMessage = (() => {
                        if (res.msg) {
                            return res.msg
                        } else {
                            return `Error al cargar (Status: ${req.status}). Verifique la consola del servidor.`
                        }
                    })()
                    toast.error(errorMessage)
                    return
                }
                
                setData(res.data)
            } catch (err) {
                toast.error("Error al cargar productos. Verifique que el backend esté encendido.")
            } finally {
                setLoading(false)
            }
        }
        getProduct()
    }, [])

    async function handleDelete(id) {
        if (!confirm("Desea eliminar el producto")) { 
            toast.info("Producto no eliminado")
            return
        }
        try {
            const url = `${import.meta.env.VITE_API_URL}/products/?id=${id}`
            const deleteConfig = {
                method: 'DELETE',
                headers: {
                    accept: "application/json",
                    'Authorization': user.token
                }
            }
            const req = await fetch(url, deleteConfig)
            const res = await req.json()
            
            if (!req.ok || res.error) {
                const errorMessage = (() => {
                    if (res.msg) {
                        return res.msg
                    } else {
                        return `Error al intentar eliminar (Status: ${req.status})`
                    }
                })()
                toast.error(errorMessage)
                return
            }

            toast.info("Producto eliminado correctamente")
            setData(data.filter(p => p.id !== id)) 
        } catch (error) {
            console.error("Fallo de red o JSON al borrar:", error)
            toast.error("Ocurrió un error inesperado al borrar") 
        }
    }

    const listContent = (() => {
        if (loading) {
            return <LoadingSpinner />
        } else if (data.length === 0) {
            return <EmptyProductsMessage />
        } else {
            return <ProductsList data={data} onDelete={handleDelete} />
        }
    })()

    return (
        <div className="flex container mx-auto gap-8 pt-5 max-w-6xl">

            {user && user.token && (
                <div className="hidden lg:block w-1/4">
                    <HistoryPanel data={data} />
                </div>
            )}

            <div className={user && user.token ? "w-full lg:w-3/4" : "w-full"}>
                {user && user.token && (
                    <Link
                        to="/private/product/new"
                        className="inline-block mb-6 py-3 px-6 rounded-lg shadow-md font-bold text-center
                             bg-linear-to-r from-slate-700 to-slate-900 text-white
                             hover:shadow-xl hover:shadow-slate-500/25 transition-all transform hover:scale-[1.01]"
                    >
                        + Cargar Producto
                    </Link>
                )}

                <Container>
                    <h1 className="text-2xl font-bold mb-6 text-gray-800">
                        Productos en Stock ({data.length})
                    </h1>
                    
                    {listContent}
                </Container>
            </div>
        </div>
    )
}