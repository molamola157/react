import React from 'react';
import { useForm, useValidation } from 'hookjs';

const RegistrationForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { validateEmail, validateRequired, validatePattern } = useValidation();

  const onSubmit = (data) => {
    console.log('Form data:', data);
  };

  const startsWithCapital = (value) => /^[A-Z]/.test(value);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="container mt-4">
      
      <div className="mb-3">
        <label htmlFor="firstName" className="form-label">Imię *</label>
        <input
          {...register('firstName', {
            required: true,
            validate: { startsWithCapital }
          })}
          type="text"
          className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
          id="firstName"
        />
        {errors.firstName && (
          <div className="invalid-feedback">
            Imię musi zaczynać się z dużej litery!
          </div>
        )}
      </div>

      
      <div className="mb-3">
        <label htmlFor="lastName" className="form-label">Nazwisko *</label>
        <input
          {...register('lastName', {
            required: true,
            validate: { startsWithCapital }
          })}
          type="text"
          className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
          id="lastName"
        />
        {errors.lastName && (
          <div className="invalid-feedback">
            Nazwisko musi zaczynać się z dużej litery!
          </div>
        )}
      </div>

      
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email *</label>
        <input
          {...register('email', {
            required: true,
            validate: { isEmail: validateEmail }
          })}
          type="email"
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          id="email"
        />
        {errors.email && (
          <div className="invalid-feedback">
            Proszę podać poprawny adres email!
          </div>
        )}
      </div>

      
      <div className="mb-3">
        <label htmlFor="password" className="form-label">Hasło *</label>
        <input
          {...register('password', { required: true, minLength: 6 })}
          type="password"
          className={`form-control ${errors.password ? 'is-invalid' : ''}`}
          id="password"
        />
        {errors.password && (
          <div className="invalid-feedback">
            Hasło musi mieć co najmniej 6 znaków!
          </div>
        )}
      </div>

      
      <div className="mb-3">
        <label className="form-label">Płeć *</label>
        <div>
          <div className="form-check">
            <input
              {...register('gender', { required: true })}
              className="form-check-input"
              type="radio"
              value="male"
              id="male"
            />
            <label className="form-check-label" htmlFor="male">
              Mężczyzna
            </label>
          </div>
          <div className="form-check">
            <input
              {...register('gender', { required: true })}
              className="form-check-input"
              type="radio"
              value="female"
              id="female"
            />
            <label className="form-check-label" htmlFor="female">
              Kobieta
            </label>
          </div>
        </div>
        {errors.gender && (
          <div className="text-danger">Proszę wybrać płeć!</div>
        )}
      </div>

    
      <div className="mb-3 form-check">
        <input
          {...register('terms', { required: true })}
          type="checkbox"
          className={`form-check-input ${errors.terms ? 'is-invalid' : ''}`}
          id="terms"
        />
        <label className="form-check-label" htmlFor="terms">
          Akceptuję regulamin *
        </label>
        {errors.terms && (
          <div className="invalid-feedback">
            Musisz zaakceptować regulamin!
          </div>
        )}
      </div>

      
      <div className="mb-3 form-check">
        <input
          {...register('marketing')}
          type="checkbox"
          className="form-check-input"
          id="marketing"
        />
        <label className="form-check-label" htmlFor="marketing">
          Wyrażam zgodę na marketing
        </label>
      </div>

      <button type="submit" className="btn btn-primary">
        Zarejestruj się
      </button>
    </form>
  );
};

export default RegistrationForm;