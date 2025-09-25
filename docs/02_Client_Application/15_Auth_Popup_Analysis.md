# Анализ Popup Авторизации (Аутентификация и Регистрация)

## Обзор Popup

**Popup Авторизации** представляет собой модальное окно для аутентификации и регистрации пользователей на маркетплейсе "my shop". Компонент поддерживает множественные методы входа (email, телефон) и обеспечивает интуитивный пользовательский опыт с современным дизайном.

## Связанные документы

### 🏗️ **Архитектура**
- [Архитектура приложения](01_App_Architecture.md) - Общая архитектура и FSD
- [Структура веб-приложения](06_Web_Application_Structure.md) - Навигационная структура
- [API интеграция](03_API_Integration.md) - Backend интеграция с Clerk

### 🔗 **Связанные страницы**
- [Главная страница](08_Homepage_Analysis.md) - Переход из хедера
- [Корзина](11_Cart_Page_Analysis.md) - Вход для сохранения корзины
- [Оформление заказа](16_Order_Placement_Page_Analysis.md) - Вход для оформления
- [Мои заказы](19_My_Orders_Page_Analysis.md) - Переход в личный кабинет
- [Возвраты](20_Returns_Page_Analysis.md) - Управление возвратами

### 🔧 **Технические документы**
- [Обновленные компоненты](./22_Updated_Tech_Stack_Components.md) - Современные компоненты с Clerk

## Структура Popup

### 📱 **Мобильная версия**

#### **1. Вход по электронной почте**
- **Заголовок**: "Вход"
- **Поле ввода**: "Электронная почта" с плейсхолдером
- **Кнопка**: "Получить код" (желтая)
- **Альтернатива**: "Войти по номеру телефона"

#### **2. Вход по номеру телефона**
- **Заголовок**: "Вход"
- **Поле ввода**: "Номер телефона" с предзаполненным значением "+373 (79) 999 66 4"
- **Кнопка**: "Получить код" (желтая)
- **Альтернатива**: "Войти по электронной почте"

#### **3. Ввод SMS-кода**
- **Поле ввода**: "Код из смс" - 4 отдельных квадратных поля
- **Таймер**: "Отправить код повторно через 30 сек."
- **Кнопка**: "Войти" (желтая)
- **Альтернатива**: "Войти по электронной почте"

#### **4. Заполнение профиля (для незарегистрированных)**
- **Заголовок**: "Заполните профиль"
- **Поля ввода**:
  - "Имя" (обязательное)
  - "Фамилия" (обязательное)
  - "Номер телефона" или "Электронная почта"
  - "Отчество" (опциональное)
- **Кнопка**: "Продолжить" (желтая)

### 🖥️ **Десктопная версия**

#### **1. Модальное окно**
- **Размер**: Адаптивное модальное окно по центру экрана
- **Фон**: Полупрозрачный оверлей
- **Анимация**: Плавное появление/исчезновение

#### **2. Структура**
- **Логотип**: "my shop" в верхней части
- **Кнопка закрытия**: "×" в правом верхнем углу
- **Форма**: Центральная область с полями ввода
- **Кнопки**: В нижней части модального окна

## Clerk Authentication с Supabase RLS интеграцией

### Clerk Provider Setup
```typescript
// app/providers/ClerkProvider.tsx
import { ClerkProvider, ClerkLoaded, ClerkLoading } from '@clerk/clerk-react'
import { useAuth } from '@clerk/clerk-react'
import { createSupabaseClient } from '@/shared/api/supabase'
import { useEffect } from 'react'

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

export function AppClerkProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <ClerkLoaded>
        <SupabaseAuthSync />
        {children}
      </ClerkLoaded>
      <ClerkLoading>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
      </ClerkLoading>
    </ClerkProvider>
  )
}

// Синхронизация Clerk с Supabase RLS
function SupabaseAuthSync() {
  const { getToken } = useAuth()
  
  useEffect(() => {
    const syncAuth = async () => {
      try {
        const token = await getToken({ template: 'supabase' })
        if (token) {
          const supabase = createSupabaseClient()
          await supabase.auth.setSession({
            access_token: token,
            refresh_token: ''
          })
        }
      } catch (error) {
        console.error('Error syncing auth:', error)
      }
    }
    
    syncAuth()
  }, [getToken])
  
  return null
}
```

