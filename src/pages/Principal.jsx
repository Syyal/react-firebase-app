// src/pages/Principal.jsx
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import "../styles/global.css";

// Formata data ISO (YYYY-MM-DD) para DD/MM/AAAA
function formatarData(dataISO) {
  if (!dataISO) return "—";
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
}

export default function Principal() {
  const navigate = useNavigate();

  // Recupera dados do usuário salvos no sessionStorage durante o login
  const dadosBrutos = sessionStorage.getItem("usuario");
  const usuario = dadosBrutos ? JSON.parse(dadosBrutos) : null;

  // Proteção extra: se não houver dados, redireciona para login
  if (!usuario) {
    navigate("/login");
    return null;
  }

  const iniciais = `${usuario.nome?.[0] ?? ""}${usuario.sobrenome?.[0] ?? ""}`.toUpperCase();

  async function handleLogout() {
    await signOut(auth);
    sessionStorage.removeItem("usuario");
    navigate("/login");
  }

  return (
    <div className="page">
      <div className="profile-card">
        <div className="avatar">{iniciais}</div>

        <div className="profile-name">
          {usuario.nome} {usuario.sobrenome}
        </div>
        <div className="profile-sub">Perfil do usuário</div>

        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Nome</span>
            <span className="info-value">{usuario.nome}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Sobrenome</span>
            <span className="info-value">{usuario.sobrenome}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Data de Nascimento</span>
            <span className="info-value">{formatarData(usuario.dataNascimento)}</span>
          </div>
          <div className="info-item">
            <span className="info-label">E-mail</span>
            <span className="info-value" style={{ fontSize: "0.85rem" }}>{usuario.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">UID Firebase</span>
            <span className="info-value" style={{ fontSize: "0.72rem", fontFamily: "monospace", opacity: 0.7 }}>
              {usuario.uid}
            </span>
          </div>
        </div>

        <button className="btn btn-logout" onClick={handleLogout}>
          Sair da conta
        </button>
      </div>
    </div>
  );
}
