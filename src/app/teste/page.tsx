"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const PageTeste = () => {
  const [isOpen, setIsOpen] = useState(false);

  const click = () => {
    setIsOpen(true);
  };

  return (
    <div>
      <Button variant="outline" size="lg" onClick={click}>
        Teste
      </Button>

      {isOpen && (
        <div className="w-full h-full bg-black mt-4 p-4">
          <h1 className="text-white">Teste</h1>
        </div>
      )}
    </div>
  );
};

export default PageTeste;