### Clerk Auth Components
```typescript
// features/auth/ui/LoginForm.tsx
import { SignIn } from '@clerk/clerk-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { X } from "lucide-react"

interface LoginFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export function LoginForm({ isOpen, onClose, onSuccess }: LoginFormProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Вход в аккаунт
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex justify-center">
          <SignIn 
            appearance={{
              elements: {
                formButtonPrimary: 'bg-[#D7DF23] hover:bg-[#EAF226] text-[#262626]',
                card: 'shadow-none',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                socialButtonsBlockButton: 'border-border hover:bg-muted',
                formFieldInput: 'border-border focus:border-[#D7DF23]',
                footerActionLink: 'text-[#D7DF23] hover:text-[#EAF226]'
              }
            }}
            afterSignInUrl="/"
            redirectUrl="/"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

### Register Form
```typescript
// features/auth/ui/RegisterForm.tsx
import { SignUp } from '@clerk/clerk-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { X } from "lucide-react"

interface RegisterFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export function RegisterForm({ isOpen, onClose, onSuccess }: RegisterFormProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Регистрация
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex justify-center">
          <SignUp 
            appearance={{
              elements: {
                formButtonPrimary: 'bg-[#D7DF23] hover:bg-[#EAF226] text-[#262626]',
                card: 'shadow-none',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                socialButtonsBlockButton: 'border-border hover:bg-muted',
                formFieldInput: 'border-border focus:border-[#D7DF23]',
                footerActionLink: 'text-[#D7DF23] hover:text-[#EAF226]'
              }
            }}
            afterSignUpUrl="/"
            redirectUrl="/"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

### Auth Hook с Clerk
```typescript
// shared/hooks/useAuth.ts
import { useAuth as useClerkAuth, useUser } from '@clerk/clerk-react'
import { createSupabaseClient } from '@/shared/api/supabase'

export function useAuth() {
  const { isSignedIn, userId, getToken, signOut } = useClerkAuth()
  const { user, isLoaded } = useUser()

  const signOutUser = async () => {
    try {
      // Очищаем Supabase сессию
      const supabase = createSupabaseClient()
      await supabase.auth.signOut()
      
      // Выходим из Clerk
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const getSupabaseToken = async () => {
    try {
      return await getToken({ template: 'supabase' })
    } catch (error) {
      console.error('Error getting Supabase token:', error)
      return null
    }
  }

  return {
    isAuthenticated: isSignedIn,
    isLoading: !isLoaded,
    user,
    userId,
    signOut: signOutUser,
    getSupabaseToken
  }
}
```

### Supabase RLS Integration
```typescript
// shared/api/supabase.ts
import { createClient } from '@supabase/supabase-js'
import { useAuth } from '@/shared/hooks/useAuth'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const createSupabaseClient = () => {
  return createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${getSupabaseToken()}`
      }
    }
  })
}

// RLS Policies для пользователей
export const setupRLSPolicies = async () => {
  const { data, error } = await supabase.rpc('setup_user_policies')
  
  if (error) {
    console.error('Error setting up RLS policies:', error)
  }
  
  return { data, error }
}

// Функции для работы с пользователями
export const userAPI = {
  // Создание профиля пользователя в Supabase после регистрации в Clerk
  createUserProfile: async (clerkUser: any) => {
    const { data, error } = await supabase
      .from('users')
      .insert({
        id: clerkUser.id,
        email: clerkUser.emailAddresses[0]?.emailAddress,
        first_name: clerkUser.firstName,
        last_name: clerkUser.lastName,
        phone: clerkUser.phoneNumbers[0]?.phoneNumber,
        avatar_url: clerkUser.imageUrl,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Обновление профиля пользователя
  updateUserProfile: async (userId: string, updates: any) => {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Получение профиля пользователя
  getUserProfile: async (userId: string) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) throw error
    return data
  }
}
```

### Auth Modal Component
```typescript
// widgets/auth-modal/ui/AuthModal.tsx
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs"
import { LoginForm } from "@/features/auth/ui/LoginForm"
import { RegisterForm } from "@/features/auth/ui/RegisterForm"
import { X } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  defaultTab?: 'login' | 'register'
}

export function AuthModal({ isOpen, onClose, defaultTab = 'login' }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  const handleSuccess = () => {
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>my shop</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'login' | 'register')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Вход</TabsTrigger>
            <TabsTrigger value="register">Регистрация</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login" className="mt-4">
            <LoginForm 
              isOpen={true} 
              onClose={onClose} 
              onSuccess={handleSuccess}
            />
          </TabsContent>
          
          <TabsContent value="register" className="mt-4">
            <RegisterForm 
              isOpen={true} 
              onClose={onClose} 
              onSuccess={handleSuccess}
            />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
```

## Компоненты и архитектура

### 🏗️ **FSD Архитектура**

#### **Pages Layer**
```typescript
// pages/AuthPage
interface AuthPageProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
  onError: (error: string) => void;
}

// pages/ProfilePage
interface ProfilePageProps {
  user: User;
  onUpdate: (user: User) => void;
  onLogout: () => void;
}
```

#### **Widgets Layer**
```typescript
// widgets/AuthModal
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
  onError: (error: string) => void;
}

