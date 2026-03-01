import { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export function PetForm({ onSubmit, isSubmitting, clients, initialData }) {
    const [formData, setFormData] = useState(initialData || {
        nome: '',
        especie: 'Cão',
        raca: '',
        data_nascimento: '',
        peso: '',
        id_dono: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Pet</label>
                <Input
                    required
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Ex: Rex"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Espécie</label>
                    <select
                        name="especie"
                        value={formData.especie}
                        onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-prime-500 transition-colors"
                    >
                        <option>Cão</option>
                        <option>Gato</option>
                        <option>Pássaro</option>
                        <option>Outro</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Raça</label>
                    <Input
                        name="raca"
                        value={formData.raca}
                        onChange={handleChange}
                        placeholder="Ex: Poodle"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Data Nasc.</label>
                    <Input
                        type="date"
                        name="data_nascimento"
                        value={formData.data_nascimento}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Peso (kg)</label>
                    <Input
                        type="number"
                        step="0.1"
                        name="peso"
                        value={formData.peso}
                        onChange={handleChange}
                        placeholder="Ex: 5.5"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dono (Cliente)</label>
                <select
                    required
                    name="id_dono"
                    value={formData.id_dono}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-prime-500 transition-colors"
                >
                    <option value="">Selecione um cliente...</option>
                    {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.nome} ({c.cpf})</option>
                    ))}
                </select>
            </div>

            <div className="pt-2">
                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                    {initialData ? 'Salvar Alterações' : 'Cadastrar Pet'}
                </Button>
            </div>
        </form>
    );
}
