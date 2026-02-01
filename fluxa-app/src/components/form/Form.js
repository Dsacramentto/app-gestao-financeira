import React, { useState } from "react";
import "../../styles/Form.css";

function Form() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <form className="register-form">
      {/* Primeira Linha: Nome e Email */}
      <div className="input-row">
        <div className="input-group">
          <label>Nome Completo</label>
          <input name="nome" type="text" placeholder="Seu nome" required />
        </div>
        <div className="input-group">
          <label>Email</label>
          <input name="email" type="email" placeholder="exemplo@email.com" required />
        </div>
      </div>
      {/* Segunda Linha: Senhas */}
      <div className="input-row">
        <div className="input-group">
          <label>Senha</label>
          <input 
            name="password" 
            type="password" 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>
        <div className="input-group">
          <label>Confirmar Senha</label>
          <input 
            name="confirm_password" 
            type="password" 
            className={confirmPassword && password !== confirmPassword ? "input-error" : ""}
            onChange={(e) => setConfirmPassword(e.target.value)} 
            required 
          />
        </div>
      </div>
      <button type="submit">Criar Conta</button>
    </form>
  );
}

export default Form;