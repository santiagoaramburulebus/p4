export const HistoryPanel = ({ data }) => {
    const sortedData = [...data].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    const recentData = sortedData.slice(0, 5)

    const formatTime = (isoTime) => {
        return new Date(isoTime).toLocaleDateString('es-ES', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })
    }

    const historyContent = (() => {
        if (recentData.length === 0) {
            return (
                <p className="text-gray-600">No hay productos o historial reciente.</p>
            )
        } else {
            return (
                <ul className='space-y-3'>
                    {recentData.map((d, index) => {
                        const isNew = new Date(d.createdAt).getTime() === new Date(d.updatedAt).getTime()

                        const listItemClass = (() => {
                            if (isNew) {
                                return 'p-3 rounded-md border bg-slate-100 bg-opacity-70 border-slate-300'
                            } else {
                                return 'p-3 rounded-md border bg-pink-100 bg-opacity-70 border-pink-300'
                            }
                        })()

                        const statusText = (() => {
                            if (isNew) {
                                return 'Nuevo producto creado'
                            } else {
                                return 'Última Modificación'
                            }
                        })()

                        const creatorName = (() => {
                            if (d.creator && d.creator.fullName) {
                                return d.creator.fullName
                            } else {
                                return 'N/A'
                            }
                        })()

                        return (
                            <li key={d.id} className={listItemClass}>
                                <p className="font-semibold text-gray-800 truncate">{d.name}</p>
                                <p className="text-xs text-gray-700 font-medium mt-1">
                                    {statusText}
                                </p>
                                <p className="text-xs text-gray-600 mt-1">
                                    Por: <span className="font-medium text-slate-900">{creatorName}</span>
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    Fecha: {formatTime(d.updatedAt)}
                                </p>
                            </li>
                        )
                    })}
                </ul>
            )
        }
    })()

    return (
        <div className="bg-white bg-opacity-50 backdrop-blur-md shadow-xl p-4 rounded-lg sticky top-24 max-h-[85vh] overflow-y-auto border border-gray-300">
            <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">
                Historial de Modificaciones
            </h3>
            {historyContent}
        </div>
    )
}
