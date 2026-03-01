-- Enable UUID extension if not already enabled
create extension if not exists "uuid-ossp";

-- Pets table
create table if not exists public.pets (
  id uuid default uuid_generate_v4() primary key,
  nome text not null,
  especie text not null, -- can be enum or text (cão, gato, etc)
  raca text,
  data_nascimento date,
  peso numeric(5,2),
  id_dono uuid not null, -- FK to Clientes
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Clientes table
create table if not exists public.clientes (
  id uuid default uuid_generate_v4() primary key,
  nome text not null,
  cpf text unique,
  telefone text,
  endereco text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Atendimentos table
create table if not exists public.atendimentos (
  id uuid default uuid_generate_v4() primary key,
  pet_id uuid not null references public.pets(id) on delete cascade,
  data_hora timestamp with time zone not null,
  motivo text not null,
  sintomas text,
  diagnostico text,
  status text not null check (status in ('agendado', 'em andamento', 'concluído')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Foreign Key Constraints
alter table public.pets
  add constraint fk_pets_dono
  foreign key (id_dono)
  references public.clientes(id)
  on delete cascade;

-- Enable Realtime for Atendimentos
alter publication supabase_realtime add table public.atendimentos;
