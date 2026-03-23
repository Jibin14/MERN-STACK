import { useState } from "react";

const Tick = () => {
    const winningCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6],
    ];

    function checkWinner(spaces) {
        for (const [a, b, c] of winningCombos) {
            if (spaces[a] && spaces[a] === spaces[b] && spaces[a] === spaces[c]) {
                return [a, b, c];
            }
        }
        return null;
    }

    const [spaces, setSpaces] = useState(Array(9).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState("X");
    const [winningBlocks, setWinningBlocks] = useState([]);
    const [winner, setWinner] = useState(null);
    const [isDraw, setIsDraw] = useState(false);

    const boxClicked = (id) => {
        if (spaces[id] || winner) return;

        const newSpaces = [...spaces];
        newSpaces[id] = currentPlayer;
        setSpaces(newSpaces);

        const won = checkWinner(newSpaces);
        if (won) {
            setWinner(currentPlayer);
            setWinningBlocks(won);
            return;
        }

        if (newSpaces.every(Boolean)) {
            setIsDraw(true);
            return;
        }

        setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    };

    const restart = () => {
        setSpaces(Array(9).fill(null));
        setCurrentPlayer("X");
        setWinningBlocks([]);
        setWinner(null);
        setIsDraw(false);
    };

    const getStatus = () => {
        if (winner) return `${winner} Wins! 🎉`;
        if (isDraw) return "It's a Draw!";
        return `Player ${currentPlayer}'s Turn`;
    };

    return (
            <div style={{
                minHeight: "100vh",
                background: "#0d0d0d",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Courier New', monospace",
                color: "#fff",
            }}>

                {/* Title */}
                <div style={{
                    fontSize: "13px",
                    letterSpacing: "6px",
                    textTransform: "uppercase",
                    color: "#555",
                    marginBottom: "8px",
                }}>
                    Tic Tac Toe
                </div>

                {/* Status */}
                <div style={{
                    fontSize: "28px",
                    fontWeight: "bold",
                    marginBottom: "32px",
                    minHeight: "40px",
                    color: winner
                        ? winner === "X" ? "#e74c3c" : "#3498db"
                        : isDraw ? "#f39c12" : "#fff",
                    transition: "color 0.3s",
                }}>
                    {getStatus()}
                </div>

                {/* Turn Indicators */}
                <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                    {["X", "O"].map((player) => (
                        <div key={player} style={{
                            padding: "6px 20px",
                            borderRadius: "50px",
                            fontSize: "13px",
                            letterSpacing: "2px",
                            fontWeight: "bold",
                            background: currentPlayer === player && !winner && !isDraw
                                ? player === "X" ? "rgba(231,76,60,0.2)" : "rgba(52,152,219,0.2)"
                                : "transparent",
                            border: `1px solid ${player === "X" ? "rgba(231,76,60,0.4)" : "rgba(52,152,219,0.4)"}`,
                            color: player === "X" ? "#e74c3c" : "#3498db",
                            transition: "all 0.3s",
                        }}>
                            {player}
                        </div>
                    ))}
                </div>

                {/* Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 110px)",
                    gridTemplateRows: "repeat(3, 110px)",
                    gap: "10px",
                    marginBottom: "32px",
                }}>
                    {spaces.map((val, id) => (
                        <div
                            key={id}
                            onClick={() => boxClicked(id)}
                            style={{
                                width: "110px",
                                height: "110px",
                                background: winningBlocks.includes(id)
                                    ? val === "X" ? "rgba(231,76,60,0.15)" : "rgba(52,152,219,0.15)"
                                    : "#1a1a1a",
                                border: winningBlocks.includes(id)
                                    ? `2px solid ${val === "X" ? "#e74c3c" : "#3498db"}`
                                    : "2px solid #2a2a2a",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "42px",
                                fontWeight: "bold",
                                cursor: spaces[id] || winner ? "default" : "pointer",
                                color: val === "X" ? "#e74c3c" : "#3498db",
                                transition: "all 0.2s ease",
                                userSelect: "none",
                                boxShadow: winningBlocks.includes(id)
                                    ? `0 0 20px ${val === "X" ? "rgba(231,76,60,0.4)" : "rgba(52,152,219,0.4)"}`
                                    : "none",
                            }}
                        >
                            {val}
                        </div>
                    ))}
                </div>

                {/* Restart Button */}
                <button
                    onClick={restart}
                    onMouseEnter={(e) => { e.target.style.borderColor = "#555"; e.target.style.color = "#fff"; }}
                    onMouseLeave={(e) => { e.target.style.borderColor = "#333"; e.target.style.color = "#888"; }}
                    style={{
                        background: "transparent",
                        border: "1px solid #333",
                        color: "#888",
                        padding: "10px 32px",
                        borderRadius: "50px",
                        fontSize: "12px",
                        letterSpacing: "3px",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all 0.2s",
                    }}
                >
                    Restart
                </button>

            </div>
        );
}
export default Tick;