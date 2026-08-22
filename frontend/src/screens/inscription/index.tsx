import React, { useState } from 'react';
import { StepMethod } from './StepMethod';
import { StepEmail } from './StepEmail';
import { StepUsername } from './StepUsername';
import { StepPassword } from './StepPassword';
import { StepAvatar } from './StepAvatar';

export interface InscriptionData {
  method: 'email' | 'google';
  email: string;
  username: string;
  password: string;
  avatar: string | null;
}

interface InscriptionFlowProps {
  onCancel: () => void;
  onSuccess: (data: InscriptionData) => void;
}

type InscriptionStep =
  | 'method'
  | 'email'
  | 'username'
  | 'password'
  | 'avatar';

export const InscriptionFlow: React.FC<InscriptionFlowProps> = ({ onCancel, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState<InscriptionStep>('method');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<InscriptionData>({
    method: 'email',
    email: '',
    username: '',
    password: '',
    avatar: null,
  });

  const handleFinish = (avatarUri: string | null) => {
    setLoading(true);
    const finalData = { ...formData, avatar: avatarUri };
    setTimeout(() => {
      setLoading(false);
      onSuccess(finalData);
    }, 1000);
  };

  switch (currentStep) {
    case 'method':
      return (
        <StepMethod
          onBack={onCancel}
          onGoogle={() => {
            setFormData((prev) => ({ ...prev, method: 'google', email: 'google.user@linkup.io' }));
            setCurrentStep('username');
          }}
          onEmail={() => {
            setFormData((prev) => ({ ...prev, method: 'email' }));
            setCurrentStep('email');
          }}
        />
      );

    case 'email':
      return (
        <StepEmail
          initialValue={formData.email}
          onBack={() => setCurrentStep('method')}
          onNext={(email) => {
            setFormData((prev) => ({ ...prev, email }));
            setCurrentStep('username');
          }}
        />
      );

    case 'username':
      return (
        <StepUsername
          initialValue={formData.username}
          onBack={() => {
            if (formData.method === 'google') {
              setCurrentStep('method');
            } else {
              setCurrentStep('email');
            }
          }}
          onNext={(username) => {
            setFormData((prev) => ({ ...prev, username }));
            if (formData.method === 'google') {
              setCurrentStep('avatar');
            } else {
              setCurrentStep('password');
            }
          }}
        />
      );

    case 'password':
      return (
        <StepPassword
          initialValue={formData.password}
          onBack={() => setCurrentStep('username')}
          onNext={(password) => {
            setFormData((prev) => ({ ...prev, password }));
            setCurrentStep('avatar');
          }}
        />
      );

    case 'avatar':
      return (
        <StepAvatar
          initialValue={formData.avatar}
          isLoading={loading}
          onBack={() => {
            if (formData.method === 'google') {
              setCurrentStep('username');
            } else {
              setCurrentStep('password');
            }
          }}
          onFinish={handleFinish}
        />
      );

    default:
      return null;
  }
};
