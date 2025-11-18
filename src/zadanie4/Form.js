import React from 'react';
import { useForm } from 'react-hook-form';

const RegistrationForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (dane) => {
    console.log("dane formularza:", dane);
  };

  const zaczynaSieDuza = (wartosc) => /^[A-Z]/.test(wartosc);
  const prostyEmail = (wartosc) => /\S+@\S+\.\S+/.test(wartosc);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="container mt-4">

      <div className="mb-3">
        <label htmlFor="imie" className="form-label">Imię *</label>
        <input
          {...register("firstName", {
            required: true,
            validate: zaczynaSieDuza
          })}
          type="text"
          id="imie"
          className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
        />
        {errors.firstName && (
          <div className="invalid-feedback">
            Imię musi zaczynać się z dużej litery!
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="nazwisko" className="form-label">Nazwisko *</label>
        <input
          {...register("lastName", {
            required: true,
            validate: zaczynaSieDuza
          })}
          type="text"
          id="nazwisko"
          className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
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
          {...register("email", {
            required: true,
            validate: prostyEmail
          })}
          type="email"
          id="email"
          className={`form-control ${errors.email ? "is-invalid" : ""}`}
        />
        {errors.email && (
          <div className="invalid-feedback">
            Proszę podać poprawny adres email!
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="haslo" className="form-label">Hasło *</label>
        <input
          {...register("password", {
            required: true,
            minLength: 6
          })}
          type="password"
          id="haslo"
          className={`form-control ${errors.password ? "is-invalid" : ""}`}
        />
        {errors.password && (
          <div className="invalid-feedback">
            Hasło musi mieć co najmniej 6 znaków!
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Płeć *</label>

        <div className="form-check">
          <input
            {...register("gender", { required: true })}
            type="radio"
            value="male"
            id="plc_m"
            className="form-check-input"
          />
          <label className="form-check-label" htmlFor="plc_m">
            Mężczyzna
          </label>
        </div>

        <div className="form-check">
          <input
            {...register("gender", { required: true })}
            type="radio"
            value="female"
            id="plc_k"
            className="form-check-input"
          />
          <label className="form-check-label" htmlFor="plc_k">
            Kobieta
          </label>
        </div>

        {errors.gender && (
          <div className="text-danger">Proszę wybrać płeć!</div>
        )}
      </div>

      <div className="mb-3 form-check">
        <input
          {...register("terms", { required: true })}
          type="checkbox"
          id="regulamin"
          className={`form-check-input ${errors.terms ? "is-invalid" : ""}`}
        />
        <label className="form-check-label" htmlFor="regulamin">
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
          {...register("marketing")}
          type="checkbox"
          id="marketing"
          className="form-check-input"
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
