import React, { useState } from 'react';
import { 
  Lock, 
  User, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  KeyRound, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  UserPlus, 
  LogIn, 
  Briefcase,
  Layers,
  ChevronRight
} from 'lucide-react';
import { sound } from '../utils/sound';

export interface EmployeeUser {
  username: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  password: string; // minimum 4 numeric digits
}

interface EmployeeAuthPortalProps {
  onLoginSuccess: (user: EmployeeUser) => void;
}

export const EmployeeAuthPortal: React.FC<EmployeeAuthPortalProps> = ({
  onLoginSuccess,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Login form state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Register form state
  const [regUsername, setRegUsername] = useState('');
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regBirthDate, setRegBirthDate] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [registerSuccessMsg, setRegisterSuccessMsg] = useState<string | null>(null);

  // Load existing employees or seed with initial demo employee
  const getEmployees = (): EmployeeUser[] => {
    try {
      const stored = localStorage.getItem('pequesmat_employees');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {}
    // Default demo employee
    const initial: EmployeeUser[] = [
      {
        username: 'empleado01',
        firstName: 'Carlos',
        lastName: 'Ramírez Gómez',
        birthDate: '1998-05-14',
        password: '1234',
      },
      {
        username: 'valeria2026',
        firstName: 'Valeria',
        lastName: 'Montes Delgado',
        birthDate: '2004-09-22',
        password: '5678',
      }
    ];
    localStorage.setItem('pequesmat_employees', JSON.stringify(initial));
    return initial;
  };

  // Login handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    // Validation rules requested by user:
    // Username: minimum 6 characters (letters and/or numbers)
    const cleanUser = loginUsername.trim();
    if (cleanUser.length < 6) {
      sound.playGentleRetry();
      setLoginError('El usuario debe tener al menos 6 caracteres.');
      return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(cleanUser)) {
      sound.playGentleRetry();
      setLoginError('El usuario solo puede contener letras y números.');
      return;
    }

    // Password: minimum 4 numeric characters
    if (loginPassword.length < 4 || !/^\d+$/.test(loginPassword)) {
      sound.playGentleRetry();
      setLoginError('La contraseña debe tener mínimo 4 caracteres numéricos (solo dígitos).');
      return;
    }

    const employees = getEmployees();
    const matched = employees.find(
      (u) => u.username.toLowerCase() === cleanUser.toLowerCase() && u.password === loginPassword
    );

    if (matched) {
      sound.playSuccess();
      onLoginSuccess(matched);
    } else {
      sound.playGentleRetry();
      setLoginError('Usuario o contraseña incorrectos. Verifica tus datos o regístrate.');
    }
  };

  // Register handler
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError(null);
    setRegisterSuccessMsg(null);

    // 1. Username: minimum 6 chars, letters and/or numbers
    const cleanUser = regUsername.trim();
    if (cleanUser.length < 6) {
      sound.playGentleRetry();
      setRegisterError('El nombre de usuario debe contener al menos 6 caracteres.');
      return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(cleanUser)) {
      sound.playGentleRetry();
      setRegisterError('El nombre de usuario solo puede contener letras y números.');
      return;
    }

    // 2. First name
    if (!regFirstName.trim()) {
      sound.playGentleRetry();
      setRegisterError('Por favor ingresa tu nombre.');
      return;
    }

    // 3. Last name
    if (!regLastName.trim()) {
      sound.playGentleRetry();
      setRegisterError('Por favor ingresa tus apellidos.');
      return;
    }

    // 4. Date of birth
    if (!regBirthDate) {
      sound.playGentleRetry();
      setRegisterError('Por favor selecciona tu fecha de nacimiento.');
      return;
    }

    // 5. Password: minimum 4 numeric characters
    if (regPassword.length < 4 || !/^\d+$/.test(regPassword)) {
      sound.playGentleRetry();
      setRegisterError('La contraseña debe tener como mínimo 4 números (solo dígitos 0-9).');
      return;
    }

    // 6. Confirm password
    if (regPassword !== regConfirmPassword) {
      sound.playGentleRetry();
      setRegisterError('Las contraseñas no coinciden. Por favor verifícalas.');
      return;
    }

    // Check if username already exists
    const employees = getEmployees();
    const alreadyExists = employees.some(
      (u) => u.username.toLowerCase() === cleanUser.toLowerCase()
    );

    if (alreadyExists) {
      sound.playGentleRetry();
      setRegisterError('Este nombre de usuario ya está registrado. Por favor elige otro.');
      return;
    }

    const newEmployee: EmployeeUser = {
      username: cleanUser,
      firstName: regFirstName.trim(),
      lastName: regLastName.trim(),
      birthDate: regBirthDate,
      password: regPassword,
    };

    const updated = [...employees, newEmployee];
    localStorage.setItem('pequesmat_employees', JSON.stringify(updated));

    sound.playSuccess();
    setRegisterSuccessMsg(`¡Registro exitoso para ${newEmployee.firstName}! Ya puedes iniciar sesión.`);
    
    // Fill login username
    setLoginUsername(cleanUser);
    setLoginPassword(regPassword);

    setTimeout(() => {
      setAuthMode('login');
      setRegisterSuccessMsg(null);
    }, 1800);
  };

  const handleQuickDemo = () => {
    sound.playPop();
    setLoginUsername('empleado01');
    setLoginPassword('1234');
    setLoginError(null);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white flex flex-col justify-between relative overflow-hidden select-none font-sans">
      
      {/* 3D Glowing Ambient Lights and Spheres */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-tr from-cyan-500/30 to-blue-600/30 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-fuchsia-600/25 via-pink-500/20 to-purple-700/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-gradient-to-tr from-amber-500/20 to-orange-600/20 blur-3xl pointer-events-none" />

      {/* Floating 3D Geometric Accents */}
      <div className="absolute top-12 left-10 text-3xl opacity-30 animate-float-slow pointer-events-none">🔷</div>
      <div className="absolute top-24 right-14 text-4xl opacity-35 animate-float-slow pointer-events-none" style={{ animationDelay: '1.4s' }}>✨</div>
      <div className="absolute bottom-20 left-16 text-3xl opacity-25 animate-float-slow pointer-events-none" style={{ animationDelay: '0.7s' }}>🟣</div>
      <div className="absolute bottom-12 right-20 text-4xl opacity-30 animate-float-slow pointer-events-none">⭐</div>

      {/* Top Navbar */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <div className="flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-2xl shadow-lg border-2 border-white/40 transform hover:rotate-6 transition-transform">
              🏢
            </div>
            <div>
              <span className="text-[11px] font-black uppercase text-cyan-300 tracking-widest block">
                Portal de Empleados
              </span>
              <h1 className="text-lg sm:text-xl font-black text-white tracking-tight drop-shadow-sm">
                Control de Acceso Corporativo
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
              <span>Acceso Seguro</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main 3D Card Container */}
      <main className="relative z-10 w-full max-w-xl mx-auto px-4 py-8 my-auto">
        <div className="relative rounded-3xl p-1 bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-amber-400 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]">
          
          <div className="rounded-[22px] bg-slate-900/95 backdrop-blur-2xl p-6 sm:p-10 border border-white/20 text-white space-y-6">
            
            {/* 3D Title Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/20 text-xs font-extrabold text-cyan-300">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                <span>Paso previo para ingresar a PequesMat</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-pink-300 drop-shadow-md">
                {authMode === 'login' ? 'Iniciar Sesión' : 'Registrar Nuevo Usuario'}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                {authMode === 'login' 
                  ? 'Ingresa tus credenciales de empleado para acceder a la plataforma educativa.'
                  : 'Completa tu ficha para registrarte en el sistema de la empresa.'}
              </p>
            </div>

            {/* Mode Switcher Buttons */}
            <div className="grid grid-cols-2 gap-2 bg-slate-800/80 p-1.5 rounded-2xl border border-white/10 shadow-inner">
              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setAuthMode('login');
                  setLoginError(null);
                  setRegisterError(null);
                }}
                className={`py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-102 border border-cyan-300/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Ingresar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playPop();
                  setAuthMode('register');
                  setLoginError(null);
                  setRegisterError(null);
                }}
                className={`py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-gradient-to-r from-fuchsia-500 to-pink-600 text-white shadow-lg scale-102 border border-fuchsia-300/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Registrar Nuevo</span>
              </button>
            </div>

            {/* 1. LOGIN FORM */}
            {authMode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                
                {/* Username Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-black uppercase tracking-wider text-cyan-200">
                    Nombre de Usuario (Mínimo 6 caracteres):
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="Ej. empleado01"
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-cyan-400 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition-all placeholder-slate-500 shadow-inner"
                      required
                    />
                    <User className="w-5 h-5 text-cyan-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                  <span className="text-[11px] text-slate-400 block">
                    Solo letras y/o números (mín. 6 letras o números).
                  </span>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-black uppercase tracking-wider text-cyan-200">
                    Contraseña (Mínimo 4 números):
                  </label>
                  <div className="relative">
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••"
                      maxLength={12}
                      className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-cyan-400 text-white font-black tracking-widest text-base focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition-all placeholder-slate-500 shadow-inner"
                      required
                    />
                    <KeyRound className="w-5 h-5 text-cyan-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-400 hover:text-white transition-colors"
                      title={showLoginPassword ? 'Ocultar' : 'Mostrar'}
                    >
                      {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <span className="text-[11px] text-slate-400 block">
                    Debe contener al menos 4 dígitos numéricos (ej. 1234).
                  </span>
                </div>

                {/* Error Banner */}
                {loginError && (
                  <div className="p-3.5 rounded-2xl bg-rose-500/20 border-2 border-rose-500/50 text-rose-200 text-xs font-bold flex items-center gap-2.5 animate-shake-soft">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                {/* Submit Login Button (3D button) */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 hover:from-cyan-300 hover:to-indigo-500 text-white font-black text-base shadow-[0_8px_20px_-3px_rgba(6,182,212,0.5)] clay-button border-b-4 border-blue-900 cursor-pointer transition-all hover:scale-102 flex items-center justify-center gap-3 mt-2"
                >
                  <LogIn className="w-5 h-5" />
                  <span>INICIAR SESIÓN Y ENTRAR A PEQUESMAT</span>
                </button>

                {/* Demo quick credential helper */}
                <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 font-medium">
                    ¿Quieres probar sin registrarte?
                  </span>
                  <button
                    type="button"
                    onClick={handleQuickDemo}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition-all cursor-pointer hover:scale-105"
                  >
                    ⚡ Llenar prueba: empleado01 / 1234
                  </button>
                </div>

              </form>
            )}

            {/* 2. REGISTER FORM */}
            {authMode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-left">
                
                {/* Username */}
                <div className="space-y-1">
                  <label className="block text-xs font-black uppercase tracking-wider text-fuchsia-200">
                    Nombre de Usuario (Mínimo 6 caracteres):
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      placeholder="Ej. empleado2026"
                      className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-fuchsia-400 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 transition-all placeholder-slate-500 shadow-inner"
                      required
                    />
                    <User className="w-4 h-4 text-fuchsia-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                  <span className="text-[10px] text-slate-400 block">
                    Mínimo 6 caracteres con letras y/o números.
                  </span>
                </div>

                {/* First and Last Name Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-fuchsia-200">
                      Nombre:
                    </label>
                    <input
                      type="text"
                      value={regFirstName}
                      onChange={(e) => setRegFirstName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full px-3.5 py-3 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-fuchsia-400 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 transition-all placeholder-slate-500 shadow-inner"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-fuchsia-200">
                      Apellidos:
                    </label>
                    <input
                      type="text"
                      value={regLastName}
                      onChange={(e) => setRegLastName(e.target.value)}
                      placeholder="Tus apellidos"
                      className="w-full px-3.5 py-3 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-fuchsia-400 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 transition-all placeholder-slate-500 shadow-inner"
                      required
                    />
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="space-y-1">
                  <label className="block text-xs font-black uppercase tracking-wider text-fuchsia-200">
                    Fecha de Nacimiento:
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={regBirthDate}
                      onChange={(e) => setRegBirthDate(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-fuchsia-400 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 transition-all shadow-inner [color-scheme:dark]"
                      required
                    />
                    <Calendar className="w-4 h-4 text-fuchsia-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                </div>

                {/* Password & Confirm Password Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-fuchsia-200">
                      Contraseña (Mín. 4 números):
                    </label>
                    <div className="relative">
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••"
                        maxLength={12}
                        className="w-full pl-9 pr-9 py-3 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-fuchsia-400 text-white font-black tracking-widest text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 transition-all placeholder-slate-500 shadow-inner"
                        required
                      />
                      <KeyRound className="w-4 h-4 text-fuchsia-400 absolute left-3 top-3.5 pointer-events-none" />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-2.5 top-3.5 text-slate-400 hover:text-white"
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-fuchsia-200">
                      Confirmar Contraseña:
                    </label>
                    <div className="relative">
                      <input
                        type={showRegConfirmPassword ? 'text' : 'password'}
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="••••"
                        maxLength={12}
                        className="w-full pl-9 pr-9 py-3 rounded-2xl bg-slate-800/90 border-2 border-slate-700 focus:border-fuchsia-400 text-white font-black tracking-widest text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 transition-all placeholder-slate-500 shadow-inner"
                        required
                      />
                      <KeyRound className="w-4 h-4 text-fuchsia-400 absolute left-3 top-3.5 pointer-events-none" />
                      <button
                        type="button"
                        onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                        className="absolute right-2.5 top-3.5 text-slate-400 hover:text-white"
                      >
                        {showRegConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Error Banner */}
                {registerError && (
                  <div className="p-3 rounded-2xl bg-rose-500/20 border-2 border-rose-500/50 text-rose-200 text-xs font-bold flex items-center gap-2 animate-shake-soft">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{registerError}</span>
                  </div>
                )}

                {/* Success Banner */}
                {registerSuccessMsg && (
                  <div className="p-3.5 rounded-2xl bg-emerald-500/20 border-2 border-emerald-500/60 text-emerald-200 text-xs font-bold flex items-center gap-2.5 animate-fade-in">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{registerSuccessMsg}</span>
                  </div>
                )}

                {/* Register Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-500 hover:from-fuchsia-400 hover:to-amber-400 text-white font-black text-base shadow-[0_8px_20px_-3px_rgba(236,72,153,0.5)] clay-button border-b-4 border-fuchsia-900 cursor-pointer transition-all hover:scale-102 flex items-center justify-center gap-3 mt-2"
                >
                  <UserPlus className="w-5 h-5" />
                  <span>REGISTRAR NUEVO EMPLEADO</span>
                </button>

              </form>
            )}

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full text-center py-4 text-xs font-semibold text-slate-400">
        Sistema Corporativo de Empleados · Plataforma de Aprendizaje PequesMat · 2026
      </footer>

    </div>
  );
};
