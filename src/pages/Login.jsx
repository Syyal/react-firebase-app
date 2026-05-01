// src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import "../styles/global.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", senha: "" });
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErro("");
  }

  async function handleLogin(e) {
    e.preventDefault();
    setErro("");

    const { email, senha } = form;
    if (!email || !senha) {
      setErro("Preencha e-mail e senha.");
      return;
    }

    setLoading(true);
    try {
      // 1. Valida credenciais no Firebase Authentication
      const credencial = await signInWithEmailAndPassword(auth, email, senha);
      const uid = credencial.user.uid;

      // 2. Busca dados extras do usuário no Firestore
      const snap = await getDoc(doc(db, "usuarios", uid));
      if (snap.exists()) {
        // Salva dados do usuário no sessionStorage para usar na Página Principal
        sessionStorage.setItem("usuario", JSON.stringify(snap.data()));
      }

      navigate("/principal");
    } catch (err) {
      console.error(err);
      if (
        err.code === "auth/user-not-found" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/invalid-credential"
      ) {
        setErro("Usuário não cadastrado ou senha incorreta.");
      } else if (err.code === "auth/invalid-email") {
        setErro("E-mail inválido.");
      } else if (err.code === "auth/too-many-requests") {
        setErro("Muitas tentativas. Aguarde e tente novamente.");
      } else {
        setErro("Usuário não está cadastrado.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <span className="badge">Acesso</span>
          <h1>Bem-vindo de volta</h1>
          <p>Entre com suas credenciais para continuar.</p>
        </div>

        <form onSubmit={handleLogin} noValidate>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="joao@email.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              name="senha"
              type="password"
              placeholder="Sua senha"
              value={form.senha}
              onChange={handleChange}
            />
          </div>

          {erro && <p className="msg error">⚠ {erro}</p>}

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Acessar →"}
          </button>
        </form>

        <p className="nav-link">
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
