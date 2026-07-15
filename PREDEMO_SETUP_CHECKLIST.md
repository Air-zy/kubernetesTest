# Pre-Demo Fresh Machine Commands

Run these in PowerShell on a new Windows machine before presenting.

## 1. Install Required Tools

Run PowerShell as administrator:

```powershell
winget install Docker.DockerDesktop
winget install Microsoft.AzureCLI
winget install Python.Python.3.12
```

Close PowerShell, open a new PowerShell window, then continue.

## 2. Go to the Project

```powershell
cd C:\Users\rowan\Documents\Assignments\microservices-container-lab
```

## 3. Check Tool Installs

```powershell
docker version
docker compose version
kubectl version --client
python --version
az version
```

If `az` is installed but not on PATH:

```powershell
& "C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin\az.cmd" version
```

## 4. Start Docker Desktop

Open Docker Desktop manually, wait until it says the engine is running, then run:

```powershell
docker version
docker context ls
```

Expected: `docker version` shows both `Client` and `Server`.

## 5. Enable Kubernetes in Docker Desktop

Enable Kubernetes in Docker Desktop settings, then verify:

```powershell
kubectl config get-contexts
kubectl get nodes
```

Expected: context is `docker-desktop`, node status is `Ready`.

## 6. Check Python Dependencies Locally

The demo runs Python dependencies inside Docker, but this verifies the backend can also compile locally:

```powershell
python -m pip install --upgrade pip
python -m pip install -r .\api\requirements.txt
python -m py_compile .\api\app.py
```

## 7. Validate Docker Compose

```powershell
docker compose config
```

## 8. Build Docker Images

```powershell
docker build -t micro-lab-api:1.0 .\api
docker build -t micro-lab-web:1.0 .\web
docker image ls micro-lab-api
docker image ls micro-lab-web
```

## 9. Smoke Test Docker Compose

```powershell
docker compose up --build -d
docker compose ps
Invoke-WebRequest -UseBasicParsing http://localhost:8080 | Select-Object -ExpandProperty StatusCode
Invoke-WebRequest -UseBasicParsing http://localhost:8080/api/health | Select-Object -ExpandProperty Content
docker compose down
```

Expected:

- Status code `200`
- Health response includes `"environment":"compose"`

## 10. Smoke Test Kubernetes

```powershell
kubectl apply -f .\k8s\
kubectl rollout status deployment/api-deployment --timeout=90s
kubectl rollout status deployment/web-deployment --timeout=90s
kubectl get pods
kubectl get services
kubectl get hpa
```

In one PowerShell window:

```powershell
kubectl port-forward service/web-service 8080:80
```

In another PowerShell window:

```powershell
Invoke-WebRequest -UseBasicParsing http://localhost:8080 | Select-Object -ExpandProperty StatusCode
Invoke-WebRequest -UseBasicParsing http://localhost:8080/api/health | Select-Object -ExpandProperty Content
```

Expected:

- Status code `200`
- Health response includes `"environment":"kubernetes"`

Stop the port-forward with `Ctrl+C`.

## 11. Test Kubernetes Scaling

```powershell
kubectl scale deployment api-deployment --replicas=4
kubectl rollout status deployment/api-deployment --timeout=90s
kubectl get pods -l app=api
kubectl delete pod -l app=api
kubectl get pods -l app=api
```

## 12. Clean Up Local Demo

```powershell
kubectl delete -f .\k8s\
docker compose down
```

## 13. Azure CLI Login Check

```powershell
az login
az account show
az account list --output table
```

If `az` is not on PATH:

```powershell
& "C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin\az.cmd" login
& "C:\Program Files\Microsoft SDKs\Azure\CLI2\wbin\az.cmd" account show
```

## 14. Optional Azure Name Variables

Only run these before doing the Azure deployment runbook:

```powershell
$RESOURCE_GROUP="micro-lab-rg"
$LOCATION="canadacentral"
$AKS_NAME="micro-lab-aks"
$ACR_NAME="replacewithuniqueacrname"
```

## 15. Final Ready Check

```powershell
docker version
docker compose config
kubectl config current-context
kubectl get nodes
python -m py_compile .\api\app.py
az version
```

Ready when:

- Docker has `Client` and `Server`
- Compose config prints successfully
- Kubernetes context is `docker-desktop`
- Kubernetes node is `Ready`
- Python compile succeeds
- Azure CLI prints a version

