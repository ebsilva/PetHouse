import { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export function AppointmentForm({ onSubmit, isSubmitting, pets }) {
    const [formData, setFormData] = useState({
        pet_id: '',
        data_hora: '',
        motivo: '',
        sintomas: '',
        status: 'agendado',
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Paciente (Pet)</label>
                <select
                    required
                    name="pet_id"
                    value={formData.pet_id}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-prime-500 transition-colors"
                >
                    <option value="">Selecione um pet...</option>
                    {pets.map(p => (
                        <option key={p.id} value={p.id}>{p.nome} ({p.especie})</option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data e Hora</label>
                <Input
                    required
                    type="datetime-local"
                    name="data_hora"
                    value={formData.data_hora}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Motivo</label>
                <Input
                    required
                    name="motivo"
                    value={formData.motivo}
                    onChange={handleChange}
                    placeholder="Consulta de rotina, Vacina, etc"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sintomas</label>
                <textarea
                    name="sintomas"
                    value={formData.sintomas}
                    onChange={handleChange}
                    rows={3}
                    className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-prime-500 transition-colors"
                    placeholder="Descreva os sintomas observados..."
                ></textarea>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-prime-500 transition-colors"
                >
                    <option value="agendado">Agendado</option>
                    <option value="em andamento">Em Andamento</option>
                    <option value="concluído">Concluído</option>
                </select>
            </div>

            <div className="pt-2">
                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                    Registrar Atendimento
                </Button>
            </div>
        </form>
    );
}
