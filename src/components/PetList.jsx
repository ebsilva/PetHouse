import { Edit, Trash2 } from 'lucide-react';

export function PetList({ pets, clients, onEdit, onDelete }) {
    if (!pets || pets.length === 0) {
        return <p className="text-gray-500 text-sm p-4 text-center">Nenhum pet cadastrado.</p>;
    }

    const getClientName = (clientId) => {
        return clients.find(c => c.id === clientId)?.nome || 'Sem Dono';
    };

    return (
        <div className="space-y-4">
            {pets.map(pet => (
                <div key={pet.id} className="bg-white border rounded-lg p-4 shadow-sm flex justify-between items-center">
                    <div>
                        <h4 className="font-semibold text-gray-900">{pet.nome}</h4>
                        <div className="text-sm text-gray-500 mt-1">
                            <p><strong>Espécie/Raça:</strong> {pet.especie} {pet.raca ? `- ${pet.raca}` : ''}</p>
                            <p><strong>Dono:</strong> {getClientName(pet.id_dono)}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(pet)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                            title="Editar Pet"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => {
                                if (window.confirm('Tem certeza que deseja excluir este pet?')) {
                                    onDelete(pet.id);
                                }
                            }}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            title="Excluir Pet"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
