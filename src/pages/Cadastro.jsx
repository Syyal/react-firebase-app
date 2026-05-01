// src/pages/Cadastro.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import "../styles/global.css";

export default function Cadastro() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    sobrenome: "",
    email: "",
    senha: "",
    dataNascimento: "",
  });
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErro("");
    setSucesso("");
  }

  async function handleCadastro(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    const { nome, sobrenome, email, senha, dataNascimento } = form;

    if (!nome || !sobrenome || !email || !senha || !dataNascimento) {
      setErro("Preencha todos os campos.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      // 1. Cria usuário no Firebase Authentication
      const credencial = await createUserWithEmailAndPassword(auth, email, senha);
      const uid = credencial.user.uid;

      // 2. Grava dados extras no Firestore (inclui o UID)
      await setDoc(doc(db, "usuarios", uid), {
        uid,
        nome,
        sobrenome,
        email,
        dataNascimento,
        criadoEm: new Date().toISOString(),
      });

      setSucesso("Usuário cadastrado com sucesso! Redirecionando...");
      setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      console.error(err);
      if (err.code === "auth/email-already-in-use") {
        setErro("Este e-mail já está cadastrado.");
      } else if (err.code === "auth/invalid-email") {
        setErro("E-mail inválido.");
      } else {
        setErro("Erro ao cadastrar. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <span className="badge">Passo 1 de 2</span>
          <h1>Criar conta</h1>
          <p>Preencha seus dados para se cadastrar.</p>
        </div>

        <form onSubmit={handleCadastro} noValidate>
          <div className="row-2">
            <div className="field">
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                name="nome"
                type="text"
                placeholder="João"
                value={form.nome}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="sobrenome">Sobrenome</label>
              <input
                id="sobrenome"
                name="sobrenome"
                type="text"
                placeholder="Silva"
                value={form.sobrenome}
                onChange={handleChange}
              />
            </div>
          </div>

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
              placeholder="Mínimo 6 caracteres"
              value={form.senha}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="dataNascimento">Data de Nascimento</label>
            <input
              id="dataNascimento"
              name="dataNascimento"
              type="date"
              value={form.dataNascimento}
              onChange={handleChange}
            />
          </div>

          {erro && <p className="msg error">{erro}</p>}
          {sucesso && <p className="msg success">{sucesso}</p>}

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Cadastrando..." : "Criar conta →"}
          </button>
        </form>

        <p className="nav-link">
          Já tem conta? <Link to="/login">Fazer login</Link>
        </p>
      </div>
    </div>
  );
}
