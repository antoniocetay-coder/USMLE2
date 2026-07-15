{
  "name": "USMLE Focus",
  "image": "mcr.microsoft.com/devcontainers/python:1-3.12-bookworm",
  "features": {
    "ghcr.io/devcontainers/features/node:1": { "version": "22" }
  },
  "forwardPorts": [3000, 8000],
  "portsAttributes": {
    "3000": { "label": "USMLE Focus", "onAutoForward": "openPreview" },
    "8000": { "label": "FastAPI", "onAutoForward": "silent" }
  },
  "postCreateCommand": "python -m venv backend/.venv && backend/.venv/bin/pip install -r backend/requirements.txt && npm install && npm --prefix frontend install"
}
