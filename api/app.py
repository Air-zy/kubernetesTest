import os
import socket
from datetime import datetime, timezone

from flask import Flask, jsonify
from flask_cors import CORS


# Create the Flask application object. Flask uses this object to register
# routes and handle incoming HTTP requests.
app = Flask(__name__)

# Allow browser-based frontend code to call this API. In this demo the Nginx
# proxy handles same-origin requests, but CORS keeps the API beginner-friendly
# if students call it directly from another local page during experimentation.
CORS(app)

# Small in-memory data set for the demo. A real service would usually read this
# from a database, queue, cache, or another service.
TASKS = [
    {"id": 1, "title": "Write a Dockerfile", "status": "done"},
    {"id": 2, "title": "Run services with Docker Compose", "status": "done"},
    {"id": 3, "title": "Deploy to Kubernetes", "status": "in-progress"},
]


# Health endpoints are common in containerized systems. Docker, Kubernetes,
# load balancers, and monitoring tools can call them to check if the service is
# alive and ready to receive traffic.
@app.get("/health")
def health():
    return jsonify(
        {
            "status": "ok",
            "service": "api",
            # APP_ENV changes depending on where the same image runs:
            # local Python, Docker Compose, or Kubernetes.
            "environment": os.getenv("APP_ENV", "local"),
            # In a container or Pod, the hostname is usually the container/Pod
            # name. Showing it helps students see which instance served a
            # request after scaling.
            "hostname": socket.gethostname(),
            # UTC timestamps are preferred for services because they avoid
            # time-zone confusion across machines and cloud regions.
            "time": datetime.now(timezone.utc).isoformat(),
        }
    )


# This endpoint returns application data. The servedBy field makes scaling easy
# to demonstrate because different Pod/container hostnames can appear after
# refreshes.
@app.get("/tasks")
def tasks():
    return jsonify({"tasks": TASKS, "servedBy": socket.gethostname()})


if __name__ == "__main__":
    # Listen on 0.0.0.0 so traffic from outside the container can reach Flask.
    # Binding only to 127.0.0.1 would trap the server inside the container.
    app.run(host="0.0.0.0", port=5000)
