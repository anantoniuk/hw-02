import { useState } from "react";
import "./App.css";
import { Greeting } from "./Greeting";
import { Message } from "./Message";
import { Button } from "./Button";

const userName = "Анна";

function App() {
  return (
    <>
      <Greeting name={userName} />
      <Message
        text={
          "Дайте людині мету, заради якої варто жити, і вона зможе вижити в будь-якій ситуації"
        }
      />
      <Button
        onClick={
          "Кожен великий шлях починається з одного простого кліку. Ти щойно зробив цей крок - нехай сьогодні тобі щастить у всьому!!"
        }
      />
    </>
  );
}

export default App;
