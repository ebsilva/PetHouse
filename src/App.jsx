import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { Button } from './components/ui/Button';
import { Modal } from './components/ui/Modal';
import { ClientForm } from './components/ClientForm';
import { PetForm } from './components/PetForm';
import { AppointmentForm } from './components/AppointmentForm';
import { ClientList } from './components/ClientList';
import { PetList } from './components/PetList';
import { PlusCircle, Loader2 } from 'lucide-react';

function App() {
  const [clients, setClients] = useState([]);
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  const [isClientListModalOpen, setIsClientListModalOpen] = useState(false);
  const [isPetListModalOpen, setIsPetListModalOpen] = useState(false);

  // Edit state
  const [editingClient, setEditingClient] = useState(null);
  const [editingPet, setEditingPet] = useState(null);

  // Submitting states
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();

    // Setup Realtime subscription for Atendimentos
    const channel = supabase
      .channel('public:atendimentos')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'atendimentos' }, (payload) => {
        handleRealtimeUpdate(payload);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resClients, resPets, resAppts] = await Promise.all([
        supabase.from('clientes').select('*'),
        supabase.from('pets').select('*'),
        supabase.from('atendimentos').select('*')
      ]);

      if (resClients.data) setClients(resClients.data);
      if (resPets.data) setPets(resPets.data);
      if (resAppts.data) setAppointments(resAppts.data);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRealtimeUpdate = (payload) => {
    if (payload.eventType === 'INSERT') {
      setAppointments(prev => [...prev, payload.new]);
    } else if (payload.eventType === 'UPDATE') {
      setAppointments(prev => prev.map(a => a.id === payload.new.id ? payload.new : a));
    } else if (payload.eventType === 'DELETE') {
      setAppointments(prev => prev.filter(a => a.id !== payload.old.id));
    }
  };

  const handleCreateClient = async (data) => {
    setIsSubmitting(true);
    if (editingClient) {
      const { data: updated, error } = await supabase.from('clientes').update(data).eq('id', editingClient.id).select();
      setIsSubmitting(false);
      if (error) {
        alert('Erro ao atualizar cliente: ' + error.message);
      } else {
        setClients(prev => prev.map(c => c.id === editingClient.id ? updated[0] : c));
        setIsClientModalOpen(false);
        setEditingClient(null);
      }
    } else {
      const { data: inserted, error } = await supabase.from('clientes').insert([data]).select();
      setIsSubmitting(false);
      if (error) {
        alert('Erro ao criar cliente: ' + error.message);
      } else {
        setClients(prev => [...prev, inserted[0]]);
        setIsClientModalOpen(false);
      }
    }
  };

  const handleCreatePet = async (data) => {
    setIsSubmitting(true);
    if (editingPet) {
      const { data: updated, error } = await supabase.from('pets').update(data).eq('id', editingPet.id).select();
      setIsSubmitting(false);
      if (error) {
        alert('Erro ao atualizar pet: ' + error.message);
      } else {
        setPets(prev => prev.map(p => p.id === editingPet.id ? updated[0] : p));
        setIsPetModalOpen(false);
        setEditingPet(null);
      }
    } else {
      const { data: inserted, error } = await supabase.from('pets').insert([data]).select();
      setIsSubmitting(false);
      if (error) {
        alert('Erro ao criar pet: ' + error.message);
      } else {
        setPets(prev => [...prev, inserted[0]]);
        setIsPetModalOpen(false);
      }
    }
  };

  const handleDeleteClient = async (clientId) => {
    // If the database has cascade delete, this will remove pets and appointments too.
    // Be careful with this logic in a real app.
    const { error } = await supabase.from('clientes').delete().eq('id', clientId);
    if (error) {
      alert('Erro ao excluir cliente: O cliente pode ter pets vinculados.');
    } else {
      setClients(prev => prev.filter(c => c.id !== clientId));
    }
  };

  const handleDeletePet = async (petId) => {
    const { error } = await supabase.from('pets').delete().eq('id', petId);
    if (error) {
      alert('Erro ao excluir pet: O pet pode ter atendimentos vinculados.');
    } else {
      setPets(prev => prev.filter(p => p.id !== petId));
    }
  };

  const handleCreateAppointment = async (data) => {
    setIsSubmitting(true);
    const { data: inserted, error } = await supabase.from('atendimentos').insert([data]).select();
    setIsSubmitting(false);

    if (error) {
      alert('Erro ao criar atendimento: ' + error.message);
    } else {
      setIsAppointmentModalOpen(false);
      // It will also be updated by Realtime, but local optimistic update is good
      if (!appointments.find(a => a.id === inserted[0].id)) {
        setAppointments(prev => [...prev, inserted[0]]);
      }
    }
  };

  // Filter mechanism
  const filteredAppointments = appointments.filter(app => {
    if (!searchQuery) return true;

    const term = searchQuery.toLowerCase();
    const pet = pets.find(p => p.id === app.pet_id);
    const client = clients.find(c => c.id === pet?.id_dono);

    const petNameMatch = pet?.nome.toLowerCase().includes(term);
    const clientCpfMatch = client?.cpf?.toLowerCase().includes(term);

    return petNameMatch || clientCpfMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar onSearch={setSearchQuery} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => {
              setEditingClient(null);
              setIsClientModalOpen(true);
            }}>
              <PlusCircle className="mr-2 h-4 w-4" /> Novo Cliente
            </Button>
            <Button variant="outline" onClick={() => {
              setEditingPet(null);
              setIsPetModalOpen(true);
            }}>
              <PlusCircle className="mr-2 h-4 w-4" /> Novo Pet
            </Button>
            <Button variant="primary" onClick={() => setIsAppointmentModalOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4" /> Novo Atendimento
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-20">
            <Loader2 className="h-10 w-10 animate-spin text-prime-500" />
            <span className="ml-3 text-gray-600">Carregando dados...</span>
          </div>
        ) : (
          <Dashboard
            appointments={filteredAppointments}
            pets={pets}
            clients={clients}
            onOpenClientList={() => setIsClientListModalOpen(true)}
            onOpenPetList={() => setIsPetListModalOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
      <Modal
        isOpen={isClientModalOpen}
        onClose={() => {
          setIsClientModalOpen(false);
          setEditingClient(null);
        }}
        title={editingClient ? "Editar Cliente" : "Cadastrar Cliente"}
      >
        <ClientForm onSubmit={handleCreateClient} isSubmitting={isSubmitting} initialData={editingClient} />
      </Modal>

      <Modal
        isOpen={isPetModalOpen}
        onClose={() => {
          setIsPetModalOpen(false);
          setEditingPet(null);
        }}
        title={editingPet ? "Editar Pet" : "Cadastrar Pet"}
      >
        <PetForm clients={clients} onSubmit={handleCreatePet} isSubmitting={isSubmitting} initialData={editingPet} />
      </Modal>

      <Modal isOpen={isAppointmentModalOpen} onClose={() => setIsAppointmentModalOpen(false)} title="Novo Atendimento">
        <AppointmentForm pets={pets} onSubmit={handleCreateAppointment} isSubmitting={isSubmitting} />
      </Modal>

      {/* List Modals */}
      <Modal isOpen={isClientListModalOpen} onClose={() => setIsClientListModalOpen(false)} title="Lista de Clientes">
        <ClientList
          clients={clients}
          onEdit={(client) => {
            setEditingClient(client);
            setIsClientModalOpen(true);
          }}
          onDelete={handleDeleteClient}
        />
      </Modal>

      <Modal isOpen={isPetListModalOpen} onClose={() => setIsPetListModalOpen(false)} title="Lista de Pets">
        <PetList
          pets={pets}
          clients={clients}
          onEdit={(pet) => {
            setEditingPet(pet);
            setIsPetModalOpen(true);
          }}
          onDelete={handleDeletePet}
        />
      </Modal>
    </div>
  );
}

export default App;
