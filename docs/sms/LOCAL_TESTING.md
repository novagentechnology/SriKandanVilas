# Local Testing & Client Demo (Mock Mode)

```powershell
# Terminal 1: Start Worker
cd SriKandanVilas\worker
Copy-Item .dev.vars.example .dev.vars
npx wrangler dev

# Terminal 2: Start Frontend
cd SriKandanVilas
python -m http.server 8080
```

Open `http://localhost:8080/admin.html`, log in, click **SMS Marketing**, and enter `dev-local-admin-token-change-me`.
