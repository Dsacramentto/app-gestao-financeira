import "./styles/App.css";
import Form from "./components/form/Form";

function App() {
  return (
    <div className="App">
      <main>
        <div className="copy-text">
        <h1>Comece a organizar suas finanças. <i className="emphasis">Crie sua conta. É rápido e fácil.</i></h1>
        <span>
          Junte-se a milhares de pessoas que transformaram suas vidas com o Fluxa!
        </span>
        </div>
        <Form></Form>
        <div className="secondary-links">
        <a href="#" target="_self">
          Esqueceu a senha?
        </a>
        <span>
          Já tem uma conta?{" "}
          <a className="emphasis" href="#" target="_self">
            Faça Login
          </a>
        </span>
        </div>
      </main>
    </div>
  );
}

export default App;
