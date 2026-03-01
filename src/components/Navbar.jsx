import { Search, Stethoscope } from 'lucide-react';
import { Input } from './ui/Input';

export function Navbar({ onSearch }) {
    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center gap-2 text-prime-600">
                        <Stethoscope className="h-8 w-8" />
                        <span className="font-bold text-xl hidden sm:block">PetHouse Clinic</span>
                    </div>

                    <div className="flex-1 max-w-md px-4 ml-4 sm:ml-8">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-gray-400" />
                            </div>
                            <Input
                                type="text"
                                placeholder="Busca rápida (Nome do pet ou CPF)..."
                                className="pl-10 bg-gray-50 border-gray-200 focus:bg-white"
                                onChange={(e) => onSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
