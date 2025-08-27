import React, { useCallback, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import './App.css'

/**
 * Mini Demo: "Data Breakpoint" para React Hook Form (versão simples)
 *
 * O que mostra:
 *  1) Wrapper de setValue com console.trace() (para ver QUEM mudou)
 *  2) useWatch("products") (para ver QUANDO/COMO o valor mudou)
 *  3) @hookform/devtools (inspeção visual rápida)
 *
 * Como usar:
 *  - npm install react-hook-form @hookform/devtools
 *  - Abra o console do navegador e edite os inputs / clique nos botões
 */

// Tipos mínimos
type Product = { name: string };
type OrderData = { products: Product[] };

function App() {
  // Formulário mínimo com 2 itens
  const methods = useForm<OrderData>({
    defaultValues: {
      products: [{ name: "Item A" }, { name: "Item B" }],
    },
    mode: "onChange",
  });

  const { control, register, getValues } = methods;

  // 1) Wrapper super simples do setValue
  const setValue = useCallback(
    (name: string, value: unknown, options?: object) => {
      if (name === "products" || name.startsWith("products.")) {
        console.group(`setValue → ${name}`);
        console.log("Novo valor:", value);
        console.log("Origem:");
        console.trace();
        console.groupEnd();
      }
      // use o setValue original
      return methods.setValue(name as keyof OrderData, value as never, options);
    },
    [methods]
  );

  // 2) Watcher para ver qualquer mudança em products (independe da origem)
  const products = useWatch({ control, name: "products" });
  useEffect(() => {
    console.group("watch → products mudou");
    console.log("Valor atual:", products);
    console.groupEnd();
  }, [products]);

  return (
    <main className="main-container">
      <header className="header">
        <h1 className="title">Data Breakpoint</h1>
        <p className="description">
          Edite os campos abaixo e acompanhe o console. Use os botões para disparar mudanças programáticas.
        </p>
      </header>

      {/* Inputs estáticos para simplificar o entendimento */}
      <div className="form-container">
        <label className="field-label">
          <span className="field-name">products.0.name</span>
          <input
            className="field-input"
            {...register("products.0.name")}
          />
        </label>
        <label className="field-label">
          <span className="field-name">products.1.name</span>
          <input
            className="field-input"
            {...register("products.1.name")}
          />
        </label>
      </div>

      {/* Ações mínimas para mostrar os logs */}
      <div className="buttons-container">
        <button
          type="button"
          className="action-button"
          onClick={() => setValue("products.0.name", "Renomeado via setValue")}
        >
          setValue em products.0.name
        </button>
        <button
          type="button"
          className="action-button"
          onClick={() => {
            const curr = getValues("products") || [];
            const next = curr.map((p) => ({ name: p.name.toUpperCase() }));
            setValue("products", next);
          }}
        >
          setValue no array inteiro (uppercase)
        </button>
        <button
          type="button"
          className="action-button"
          onClick={() => methods.reset()}
        >
          reset()
        </button>
      </div>

      {/* DevTools sempre habilitado neste exemplo */}
      <DevTool control={control} />
    </main>
  );
}

export default App
