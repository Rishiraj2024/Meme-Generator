"use client";

import { useEffect, useState, useRef } from "react";

const Page = () => {
  const [memes, setMemes] = useState([]);
  const [selectedMeme, setSelectedMeme] = useState(null);
  const [topText, setTopText] = useState("TOP TEXT");
  const [bottomText, setBottomText] = useState("BOTTOM TEXT");

  const [topPos, setTopPos] = useState({ x: 200, y: 50 });
  const [bottomPos, setBottomPos] = useState({ x: 200, y: 350 });

  const canvasRef = useRef(null);
  const draggingRef = useRef(null);

  const displayWidth = 400; // smaller on-screen canvas

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://api.imgflip.com/get_memes");
      const data = await res.json();
      setMemes(data.data.memes);
      setSelectedMeme(data.data.memes[0]);
    };
    fetchData();
  }, []);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedMeme) return;

    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = selectedMeme.url;

    img.onload = () => {
      const scale = displayWidth / img.width;
      const displayHeight = img.height * scale;

      canvas.width = displayWidth;
      canvas.height = displayHeight;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Normal, readable text like chat
      ctx.font = `30px Arial`; // scale font size for preview
      ctx.textAlign = "center";
      ctx.fillStyle = "black";
     
      ctx.textBaseline = "top";
      ctx.fillText(topText, topPos.x, topPos.y);

      ctx.textBaseline = "bottom";
      ctx.fillText(bottomText, bottomPos.x, bottomPos.y);
    };
  };

  useEffect(() => {
    drawCanvas();
  }, [selectedMeme, topText, bottomText, topPos, bottomPos]);

  const handleMouseDown = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const distance = (p, q) => Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2);
    if (distance(topPos, { x, y }) < 50) draggingRef.current = "top";
    else if (distance(bottomPos, { x, y }) < 50) draggingRef.current = "bottom";
  };

  const handleMouseMove = (e) => {
    if (!draggingRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (draggingRef.current === "top") setTopPos({ x, y });
    else if (draggingRef.current === "bottom") setBottomPos({ x, y });
  };

  const handleMouseUp = () => {
    draggingRef.current = null;
  };

  const downloadMeme = () => {
    if (!selectedMeme) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = selectedMeme.url;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Scale factor between original image and preview canvas
      const scaleX = canvas.width / displayWidth;
      const scaleY = canvas.height / canvasRef.current.height;

      // Draw top and bottom texts exactly as on preview
      ctx.font = `${20 * scaleX}px Arial`;
      ctx.textAlign = "center";
      ctx.fillStyle = "black";

      ctx.textBaseline = "top";
      ctx.fillText(topText, topPos.x * scaleX, topPos.y * scaleY);

      ctx.textBaseline = "bottom";
      ctx.fillText(bottomText, bottomPos.x * scaleX, bottomPos.y * scaleY);

      const link = document.createElement("a");
      link.download = "meme.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
  };

  return (
    <div
      className="container text-center py-5"
      style={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
      }}
    >
      <h1 className="mb-4 text-primary">😁 Meme Generator 😂</h1>

      <div className="mb-3">
        <select
          onChange={(e) =>
            setSelectedMeme(memes.find((m) => m.id === e.target.value))
          }
          className="form-select"
          style={{
            padding: "10px",
            borderRadius: "12px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          {memes.map((meme) => (
            <option key={meme.id} value={meme.id}>
              {meme.name}
            </option>
          ))}
        </select>
      </div>

      <canvas
        ref={canvasRef}
        style={{ cursor: "move", border: "2px solid #333", borderRadius: "10px" }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      />

      <div className="row mt-3">
        <div className="col">
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Top text"
            value={topText}
            onChange={(e) => setTopText(e.target.value)}
            style={{
              borderRadius: "12px",
              padding: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}
          />
          <input
            type="text"
            className="form-control "
            placeholder="Bottom text"
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value)}
            style={{
              borderRadius: "12px",
              padding: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}
          />
        </div>
      </div>

      <button
        onClick={downloadMeme}
        className="btn btn-success mt-3"
        style={{ borderRadius: "12px", padding: "10px 20px" }}
      >
        Download Meme
      </button>
    </div>
  );
};

export default Page;
