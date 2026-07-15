# Start from an official Python image. The slim variant keeps the image smaller
# than a full Linux distribution while still including enough OS libraries for
# this Flask app.
FROM python:3.12-slim

# Set the working folder inside the image. All following COPY/RUN/CMD commands
# are relative to this path unless they use an absolute path.
WORKDIR /app

# Copy dependency metadata before application code. Docker can cache the pip
# install layer when only app.py changes, which makes rebuilds faster.
COPY requirements.txt .

# Install Python dependencies into the image. --no-cache-dir avoids storing pip's
# download cache in the final image.
RUN pip install --no-cache-dir -r requirements.txt

# Copy the backend source code into the image.
COPY app.py .

# Document the port the Flask app listens on. EXPOSE is metadata; the actual
# host port mapping happens in docker-compose.yml or Kubernetes Service objects.
EXPOSE 5000

# Default command when a container starts from this image.
CMD ["python", "app.py"]
