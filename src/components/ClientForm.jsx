import { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export function ClientForm({ onSubmit, isSubmitting, initialData }) {
    const [formData, setFormData] = useState(initialData || {
        nome: '',
        cpf: '',
        telefone: '',
        endereco: '',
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <Input
                    required
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Ex: João da Silva"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                <Input
                    required
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleChange}
                    placeholder="Apenas números"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <Input
                    required
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="(00) 00000-0000"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
                <Input
                    required
                    name="endereco"
                    value={formData.endereco}
                    onChange={handleChange}
                    placeholder="Rua, Número, Bairro..."
                />
            </div>
            <div className="pt-2">
                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                    {initialData ? 'Salvar Alterações' : 'Cadastrar Cliente'}
                </Button>
            </div>
        </form>
    );
}
