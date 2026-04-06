

function Sobre() {
  return (
    <div className="sobre-container">
      <div className="card">
       <img src="/foto.jpg" alt="Minha foto" className="avatar" />

        <h2>Olá, sou o Bruno</h2>
        <p className="cargo">Desenvolvedor Front-End iniciante</p>

        <p className="descricao">
          Projeto desenvolvido em React para prática de componentes,
          rotas e manipulação de estado.
        </p>

        <div className="botoes">
          
          <a href="https://github.com/BrunoPrado90" target="_blank">
  <button>GitHub</button>
</a>
        </div>
      </div>
    </div>
  );
}

export default Sobre;