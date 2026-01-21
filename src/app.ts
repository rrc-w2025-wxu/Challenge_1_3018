import express from "express";
import { PlayersCount, Player } from "./services/playerService";

const app = express();

// Health endpoint
interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

// Using the interface to type your response
app.get("/api/v1/health", (req, res) => {
    // Create a response object that matches our interface
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.json(healthData);
});

// Get all players with count
app.get("/api/v1/players", (req, res) => {
  const players = PlayersCount();
  res.json({
    count: players.length,
    players,
  });
});



export default app;