// widgets/ProfileForm
interface ProfileFormProps {
  user: Partial<User>;
  onSave: (user: User) => void;
  onCancel: () => void;
  loading: boolean;
}

// widgets/PhoneAuthForm
interface PhoneAuthFormProps {
  onPhoneSubmit: (phone: string) => void;
  onEmailSwitch: () => void;
  loading: boolean;
  error: string | null;
}

// widgets/EmailAuthForm
interface EmailAuthFormProps {
  onEmailSubmit: (email: string) => void;
  onPhoneSwitch: () => void;
  loading: boolean;
  error: string | null;
}

// widgets/SmsVerificationForm
interface SmsVerificationFormProps {
  phone: string;
  onCodeSubmit: (code: string) => void;
  onResend: () => void;
  onEmailSwitch: () => void;
  loading: boolean;
  error: string | null;
  resendTimer: number;
}
```

#### **Features Layer**
```typescript
// features/PhoneAuthentication
interface PhoneAuthState {
  phone: string;
  code: string;
  step: 'phone' | 'code';
  loading: boolean;
  error: string | null;
  resendTimer: number;
}

// features/EmailAuthentication
interface EmailAuthState {
  email: string;
  code: string;
  step: 'email' | 'code';
  loading: boolean;
  error: string | null;
  resendTimer: number;
}

// features/ProfileCreation
interface ProfileCreationState {
  firstName: string;
  lastName: string;
  middleName?: string;
  phone?: string;
  email?: string;
  loading: boolean;
  error: string | null;
}

// features/AuthMethodSwitcher
interface AuthMethodSwitcherState {
  currentMethod: 'phone' | 'email';
  onSwitch: (method: 'phone' | 'email') => void;
}

// features/SmsResendTimer
interface SmsResendTimerState {
  timer: number;
  isActive: boolean;
  onResend: () => void;
  onStart: () => void;
  onStop: () => void;
}
```

#### **Entities Layer**
```typescript
// entities/User
interface User {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phone?: string;
  email?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// entities/AuthSession
interface AuthSession {
  id: string;
  userId: string;
  token: string;
  refreshToken: string;
  expiresAt: Date;
  deviceInfo: DeviceInfo;
}

// entities/VerificationCode
interface VerificationCode {
  id: string;
  phone?: string;
  email?: string;
  code: string;
  expiresAt: Date;
  attempts: number;
  isUsed: boolean;
}

// entities/DeviceInfo
interface DeviceInfo {
  userAgent: string;
  platform: string;
  language: string;
  timezone: string;
}
```

#### **Shared Layer**
```typescript
// shared/ui/AuthButton
interface AuthButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
}

// shared/ui/AuthInput
interface AuthInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel' | 'password';
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

// shared/ui/SmsCodeInput
interface SmsCodeInputProps {
  length: number;
  value: string;
  onChange: (code: string) => void;
  onComplete: (code: string) => void;
  error?: string;
  disabled?: boolean;
}

// shared/ui/AuthLink
interface AuthLinkProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}

// shared/ui/AuthModal
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: 'small' | 'medium' | 'large';
}

