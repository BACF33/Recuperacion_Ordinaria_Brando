import React from 'react'; 
import { Link } from 'react-router-dom';

const Home = () => { return (
   
   <main className="mt-10 flex flex-col items-center gap-6">
            <div className="bg-white shadow-md rounded-lg p-6 max-w-md w-full text-center">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Gestión de registros</h2>
                <p className="text-gray-600 mb-4">
                    Accede al módulo de gestión para crear, editar y eliminar registros fácilmente
                </p>
                <Link
                    to="/CrudPage"
                    className="inline-block px-6 py-3 text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition font-medium">
                    Ir al crud
                </Link>
            </div>
    </main>
)
};

export default Home;