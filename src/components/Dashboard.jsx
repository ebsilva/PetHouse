import { Users, Dog, Calendar } from 'lucide-react';
import { isToday, parseISO } from 'date-fns';

export function Dashboard({ appointments, pets, clients, onOpenClientList, onOpenPetList }) {
    const todayAppointments = appointments.filter(a => isToday(parseISO(a.data_hora)));
    const nextAppointments = todayAppointments
        .filter(a => a.status === 'agendado')
        .sort((a, b) => new Date(a.data_hora) - new Date(b.data_hora));

    const stats = [
        { name: 'Total Donos', value: clients.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100', action: onOpenClientList },
        { name: 'Total Pets', value: pets.length, icon: Dog, color: 'text-prime-600', bg: 'bg-prime-100', action: onOpenPetList },
        { name: 'Atendimentos Hoje', value: todayAppointments.length, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-100' },
    ];

    const getPetName = (petId) => {
        return pets.find(p => p.id === petId)?.nome || 'Desconhecido';
    };

    const getClientName = (petId) => {
        const pet = pets.find(p => p.id === petId);
        if (!pet) return 'Desconhecido';
        return clients.find(c => c.id === pet.id_dono)?.nome || 'Sem Dono';
    };

    const getStatusBadge = (status) => {
        const styles = {
            'agendado': 'bg-yellow-100 text-yellow-800',
            'em andamento': 'bg-blue-100 text-blue-800',
            'concluído': 'bg-green-100 text-green-800',
        };
        return (
            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
                {status.toUpperCase()}
            </span>
        );
    };

    return (
        <div className="space-y-6">
            {/* Cards de Estatísticas */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg flex items-center p-5 border border-gray-100">
                            <div className={`p-3 rounded-md ${stat.bg}`}>
                                <Icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                            <div className="ml-5 w-0 flex-1 flex justify-between items-center">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                                    <dd className="text-2xl font-semibold text-gray-900">{stat.value}</dd>
                                </dl>
                                {stat.action && (
                                    <button
                                        onClick={stat.action}
                                        className="p-2 text-gray-400 hover:text-prime-600 hover:bg-prime-50 rounded-full transition-colors"
                                        title={`Ver Lista de ${stat.name.replace('Total ', '')}`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Próximos Atendimentos */}
                <div className="bg-white shadow rounded-lg border border-gray-100">
                    <div className="px-5 py-4 border-b border-gray-200">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Próximos Pets a Serem Atendidos (Hoje)
                        </h3>
                    </div>
                    <div className="p-5">
                        {nextAppointments.length === 0 ? (
                            <p className="text-gray-500 text-sm">Nenhum atendimento agendado para o restante do dia.</p>
                        ) : (
                            <ul className="divide-y divide-gray-200">
                                {nextAppointments.map((app) => (
                                    <li key={app.id} className="py-4 flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-gray-900">{getPetName(app.pet_id)}</span>
                                            <span className="text-sm text-gray-500">Dono: {getClientName(app.pet_id)}</span>
                                            <span className="text-xs text-gray-400 mt-1">Motivo: {app.motivo}</span>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className="text-sm border p-1 rounded bg-gray-50 text-gray-700">
                                                {new Date(app.data_hora).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                            {getStatusBadge(app.status)}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                {/* Todos os Atendimentos */}
                <div className="bg-white shadow rounded-lg border border-gray-100">
                    <div className="px-5 py-4 border-b border-gray-200">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">Lista Completa de Atendimentos</h3>
                    </div>
                    <div className="p-5 overflow-y-auto max-h-[500px]">
                        {appointments.length === 0 ? (
                            <p className="text-gray-500 text-sm">Nenhum atendimento registrado.</p>
                        ) : (
                            <ul className="divide-y divide-gray-200">
                                {appointments.slice().sort((a, b) => new Date(b.data_hora) - new Date(a.data_hora)).map((app) => (
                                    <li key={app.id} className="py-4 flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-gray-900">{getPetName(app.pet_id)}</span>
                                            <span className="text-xs text-gray-500">
                                                {new Date(app.data_hora).toLocaleDateString()} às {new Date(app.data_hora).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                            <span className="text-xs text-gray-500 truncate mt-1">Motivo: {app.motivo}</span>
                                        </div>
                                        <div className="ml-4">
                                            {getStatusBadge(app.status)}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
