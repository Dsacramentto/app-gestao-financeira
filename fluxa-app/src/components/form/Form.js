import "../../styles/Form.css";

function Form() {
  return (
    <form className="register-form">
      <label>Nome</label>
      <input name="nome"></input>
      <label>Email</label>
      <input name="email" typeof="email"></input>
      <label>Senha</label>
      <input name="password_hash" typeof="password"></input>
      <button type="submit">Criar Conta</button>
    </form>
  );
}

export default Form;
