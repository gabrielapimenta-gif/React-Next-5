'use client'

import { useRouter } from 'next/navigation';

export default function Cadastro() {
  const router = useRouter();

  const estiloDoBotao =
    "w-full py-3 my-3 rounded-lg text-white bg-green-700 hover:bg-green-800";

  const estiloInput =
    "w-full border border-gray-400 rounded-lg p-3 my-2";

  return (
    <main className="max-w-md mx-auto mt-10 p-6 border border-zinc-500 rounded-xl shadow">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Cadastro - UC Hub
      </h1>

      <input
        type="text"
        placeholder="Digite seu nome"
        className={estiloInput}
      />

      <input
        type="email"
        placeholder="Digite seu e-mail"
        className={estiloInput}
      />

      <input
        type="password"
        placeholder="Digite sua senha"
        className={estiloInput}
      />

      <button className={estiloDoBotao}>
        Cadastrar
      </button>

      <button
        className="w-full py-3 rounded-lg bg-gray-500 text-white"
        onClick={() => router.push('/')}
      >
        Voltar
      </button>
    </main>
  );
}