import { Edit, Trash2 } from 'lucide-react';

export function ClientList({ clients, onEdit, onDelete }) {
    if (!clients || clients.length === 0) {
        return <p className="text-gray-500 text-sm p-4 text-center">Nenhum cliente cadastrado.</p>;
    }

    return (
        <div className="space-y-4">
            {clients.map(client => (
                <div key={client.id} className="bg-white border rounded-lg p-4 shadow-sm flex justify-between items-center">
                    <div>
                        <h4 className="font-semibold text-gray-900">{client.nome}</h4>
                        <div className="text-sm text-gray-500 mt-1">
                            <p><strong>CPF:</strong> {client.cpf}</p>
                            <p><strong>Telefone:</strong> {client.telefone}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(client)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                            title="Editar Cliente"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => {
                                if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
                                    onDelete(client.id);
                                }
                            }}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            title="Excluir Cliente"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
