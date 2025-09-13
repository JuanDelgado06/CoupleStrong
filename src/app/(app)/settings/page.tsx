'use client';

import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { useUser } from '@/context/user-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';

export default function SettingsPage() {
  const { currentUser, updateUser } = useUser();
  const [name, setName] = useState(currentUser?.name || '');
  const [avatarUrl, setAvatarUrl] = useState(currentUser?.avatarUrl || null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setAvatarUrl(currentUser.avatarUrl || null);
    }
  }, [currentUser]);

  if (!currentUser) {
    return <div>Cargando perfil...</div>;
  }

  const handleSaveChanges = () => {
    setIsLoading(true);
    // Simular una llamada a la API
    setTimeout(() => {
      updateUser(currentUser.id, { name, avatarUrl });
      setIsLoading(false);
      toast({
        title: "Perfil Actualizado",
        description: "Tus cambios han sido guardados.",
      });
    }, 1000);
  };
  
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Ajustes del Perfil</h1>
        <p className="text-muted-foreground">
          Personaliza tu información de perfil.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Editar Perfil de {currentUser.name}</CardTitle>
          <CardDescription>Realiza cambios en tu nombre y avatar.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <button onClick={handleAvatarClick} className="relative group">
              <Avatar className="h-20 w-20">
                <AvatarImage src={avatarUrl ?? undefined} alt={name} />
                <AvatarFallback>{name?.[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Upload className="h-8 w-8 text-white" />
              </div>
            </button>
            <div className="flex-1 space-y-2">
              <Label>Avatar</Label>
              <Button variant="outline" onClick={handleAvatarClick}>
                <Upload className="mr-2 h-4 w-4" />
                Cambiar Avatar
              </Button>
               <Input 
                id="avatar-upload"
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
            />
          </div>
          <div className="flex justify-end">
            <Button onClick={handleSaveChanges} disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Guardar Cambios
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