// shared/ui/ResendTimer
interface ResendTimerProps {
  timer: number;
  onResend: () => void;
  disabled?: boolean;
}
```

### 🎨 **Дизайн-система**

#### **Цветовая палитра**
- **Основной**: Белый (#FFFFFF)
- **Акцентный**: Желтый (#FFD700)
- **Вторичный**: Зеленый (#00C851)
- **Текст**: Темно-серый (#333333)
- **Фон**: Полупрозрачный черный (#00000080)
- **Брендинг**: Розовый (#E91E63) + Зеленый (#00C851)

#### **Типографика**
- **Заголовки**: Bold, 20px-24px
- **Поля ввода**: Regular, 16px
- **Кнопки**: Medium, 16px-18px
- **Ссылки**: Regular, 14px-16px

#### **Компоненты**
- **Модальные окна**: Закругленные углы (12px), тени
- **Кнопки**: Закругленные углы (8px), градиенты
- **Поля ввода**: Закругленные углы (8px), границы
- **SMS-код**: Квадратные поля, автоматический переход

### ⚡ **Функциональность**

#### **Аутентификация по телефону**
```typescript
// features/PhoneAuthentication
const usePhoneAuthentication = () => {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendSmsCode = async (phoneNumber: string) => {
    try {
      setLoading(true);
      setError(null);
      await authAPI.sendSmsCode(phoneNumber);
      setPhone(phoneNumber);
      setStep('code');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verifySmsCode = async (smsCode: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await authAPI.verifySmsCode(phone, smsCode);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { phone, code, step, loading, error, sendSmsCode, verifySmsCode };
};
```

#### **Аутентификация по email**
```typescript
// features/EmailAuthentication
const useEmailAuthentication = () => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendEmailCode = async (emailAddress: string) => {
    try {
      setLoading(true);
      setError(null);
      await authAPI.sendEmailCode(emailAddress);
      setEmail(emailAddress);
      setStep('code');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyEmailCode = async (emailCode: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await authAPI.verifyEmailCode(email, emailCode);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { email, code, step, loading, error, sendEmailCode, verifyEmailCode };
};
```

#### **Создание профиля**
```typescript
// features/ProfileCreation
const useProfileCreation = () => {
  const [profile, setProfile] = useState<Partial<User>>({
    firstName: '',
    lastName: '',
    middleName: '',
    phone: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProfile = async (userData: Partial<User>) => {
    try {
      setLoading(true);
      setError(null);
      const user = await userAPI.createProfile(userData);
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = (field: keyof User, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return { profile, loading, error, createProfile, updateProfile };
};
```

#### **Таймер повторной отправки**
```typescript
// features/SmsResendTimer
const useSmsResendTimer = () => {
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const startTimer = (seconds: number = 30) => {
    setTimer(seconds);
    setIsActive(true);
  };

  const stopTimer = () => {
    setTimer(0);
    setIsActive(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, timer]);

  return { timer, isActive, startTimer, stopTimer };
};
```

#### **Управление состоянием**
```typescript
// app/store/authStore
interface AuthState {
  user: User | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  session: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setSession: (session) => set({ session }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  logout: () => set({ user: null, session: null, isAuthenticated: false }),
}));
```

### 🔄 **API интеграция**

#### **Эндпоинты**
```typescript
// API endpoints
const authAPI = {
  sendSmsCode: (phone: string) => 
    POST('/api/auth/sms/send', { phone }),
  
  verifySmsCode: (phone: string, code: string) => 
    POST('/api/auth/sms/verify', { phone, code }),
  
  sendEmailCode: (email: string) => 
    POST('/api/auth/email/send', { email }),
  
  verifyEmailCode: (email: string, code: string) => 
    POST('/api/auth/email/verify', { email, code }),
  
  createProfile: (userData: Partial<User>) => 
    POST('/api/auth/profile', userData),
  
  refreshToken: (refreshToken: string) => 
    POST('/api/auth/refresh', { refreshToken }),
  
  logout: () => 
    POST('/api/auth/logout')
};

// Types
interface AuthResponse {
  user: User;
  session: AuthSession;
  accessToken: string;
  refreshToken: string;
}

interface VerificationRequest {
  phone?: string;
  email?: string;
  code: string;
}
```

#### **Обработка состояний**
```typescript
// features/AuthLoading
const useAuthLoading = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeAuth = async (authFunction: () => Promise<any>) => {
    try {
      setLoading(true);
      setError(null);
      const result = await authFunction();
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, executeAuth };
};
```

### 📱 **Адаптивность**

#### **Брейкпоинты**
```scss
// Responsive breakpoints
$mobile: 320px;
$tablet: 768px;
$desktop: 1024px;

// Auth modal responsive
.auth-modal {
  @media (max-width: $tablet) {
    width: 100%;
    height: 100%;
    border-radius: 0;
    position: fixed;
    top: 0;
    left: 0;
  }
  
  @media (min-width: $tablet) {
    width: 400px;
    height: auto;
    border-radius: 12px;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}

// Auth form responsive
.auth-form {
  @media (max-width: $tablet) {
    padding: 20px;
  }
  
  @media (min-width: $tablet) {
    padding: 32px;
  }
}
```

#### **Мобильные особенности**
```typescript
// features/MobileAuth
const useMobileAuth = () => {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight);
      setIsKeyboardOpen(window.innerHeight < 500);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { isKeyboardOpen, viewportHeight };
};
```

### 🎯 **Пользовательские сценарии**

#### **1. Вход по телефону**
1. Пользователь открывает popup авторизации
2. Выбирает "Войти по номеру телефона"
3. Вводит номер телефона
4. Нажимает "Получить код"
5. Получает SMS с кодом
6. Вводит 4-значный код
7. Нажимает "Войти"
8. Успешно авторизуется

#### **2. Вход по email**
1. Пользователь открывает popup авторизации
2. Выбирает "Войти по электронной почте"
3. Вводит email адрес
4. Нажимает "Получить код"
5. Получает email с кодом
6. Вводит код из письма
7. Нажимает "Войти"
8. Успешно авторизуется

#### **3. Регистрация нового пользователя**
1. Пользователь вводит номер телефона или email
2. Получает код подтверждения
3. Вводит код
4. Заполняет профиль (имя, фамилия)
5. Нажимает "Продолжить"
6. Успешно регистрируется

#### **4. Повторная отправка кода**
1. Пользователь не получил код
2. Нажимает "Отправить код повторно"
3. Ждет 30 секунд
4. Получает новый код
5. Вводит новый код

### 🚀 **Оптимизация производительности**

#### **Ленивая загрузка компонентов**
```typescript
// features/AuthLazyLoading
const AuthModal = lazy(() => import('./AuthModal'));
const ProfileForm = lazy(() => import('./ProfileForm'));
const SmsVerificationForm = lazy(() => import('./SmsVerificationForm'));

const AuthPage: React.FC<AuthPageProps> = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <Suspense fallback={<AuthLoadingSpinner />}>
      <AuthModal />
    </Suspense>
  );
};
```

#### **Кэширование токенов**
```typescript
// features/AuthTokenCache
const useAuthTokenCache = () => {
  const [tokens, setTokens] = useState<AuthTokens | null>(null);

  const saveTokens = (newTokens: AuthTokens) => {
    setTokens(newTokens);
    localStorage.setItem('auth_tokens', JSON.stringify(newTokens));
  };

  const loadTokens = () => {
    const stored = localStorage.getItem('auth_tokens');
    if (stored) {
      const parsed = JSON.parse(stored);
      setTokens(parsed);
      return parsed;
    }
    return null;
  };

  const clearTokens = () => {
    setTokens(null);
    localStorage.removeItem('auth_tokens');
  };

  return { tokens, saveTokens, loadTokens, clearTokens };
};
```

### 🔍 **SEO и доступность**

#### **Семантическая разметка**
```html
<!-- Semantic HTML structure -->
<div role="dialog" aria-labelledby="auth-title" aria-modal="true">
  <h2 id="auth-title">Вход в систему</h2>
  <form role="form" aria-label="Форма авторизации">
    <label for="phone-input">Номер телефона</label>
    <input 
      id="phone-input" 
      type="tel" 
      aria-required="true"
      aria-describedby="phone-error"
    />
    <div id="phone-error" role="alert" aria-live="polite"></div>
  </form>
</div>
```

#### **ARIA атрибуты**
```typescript
// Accessibility attributes
const AuthInput: React.FC<AuthInputProps> = ({ 
  label, 
  value, 
  onChange, 
  error,
  ...props 
}) => (
  <div>
    <label htmlFor={props.id}>{label}</label>
    <input
      {...props}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={!!error}
      aria-describedby={error ? `${props.id}-error` : undefined}
    />
    {error && (
      <div 
        id={`${props.id}-error`} 
        role="alert" 
        aria-live="polite"
      >
        {error}
      </div>
    )}
  </div>
);
```

## Заключение

Popup Авторизации представляет собой ключевой компонент marketplace платформы с:

- **Множественными методами аутентификации** (телефон, email)
- **Интуитивным пользовательским интерфейсом** с современным дизайном
- **Адаптивным дизайном** для всех устройств
- **Безопасной аутентификацией** с SMS и email кодами
- **Оптимизированной производительностью** с ленивой загрузкой
- **SEO-оптимизированной структурой**
- **Доступностью для всех пользователей**

Компонент обеспечивает отличный пользовательский опыт при входе и регистрации, с возможностью выбора удобного метода аутентификации и простого процесса создания профиля.
