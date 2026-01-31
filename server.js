const express = require('express');
const si = require('systeminformation');
const app = express();
const PORT = 3000;

// Servir archivos estáticos
app.use(express.static('public'));

// Endpoint para obtener datos del sistema
app.get('/api/stats', async (req, res) => {
    try {
        const cpu = await si.currentLoad();
        const mem = await si.mem();
        const osInfo = await si.osInfo();
        const time = await si.time();
        
        res.json({
            cpu: cpu.currentLoad.toFixed(2),
            memory: {
                total: (mem.total / 1024 / 1024 / 1024).toFixed(2),
                used: (mem.used / 1024 / 1024 / 1024).toFixed(2),
                percentage: ((mem.used / mem.total) * 100).toFixed(2)
            },
            os: osInfo.platform + ' ' + osInfo.release,
            uptime: process.uptime(),
            timestamp: new Date().toLocaleString('es-MX')
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener datos del sistema' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 Dashboard disponible en el navegador`);
});