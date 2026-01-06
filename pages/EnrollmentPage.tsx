
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { useUser } from '../contexts/UserContext';

interface FormData {
  accountType: UserRole;
  name: string;
  cedula: string;
  birthDate: string;
  category: string;
  gender: string;
  parentName: string;
  parentPhone: string;
  email: string;
  password: string;
  confirmPassword: string;
  medicalInfo: string;
  experience?: string;
  certifications?: string;
}

interface FormErrors {
  [key: string]: string;
}

const EnrollmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    accountType: UserRole.PLAYER,
    name: '',
    cedula: '',
    birthDate: '',
    category: '',
    gender: '',
    parentName: '',
    parentPhone: '',
    email: '',
    password: '',
    confirmPassword: '',
    medicalInfo: '',
    experience: '',
    certifications: ''
  });

  const categories = [
    'Pre mini', 'Mini', 'Sub 13', 'Infantil', 'Cadete', 'Juvenil', 'Sub 18', 'Sub 20'
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validaciones comunes
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.cedula.trim()) {
      newErrors.cedula = 'La cédula/ID es requerida';
    } else if (!/^\d{7,12}$/.test(formData.cedula.replace(/\s/g, ''))) {
      newErrors.cedula = 'La cédula debe contener entre 7 y 12 dígitos';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Formato de correo electrónico inválido';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    // Validaciones específicas para jugadores
    if (formData.accountType === UserRole.PLAYER) {
      if (!formData.birthDate) {
        newErrors.birthDate = 'La fecha de nacimiento es requerida';
      } else {
        const birthDate = new Date(formData.birthDate);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 5 || age > 20) {
          newErrors.birthDate = 'La edad debe estar entre 5 y 20 años';
        }
      }

      if (!formData.category) {
        newErrors.category = 'La categoría es requerida';
      }

      if (!formData.gender) {
        newErrors.gender = 'El género es requerido';
      }

      if (!formData.parentName.trim()) {
        newErrors.parentName = 'El nombre del acudiente es requerido';
      }

      if (!formData.parentPhone.trim()) {
        newErrors.parentPhone = 'El teléfono es requerido';
      } else if (!/^[\d\s\+\-\(\)]{7,15}$/.test(formData.parentPhone)) {
        newErrors.parentPhone = 'Formato de teléfono inválido';
      }
    }

    // Validaciones para entrenadores
    if (formData.accountType === UserRole.COACH) {
      if (!formData.experience?.trim()) {
        newErrors.experience = 'La experiencia es requerida';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        setErrors({ ...errors, photo: 'El archivo debe ser una imagen' });
        return;
      }
      // Validar tamaño (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, photo: 'La imagen no debe exceder 5MB' });
        return;
      }
      setPreview(URL.createObjectURL(file));
      setErrors({ ...errors, photo: '' });
    }
  };

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const value = e.target.value;
    setFormData({ ...formData, [field]: value as any });
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simular creación de cuenta
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Crear usuario según el tipo de cuenta
      const newUser = {
        id: `user_${Date.now()}`,
        name: formData.name,
        email: formData.email,
        role: formData.accountType,
        joinDate: new Date().toISOString().split('T')[0],
        ...(formData.accountType === UserRole.PLAYER && { category: formData.category })
      };

      // Guardar usuario y hacer login automático
      localStorage.setItem('neb_user', JSON.stringify(newUser));
      login(formData.accountType);
      
      setSubmitted(true);
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        switch (formData.accountType) {
          case UserRole.MASTER:
          case UserRole.ADMIN:
            navigate('/dashboard/admin');
            break;
          case UserRole.COACH:
            navigate('/dashboard/coach');
            break;
          case UserRole.PLAYER:
            navigate('/dashboard/player');
            break;
        }
      }, 2000);
    } catch (error) {
      console.error('NEB EnrollmentPage: Error submitting form:', error);
      setErrors({ submit: 'Error al crear la cuenta. Por favor, intenta de nuevo.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-6">
        <div className="max-w-md w-full bg-surface border border-surface-border p-10 rounded-3xl text-center space-y-6">
          <span className="material-symbols-outlined text-green-500 text-7xl">verified</span>
          <h1 className="text-3xl font-bold">¡Cuenta Creada Exitosamente!</h1>
          <p className="text-text-muted">Tu cuenta ha sido creada. Serás redirigido a tu dashboard en unos momentos...</p>
          <div className="flex items-center justify-center gap-2 text-text-muted">
            <div className="size-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
            <span className="text-sm">Redirigiendo...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-5xl font-black mb-4">Crear Cuenta</h1>
          <p className="text-text-muted max-w-xl mx-auto">Selecciona el tipo de cuenta y completa todos los campos requeridos.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface border border-surface-border p-10 rounded-[40px] shadow-2xl">
          {/* Selector de Tipo de Cuenta */}
          <div className="mb-8 pb-8 border-b border-surface-border">
            <label className="text-sm font-bold text-text-muted uppercase mb-4 block">Tipo de Cuenta</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { role: UserRole.PLAYER, label: 'Jugador', icon: 'sports_basketball' },
                { role: UserRole.COACH, label: 'Entrenador', icon: 'fitness_center' },
                { role: UserRole.ADMIN, label: 'Admin', icon: 'admin_panel_settings' },
                { role: UserRole.MASTER, label: 'Master', icon: 'stars' }
              ].map(({ role, label, icon }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, accountType: role });
                    setErrors({ ...errors, accountType: '' });
                  }}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.accountType === role
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-surface-border hover:border-primary/50'
                  }`}
                >
                  <span className="material-symbols-outlined block mb-2">{icon}</span>
                  <span className="text-sm font-bold">{label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Columna Izquierda - Información Personal */}
            <div className="space-y-6">
              <h3 className="text-primary font-bold flex items-center gap-2 text-lg">
                <span className="material-symbols-outlined">person</span> Información Personal
              </h3>
              
              {/* Foto (solo para jugadores) */}
              {formData.accountType === UserRole.PLAYER && (
                <div className="aspect-[3/4] bg-background rounded-3xl border-2 border-dashed border-surface-border overflow-hidden relative group">
                  {preview ? (
                    <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-text-muted gap-2">
                      <span className="material-symbols-outlined text-4xl">add_a_photo</span>
                      <p className="text-xs font-bold">Foto</p>
                    </div>
                  )}
                  <input type="file" onChange={handlePhoto} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              )}

              <div>
                <input 
                  type="text" 
                  required 
                  placeholder="Nombre Completo" 
                  value={formData.name}
                  onChange={handleChange('name')}
                  className={`w-full bg-background border ${errors.name ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <input 
                  type="text" 
                  required 
                  placeholder="Cédula / ID" 
                  value={formData.cedula}
                  onChange={handleChange('cedula')}
                  className={`w-full bg-background border ${errors.cedula ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                  aria-invalid={!!errors.cedula}
                />
                {errors.cedula && <p className="text-red-500 text-xs mt-1">{errors.cedula}</p>}
              </div>

              {/* Campos específicos para jugadores */}
              {formData.accountType === UserRole.PLAYER && (
                <>
                  <div>
                    <input 
                      type="date" 
                      required 
                      value={formData.birthDate}
                      onChange={handleChange('birthDate')}
                      max={new Date(new Date().setFullYear(new Date().getFullYear() - 5)).toISOString().split('T')[0]}
                      min={new Date(new Date().setFullYear(new Date().getFullYear() - 20)).toISOString().split('T')[0]}
                      className={`w-full bg-background border ${errors.birthDate ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                    />
                    {errors.birthDate && <p className="text-red-500 text-xs mt-1">{errors.birthDate}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <select 
                        required 
                        value={formData.category}
                        onChange={handleChange('category')}
                        className={`w-full bg-background border ${errors.category ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                      >
                        <option value="">Categoría</option>
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                      {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                    </div>
                    <div>
                      <select 
                        required 
                        value={formData.gender}
                        onChange={handleChange('gender')}
                        className={`w-full bg-background border ${errors.gender ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                      >
                        <option value="">Género</option>
                        <option value="masculino">Masculino</option>
                        <option value="femenino">Femenino</option>
                      </select>
                      {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                    </div>
                  </div>
                </>
              )}

              {/* Campos específicos para entrenadores */}
              {formData.accountType === UserRole.COACH && (
                <div>
                  <textarea 
                    placeholder="Experiencia y certificaciones" 
                    value={formData.experience}
                    onChange={handleChange('experience')}
                    className={`w-full bg-background border ${errors.experience ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary h-32 resize-none`}
                  />
                  {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience}</p>}
                </div>
              )}
            </div>

            {/* Columna Derecha - Contacto y Credenciales */}
            <div className="space-y-6">
              <h3 className="text-primary font-bold flex items-center gap-2 text-lg">
                <span className="material-symbols-outlined">mail</span> Credenciales de Acceso
              </h3>

              <div>
                <input 
                  type="email" 
                  required 
                  placeholder="Correo Electrónico" 
                  value={formData.email}
                  onChange={handleChange('email')}
                  className={`w-full bg-background border ${errors.email ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <input 
                  type="password" 
                  required 
                  placeholder="Contraseña" 
                  value={formData.password}
                  onChange={handleChange('password')}
                  className={`w-full bg-background border ${errors.password ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                  aria-invalid={!!errors.password}
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              <div>
                <input 
                  type="password" 
                  required 
                  placeholder="Confirmar Contraseña" 
                  value={formData.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  className={`w-full bg-background border ${errors.confirmPassword ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                  aria-invalid={!!errors.confirmPassword}
                />
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>

              {/* Acudiente - Solo para jugadores */}
              {formData.accountType === UserRole.PLAYER && (
                <>
                  <h3 className="text-primary font-bold flex items-center gap-2 text-lg mt-6">
                    <span className="material-symbols-outlined">family_restroom</span> Adulto Responsable
                  </h3>
                  <div>
                    <input 
                      type="text" 
                      required 
                      placeholder="Nombre del Acudiente" 
                      value={formData.parentName}
                      onChange={handleChange('parentName')}
                      className={`w-full bg-background border ${errors.parentName ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                    />
                    {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName}</p>}
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      required 
                      placeholder="Teléfono de Contacto" 
                      value={formData.parentPhone}
                      onChange={handleChange('parentPhone')}
                      className={`w-full bg-background border ${errors.parentPhone ? 'border-red-500' : 'border-surface-border'} rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary`}
                    />
                    {errors.parentPhone && <p className="text-red-500 text-xs mt-1">{errors.parentPhone}</p>}
                  </div>

                  <div className="space-y-2 mt-6">
                    <h3 className="text-primary font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined">health_and_safety</span> Información Médica (Opcional)
                    </h3>
                    <textarea 
                      placeholder="Alergias, condiciones o recomendaciones médicas" 
                      value={formData.medicalInfo}
                      onChange={handleChange('medicalInfo')}
                      className="w-full bg-background border border-surface-border rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-primary h-32 resize-none"
                      maxLength={500}
                    />
                  </div>
                </>
              )}

              <div className="pt-6">
                {errors.submit && (
                  <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                    <p className="text-red-500 text-sm">{errors.submit}</p>
                  </div>
                )}
                 <button 
                   type="submit" 
                   disabled={isSubmitting}
                   className="w-full bg-primary text-background font-black text-xl py-5 rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                 >
                   {isSubmitting ? (
                     <>
                       <div className="size-5 border-2 border-background/30 border-t-background rounded-full animate-spin"></div>
                       Enviando...
                     </>
                   ) : (
                     'Finalizar Inscripción'
                   )}
                 </button>
              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default EnrollmentPage;
