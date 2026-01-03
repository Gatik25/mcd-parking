# MCD Smart Parking Dashboard

A lightweight Express.js server serving a mock dashboard for managing MCD (Municipal Corporation of Delhi) parking lots. Real-time data visualization with occupancy tracking and violation monitoring.

## Features

- **Live Dashboard**: Real-time parking lot status and occupancy percentages
- **Mock API**: RESTful endpoints for parking data and vehicle entry simulation
- **Responsive UI**: Tailwind CSS-based responsive design with Font Awesome icons
- **Auto-refresh**: Dashboard updates every 5 seconds

## Project Structure

```
.
├── server.js           # Express.js server and embedded frontend
├── package.json        # Dependencies (express, cors)
├── README.md          # This file
└── .gitignore         # Git exclusions
```

## Installation

1. **Clone or extract** this project to your machine.
2. **Install dependencies**:
   ```bash
   npm install
   ```

## Usage

### Start the server

```bash
npm start
```

Or directly with Node:

```bash
node server.js
```

The server will start on `http://localhost:3000`

### API Endpoints

- **GET `/`** — Serves the dashboard frontend
- **GET `/api/data`** — Returns current parking lot data (stats and lot details)
- **POST `/api/entry`** — Simulates a vehicle entry; increments occupancy for a given `lotId`
  - Request body: `{ "lotId": 12 }`
  - Response: `{ "success": true, "newCount": <new_occupancy> }`

### Example: Simulate Vehicle Entry

Using PowerShell:

```powershell
$body = @{ lotId = 12 } | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:3000/api/entry' -Method Post -ContentType 'application/json' -Body $body
```

Using curl:

```bash
curl -X POST http://localhost:3000/api/entry \
  -H "Content-Type: application/json" \
  -d '{"lotId": 12}'
```

## Troubleshooting

- **Port 3000 in use**: Change the `PORT` variable in `server.js` or kill the process using port 3000.
- **Module not found**: Run `npm install` to ensure all dependencies are installed.
- **CORS issues**: CORS is enabled for all origins; adjust `cors()` settings in `server.js` if needed.

## Future Enhancements

- Database integration (replace in-memory data)
- User authentication
- Real sensor integration
- Advanced analytics and reporting
- Email/SMS alerts for violations

## License

MIT License (add LICENSE file if publishing)

## Author

Created for MCD Parking Management
