// 1. Componente para usuários autenticados
function UserGreeting(props) {
  return (
    <nav style={{ backgroundColor: '#d4edda', padding: '10px', borderRadius: '5px' }}>
      <h1>Bem-vindo de volta, {props.name}!</h1>
      <button>Ver Perfil</button>
      <button>Sair</button>
    </nav>
  );
}

// 2. Componente para visitantes (não autenticados)
function GuestGreeting() {
  return (
    <nav style={{ backgroundColor: '#f8d7da', padding: '10px', borderRadius: '5px' }}>
      <h1>Por favor, faça login para continuar.</h1>
      <button>Entrar</button>
      <button>Criar Conta</button>
    </nav>
  );
}

// 3. Componente Principal (O "Cérebro")
export default function App(props) {
  const isLoggedIn = props.isLoggedIn;

  // Renderização Condicional Realista
  if (isLoggedIn) {
    return <UserGreeting name="Eduardo" />;
  }
  return <GuestGreeting />;
}