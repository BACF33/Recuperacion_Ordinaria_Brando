import React, {useState, useEffect} from "react"
const API_URL = "https:retoolapi.dev/xNP9Je/data"

const CrudPage = () =>
{
    const [registros, setRegistros] = useState([])
    const [form, setForm] = useState({"Column 1": " ", "Column 2" : " "})
    const [editandoId, setEditandoId] = useState(null)
    const [mostrarForm, setMostrarForm] = useState(" ")
    const [errorMsg, setErrorMsg] = useState(" ")
    const [cargando, setCargando] = useState(false)
    const [guardando, setGuardando] = useState(false) 

    const cargarRegistros = async () =>
    {
        setCargando(true)
        try
        {
            const res = await fetch(API_URL)
            const data = await res.json();
            setRegistros(data);
        }
        catch(e)
        {
            setErrorMsg("Error al crear el registro")
        }
        finally
        {
            setGuardando(false)
        }
    }

    const handleEditarClick = (registro) => 
    {
        setEditandoId(registro.id)
        setForm({"Column 1": registro["Column 1"], "Column 2": registro["Column 2"]});
        setMostrarForm(true);
        setErrorMsg(" ");
    }

    const handleActualizar = async() =>
    {
        if(!validar()) return;

        setGuardando(true)
        try
        {
            const res = await fetch(`${API_URL}/${editandoId}`,
                {
                    method: "PUT",
                    header: {"Content-Type": "application/json"},
                    body: JSON.stringify(form)
                }
            )

            const actualizdo = await res.json();
            setRegistros(registros.map((r) => (r.id === editandoId ? actualizando : c)));
            setMostrarForm(false)
        }
        catch (e)
        {
            setErrorMsg("Error al actualizar el registro")
        }
        finally
        {
            setGuardando(false);
        }
    }
    return(
        <div className = "min-h-screen bg-gray-100-py-10 px-4">
            <div className = "text-3xñ font-bold text-gray-800">
                <h1>Gestion de registros</h1>
                {
                    !mostrarForm && 
                    (
                        <button
                            onClick={() =>
                            {
                                setMostrarForm(true),
                                setEditandoId(null),
                                setForm({"Column 1": " ", "Column 2" : ""})
                            }}
                            className = "px4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                            > Nuevo registro
                            </button> 
                    )}
            </div>

            {mostrarForm && (
                <div className = "bg-white shadow-md rounded-lg p-6 mb-6">
                    <h2 className = "text-xl font-semibold text-gray-800 mb-4">
                    {editandoId ? "Editar registro" : "Nuevo registro"}
                    </h2>

                    {errorMsg && 
                    (
                        <p ClassName = "text-red-500 text-sm mb-3">{errorMsg}</p>
                    )}
                </div>
            )
            }

            <div classNAme = "space-y-4">
                <div>
                    <label classNAme = "black text-sm font-medium text-gray-700">Nombre</label>
                    <Input
                        type = "text"
                        name = "Column 1"
                        value = {form["Column 1"]}
                        onChange = {handleChange}
                        placeHolder = "Nombre completo"
                        className = "mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow.sm focus: ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <div className = "flex-gap-3">
                        <button onClick={editandoId ? handleActualizar: handleCrear} disabled = {guardando} className = "mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow.sm focus: ring-blue-500 focus:border-blue-500">
                            {guardando ? "Guardando" : editandoId ? "Actualizar" : "Guardar"}
                        </button>
                        <button onClick = {handleCancelar} className = "px-5 py-2 bg-gray-200 text-gray-700 rounded-md hover: bg-gray-300 transition fort-medium">
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

<div className = "bg-white shadow-md rounded-lg overflow-hidden">
    {Cargando ? (

        <div className="p-8 text-center text-gray-500">Cargando data 
        No hay registr
        
        </div>

    )}
</div>