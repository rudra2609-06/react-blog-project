import React, { useEffect, useRef } from "react";

const Squares = ({
  borderColor = "#3b82f6",
  hoverColor = "#2563eb",
  squareSize = 40,
  speed = 0.5,
  direction = "diagonal",
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let squares = [];

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initSquares();
    };

    // Initialize squares
    const initSquares = () => {
      squares = [];
      const cols = Math.ceil(canvas.width / squareSize);
      const rows = Math.ceil(canvas.height / squareSize);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          squares.push({
            x: i * squareSize,
            y: j * squareSize,
            opacity: Math.random() * 0.5,
            growing: Math.random() > 0.5,
          });
        }
      }
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      squares.forEach((square) => {
        // Update opacity
        if (square.growing) {
          square.opacity += speed * 0.01;
          if (square.opacity >= 0.5) square.growing = false;
        } else {
          square.opacity -= speed * 0.01;
          if (square.opacity <= 0) square.growing = true;
        }

        // Draw square border
        ctx.strokeStyle = `${borderColor}${Math.floor(square.opacity * 255)
          .toString(16)
          .padStart(2, "0")}`;
        ctx.lineWidth = 1;
        ctx.strokeRect(square.x, square.y, squareSize, squareSize);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Handle mouse hover
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      squares.forEach((square) => {
        const dist = Math.sqrt(
          Math.pow(mouseX - (square.x + squareSize / 2), 2) +
            Math.pow(mouseY - (square.y + squareSize / 2), 2)
        );

        if (dist < squareSize * 2) {
          ctx.fillStyle = `${hoverColor}40`;
          ctx.fillRect(square.x, square.y, squareSize, squareSize);
        }
      });
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [borderColor, hoverColor, squareSize, speed, direction]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default Squares;
