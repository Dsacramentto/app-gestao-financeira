import "./styles/App.css";
import Form from "./components/form/Form";

function App() {
  return (
    <div className="App">
      <main>
        <h3>Comece a organizar suas finanças.</h3>
        <h2>Crie sua conta. É rápido e fácil.</h2>
        <span>
          Junte-se a milhares de pessoas que transformaram sua vida com o fluxa,
        </span>
        <Form></Form>;
        <a href="#" target="_self">
          Esqueceu a senha?
        </a>
        <span>
          Já tem uma conta?{" "}
          <a href="#" target="_self">
            Faça Login
          </a>
        </span>
      </main>
    </div>
  );
}

export default App;
