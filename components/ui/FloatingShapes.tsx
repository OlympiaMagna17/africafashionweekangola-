export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Cuadrado superior izquierdo - naranja */}
      <div
        className="absolute top-20 left-10 w-16 h-16 rotate-45 float-shape"
        style={{ border: "1px solid rgba(255, 132, 73, 0.25)", animationDelay: "0s" }}
      />

      {/* Circulo superior derecho - amarillo */}
      <div
        className="absolute top-32 right-20 w-24 h-24 rounded-full float-shape-slow"
        style={{ border: "1px solid rgba(255, 205, 76, 0.2)", animationDelay: "2s" }}
      />

      {/* Cuadrado pequeno inferior izquierdo */}
      <div
        className="absolute bottom-40 left-1/4 w-12 h-12 float-shape"
        style={{ border: "1px solid rgba(211, 73, 55, 0.2)", animationDelay: "4s" }}
      />

      {/* Circulo pequeno inferior derecho - relleno sutil */}
      <div
        className="absolute bottom-20 right-1/3 w-8 h-8 rounded-full float-shape-slow"
        style={{ backgroundColor: "rgba(255, 132, 73, 0.1)", animationDelay: "1s" }}
      />

      {/* Linea diagonal decorativa */}
      <div
        className="absolute top-1/3 right-10 w-px h-32 rotate-12 float-shape-slow"
        style={{
          background: "linear-gradient(to bottom, rgba(255, 205, 76, 0.4), transparent)",
          animationDelay: "3s",
        }}
      />

      {/* Cuadrado grande transparente */}
      <div
        className="absolute bottom-1/4 right-1/4 w-20 h-20 rotate-12 float-shape"
        style={{ border: "1px solid rgba(255, 132, 73, 0.15)", animationDelay: "5s" }}
      />

      {/* Circulo grande sutil */}
      <div
        className="absolute top-1/4 left-1/3 w-32 h-32 rounded-full float-shape-slow"
        style={{ border: "1px solid rgba(255, 205, 76, 0.1)", animationDelay: "6s" }}
      />

      {/* Triangulo pequeno */}
      <div
        className="absolute bottom-1/3 left-16 w-0 h-0 float-shape"
        style={{
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderBottom: "14px solid rgba(255, 132, 73, 0.2)",
          animationDelay: "7s",
        }}
      />
    </div>
  );
}
